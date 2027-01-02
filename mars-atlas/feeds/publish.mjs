// Self-contained Node 24 job. Public metadata only. All network targets are
// fixed here. Output links are validated metadata and are never fetched.
import assert from 'node:assert/strict'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const roots = {
  msl: 'https://mars.nasa.gov/msl-raw-images/',
  mars2020: 'https://mars.nasa.gov/mars2020-raw-images/',
}
const missions = Object.keys(roots)
const kinds = ['position', 'weather', 'photos']
const blogs = [
  'https://science.nasa.gov/blogs/mars/feed/',
  'https://science.nasa.gov/blogs/perseverance-mars-rover/feed/',
]
const missionNames = { msl: ['MSL'], mars2020: ['M20', 'MARS2020'] }
function endpoint(m, kind) {
  const rover = missionNames[m][0],
    nasa = 'https://mars.nasa.gov'
  if (kind === 'position')
    return nasa + '/mmgis-maps/' + rover + '/Layers/json/' + rover + '_waypoints.json'
  if (kind === 'weather') return nasa + '/rss/api/?feed=weather&category=' + m + '&feedtype=json'
  return m === 'msl'
    ? nasa + '/api/v1/raw_image_items/?order=sol%20desc&per_page=100&page=0&condition_1=msl:mission'
    : nasa +
        '/rss/api/?feed=raw_images&category=mars2020&feedtype=json&num=100&page=0&order=sol+desc'
}

async function download(url) {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(18000),
    redirect: 'error',
    credentials: 'omit',
    headers: { 'user-agent': 'MarsAtlas/1 public metadata reader' },
  })
  if (!res.ok || !res.body) throw Error('Unavailable')
  const chunks = []
  let bytes = 0
  for await (const data of res.body) {
    bytes += data.length
    if (bytes > 5_000_000) throw Error('Response too large')
    chunks.push(data)
  }
  return new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks))
}

const num = (n, lo, hi) => {
  if (typeof n === 'string' && /^-?\d{1,10}(?:\.\d{1,20})?$/.test(n)) n = Number(n)
  return typeof n === 'number' && n >= lo && n <= hi ? n : null
}
const integer = (x, max = 50000) => {
  const n = num(x, 0, max)
  return Number.isSafeInteger(n) ? n : null
}
function rmc(site, drive) {
  const a = integer(site, 99999),
    b = integer(drive, 9999999)
  return a === null || b === null ? null : a + '_' + b
}
function validCounter(s) {
  return typeof s === 'string' && /^\d{1,5}_\d{1,7}$/.test(s)
}
function utc(value) {
  if (typeof value !== 'string' || !/^20\d\d-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?Z?$/.test(value))
    return null
  const t = Date.parse(value.endsWith('Z') ? value : value + 'Z')
  return Number.isFinite(t) ? new Date(t).toISOString() : null
}
function day(value) {
  return (
    typeof value === 'string' &&
    /^20\d\d-\d\d-\d\d$/.test(value) &&
    utc(value + 'T00:00:00Z')?.slice(0, 10) === value
  )
}
function order(a, b) {
  const [as, ad] = a.rmc.split('_'),
    [bs, bd] = b.rmc.split('_')
  return a.sol - b.sol || as - bs || ad - bd
}
function location(m, lat, lon) {
  return m === 'msl'
    ? num(lat, -7, -3) !== null && num(lon, 135, 140) !== null
    : num(lat, 16, 21) !== null && num(lon, 75, 80) !== null
}

export function position(m, raw) {
  if (raw.type !== 'FeatureCollection' || !Array.isArray(raw.features)) return null
  const list = []
  for (const row of raw.features) {
    const p = row?.properties,
      geo = row?.geometry
    if (
      !validCounter(p?.RMC) ||
      row.type !== 'Feature' ||
      geo?.type !== 'Point' ||
      !Array.isArray(geo.coordinates)
    )
      continue
    if (p.mission != null && !missionNames[m].includes(String(p.mission).toUpperCase())) continue
    if (p.drive_type !== undefined && p.drive_type !== 'final') continue
    if (m === 'mars2020' && p.final !== undefined && p.final !== 'y') continue
    const sol = integer(p.sol),
      [site, drive] = p.RMC.split('_').map(Number)
    const lat = num(geo.coordinates[1], -90, 90),
      lon = num(geo.coordinates[0], -180, 360)
    const metres = num(p.dist_total_m, 0, 1e7)
    if (
      sol === null ||
      !location(m, lat, lon) ||
      ('site' in p && integer(p.site, 99999) !== site) ||
      ('drive' in p && integer(p.drive, 9999999) !== drive) ||
      ('lat' in p && num(p.lat, -90, 90) !== lat) ||
      ('lon' in p && num(p.lon, -180, 360) !== lon) ||
      (m === 'mars2020' && sol > 13 && metres === 0 && p.final === undefined)
    )
      continue
    list.push({ sol, rmc: rmc(site, drive), lat, lon, metres, yaw: num(p.yaw, -360, 360) })
  }
  const best = list.sort(order).at(-1)
  if (!best || list.some((o) => order(o, best) === 0 && (o.lat !== best.lat || o.lon !== best.lon)))
    return null
  return best
}

export function weather(raw) {
  let latest = null
  for (const r of raw.soles ?? raw.sols ?? raw) {
    const sol = integer(r?.sol)
    if (sol === null || !day(r.terrestrial_date)) continue
    const min = num(r.min_temp_c ?? r.min_temp, -200, 100),
      max = num(r.max_temp_c ?? r.max_temp, -200, 100)
    const pressure = num(r.pressure_pa ?? r.pressure, 0.01, 2000)
    if (
      (min === null && max === null && pressure === null) ||
      (min !== null && max !== null && min > max)
    )
      continue
    if (!latest || sol > latest.sol) latest = { sol, day: r.terrestrial_date, min, max, pressure }
  }
  return latest
}

function file(m, sol, id, url) {
  if (
    typeof url !== 'string' ||
    url.length > 640 ||
    !url.startsWith(roots[m]) ||
    url.includes('..') ||
    !/^[a-zA-Z0-9:._/-]+$/.test(url)
  )
    return false
  const path = /\/(?:sol|msss)\/(\d+)\//.exec(url)
  const name = url.slice(url.lastIndexOf('/') + 1)
  return (
    !!path &&
    Number(path[1]) === sol &&
    name.startsWith(id) &&
    /^(?:\d\d)?(?:_320)?\.(?:png|jpe?g)$/i.test(name.slice(id.length))
  )
}
const validId = (id) => typeof id === 'string' && /^[\w.-]{4,128}$/.test(id) && !id.includes('..')
const cameraName = (s) => typeof s === 'string' && /^[\w -]{2,60}$/.test(s)
const thumbId = (id) => id.replace(/EDR_[FDS]/, 'EDR_T').replace(/C00_DXXX$/, 'I01_DXXX')
const pageMSL = 'https://mars.nasa.gov/msl/multimedia/raw-images/?id='
const pageM20 = 'https://mars.nasa.gov/mars2020/multimedia/raw-images/'
export function photos(m, raw) {
  const rows = m === 'msl' ? raw.items : raw.images
  if (!Array.isArray(rows) || rows.length > 100) return null
  const list = new Map(),
    thumbs = new Map()
  for (const r of rows) {
    const sol = integer(r?.sol),
      id = r?.imageid
    if (sol === null || !validId(id)) continue
    const camera = r.camera?.instrument ?? r.instrument,
      time = utc(r.date_taken_utc ?? r.date_taken)
    const image = r.image_files?.full_res ?? r.url
    if (!time || !cameraName(camera) || !file(m, sol, id, image)) continue
    const counter = rmc(r.site, r.drive)
    if (
      String(r.sample_type ?? r.extended?.sample_type).toLowerCase() === 'thumbnail' ||
      r.is_thumbnail === true
    ) {
      thumbs.set(id, { image, sol, time, camera, counter })
      continue
    }
    const small = r.image_files?.small
    const thumb = file(m, sol, id, small) && small.endsWith('_320.jpg') ? small : null
    const key = integer(r.id, 999999999)
    const source = m === 'mars2020' ? pageM20 + id : key !== null ? pageMSL + key : image
    list.set(id, { id, sol, rmc: counter, camera, utc: time, image, thumb, source })
  }
  const newest = [...list.values()]
    .sort((a, b) => b.sol - a.sol || b.utc.localeCompare(a.utc) || a.id.localeCompare(b.id))
    .slice(0, 5)
  if (!newest.length) return null
  for (const p of newest) {
    const small = thumbs.get(thumbId(p.id))
    if (
      !p.thumb &&
      small &&
      small.sol === p.sol &&
      small.time === p.utc &&
      small.camera === p.camera &&
      small.counter === p.rmc
    )
      p.thumb = small.image
  }
  return newest
}

const safeArticle = (url) =>
  typeof url === 'string' &&
  /^https:\/\/science\.nasa\.gov\/[a-zA-Z0-9._/-]{2,420}$/.test(url) &&
  !url.includes('..')
function title(s) {
  return s
    .replace(/&(?:amp|quot|apos|#\d{1,6}|#x[a-fA-F0-9]{1,6});/g, (k) => {
      if (k[1] !== '#') return { '&amp;': '&', '&quot;': '"', '&apos;': "'" }[k]
      const code = k[2] === 'x' ? parseInt(k.slice(3), 16) : Number(k.slice(2, -1))
      return code <= 0x10ffff ? String.fromCodePoint(code) : ' '
    })
    .replace(/[^\p{L}\p{N} ,:;.!?%()'“”‘’"–—-]/gu, ' ')
    .replace(/ +/g, ' ')
    .trim()
    .slice(0, 180)
    .trim()
}

export function headlines(xml) {
  if (
    typeof xml !== 'string' ||
    xml.length > 2500000 ||
    /<!DOCTYPE|<!ENTITY/i.test(xml) ||
    !/<rss\b/i.test(xml)
  )
    return []
  const items = []
  for (const block of xml.split(/<item>/i).slice(1, 51)) {
    const end = block.indexOf('</item>')
    if (end < 0) continue
    const item = block.slice(0, end)
    const read = (tag) =>
      (item.split('<' + tag + '>')[1]?.split('</' + tag + '>')[0] ?? '')
        .trim()
        .replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, '$1')
        .trim()
    const name = title(read('title').slice(0, 600)),
      url = read('link'),
      date = Date.parse(read('pubDate'))
    if (!safeArticle(url) || !name || !Number.isFinite(date)) continue
    const published = new Date(date).toISOString()
    if (utc(published)) items.push({ title: name, url, published })
  }
  return items
}

// Reject extra keys, raw HTML, arbitrary URLs and invalid coordinates even in
// a previous, independently downloaded checkpoint. Check each new payload too.
function keys(record, names) {
  assert(record && typeof record === 'object' && !Array.isArray(record))
  assert.deepEqual(Object.keys(record).sort(), names.split(' ').sort())
}
const bounded = (v, l, h) => typeof v === 'number' && num(v, l, h) === v
const optional = (v, l, h) => v === null || bounded(v, l, h)
const timestamp = (t) => typeof t === 'string' && utc(t) === t
function validate(m, kind, data) {
  if (kind === 'position') {
    keys(data, 'sol rmc lat lon metres yaw')
    assert(Number.isInteger(data.sol) && integer(data.sol) === data.sol && validCounter(data.rmc))
    assert(
      Number.isFinite(data.lat) && Number.isFinite(data.lon) && location(m, data.lat, data.lon),
    )
    assert(optional(data.metres, 0, 1e7) && optional(data.yaw, -360, 360))
  } else if (kind === 'weather') {
    keys(data, 'sol day min max pressure')
    assert(Number.isInteger(data.sol) && integer(data.sol) === data.sol && day(data.day))
    assert(
      optional(data.min, -200, 100) &&
        optional(data.max, -200, 100) &&
        optional(data.pressure, 0.01, 2000),
    )
    assert(data.min !== null || data.max !== null || data.pressure !== null)
    if (data.min !== null && data.max !== null) assert(data.min <= data.max)
  } else {
    assert(Array.isArray(data) && data.length >= 1 && data.length <= 5)
    for (const p of data) {
      if (kind === 'discoveries') {
        keys(p, 'title url published')
        assert(
          p.title &&
            typeof p.title === 'string' &&
            title(p.title) === p.title &&
            safeArticle(p.url) &&
            timestamp(p.published),
        )
        continue
      }
      keys(p, 'id sol rmc camera utc image thumb source')
      assert(
        validId(p.id) &&
          Number.isInteger(p.sol) &&
          integer(p.sol) === p.sol &&
          timestamp(p.utc) &&
          cameraName(p.camera),
      )
      assert(p.rmc === null || validCounter(p.rmc))
      assert(file(m, p.sol, p.id, p.image))
      assert(
        p.thumb === null || file(m, p.sol, p.id, p.thumb) || file(m, p.sol, thumbId(p.id), p.thumb),
      )
      if (m === 'mars2020') assert(p.source === pageM20 + p.id)
      else
        assert(
          p.source === p.image ||
            (typeof p.source === 'string' &&
              p.source.startsWith(pageMSL) &&
              /^\d{1,9}$/.test(p.source.slice(pageMSL.length))),
        )
    }
  }
}

export function checkReport(report) {
  assert(Buffer.byteLength(JSON.stringify(report)) <= 65535)
  keys(report, 'version updated rovers discoveries')
  assert(report.version === 1 && timestamp(report.updated))
  keys(report.rovers, 'msl mars2020')
  function section(m, k, s) {
    keys(s, 'status checked acquired data')
    assert(s.checked === report.updated)
    if (s.status === 'unavailable') assert(s.acquired === null && s.data === null)
    else {
      assert(
        ['ok', 'retained'].includes(s.status) && timestamp(s.acquired) && s.acquired <= s.checked,
      )
      if (s.status === 'ok') assert(s.checked === s.acquired)
      validate(m, k, s.data)
    }
  }
  for (const m of missions) {
    keys(report.rovers[m], 'position weather photos')
    for (const k of kinds) section(m, k, report.rovers[m][k])
  }
  section(null, 'discoveries', report.discoveries)
}

function section(m, kind, old, data, checked) {
  try {
    validate(m, kind, data)
    if (old?.data) {
      const prev = old.data
      if (kind === 'position')
        assert(order(data, prev) >= 0 && order({ ...data, sol: prev.sol }, prev) >= 0)
      if (kind === 'weather') assert(data.sol >= prev.sol && data.day >= prev.day)
      if (kind === 'photos') assert(data[0].sol >= prev[0].sol && data[0].utc >= prev[0].utc)
      if (kind === 'discoveries') assert(data[0].published >= prev[0].published)
    }
    return { checked, acquired: checked, status: 'ok', data }
  } catch {
    return old?.data
      ? { checked, acquired: old.acquired, status: 'retained', data: old.data }
      : { checked, acquired: null, status: 'unavailable', data: null }
  }
}

export async function collect(previous, request = download, updated = new Date().toISOString()) {
  if (previous) {
    checkReport(previous)
    assert(previous.updated <= updated)
  }
  const rovers = {}
  const parsers = { position, weather: (_, o) => weather(o), photos }
  for (const m of missions) {
    rovers[m] = {}
    for (const kind of kinds) {
      let value
      try {
        value = parsers[kind](m, JSON.parse(await request(endpoint(m, kind))))
      } catch {}
      rovers[m][kind] = section(m, kind, previous?.rovers[m][kind], value, updated)
    }
  }
  const merged = new Map()
  for (const url of blogs) {
    try {
      for (const item of headlines(await request(url))) merged.set(item.url, item)
    } catch {}
  }
  // One feed can fail while the other advances. Keep known, still-recent
  // headlines in that case, with their original publication dates.
  if (merged.size && previous?.discoveries.data) {
    for (const item of previous.discoveries.data) {
      if (!merged.has(item.url)) merged.set(item.url, item)
    }
  }
  const articles = [...merged.values()]
    .sort((a, b) => b.published.localeCompare(a.published))
    .slice(0, 5)
  const report = {
    version: 1,
    updated,
    rovers,
    discoveries: section(null, 'discoveries', previous?.discoveries, articles, updated),
  }
  checkReport(report)
  return report
}

async function main(dir) {
  let old
  try {
    old = JSON.parse(await readFile(join(dir, 'previous.json'), 'utf8'))
    checkReport(old)
  } catch (e) {
    if (e.code !== 'ENOENT') throw e
  }
  const report = await collect(old)
  const fields = [
    ...Object.values(report.rovers).flatMap((v) => Object.values(v)),
    report.discoveries,
  ]
  const fresh = fields.filter((s) => s.status === 'ok').length
  if (!fresh && !old) throw Error()
  await writeFile(join(dir, 'latest.json'), JSON.stringify(report) + '\n', { flag: 'wx' })
  console.log(
    '::notice title=Mars observations::' +
      fresh +
      ' of 7 sections refreshed, ' +
      fields.filter((s) => s.status === 'retained').length +
      ' previous readings retained',
  )
  if (fresh < 7)
    console.log('::warning title=Mars observations::One or more NASA sections unavailable or older')
}

if (import.meta.main) {
  if (process.argv[2] === '--test') await tests()
  else if (process.argv[2] === '--collect' && process.argv[3]) {
    try {
      await main(process.argv[3])
    } catch {
      console.log(
        '::error title=Mars observations::No viable first observation, invalid prior data or output failure',
      )
      process.exitCode = 1
    }
  } else process.exitCode = 2
}

async function tests() {
  const stamp = '2027-01-02T12:00:00.000Z'
  const fixtures = new Map()
  const point = (m, drive) => ({
    type: 'Feature',
    properties: { sol: 101, RMC: '45_' + drive, final: 'y', site: 45, drive },
    geometry: { type: 'Point', coordinates: m === 'msl' ? [137.4, -4.8] : [77.2, 18.4] },
  })
  for (const m of missions) {
    fixtures.set(
      endpoint(m, 'position'),
      JSON.stringify({ type: 'FeatureCollection', features: [point(m, 10), point(m, 9)] }),
    )
    fixtures.set(
      endpoint(m, 'weather'),
      JSON.stringify({
        soles: [
          {
            sol: '100',
            min_temp: '--',
            max_temp: '-20',
            pressure: 790,
            terrestrial_date: '2027-01-01',
          },
        ],
      }),
    )
    const rows = Array.from({ length: 7 }, (_, i) => {
      const id = 'PRODUCT_EDR_F' + i,
        base = roots[m] + 'x/sol/00101/' + id
      const both = { imageid: id, sol: 101, site: 45, drive: 10 }
      return m === 'msl'
        ? { ...both, url: base + '.JPG', date_taken: stamp, instrument: 'NAV_LEFT_B' }
        : {
            ...both,
            image_files: { full_res: base + '02.png', small: base + '02_320.jpg' },
            camera: { instrument: 'SKYCAM' },
            date_taken_utc: stamp,
          }
    })
    if (m === 'msl')
      rows.push({
        ...rows[0],
        sample_type: 'thumbnail',
        imageid: 'PRODUCT_EDR_T0',
        url: rows[0].url.replace('_F0', '_T0'),
      })
    fixtures.set(
      endpoint(m, 'photos'),
      JSON.stringify(m === 'msl' ? { items: rows } : { images: rows }),
    )
  }
  const xml =
    '<rss><channel>' +
    Array.from(
      { length: 7 },
      (_, i) =>
        '<item><title><![CDATA[Test ' +
        i +
        ']]></title><link>https://science.nasa.gov/blogs/mars/test' +
        i +
        '/</link><pubDate>Fri, 01 Jan 2027 10:00:00 GMT</pubDate></item>',
    ).join('') +
    '</channel></rss>'
  for (const blog of blogs) fixtures.set(blog, xml)
  const read = async (url) => fixtures.get(url)
  const fresh = await collect(null, read, stamp)
  for (const m of missions) {
    const r = fresh.rovers[m]
    assert.equal(r.position.data.rmc, '45_10')
    assert.equal(r.weather.data.min, null)
    assert.equal(r.photos.data.length, 5)
    assert(r.photos.data[0].thumb)
  }
  assert.equal(fresh.discoveries.data.length, 5)
  assert.deepEqual(headlines('<!DOCTYPE rss>' + xml), [])
  assert.deepEqual(
    headlines(xml.replaceAll('science.nasa.gov', 'science.nasa.gov.example.org')),
    [],
  )
  const damaged = structuredClone(fresh)
  damaged.rovers.msl.photos.data[0].image = 'https://example.org/image.jpg'
  assert.throws(() => checkReport(damaged))
  assert.throws(() => checkReport({ ...fresh, other: true }))
  const failure = async () => {
    throw Error()
  }
  const later = '2027-01-02T18:00:00.000Z'
  assert.equal((await collect(null, failure, later)).rovers.msl.weather.status, 'unavailable')
  const held = await collect(fresh, failure, later)
  assert.equal(held.discoveries.status, 'retained')
  assert.deepEqual(held.rovers.mars2020.photos, {
    ...fresh.rovers.mars2020.photos,
    status: 'retained',
    checked: later,
  })
  fixtures.set(
    endpoint('msl', 'position'),
    JSON.stringify({ type: 'FeatureCollection', features: [point('msl', 1)] }),
  )
  assert.equal((await collect(fresh, read, later)).rovers.msl.position.status, 'retained')
  console.log('Signal feed checks passed')
}
