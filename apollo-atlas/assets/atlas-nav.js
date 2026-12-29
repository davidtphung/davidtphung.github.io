// One mode picker across the two Vite roots. Mount the modal on demand.
;(()=>{
 const base=new URL('../',document.currentScript.src)
 const file=document.querySelector('meta[name="moon-entry"]')?'gps.html':location.pathname.split('/').pop()||'index.html'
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
   if(file==='index.html'&&location.hash.includes('/systems'))return 'Systems web'
   if(file==='index.html')return ({layers:'Map layers',origins:'Moon origins',phase:'Moon now',orbit:'LRO orbit',field:'Site map',panorama:'Panoramas',findEvidence:'Search evidence',structure:'Archive',advanced:'Tools'})[params.get('explore')]
   if(file==='profiles.html')return location.hash.startsWith('#art')?'Artemis profiles':location.hash.includes('program=1')?'Apollo program':location.hash.startsWith('#a13')?'Apollo 13':'Flight paths'
   if(file==='photos.html')return new URLSearchParams(location.hash.slice(1)).has('offline')?'Offline originals':'Photographs'
   if(file==='evidence.html')return ({radio:'Mission radio',film:'Mission footage'})[params.get('tab')]||''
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
    ['Apollo 13','Launch, accident and safe return','profiles.html#a13?elapsed=0&pad=1','fly',gold],
    ['Artemis profiles','Orion trajectories and mission plans','profiles.html#art1','orbit',gold],
    ['Apollo program','History, Florida launch pads and crew','profiles.html#a11?elapsed=0&program=1','book',lilac],
    ['LRO orbit','Replay a Lunar Reconnaissance Orbiter pass','./?explore=orbit&track=lro','orbit'],
    ['Moon origins','Formation and cultural stories','./?explore=origins','chart',lunar],
    ['Atlases','Earth, Galaxy and Brain','maps.html?view=earth','chart']
   ],[
    ['Site map','Apollo '+m+' · Crew tracks and stations','./?explore=field&m='+m,'map',lunar],
    ['Panoramas','Apollo '+m+' · Browse photo stations','./?explore=panorama&m='+m,'panorama',lilac],
    walkLink,driveLink,
    ['Explore the landing site','Suit, lander and photography','worlds.html?m='+m,'chart',lunar],
    ['Drive the rover','Apollo '+drive+' · '+places[landings.indexOf(drive)],'worlds.html?m='+drive+'#rover','drive',gold],
    ['Climb into Eagle','Apollo 11 · Ladder and hatch','worlds.html?m=11&board=ladder','fly'],
    ['Inside Eagle','Apollo 11 · Crew station','worlds.html?m=11&board=cabin','orbit'],
    ...scenes.flatMap((s,j)=>{
     const n=landings[j]||17
     return q||n===m?[[names[j],'Photo reconstruction · Apollo '+n,'ground.html?m='+n+'&scene='+s,'photo',lilac]]:[]
    })
   ],[
    ['Search evidence','Look up records across missions','./?explore=findEvidence','glass',lunar],
    ['Archive','Browse by record type and source','./?explore=structure','layers'],
    ['Photographs','14,177 archive scans','photos.html#scans=1','photo',lilac],
    ['Mission footage','Film and television archive links','evidence.html?tab=film','film',lilac],
    ['Mission radio','Recordings and source notes','evidence.html?tab=radio','radio',lunar],
    ['Reading room','Reports, transcripts and designs','documents.html','book',lilac],
    ['Observations','Crew accounts and photographic evidence','observations.html','glass',lilac],
    ['Systems web','Spacecraft and components','mission/#/systems','orbit'],
    ['Supply chain','Saturn V and contractors','works.html#map','map',gold],
    ['Offline originals','Save full-resolution photo scans','photos.html#scans=1&offline=1','save',lunar],
    ['Offline library','Save missions, panoramas and the score','offline.html','save',lunar],
    ['Tools','Advanced views and analysis','./?explore=advanced','tools']
   ]]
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
  if(['worlds.html','ground.html','rover.html'].includes(file)||['Site map','Panoramas'].includes(page))active=1
  if(['documents.html','works.html','evidence.html','observations.html','photos.html','offline.html'].includes(file)||['Systems web','Search evidence','Archive','Tools'].includes(page))active=2
  render()
  if(matchMedia('(pointer:fine)').matches)search.autofocus=true
  box.showModal()
 }
 root.innerHTML=`<style>
 :host{color-scheme:dark}
 *{box-sizing:border-box}
 button,select,input{font:inherit;color:inherit;background:none;border:0;min-height:44px}
 button,select{cursor:pointer}
 :focus-visible{outline:2px solid #89ceff;outline-offset:-2px}
 #modes{position:fixed;z-index:85;background:#10161ded;color:#eef7ff;box-shadow:0 2px 9px #0005;border:1px solid #ffffff38}
 #modes,#nav-close,i{display:grid;place-items:center;width:44px;height:44px;border-radius:50%}
 #modes:hover,#nav-close:hover{background:#223044}
 dialog{margin:auto;color:#f3f7ff;background:linear-gradient(160deg,#182131,#0f141deF 50%);font:500 15px/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:-.18px;width:min(444px,95vw);max-width:none;height:min(696px,92dvh);overscroll-behavior:contain;box-shadow:0 25px 85px #000a;border:1px solid #ffffff29;border-radius:26px;padding:18px 16px 4px}
 dialog[open]{display:flex;flex-direction:column}
 dialog::backdrop{background:#02060bbb;backdrop-filter:blur(12px)}
 header,header a,footer,.switch,label,#choices a,.search{display:flex;align-items:center;justify-content:space-between}
 header a,.search{gap:10px}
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
 </style>`
 root.addEventListener('keydown',e=>e.stopPropagation())
 root.addEventListener('keyup',e=>e.stopPropagation())
 addEventListener('atlas-navigate',show)
 addEventListener('keydown',e=>{
  if(!e.repeat&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
   e.preventDefault();show()
  }
 })
 const connect=()=>{
  for(const el of document.querySelectorAll('[data-modes]'))el.onclick=e=>{e.preventDefault();show()}
 }
 connect()
 if(document.querySelector('[data-modes]'))return
 const trigger=document.createElement('button')
 trigger.id='modes';trigger.innerHTML=svg;trigger.title='Explore Atlas modes'
 trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-label','Explore Atlas modes')
 root.append(trigger)
 trigger.onclick=show
 // Keep the control off other interactive regions in full-screen views.
 function position(){
  const occupied='header,nav,footer,button,a,label,input,select,summary,video,audio,[role=button],h1,h2,.studio,textarea,#atlas-score'
  for(let y=12;y<innerHeight-48;y+=48){
   for(const x of [innerWidth-104,innerWidth-54,12]){
    if([x+4,x+21,x+38].every(px=>[y+4,y+21,y+38].every(py=>!document.elementsFromPoint(px,py).some(el=>el!==host&&el.closest(occupied))))){
     trigger.style.top='max('+y+'px, env(safe-area-inset-top))';trigger.style.left=x+'px';return
    }
   }
  }
  trigger.style.top='60px';trigger.style.right='12px'
 }
 addEventListener('resize',position)
 addEventListener('load',position)
 requestAnimationFrame(position)
 setTimeout(position,1300)
})()
