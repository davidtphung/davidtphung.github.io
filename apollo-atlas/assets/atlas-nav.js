// One mode picker across the two Vite roots. Mount the modal on demand.
;(()=>{
 const base=new URL('../',document.currentScript.src)
 const file=location.pathname.split('/').pop()||'index.html'
 const host=document.createElement('div')
 host.id='atlas-navigation'
 document.body.append(host)
 const root=host.attachShadow({mode:'open'})
 const svg='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">'+[3,14].map(x=>[3,14].map(y=>'<rect x="'+x+'" y="'+y+'" width="7" height="7" rx="2"/>').join('')).join('')+'</svg>'
 const landings=[11,12,14,15,16,17]
 const places=['Tranquility Base','Ocean of Storms','Fra Mauro','Hadley–Apennine','Descartes','Taurus–Littrow']
 const scenes=['seismic','surveyor','turtle','green','sneak','station2','shorty']
 const names=['Seismometer','Surveyor III','Turtle Rock','Green boulder','Shadow sample rock','Boulder 1','Shorty trench']
 let last
 function show(){
  const modal=root.querySelector('dialog')
  if(modal?.open){modal.close();return}
  document.querySelector('dialog[open]')?.close()
  document.querySelector('[popover]:popover-open')?.hidePopover()
  const params=new URLSearchParams(location.search)
  const num=Number(document.querySelector('#mission')?.value||params.get('m')||params.get('site'))
  let m=landings.includes(num)?num:11
  last=document.activeElement
  const box=document.createElement('dialog')
  box.setAttribute('aria-labelledby','nav-label')
  const tabs=['Explore','On the Moon','Research']
  box.innerHTML=`<header><div><small>NLT143 RESEARCH</small><h2 id="nav-label">Explore Atlas</h2></div><button aria-label="Close modes" id="nav-close">×</button></header>
   <div class="switch">${tabs.map((title,i)=>`<button data-group="${i}">${title}</button>`).join('')}</div>
   <div id="choices"></div><footer><a href="${base}">Apollo Atlas</a><a href="https://x.com/davidtphung">Built by <b>@davidtphung</b></a></footer>`
  root.append(box)
  const menu=box.querySelector('#choices')
  const link=([title,subtitle,path,color])=>`<a href="${base+path}" style="--key:${color||'#86c9ff'}"><i></i><div>${title}<span>${subtitle}</span></div><b>›</b></a>`
  function group(i){
   for(const x of box.querySelectorAll('[data-group]'))x.setAttribute('aria-pressed',x.dataset.group==i)
   const site=places[landings.indexOf(m)]
   const drive=m>=15?m:15
   const rows=i===0?[
    ['Moon GPS','Plan a route between landing sites','gps.html','#ffab77'],
    ['Missions','Landers, reflectors and planned missions','gps.html?missions=1','#ffab77'],
    ['Fly Apollo 11','From liftoff to touchdown · 14 chapters','flight11.html'],
    ['Flight paths','Apollo and Artemis timelines','profiles.html'],
    ['Surface walk','Apollo '+m+' · '+site,'ground.html?m='+m,'#6be8cd'],
    ['Photographs','14,177 archive scans','photos.html#scans=1','#e5b1ff']
   ]:i===1?[
    ['Walk the route','Elevation, mission clock and crew tracks','ground.html?m='+m,'#6be8cd'],
    ['Explore the landing site','Suit, lander and photography','worlds.html?m='+m,'#6be8cd'],
    ['Drive the rover','Apollo '+drive+' · '+places[landings.indexOf(drive)],'worlds.html?m='+drive+'#rover','#6be8cd'],
    ...scenes.flatMap((s,j)=>(landings[j]||17)===m?[[names[j],'Photo reconstruction · Apollo '+m,'ground.html?m='+m+'&scene='+s,'#e5b1ff']]:[]),
    ['Climb into Eagle','Apollo 11 · ladder and hatch','worlds.html?m=11&board=ladder'],
    ['Inside Eagle','Apollo 11 · crew station','worlds.html?m=11&board=cabin']
   ]:[
    ['Reading room','Reports, transcripts and designs','documents.html'],
    ['Systems web','Explore spacecraft and components','mission/#/systems'],
    ['Supply chain','Saturn V and contractors','works.html#map'],
    ['Mission radio','Recordings and source notes','evidence.html?tab=radio'],
    ['Observations','Crew accounts and photographic evidence','observations.html'],
    ['Atlases','Earth, Galaxy and Brain','maps.html?view=earth'],
    ['Offline library','Save missions and the score','offline.html']
   ]
   menu.innerHTML=(i===1?`<label>Landing site<select>${landings.map((n,j)=>`<option value="${n}" ${m===n?'selected':''}>${n} · ${places[j]}</option>`).join('')}</select></label>`:'')+rows.map(link).join('')
   const select=menu.querySelector('select')
   if(select)select.onchange=()=>{m=Number(select.value);group(1);menu.querySelector('select').focus()}
  }
  for(const el of box.querySelectorAll('[data-group]'))el.onclick=()=>group(+el.dataset.group)
  box.querySelector('#nav-close').onclick=()=>box.close()
  box.onclick=e=>{if(e.target===box&&e.offsetX<0||e.target===box&&e.offsetX>box.offsetWidth)box.close()}
  box.onclose=()=>{box.remove();last?.focus({preventScroll:true})}
  group(0);box.showModal()
 }
 root.innerHTML=`<style>
 :host{color-scheme:dark}
 *{box-sizing:border-box}
 button,select{font:inherit;cursor:pointer;color:inherit;background:none;border:0;min-height:42px}
 button:focus-visible,a:focus-visible,select:focus-visible{outline:2px solid #89ceff;outline-offset:-2px}
 #modes{position:fixed;z-index:85;display:grid;place-items:center;background:#10161ded;color:#eef7ff;border-radius:50%;width:42px;height:42px;box-shadow:0 2px 9px #0005;border:1px solid #ffffff38}
 #modes:hover,#nav-close:hover{background:#223044}
 dialog{margin:auto;color:#f3f7ff;background:#0e131b;font:500 15px/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:-.18px;width:min(425px,95vw);max-width:none;max-height:91dvh;overflow:auto;overscroll-behavior:contain;box-shadow:0 25px 85px #000a;border:1px solid #ffffff29;border-radius:24px;padding:20px}
 dialog::backdrop{background:#02060baa;backdrop-filter:blur(6px)}
 header,footer,.switch,label,#choices a{display:flex;align-items:center;justify-content:space-between}
 h2{margin:3px 0;font-size:25px;font-weight:630;letter-spacing:-.7px}
 small{font:700 10px/1.4 ui-monospace,monospace;color:#9bceff;letter-spacing:1.5px}
 #nav-close{width:42px;font-size:26px;border-radius:50%;background:#ffffff10}
 .switch{background:#0005;border-radius:16px;padding:4px;margin:16px 0 6px}
 .switch button{font-size:13px;flex:1;white-space:nowrap;border-radius:12px;color:#c4cedd}
 button[aria-pressed=true]{background:#2f3f53;color:white}
 a{text-decoration:none;color:inherit}
 #choices a{min-height:61px;gap:13px;border-bottom:1px solid #ffffff12;padding:9px 4px}
 #choices a:hover{background:#ffffff09}
 #choices a div{flex:1;font-weight:600;font-size:16px}
 #choices span{display:block;margin-top:3px;font-weight:400;font-size:13px;color:#a9b6c6}
 #choices b{font:23px system-ui;color:#99a9b9}
 i{width:9px;height:9px;border:2px solid var(--key);border-radius:50%}
 label,footer{font-size:12px;color:#b5c5d6;padding-top:9px}
 select{font-size:14px;background:#202834;color:white;border-radius:10px;padding:0 9px;max-width:70%}
 footer a{padding:8px 0}
 @media(max-width:370px){dialog{padding:14px}.switch button{font-size:12px}}
 </style>`
 root.addEventListener('keydown',e=>e.stopPropagation())
 root.addEventListener('keyup',e=>e.stopPropagation())
 addEventListener('atlas-navigate',show)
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
