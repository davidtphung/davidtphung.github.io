// One mode picker across the two Vite roots. Mount the modal on demand.
;(()=>{
 const base=new URL('../',document.currentScript.src)
 const file=document.querySelector('meta[name="moon-entry"]')?'gps.html':location.pathname.split('/').pop()||'index.html'
 const isMission=/\/mission\/(?:index\.html)?$/.test(location.pathname)
 document.body.dataset.atlasPage=isMission?'mission':file
 const sheet=document.createElement('style')
 sheet.dataset.atlasTheme=''
 sheet.textContent=`/* One bounded utility group, anchored inside the page chrome. It never floats over the viewer. */
:root{--atlas-accent:#9cd9ff;--atlas-sheet:#10161e;--atlas-muted:#b7c5d5;--atlas-type:-apple-system,BlinkMacSystemFont,Inter,"Segoe UI",sans-serif}
[data-atlas-shell]{--atlas-tool:42px;--atlas-tool-bg:transparent;--atlas-tool-line:transparent}
[data-atlas-shell] #atlas-navigation,[data-atlas-shell] #atlas-score{display:inline-flex;flex:none;pointer-events:auto;min-width:0;min-height:0}
.atlas-utilities{display:inline-flex;flex:0 0 auto;align-items:center;gap:1px;padding:1px;border:1px solid #ffffff21;border-radius:25px;background:#161c25ed;box-shadow:0 3px 14px #0002;line-height:1;pointer-events:auto;position:relative;isolation:isolate}
.atlas-utilities:has(#atlas-score)::after{content:"";position:absolute;width:1px;height:16px;background:#ffffff29;left:50%;top:50%;transform:translateY(-50%);pointer-events:none}
[data-atlas-shell] :where(a,button,select,input,summary):focus-visible{outline:2px solid var(--atlas-accent);outline-offset:1px}
header[data-atlas-shell]:is(.atlas-header,.bar){font-family:var(--atlas-type);letter-spacing:-.015em;gap:12px;padding-inline:clamp(16px,2.15vw,40px);border-bottom:1px solid #ffffff1f;background:#090d13;color:#f7f9ff;position:relative}
header[data-atlas-shell]:is(.atlas-header,.bar) .home{font-family:var(--atlas-type);font-weight:660;letter-spacing:-.03em}
header[data-atlas-shell] :is(.mast,.home,.utility,.cluster){min-width:0}
header[data-atlas-shell].atlas-header:not(.walk-mast)>.mast{margin-right:auto}
header[data-atlas-shell].atlas-header:not(.walk-mast)>nav{background:#151b24;border:1px solid #ffffff1f;border-radius:28px;padding:3px;gap:2px}
header[data-atlas-shell].atlas-header:not(.walk-mast)>nav a{border-radius:23px;min-height:38px;font-family:inherit;font-weight:580}
header[data-atlas-shell].atlas-header:not(.walk-mast)>nav a[aria-current]{background:var(--atlas-accent);color:#07111a}
header[data-atlas-shell].atlas-header>.link{border-radius:24px;font-family:inherit;font-size:14px;display:inline-flex;min-height:44px;align-items:center;text-decoration:none;color:#cceaff;background:#ffffff08;border:1px solid #ffffff21}
header[data-atlas-shell].atlas-header>.link:hover{background:#ffffff17}
header[data-atlas-shell].bar .utility{display:flex;align-items:center;gap:9px}
header[data-atlas-shell].bar nav a[aria-current]{color:#acdeff;background:#92d5ff17;border-radius:22px}
header[data-atlas-shell].bar nav{min-width:0}
header[data-atlas-shell]:is(.bar,.atlas-header) a.maker b{color:#e8f0fb}
header[data-atlas-shell] .studio,header[data-atlas-shell] strong.studio{color:var(--atlas-accent);font-family:var(--atlas-type);letter-spacing:.09em}
header[data-atlas-shell] .tools [data-score-slot],header[data-atlas-shell] [data-modes]{flex-shrink:0}
body[data-atlas-page="index.html"]>header .brand{font-family:var(--atlas-type);font-size:18px;font-weight:520;letter-spacing:-.03em}
body[data-atlas-page="index.html"]>header .brand b{font-weight:740}
body[data-atlas-page="index.html"]>header .brand small{margin-top:5px}
body[data-atlas-page="index.html"]>header .brand img{height:auto}
body[data-atlas-page="index.html"]>header #journey{background:var(--atlas-accent);color:#071420}
body[data-atlas-page="index.html"] :is(#quick,header nav,#researchTools){border-color:#ffffff24;background:#121820e8}
body[data-atlas-page="index.html"] #quick button:hover{background:#ffffff14}
body[data-atlas-page="index.html"] #quick #gps{color:#08141f;background:#9cd9ff;font-weight:640}
body[data-atlas-page="index.html"] #quick #menuAll{color:#c4d2e3}
body[data-atlas-page="index.html"] :is(#time,#phase,#day){font-variant-numeric:tabular-nums}
body[data-atlas-page="index.html"] #play{background:#9cd9ff;color:#071420}
body[data-atlas-page="index.html"] #journey:hover,body[data-atlas-page="index.html"] #quick #gps:hover{background:#c2e7ff}
body[data-atlas-page="worlds.html"] #hud header[data-atlas-shell]{pointer-events:auto;gap:8px}
body[data-atlas-page="worlds.html"] #hud header .atlas-utilities{--atlas-tool:41px}
body[data-atlas-page="worlds.html"] #hud.walk header #walkCredit{margin-right:auto}
body[data-atlas-page="mission"] #bar .end{flex-shrink:0;pointer-events:auto}
body[data-atlas-page="mission"] #bar .atlas-utilities{background:#181d26de}
body[data-atlas-page="maps.html"] header .brand{margin-left:auto}
body[data-atlas-page="maps.html"] header .atlas-utilities{margin-left:5px}
body[data-atlas-page="gps.html"] #mix{background:linear-gradient(155deg,#191f29,#10151c 46%);border:1px solid #ffffff26;border-radius:26px;width:min(420px,calc(100vw - 24px));padding:0 16px 14px;max-height:calc(100dvh - 30px);box-shadow:0 24px 84px #0008;font-family:var(--atlas-type);overscroll-behavior:contain}
body[data-atlas-page="gps.html"] #mix .mixHead{padding-block:14px 10px;background:#191f29;z-index:2}
#mix .mixHead h2{font-size:23px;letter-spacing:-.035em}#mix .mixHead small{color:var(--atlas-accent);display:block;font:650 10px/1.6 ui-monospace,monospace;letter-spacing:.115em}
#mix #tuner{background:none;border:0;padding:6px 0}
#mix .recordArt{border-radius:17px;background-position:center;background-size:cover}
#mix .recordArt::before,#mix .recordArt::after{display:none}
#mix #mixPlay{color:#071320;background:var(--atlas-accent);height:52px;width:52px}
#mix #mixPlay svg{width:21px;height:21px}
#mix .mixTabs{background:#080d14c2;border:1px solid #ffffff0d;border-radius:18px;padding:3px}
#mix .mixTabs button{min-height:42px;border-radius:14px}
#mix .mixTabs button[aria-pressed=true]{background:#334356;color:#fff}
#mix #mixQueue button[aria-current=true]{color:var(--atlas-accent);background:#87c6ff1c}
#mix #mixProgress{accent-color:var(--atlas-accent)}
#mix #mixResume{display:flex;margin:5px auto;color:var(--atlas-accent);font-size:13px;min-height:36px;border-radius:22px;padding-inline:14px;background:#ffffff0b}
#mix #mixResume[hidden]{display:none}
#mix #mixNotes{color:#bac8d9;font:13px/1.5 var(--atlas-type)}
#mix #mixNotes a{color:var(--atlas-accent)}
#mix [data-score-downloads]{border-top:1px solid #ffffff24}
.atlasDownloads summary{font:550 14px/1.3 var(--atlas-type)}
[data-restart-track]{border:1px solid #ffffff1f;border-radius:16px!important;min-height:44px;align-items:center;justify-content:center;cursor:pointer;color:var(--atlas-accent)!important;font:570 14px/1.2 var(--atlas-type)!important;width:100%!important;height:auto!important;padding:10px 12px!important;background:#9cd9ff17!important;margin-bottom:8px}
@media(max-width:1120px){
 header[data-atlas-shell].bar .utility .maker span{display:none}
 header[data-atlas-shell].bar .utility .maker{font-size:12px}
 header[data-atlas-shell].atlas-header:not(.walk-mast)>nav{position:static;transform:none}
 header[data-atlas-shell].atlas-header:not(.walk-mast)>nav a{min-width:78px;padding-inline:8px;font-size:14px}
 header[data-atlas-shell].atlas-header:not(.walk-mast)>.link{padding-inline:12px}
 body[data-atlas-page="mission"] #bar #atlasHome{display:none}
}
@media(max-width:930px){
 header[data-atlas-shell].bar nav:not(:has(#orionLab)){display:none}
 header[data-atlas-shell]:is(.bar,.atlas-header){gap:7px;padding-inline:12px}
 header[data-atlas-shell].atlas-header:not(.walk-mast)>nav a{min-width:56px;font-size:13px}
 header[data-atlas-shell].atlas-header:not(.walk-mast)>.link{min-height:42px;font-size:13px;padding-inline:8px}
 header[data-atlas-shell].atlas-header:not(.walk-mast)>.mast{min-width:max-content}
 body[data-atlas-page="mission"] #bar .cluster{gap:4px}
 body[data-atlas-page="mission"] #bar .mission-credit{display:none}
 body[data-atlas-page="maps.html"] header .brand{font-size:0}
 body[data-atlas-page="maps.html"] header .brand b{font-size:11px}
}
@media(max-width:710px){
 header[data-atlas-shell]:is(.bar,.atlas-header){padding-inline:10px;gap:6px;--atlas-tool:40px}
 header[data-atlas-shell].bar .utility{margin-left:auto;gap:6px}
 header[data-atlas-shell].atlas-header:not(.walk-mast)>nav~.link{display:none}
 header[data-atlas-shell].atlas-header:not(.walk-mast)>nav{margin-inline:auto}
 header[data-atlas-shell].atlas-header:not(.walk-mast)>.mast{margin-right:0}
 body[data-atlas-page="mission"] #bar .mission-credit{display:grid}
 body[data-atlas-page="mission"] #bar .cluster{gap:5px}
 body[data-atlas-page="mission"] #bar{left:max(7px,env(safe-area-inset-left));right:max(7px,env(safe-area-inset-right));gap:5px}
 body[data-atlas-page="descent.html"] header .tools .credit{display:none}
 body[data-atlas-page="worlds.html"] #hud header[data-atlas-shell]{gap:5px;left:10px;right:10px}
 body[data-atlas-page="worlds.html"] #hud header .atlas-utilities{--atlas-tool:39px}
 body[data-atlas-page="worlds.html"] #hud header #mission{min-width:0;max-width:106px;flex:1 1 92px}
 body[data-atlas-page="worlds.html"] #hud header #brand img{width:28px}
 body[data-atlas-page="worlds.html"] #hud header #walkCredit .studio{font-size:9px;letter-spacing:.03em}
 body[data-atlas-page="worlds.html"] #hud header #walkCredit .maker b{font-size:11px}
 header[data-atlas-shell].walk-mast .atlas-utilities{grid-column:-2/-1;grid-row:1}
}
@media(max-width:500px){
 header[data-atlas-shell].atlas-header:not(.walk-mast) .mast{padding:0}
 header[data-atlas-shell].atlas-header:not(.walk-mast) .mast .home img{display:none}
 header[data-atlas-shell].atlas-header:not(.walk-mast) .mast .home .studio{letter-spacing:.055em;font-size:9px}
 header[data-atlas-shell].atlas-header:not(.walk-mast) .mast a.maker b{font-size:11.5px}
 header[data-atlas-shell].atlas-header:not(.walk-mast)>nav a{min-width:50px;white-space:nowrap;font-size:12.5px;padding:0 9px}
 header[data-atlas-shell].bar .utility .maker{display:none}
 body[data-atlas-page="mission"] #bar .mission-credit{display:none}
 body[data-atlas-page="mission"] #bar #mbtn{min-width:0;max-width:calc(100vw - 203px);overflow:hidden}
 body[data-atlas-page="mission"] #bar #mname{text-overflow:ellipsis;overflow:hidden;white-space:nowrap}
 body[data-atlas-page="descent.html"] header[data-atlas-shell] .tools{gap:3px}
 body[data-atlas-page="descent.html"] header[data-atlas-shell] .atlas-utilities{--atlas-tool:38px}
}
@media(max-width:478px){
 body[data-atlas-page="earth.html"] header[data-atlas-shell].bar{padding-inline:6px;gap:4px;--atlas-tool:37px}
 body[data-atlas-page="earth.html"] header[data-atlas-shell].bar .utility{gap:4px}
}
@media(max-width:375px){
 header[data-atlas-shell].atlas-header:not(.walk-mast){gap:3px;padding-inline:6px}
 header[data-atlas-shell].atlas-header:not(.walk-mast)>nav a{min-width:4em;padding:0 5px;font-size:12px}
 header[data-atlas-shell].atlas-header:not(.walk-mast) .mast a.maker b{font-size:10px}
 header[data-atlas-shell].atlas-header:not(.walk-mast) .mast .studio{font-size:8px!important}
 body[data-atlas-page="worlds.html"] #hud header[data-atlas-shell]{gap:4px;left:6px;right:6px}
 body[data-atlas-page="worlds.html"] #hud header #walkCredit{display:none}
 body[data-atlas-page="index.html"]>header .brand{font-size:15px}
}
/* Keep independent credits and buttons operable without covering each other. */
@media(max-height:540px) and (orientation:landscape){
 body[data-atlas-page="index.html"]>header .brand small{display:block}
 body[data-atlas-page="index.html"] .legend{display:flex;left:auto;right:1.75vw;bottom:2px}
 body[data-atlas-page="index.html"] .legend a.by{display:flex;min-height:32px;font-size:11px;margin:0}
}
@media(max-width:930px){
 body[data-atlas-page="mission"] #bar .mission-credit{display:flex;flex:none}
 body[data-atlas-page="mission"] #bar #mbtn{max-width:126px;min-width:0;gap:5px;padding-inline:7px}
 body[data-atlas-page="mission"] #bar #mname{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
}
@media(max-width:859px) and (min-width:600px) and (max-height:520px){
 body[data-atlas-page="mission"] #opts{left:calc(var(--sl) + 249px);right:calc(var(--sr) + 205px);max-width:calc(100vw - 454px - var(--sl) - var(--sr))}
}
@media(max-width:500px){
 body[data-atlas-page="mission"] #bar{gap:4px;--atlas-tool:36px}
 body[data-atlas-page="mission"] #bar .cluster{gap:3px}
 body[data-atlas-page="mission"] #bar #sbtn,body[data-atlas-page="mission"] #bar #shbtn{width:38px}
 body[data-atlas-page="mission"] #bar #mbtn .acc{display:none}
 body[data-atlas-page="mission"] #bar .mission-credit{padding-inline:2px}
 body[data-atlas-page="mission"] #bar .mission-credit .studio{font-size:8.8px;letter-spacing:.2px}
 body:is([data-atlas-page="flights.html"],[data-atlas-page="observations.html"],[data-atlas-page="works.html"]) header.bar{--atlas-tool:36px;gap:4px;padding-inline:7px}
 body:is([data-atlas-page="flights.html"],[data-atlas-page="observations.html"],[data-atlas-page="works.html"]) header.bar .utility{gap:4px}
 body:is([data-atlas-page="flights.html"],[data-atlas-page="observations.html"],[data-atlas-page="works.html"]) header.bar .utility .maker{display:inline-flex;font-size:11px}
}
@media(max-width:375px){
 body[data-atlas-page="mission"] #bar{--atlas-tool:33px}
 body[data-atlas-page="mission"] #bar #sbtn,body[data-atlas-page="mission"] #bar #shbtn{width:34px}
 body[data-atlas-page="mission"] #bar #mbtn{padding-inline:3px}
 body[data-atlas-page="mission"] #bar #mbtn svg{display:none}
 body[data-atlas-page="mission"] #bar #mname{font-size:14px}
 body[data-atlas-page="worlds.html"] #hud header #walkCredit{display:grid;flex:none}
 body[data-atlas-page="worlds.html"] #hud header #mission{font-size:12px;padding-inline:3px}
 body:is([data-atlas-page="flights.html"],[data-atlas-page="observations.html"],[data-atlas-page="works.html"]) header.bar .home img{display:none}
 body:is([data-atlas-page="flights.html"],[data-atlas-page="observations.html"],[data-atlas-page="works.html"]) header.bar .home .studio{font-size:9px;letter-spacing:.5px}
}
@media(max-width:710px){
 body[data-atlas-page="descent.html"] header .tools .credit{display:block}
}
@media(max-width:440px){
 body[data-atlas-page="descent.html"] header{display:grid;grid-template-columns:1fr auto auto auto;gap:0 4px}
 body[data-atlas-page="descent.html"] header .identity{font-size:0;grid-area:1/1;min-height:24px;justify-self:start}
 body[data-atlas-page="descent.html"] header .identity strong{font-size:10px;margin:0}
 body[data-atlas-page="descent.html"] header .identity img{display:none}
 body[data-atlas-page="descent.html"] header[data-atlas-shell] .tools{display:contents}
 body[data-atlas-page="descent.html"] header .tools .credit{font-size:0;grid-area:2/1;text-align:left;margin:0}
 body[data-atlas-page="descent.html"] header .tools .credit a{display:inline-flex;align-items:center;min-height:24px;font-size:12px}
 body[data-atlas-page="descent.html"] header .tools :is(button,.atlas-utilities){grid-row:1/3}
}
@media(prefers-reduced-motion:reduce){.atlas-utilities *{transition:none!important}}
`
 document.head.append(sheet)
 const host=document.createElement('div')
 host.id='atlas-navigation'
 document.body.append(host)
 const root=host.attachShadow({mode:'open'})
 const svg='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">'+[3,14].map(x=>[3,14].map(y=>'<rect x="'+x+'" y="'+y+'" width="7" height="7" rx="2"/>').join('')).join('')+'</svg>'
 const landings=[11,12,14,15,16,17]
 const places=['Tranquility Base','Ocean of Storms','Fra Mauro','Hadley–Apennine','Descartes','Taurus–Littrow']
 const scenes=['seismic','surveyor','turtle','green','sneak','station2','shorty']
 const names=['Seismometer','Surveyor III','Turtle Rock','Green boulder','Shadow sample rock','Boulder 1','Shorty trench']
 const symbols={
  gps:'M20 4 4 10l7 3 3 7Z',drive:'M2 15v-4h13l2-5h3M5 11l2-5h5l2 5m1 1h5l2 3v1H2m6 1a3 3 0 1 1-6 0 3 3 0 0 1 6 0m13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  pin:'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0m-4 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  fly:'m7 13 5 4c7-4 9-9 9-14-6 0-11 3-14 10Zm3-5H6l-4 5h5m9 1v5l-5 3 1-5M7 17l-4 4M16 8h-1v1h1z',
  orbit:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M7 10c-14 13 3 7 11 0 5-5 4-6-1-5',
  layers:'M2 7l10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5',
  moon:'M20.8 14.8a9.2 9.2 0 0 1-11.6-11.6 9.2 9.2 0 1 0 11.6 11.6Z',
  panorama:'M2 5q10 4 20 0v14q-10-4-20 0Zm0 11 6-6 4 4 4-3 6 5',
  film:'M3 4h18v16H3zm4 0v16M17 4v16M3 9h4m10 0h4M3 15h4m10 0h4',
  tools:'M3 7h3m5 0h10M3 17h10m5 0h3M6 4h5v6H6zm7 10h5v6h-5z',
  walk:'M15 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0M5 13l2-4 5-2 4 5 4 1m-8-6-2 7 5 3v5m-5-8-2 5-4 2',
  photo:'M3 7h5l2-3h4l2 3h5v13H3zm13 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  chart:'M3 20h18L15 7l-3 6-4-4zm2-16h3',
  book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14',
  map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zm6-3v15m6-12v15',
  radio:'M9 15a5 5 0 0 1 0-7m6 0a5 5 0 0 1 0 7M6 18a9 9 0 0 1 0-13m12 0a9 9 0 0 1 0 13m-9 3 3-10 3 10',
  save:'M12 3v13m-5-5 5 5 5-5M3 16v5h18v-5',
  glass:'M17 10A7 7 0 1 1 3 10a7 7 0 1 1 14 0m-2 5 6 6',next:'m10 6 6 6-6 6',here:'m5 12 5 5 9-10',close:'m6 6 12 12M6 18 18 6'
 }
 const icon=id=>`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" aria-hidden="true"><path d="${symbols[id]}"/></svg>`
 const key='atlas-landing'
 let saved
 try{saved=Number(localStorage.getItem(key))}catch{}
 function remember(m){
  if(!landings.includes(m))return
  saved=m
  try{localStorage.setItem(key,m)}catch{}
 }
 const initial=new URLSearchParams(location.search)
 remember(Number(initial.get('m')||initial.get('site')))
 const rememberRoute=()=>{
  const hash=location.hash.slice(1),match=hash.match(/^(?:a|m=)(11|12|14|15|16|17)(?:\?|&|$)/)||hash.match(/[?&]m=a?(11|12|14|15|16|17)(?:&|$)/)
  if(match)remember(+match[1])
 }
 rememberRoute()
 window.addEventListener('hashchange',rememberRoute)
 window.addEventListener('atlas-landing',e=>remember(Number(e.detail)))
 document.addEventListener('change',e=>{
  if(e.target.matches('select#mission,select#site'))remember(Number(e.target.value))
 })
 function show(){
  const modal=root.querySelector('dialog')
  if(modal?.open){modal.close();return}
  document.querySelector('dialog[open]')?.close()
  document.querySelector('[popover]:popover-open')?.hidePopover()
  modal?.remove()
  const num=Number(document.querySelector('#mission,#site')?.value)
  let m=landings.includes(saved)?saved:landings.includes(num)?num:11
  const last=root.activeElement||document.activeElement
  const box=document.createElement('dialog')
  box.setAttribute('aria-labelledby','nav-label')
  const tabs=['Explore','On the Moon','Research']
  box.innerHTML=`<header><a href="${base}"><img width="42" height="42" alt="" src="${base}mark.svg"><div><small>NLT143 RESEARCH</small><h2 id="nav-label">Apollo Atlas</h2></div></a><button aria-label="Close modes" id="nav-close">${icon('close')}</button></header>
   <div class="search">${icon('glass')}<input type="search" aria-label="Search all modes" placeholder="Search all modes" enterkeyhint="go"></div>
   <div class="switch">${tabs.map((title,i)=>`<button data-group="${i}">${title}</button>`).join('')}</div>
   <div id="choices"></div><footer><a href="${base}">Home</a><a href="https://x.com/davidtphung">Built by <b>@davidtphung</b></a></footer>`
  root.append(box)
  const menu=box.querySelector('#choices'),search=box.querySelector('input')
  const current=()=>{
   const params=new URLSearchParams(location.search)
   if(isMission)return ({flight:'3D mission',moon:'Lunar orbit',sites:'Landing sites',library:'Mission library',systems:'Systems web'})[location.hash.slice(2).split('?')[0]||'flight']
   if(file==='index.html')return ({layers:'Map layers',origins:'Moon origins',phase:'Moon now',orbit:'LRO orbit',field:'Site map',panorama:'Panoramas',findEvidence:'Search evidence',structure:'Archive',advanced:'Tools'})[params.get('explore')]
   if(file==='profiles.html')return location.hash.startsWith('#art')?'Artemis profiles':location.hash.includes('program=1')?'Apollo program':location.hash.startsWith('#a13')?'Apollo 13':'Flight paths'
   if(file==='tv.html')return 'Track Challenger'
   if(file==='photos.html'){
    const view=new URLSearchParams(location.hash.slice(1))
    return view.has('offline')?'Offline originals':({history:'Mission history',captions:'NASA captions'})[view.get('type')]||'Photographs'
   }
   if(file==='evidence.html')return ({radio:'Mission radio',film:'Mission footage'})[params.get('tab')]||''
   if(file==='maps.html')return ({earth:'Earth',galaxy:'Galaxy',brain:'Brain'})[params.get('view')||'earth']
   if(file==='gps.html')return params.has('missions')||document.querySelector('#missionPanel:not([hidden])')?'Missions':'Moon GPS'
   if(file==='worlds.html')return ({ladder:'Climb into Eagle',cabin:'Inside Eagle'})[params.get('board')]||(location.hash==='#rover'?'Drive the rover':'Explore the landing site')
   if(file==='ground.html')return names[scenes.indexOf(params.get('scene'))]||'Surface walk'
  }
  const page=current()
  if(file==='index.html'&&!page)box.querySelector('footer a').setAttribute('aria-current','page')
  const link=([title,subtitle,path,id,color])=>{
   const here=page!==undefined?page===title:path.split(/[?#]/)[0]===file
   return `<a href="${base+path}" ${here?'aria-current="page"':''} style="--key:${color||'#85c8ff'}"><i>${icon(id)}</i><div>${title}<span>${subtitle}</span></div>${icon(here?'here':'next')}</a>`
  }
  let active=0
  function render(){
   const q=search.value.toLowerCase().trim()
   for(const x of box.querySelectorAll('[data-group]'))x.setAttribute('aria-pressed',!q&&x.dataset.group==active)
   const site=places[landings.indexOf(m)],drive=m>=15?m:15
   const lunar='#64e6bc',gold='#ffbe78',lilac='#caacff'
   const driveLink=['Lunar drive','Apollo '+m+' · '+site,'rover.html?site='+m,'drive',gold]
   const walkLink=['Surface walk','Walk the route · Apollo '+m+' · '+site,'ground.html?m='+m,'walk',lunar]
   const groups=[[
    ['Moon GPS','Plan a route between landing sites','gps.html','gps'],
    ['Map layers','Terrain, landmarks and film outlines','./?explore=layers','layers',lunar],
    ['Moon now','Live phase, sunlight and distance','./?explore=phase','moon',gold],
    ['Missions','Landers, reflectors and future missions','gps.html?missions=1','pin',gold],
    driveLink,walkLink,
    ['Fly Apollo 11','From liftoff to touchdown · 14 chapters','flight11.html','fly'],
    ['Flight paths','Apollo mission timelines','profiles.html','orbit'],
    ['3D mission','Follow the spacecraft from launch','mission/#/flight?m=a'+m+'&t=0','fly',gold],
    ['Apollo 13','Launch, accident and safe return','profiles.html#a13?elapsed=0&pad=1','fly',gold],
    ['Artemis profiles','Orion trajectories and mission plans','profiles.html#art1','orbit',gold],
    ['Apollo program','History, Florida launch pads and crew','profiles.html#a11?elapsed=0&program=1','book',lilac],
    ['LRO orbit','Replay a Lunar Reconnaissance Orbiter pass','./?explore=orbit&track=lro','orbit'],
    ['Moon origins','Formation and cultural stories','./?explore=origins','chart',lunar],
    ['Earth','Apollo facilities and transport routes','maps.html?view=earth','layers',lunar],
    ['Galaxy','Stars in the solar neighborhood','maps.html?view=galaxy','orbit',lilac],
    ['Brain','Explore anatomy in 3D','maps.html?view=brain','chart',gold]
   ],[
    ['Landing sites','Apollo '+m+' · Surface landmarks','mission/#/sites?m=a'+m,'pin',gold],
    ['Lunar orbit','Apollo '+m+' · Explore the Moon','mission/#/moon?m=a'+m+'&t=0','moon'],
    ['Site map','Apollo '+m+' · Crew tracks and stations','./?explore=field&m='+m,'map',lunar],
    ['Panoramas','Apollo '+m+' · Browse photo stations','./?explore=panorama&m='+m,'panorama',lilac],
    walkLink,driveLink,
    ['Track Challenger','Apollo 17 · Aim the lunar TV camera','tv.html','panorama',gold],
    ['Explore the landing site','Suit, lander and photography','worlds.html?m='+m,'chart',lunar],
    ['Drive the rover','Apollo '+drive+' · '+places[landings.indexOf(drive)],'worlds.html?m='+drive+'#rover','drive',gold],
    ['Climb into Eagle','Apollo 11 · Ladder and hatch','worlds.html?m=11&board=ladder','fly'],
    ['Inside Eagle','Apollo 11 · Crew station','worlds.html?m=11&board=cabin','orbit'],
    ...scenes.flatMap((s,j)=>{
     const n=landings[j]||17
     return q||n===m?[[names[j],'Photo reconstruction · Apollo '+n,'ground.html?m='+n+'&scene='+s,'photo',lilac]]:[]
    })
   ],[
    ['Moon Archive','Imagery, 3D models and datasets','research.html','layers',lunar],
    ['Search evidence','Look up records across missions','./?explore=findEvidence','glass',lunar],
    ['Archive','Browse by record type and source','./?explore=structure','layers'],
    ['Photographs','14,177 archive scans','photos.html#scans=1','photo',lilac],
    ['Mission history','Crew, training and recovery photographs','photos.html#type=history','photo',gold],
    ['NASA captions','41 catalog entries with source links','photos.html#type=captions','book',lilac],
    ['Mission footage','Film and television archive links','evidence.html?tab=film','film',lilac],
    ['Mission radio','Recordings and source notes','evidence.html?tab=radio','radio',lunar],
    ['Mission library','Browse by mission','mission/#/library?m=a'+m,'book'],
    ['Reading room','Reports, transcripts and designs','documents.html','book',lilac],
    ['Observations','Crew accounts and photographic evidence','observations.html','glass',lilac],
    ['Systems web','Spacecraft and components','mission/#/systems','orbit'],
    ['Supply chain','Saturn V and contractors','works.html#map','map',gold],
    ['Offline originals','Save full-resolution photo scans','photos.html#scans=1&offline=1','save',lunar],
    ['Samples','Rocks and the lunar sample inventory','rocks.html','chart',gold],
    ['Lunar science','Seismometers and arrival times','science.html','chart',lunar],
    ['Film catalog','Browse rolls, magazines and frames','film.html','film'],
    ['Flight archive','Flight records and trajectories','flights.html','orbit'],
    ['Offline library','Save missions, panoramas and the score','offline.html','save',lunar],
    ['Tools','Advanced views and analysis','./?explore=advanced','tools']
   ]]
   if(!q&&active===0){
    const priority=['Moon GPS','Fly Apollo 11','Flight paths','3D mission','Surface walk','Lunar drive','Map layers','Moon now','Missions','Artemis profiles']
    const rank=t=>priority.includes(t[0])?priority.indexOf(t[0]):priority.length
    groups[0].sort((a,b)=>rank(a)-rank(b))
   }
   const rows=q?[...new Set(groups.flat())].filter(r=>q.split(/\s+/).every(word=>(r[0]+' '+r[1]+' '+r[2]).toLowerCase().includes(word))):groups[active]
   menu.innerHTML=(active===1&&!q?`<label>Landing site<select>${landings.map((n,j)=>`<option value="${n}" ${m===n?'selected':''}>${n} · ${places[j]}</option>`).join('')}</select></label>`:'')+(rows.map(link).join('')||'<p role="status">No matches. Try “drive” or “radio”.</p>')
   menu.scrollTop=0
   const select=menu.querySelector('select')
   if(select)select.onchange=()=>{m=Number(select.value);remember(m);render();menu.querySelector('select').focus()}
  }
  search.oninput=render
  box.onkeydown=e=>{
   if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search.select()}
   if(e.target===search&&e.key==='Enter')menu.querySelector('a')?.click()
   if(e.target===search&&e.key==='Escape'&&search.value){e.preventDefault();search.value='';render()}
   if((e.target===search||menu.contains(e.target))&&e.target.tagName!=='SELECT'&&['ArrowUp','ArrowDown'].includes(e.key)){
    e.preventDefault()
    const links=[search,...menu.querySelectorAll('a')]
    links[(links.indexOf(e.target)+(e.key==='ArrowDown'?1:-1)+links.length)%links.length].focus()
   }
  }
  for(const el of box.querySelectorAll('[data-group]'))el.onclick=()=>{active=+el.dataset.group;search.value='';render()}
  box.querySelector('#nav-close').onclick=()=>box.close()
  box.onclick=e=>{if(e.target===box&&(e.offsetX<0||e.offsetX>box.offsetWidth||e.offsetY<0||e.offsetY>box.offsetHeight))box.close()}
  box.onclose=()=>{box.remove();if(!root.querySelector('dialog[open]'))last?.focus({preventScroll:true})}
  if(['worlds.html','ground.html','rover.html','tv.html'].includes(file)||['Site map','Panoramas','Landing sites','Lunar orbit'].includes(page))active=1
  if(['research.html','documents.html','works.html','evidence.html','observations.html','photos.html','offline.html'].includes(file)||['Systems web','Mission library','Search evidence','Archive','Tools'].includes(page))active=2
  render()
  if(matchMedia('(pointer:fine)').matches)search.autofocus=true
  else box.querySelector('#nav-close').autofocus=true
  box.showModal()
 }
 root.innerHTML=`<style>
 :host{color-scheme:dark}
 *{box-sizing:border-box}
 button,select,input{font:inherit;color:inherit;background:none;border:0;min-height:44px}
 button,select{cursor:pointer}
 :focus-visible{outline:2px solid #89ceff;outline-offset:-2px}
 #modes{color:#eff6ff;background:var(--atlas-tool-bg,#161c25);border:1px solid var(--atlas-tool-line,#fff2);cursor:pointer;pointer-events:auto}
 #modes,#nav-close,i{display:grid;place-items:center;width:44px;height:44px;border-radius:50%}
 #modes{width:var(--atlas-tool,42px);height:var(--atlas-tool,42px);min-height:0}
 #modes:hover,#nav-close:hover{background:#ffffff1c}
 :host{display:inline-flex;align-items:center;font-family:-apple-system,BlinkMacSystemFont,Inter,"Segoe UI",sans-serif}
 #modes svg{width:19px;height:19px}
 dialog{margin:auto;color:#f3f7ff;background:linear-gradient(160deg,#182131,#0f141deF 50%);font:500 15px/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:-.18px;width:min(444px,95vw);max-width:none;height:min(696px,92dvh);overscroll-behavior:contain;box-shadow:0 25px 85px #000a;border:1px solid #ffffff29;border-radius:26px;padding:18px 16px 4px}
 dialog[open]{display:flex;flex-direction:column}
 dialog::backdrop{background:#02060bbb;backdrop-filter:blur(12px)}
 header,header a,footer,.switch,label,#choices a,.search{display:flex;align-items:center;justify-content:space-between}
 header a,.search{gap:10px}header a:focus-visible{outline-offset:3px;border-radius:12px}header a img{width:39px;height:39px}
 h2{margin:0;font-size:23px;font-weight:660;letter-spacing:-.7px}
 small{font:700 10px/1.4 ui-monospace,monospace;color:#a0ceff;letter-spacing:1.3px}
 #nav-close,.search{background:#ffffff0e}
 .search{padding:0 12px;color:#acc1d5;border-radius:13px;margin:14px 0 10px;box-shadow:inset 0 0 0 1px #ffffff10}
 .search:focus-within{box-shadow:inset 0 0 0 1px #8acbff}
 input{font-size:16px;flex:1;min-width:0;color:white;outline:0!important}
 input::placeholder{color:#a8b5c6}
 .switch{background:#0004;border-radius:14px;padding:3px;margin-bottom:5px}
 .switch button{font-size:13px;flex:1;white-space:nowrap;border-radius:11px;color:#c4cedd}
 button[aria-pressed=true]{background:#334258;color:white;box-shadow:0 1px 3px #0005}
 a{text-decoration:none;color:inherit}
 #choices{overflow:auto;scrollbar-width:thin;overscroll-behavior:contain;flex:1}
 #choices a{min-height:63px;gap:12px;padding:9px 7px;border-radius:14px}
 #choices a:hover,#choices a:focus-visible{background:#ffffff0c}
 #choices a[aria-current]{background:#6ebfff16}
 #choices a div{flex:1;font-weight:600;font-size:16px}
 #choices span{display:block;margin-top:3px;font-weight:400;font-size:13px;color:#adbbcd}
 #choices a>svg{width:18px;color:#8f9eb1}
 #choices a[aria-current]>svg{color:#82d5ff}
 i{flex:none;width:38px;height:38px;border-radius:12px;color:var(--key);background:color-mix(in srgb,currentColor 13%,transparent)}
 label,footer{font-size:13px;color:#b5c5d6;padding:0 6px}
 select{font-size:15px;background:#202834;color:white;border-radius:10px;padding:0 9px;max-width:70%}
 footer{border-top:1px solid #ffffff14}
 footer a{padding:14px 0}
 footer a[aria-current]::before{content:'✓ ';color:#64e6bc}
 footer b,footer a:first-child{color:#a4d3ff}
 p{color:#b5c5d6;text-align:center}
 @media(max-width:370px){dialog{padding:12px 9px 1px}.switch button{font-size:12px}#choices a{gap:8px}}
 @media(max-height:550px){header a img,header small,footer{display:none}.search{margin:4px 0}dialog{padding-top:5px}}
 dialog[open]{width:min(440px,calc(100vw - 24px));font-family:-apple-system,BlinkMacSystemFont,Inter,"Segoe UI",sans-serif;background:linear-gradient(158deg,#191f29,#0f141c 46%);max-height:calc(100dvh - 28px - env(safe-area-inset-top) - env(safe-area-inset-bottom));border:1px solid #ffffff26;border-radius:26px;box-shadow:0 24px 84px #0008}
 #choices a{min-height:60px;border-radius:14px}
 #choices a[aria-current]{background:#87c6ff1c}
 #choices a span{color:#b2c0d0;font-weight:430}
 #choices i{color:var(--key);border-radius:13px}
 .switch{border-radius:17px;border:1px solid #ffffff0f}.switch button{border-radius:14px;min-height:42px}
 .switch [aria-pressed=true]{background:#334356}
 #choices,header,.switch,.search,footer{flex-shrink:0}#choices{flex:1 1 auto;min-height:0}
 @media(max-height:490px){dialog[open]{max-height:calc(100dvh - 10px)}header h2{font-size:18px}header{min-height:38px}.search{margin-block:3px}}
 </style>`
 root.addEventListener('keydown',e=>e.stopPropagation())
 root.addEventListener('keyup',e=>e.stopPropagation())
 addEventListener('atlas-navigate',show)
 addEventListener('keydown',e=>{
  if(!e.repeat&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
   e.preventDefault();show()
  }
 })
 // The GPS planner inserts its toolbar after the initial HTML has loaded.
 document.addEventListener('click',event=>{
  if(event.defaultPrevented||!event.target.closest?.('[data-modes]'))return
  event.preventDefault()
  show()
 })
 const header=document.querySelector('#hud>header,header#bar,body>header,header')
 if(header)header.dataset.atlasShell=''
 if(document.querySelector('[data-modes]'))return
 const trigger=document.createElement('button')
 trigger.id='modes';trigger.innerHTML=svg;trigger.title='Explore Atlas modes'
 trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-label','Explore Atlas modes')
 root.append(trigger)
 trigger.onclick=show
 const group=document.createElement('div')
 group.setAttribute('role','group')
 group.setAttribute('aria-label','Atlas tools')
 group.className='atlas-utilities'
 const score=document.querySelector('#atlas-score')
 group.append(host)
 if(score)group.append(score)
 const slot=header?.querySelector('.utility,.cluster.end,.tools')||header
 if(slot)slot.append(group)
 else{
  // Standalone embedded readers may have no masthead.
  document.body.append(group)
  Object.assign(group.style,{position:'fixed',zIndex:'90',top:'max(8px, env(safe-area-inset-top))',right:'max(10px, env(safe-area-inset-right))'})
 }
})()
