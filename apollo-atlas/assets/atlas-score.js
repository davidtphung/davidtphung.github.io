// One two-deck transport for the score, GPS and both driving views. The
// adaptive world studio has its own music bus, suit effects and radio ducking.
;(()=>{
 const ATLAS_BASE=new URL('../',document.currentScript.src).href
 const tracks=[['Still Sea','stillsea',202],['Long Traverse','traverse',211],['Porch Light','eagle',192],['Earthrise','earthrise',189],['Orbit','orbit',223]]
 const page=document.querySelector('meta[name="moon-entry"]')?'gps.html':location.pathname.split('/').pop()
 const release='https://github.com/davidtphung/davidtphung.github.io/releases/download/moon-score-v2/'
 const wav=name=>release+name.replace(' ','-')+'.wav'
 const overlap=12
 const zip='<a style="display:block;color:#9bd1ff;padding:8px 0" href="'+release+'Apollo-Atlas.mp3" download>Continuous mix · 16:09 ↓ MP3</a><a style="display:block;color:#9bd1ff;padding:8px 0" href="'+release+'Moon-Score.zip" download>Logic import kit · WAVs, cues &amp; effects ↓</a>'
 const downloads=tracks.map(([name])=>'<a style="display:block;min-height:36px;padding:8px 0;color:#92cdff" href="'+wav(name)+'" download>'+name+' ↓ WAV</a>').join('')+zip
 const yt=[
  ['Space Oddity · David Bowie','iYYRH4apXDo'],
  ['Rocket Man · Elton John','DtVBCG6ThDk'],
  ['Fly Me to the Moon · Frank Sinatra','ZEcqHA7dbwM'],
  ['Also sprach Zarathustra · Richard Strauss','Szdziw4tI9o'],
  ['Gentle on My Mind · Glen Campbell','ETkzK9pXMio']
 ]
 let videoContainer
 function stopVideo(){
  videoContainer?.replaceChildren()
  videoContainer=undefined
 }
 function video(target,id,title,playlist=[]){
  if(!/^[\w-]{11}$/.test(id))return
  stopVideo()
  deck.pause()
  dispatchEvent(new Event('atlas-video'))
  videoContainer=target
  const iframe=document.createElement('iframe')
  iframe.title=title
  iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
  iframe.referrerPolicy='strict-origin-when-cross-origin'
  iframe.style.cssText='display:block;width:100%;border:0;background:black;border-radius:12px;aspect-ratio:16/9;min-height:200px'
  const url=new URL('https://www.youtube-nocookie.com/embed/'+id)
  url.searchParams.set('playsinline','1')
  url.searchParams.set('autoplay','1')
  if(playlist.length)url.searchParams.set('playlist',playlist.join(','))
  iframe.src=url.href
  const close=document.createElement('button')
  close.type='button'
  close.textContent='Stop video ×'
  close.style.cssText='width:auto;min-height:40px;border-radius:10px;padding:8px 12px;margin:8px 0;color:white;background:#263b50'
  close.onclick=stopVideo
  target.append(iframe,close)
  target.scrollIntoView({block:'nearest'})
 }
 function videoPrompt(target,title){
  stopVideo()
  videoContainer=target
  const form=document.createElement('form')
  form.style.cssText='display:grid;gap:8px;margin:8px 0'
  const label=document.createElement('label')
  label.textContent=title+' · Paste a YouTube link to play here'
  label.style.cssText='font-size:14px;display:block'
  const field=document.createElement('input')
  field.type='url';field.required=true;field.placeholder='https://youtu.be/…'
  field.style.cssText='display:block;width:100%;min-height:44px;border:1px solid #ffffff44;background:#101927;color:white;border-radius:10px;padding:8px;font-size:16px'
  label.append(field)
  const play=document.createElement('button')
  play.textContent='Play here'
  play.style.cssText='border-radius:10px;width:100%;min-height:42px;background:#9ed9ff;color:#091623'
  form.addEventListener('keydown',e=>e.stopPropagation())
  form.addEventListener('keyup',e=>e.stopPropagation())
  form.append(label,play)
  target.append(form)
  field.oninput=()=>field.setCustomValidity('')
  form.onsubmit=e=>{
   e.preventDefault()
   let id=''
   try{
    const u=new URL(field.value.trim())
    const domain=u.hostname.replace(/^(www|m|music)\./,'')
    if(domain==='youtu.be')id=u.pathname.slice(1)
    else if(['youtube.com','youtube-nocookie.com'].includes(domain)){
     id=u.searchParams.get('v')||u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/)?.[1]||''
    }
   }catch{}
   if(/^[\w-]{11}$/.test(id))video(target,id,title)
   else{field.setCustomValidity('Enter a YouTube video link.');field.reportValidity()}
  }
  field.focus()
 }
 function addVideos(container){
  const details=document.createElement('details')
  details.style.cssText='margin:12px 0;font:14px/1.5 system-ui;color:#d7eaff'
  details.innerHTML='<summary style="cursor:pointer;min-height:40px;padding:9px 0">Space playlist · YouTube</summary><div></div><small>Online playback via YouTube. Availability varies.</small>'
  const target=details.querySelector('div')
  for(const [title,id] of [...yt,['Paste a YouTube link','']]){
   const button=document.createElement('button')
   button.type='button'
   button.textContent=title
   button.style.cssText='display:block;text-align:left;min-height:42px;margin:4px 0;padding:8px 10px;width:100%;color:#c9e4ff;background:#1d2c3c;border-radius:10px;font:14px/1.35 system-ui;border:0;cursor:pointer'
   button.onclick=()=>id?video(target,id,title):videoPrompt(target,'Your video')
   details.append(button)
  }
  details.ontoggle=()=>{if(!details.open)stopVideo()}
  container.append(details)
 }
 const onDrive=page==='rover.html'||page==='ground.html'
 let index=onDrive?1:0,active=0,context,mix,serial=0,volume=.45,position=0
 const listeners=new Set()
 const notify=(event='change')=>listeners.forEach(fn=>fn(event))
 const players=[new Audio(),new Audio()]
 players.forEach(audio=>audio.preload='none')
 const current=()=>players[active]
 const path=i=>ATLAS_BASE+'sound/'+tracks[i][1]+'.mp3'
 const nextIndex=()=>(index+1)%tracks.length
 const load=(player,n)=>{
  if(player.src!==path(n)||player.error){
   player.preload='auto'
   player.src=path(n)
  }
 }
 function unlock(){
  if(!context&&window.AudioContext){
   context=new AudioContext({latencyHint:'playback'})
   mix=context.createGain()
   mix.gain.value=volume
   mix.connect(context.destination)
   for(const player of players){
    player.volume=1
    const gain=context.createGain()
    player.level=gain.gain
    context.createMediaElementSource(player).connect(gain).connect(mix)
   }
  }
  if(context?.state==='suspended')void context.resume().catch(()=>{})
 }
 function level(player,n){
  if(player.level){
   player.level.cancelScheduledValues(context.currentTime)
   player.level.setValueAtTime(n,context.currentTime)
  }else player.volume=volume*n
 }
 function fade(a,b,seconds,token){
  if(!seconds||a.paused){a.pause();level(b,1);return}
  if(context){
   const time=context.currentTime
   const start=a.level.value
   level(a,start)
   for(let k=1;k<=64;k++){
    const angle=k*Math.PI/128,at=time+k/64*seconds
    a.level.linearRampToValueAtTime(start*Math.cos(angle),at)
    b.level.linearRampToValueAtTime(Math.sin(angle),at)
   }
   setTimeout(()=>{if(token===serial)a.pause()},seconds*1000+50)
  }else{
   const begin=performance.now()
   const tween=()=>{
    if(token!==serial)return
    const t=Math.min(1,(performance.now()-begin)/1000/seconds)
    level(a,Math.cos(t*Math.PI/2));level(b,Math.sin(t*Math.PI/2))
    if(t<1)requestAnimationFrame(tween);else a.pause()
   }
   tween()
  }
 }
 const deck=window.atlasScore={
  titles:tracks.map(([name])=>name),video,stopVideo,videoPrompt,
  get index(){return index},
  get duration(){return current().duration||tracks[index][2]},
  get currentTime(){return position},
  get paused(){return current().paused},
  get volume(){return volume},
  set volume(v){volume=Math.max(0,Math.min(1,v));if(mix)mix.gain.setTargetAtTime(volume,context.currentTime,.02);else current().volume=volume},
  watch(cb){listeners.add(cb)},
  pause(){serial++;players.forEach(audio=>audio.pause());notify()},
  seek(t){position=Math.max(0,Math.min(deck.duration,t));if(current().readyState)current().currentTime=position;notify('progress')},
  async play(n=index,at,auto=false){
   if(!tracks[n])return
   stopVideo()
   const token=++serial,old=current(),prev=index
   const blend=!old.paused&&old.readyState>=2
   const target=1-active
   index=n
   position=at??(prev===n&&!old.ended?position:0)
   if(blend||prev!==n)active=target
   const fresh=current()
   try{
    unlock()
    if(fresh!==old)fresh.pause()
    load(fresh,index)
    level(fresh,blend?0:1)
    fresh.currentTime=position
    const started=fresh.play()
    notify()
    await started
    if(token!==serial)return
    if(blend)fade(old,fresh,Math.min(auto?overlap:1.25,Math.max(.01,old.duration-old.currentTime)),token)
    else{players[1-active].pause();level(fresh,1)}
    notify()
   }catch(e){
    if(token!==serial||e.name==='AbortError')return
    players.forEach(audio=>audio.pause())
    notify('error')
   }
  }
 }
 for(const player of players){
  player.ontimeupdate=()=>{
   if(player!==current()||!player.readyState||player.seeking)return
   position=player.currentTime
   notify('progress')
   if(player.paused)return
   const left=player.duration-position
   if(left<30&&left>overlap&&players[1-active].src!==path(nextIndex()))load(players[1-active],nextIndex())
   if(left<=overlap&&left>0)void deck.play(nextIndex(),0,true)
  }
  player.onended=()=>{if(player===current())void deck.play(nextIndex(),0)}
 }
 addEventListener('pagehide',()=>{deck.pause();stopVideo()})
 const native={'rover.html':'#brief','ground.html':'#listen','worlds.html':'a[href$="/Apollo-Atlas.mp3"]','gps.html':'#mixNotes'}[page]
 if(native){
  function attach(){
   const el=document.querySelector(native)
   if(!el||document.querySelector('[data-score-downloads]'))return
   const container=page==='worlds.html'?el.parentElement:el
   const box=document.createElement('div')
   box.dataset.scoreDownloads=''
   box.style.cssText='width:100%;font-size:14px;line-height:1.5'
   box.innerHTML='<b>Original score · 48 kHz stereo</b>'+downloads
   if(onDrive){
    const select=document.createElement('select')
    select.setAttribute('aria-label','Play score track')
    select.style.cssText='display:block;min-height:42px;width:100%;margin:8px 0;background:#182532;color:#dcecff;border-radius:12px'
    tracks.forEach(([title],i)=>select.add(new Option(title,String(i))))
    select.value=String(index)
    select.onchange=()=>deck.play(+select.value,0)
    box.prepend(select)
   }
   if(page!=='gps.html')addVideos(box)
   const dialog=container.closest('dialog')
   if(dialog)dialog.addEventListener('close',stopVideo,{once:true})
   if(page==='rover.html'){
    container.append(box)
    container.style.maxHeight='min(62dvh,560px)'
    container.style.overflow='auto'
    container.addEventListener('toggle',()=>{if(!container.open)stopVideo()})
   }else container.after(box)
  }
  attach()
  if(onDrive)deck.watch(state=>{if(state==='progress')return;const s=document.querySelector('[data-score-downloads] select');if(s)s.value=String(index)})
  if(page==='rover.html')return
  const observer=new MutationObserver(()=>{
   attach()
   if(page==='gps.html'&&document.querySelector('[data-score-downloads]'))observer.disconnect()
  })
  observer.observe(page==='gps.html'?document.body:document.querySelector('dialog')||document.body,{childList:true,subtree:page!=='gps.html'})
  return
 }
 const slot=document.querySelector('[data-score-slot]')
 const host=document.createElement('div')
 host.id='atlas-score'
 ;(slot||document.body).append(host)
 const root=host.attachShadow({mode:'open'})
 const icon=(d)=>'<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="'+d+'"/></svg>'
 const note=icon('M9 5 21 2v14a4 3 0 1 1-2-2.6V7L11 9v10a4 3 0 1 1-2-2.6Z')
 const play=icon('M6 3 21 12 6 21Z')
 const pause=icon('M6 4h4v16H6Zm8 0h4v16h-4Z')
 root.innerHTML=`<style>
 :host{all:initial;display:inline-flex;font:15px/1.45 system-ui,sans-serif;color:#fff;color-scheme:dark}
 *{box-sizing:border-box} button,a,input{cursor:pointer;font:inherit;color:inherit;touch-action:manipulation}
 button{padding:0;background:#192330;border:0;border-radius:50%;width:42px;height:42px;display:grid;place-items:center}
 button:hover{background:#33465d}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #f4c26d;outline-offset:2px}
 #score-open{border:1px solid #ffffff42;background:#111923ef;color:#fff;width:40px;height:40px;box-shadow:0 2px 16px #0003}
 #score-open[data-playing=true],#score-play{background:#96d6ff;color:#06243d}
 dialog{color:#f5f8ff;background:#0d131c;border:1px solid #ffffff33;border-radius:24px;padding:20px;width:min(360px,94vw);max-height:92dvh;overflow:auto;overscroll-behavior:contain;box-shadow:0 12px 100px #000a}
 dialog::backdrop{background:#020508ad}header,section,label,.row{display:flex;align-items:center;gap:12px;justify-content:space-between}
 h2{font-size:19px;margin:0;letter-spacing:-.4px}small,.time{color:#aec1d6;font-size:13px;font-variant-numeric:tabular-nums}
 section{justify-content:center;margin:10px auto 16px}#score-play{width:52px;height:52px}#score-close{font-size:22px}
 #score-title{margin:18px 0 4px;font-weight:650;font-size:24px;letter-spacing:-.6px}input{min-width:0;flex:1;accent-color:#98d8ff;margin:0;height:28px}
 .row{border-top:1px solid #ffffff24}.track, #score-navigate{border-radius:10px;justify-content:start;display:flex;gap:8px;background:none;width:auto;flex:1;padding:0 5px;font-weight:600}
 .track[aria-current=true],a,#score-navigate{color:#98d8ff} .track:hover,#score-navigate:hover{background:#ffffff12} a{padding:10px 0;text-decoration:none;font-size:14px}p{margin:12px 0}#score-status{color:#ffd095}
 </style>
 <button id="score-open" title="Music and WAV downloads" aria-label="Music and WAV downloads" aria-haspopup="dialog">`+note+`</button>
 <dialog aria-labelledby="score-heading"><header><div><h2 id="score-heading">Apollo Atlas</h2><small>Original score · NLT143 Research</small></div><button id="score-close" aria-label="Close music">×</button></header>
 <div id="score-title" aria-live="polite"></div>
 <label class="time"><span id="score-elapsed">0:00</span><input id="score-progress" type="range" aria-label="Track position" min="0" value="0"><span id="score-duration"></span></label>
 <section><button aria-label="Previous track" id="score-prev">`+icon('M5 4h3v16H5ZM20 4 8 12 20 20Z')+`</button><button id="score-play"></button><button aria-label="Next track" id="score-next">`+icon('M16 4h3v16h-3ZM4 4 16 12 4 20Z')+`</button></section>
 <label>Volume<input type="range" id="score-gain" min="0" max="100" value="45"></label><div id="score-status" role="status"></div>
 <p><small>Download masters · 48 kHz stereo</small></p>
 <div data-score-downloads>`+tracks.map(([name],i)=>'<div class="row"><button class="track" data-track="'+i+'">'+name+'</button><a href="'+release+name.replace(' ','-')+'.wav" aria-label="Download '+name+' WAV" download>WAV ↓</a></div>').join('')+`</div>
 <div id="score-extras">`+zip+`</div><div class="row"><button id="score-navigate">Explore Atlas →</button><a href="`+ATLAS_BASE+`offline.html">Save offline</a></div></dialog>`
 const $=id=>root.getElementById('score-'+id)
 const dialog=root.querySelector('dialog')
 const buttons=[...root.querySelectorAll('.track')]
 function refresh(event='change'){
  $('elapsed').textContent=clock(position)
  $('progress').value=position
  if(event==='progress')return
  const [name]=tracks[index]
  $('title').textContent=name
  $('progress').max=deck.duration
  $('duration').textContent=clock(deck.duration)
  $('play').innerHTML=deck.paused?play:pause
  $('play').setAttribute('aria-label',(deck.paused?'Play ':'Pause ')+name)
  $('open').dataset.playing=String(!deck.paused)
  $('status').textContent=event==='error'?'Playback unavailable. Try again online or save the audio pack.':''
  buttons.forEach((button,i)=>button.setAttribute('aria-current',String(i===index)))
 }
 const clock=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0')
 try{
  const pref=JSON.parse(sessionStorage.getItem('atlas-score'))
  if(pref&&Number.isInteger(pref.index)&&tracks[pref.index]){
   index=pref.index
   position=Math.min(tracks[index][2],Math.max(0,+pref.position||0))
   $('gain').value=pref.gain
  }
 }catch{}
 deck.volume=$('gain').value/100
 deck.watch(refresh)
 $('gain').oninput=()=>{deck.volume=$('gain').value/100}
 $('progress').oninput=()=>deck.seek(+$('progress').value)
 $('play').onclick=()=>deck.paused?deck.play():deck.pause()
 $('next').onclick=()=>deck.play((index+1)%tracks.length,0)
 $('prev').onclick=()=>deck.play((index+tracks.length-1)%tracks.length,0)
 buttons.forEach((button,i)=>button.onclick=()=>deck.play(i,0))
 $('close').onclick=()=>dialog.close()
 $('open').onclick=()=>dialog.showModal()
 $('navigate').onclick=()=>{dialog.close();window.dispatchEvent(new Event('atlas-navigate'))}
 dialog.addEventListener('close',stopVideo)
 addVideos($('extras'))
 root.addEventListener('keydown',e=>e.stopPropagation())
 root.addEventListener('keyup',e=>e.stopPropagation())
 addEventListener('pagehide',()=>{
  try{sessionStorage.setItem('atlas-score',JSON.stringify({index,position,gain:$('gain').value}))}catch{}
 })
 refresh()
 // Keep the compact music button close to the upper right, moving it down
 // only when the page has controls there. Toolbar slots take precedence.
 if(slot)return
 Object.assign(host.style,{position:'fixed',right:'max(12px, env(safe-area-inset-right))',zIndex:'90',top:'max(12px, env(safe-area-inset-top))'})
 function positionButton(){
  const x=host.getBoundingClientRect().left
  let top=12
  for(let y=12;y<innerHeight-49;y+=48){
   if([x+2,x+20,x+38].every(px=>[y+2,y+21,y+38].every(py=>
    !document.elementsFromPoint(px,py).some(el=>el!==host&&el.closest('header,nav,footer,button,a,label,input,select,summary,video,audio,[role=button],h1,h2,.studio,textarea'))))){
    top=y;break
   }
  }
  host.style.top='max('+top+'px, env(safe-area-inset-top))'
 }
 addEventListener('resize',positionButton)
 addEventListener('load',positionButton)
 requestAnimationFrame(positionButton)
 setTimeout(positionButton,1200)
})()
