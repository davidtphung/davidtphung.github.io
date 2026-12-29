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
  url.searchParams.set('start','0')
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
  details.innerHTML='<summary style="cursor:pointer;min-height:44px;padding:12px 0">Space playlist · YouTube</summary><div></div><small>Online playback via YouTube. Availability varies.</small>'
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
 const clock=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0')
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
  get duration(){return Number.isFinite(current().duration)&&current().duration>0?current().duration:tracks[index][2]},
  get currentTime(){return position},
  get paused(){return current().paused},
  get volume(){return volume},
  set volume(v){volume=Math.max(0,Math.min(1,v));if(mix)mix.gain.setTargetAtTime(volume,context.currentTime,.02);else current().volume=volume},
  watch(cb){listeners.add(cb)},
  pause(){serial++;players.forEach(audio=>audio.pause());notify()},
  seek(t){position=Math.max(0,Math.min(deck.duration,t));if(current().readyState)current().currentTime=position;notify('progress')},
  // Explicit Play always cues the first sample. Only the separately labelled
  // Resume control may use a stored or user-selected in-page position.
  resume(){return deck.play(index,position<deck.duration?position:0)},
  async play(n=index,at=0,auto=false){
   if(!tracks[n])return
   stopVideo()
   const token=++serial,old=current(),prev=index
   const blend=!old.paused&&old.readyState>=2&&prev!==n
   if(!blend)players.forEach(audio=>audio.pause())
   const target=1-active
   index=n
   position=Number.isFinite(at)&&at>0&&at<tracks[n][2]?at:0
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
  player.onloadedmetadata=()=>{if(player===current())notify()}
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
   box.innerHTML='<details class="atlasDownloads"><summary style="min-height:44px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;font-weight:600">Downloads · 48 kHz WAV <span aria-hidden="true">⌄</span></summary>'+downloads+'</details>'
   if(onDrive){
    const select=document.createElement('select')
    select.setAttribute('aria-label','Play score track')
    select.style.cssText='display:block;min-height:42px;width:100%;margin:8px 0;background:#182532;color:#dcecff;border-radius:12px'
    tracks.forEach(([title],i)=>select.add(new Option(title,String(i))))
    select.value=String(index)
    select.onchange=()=>deck.play(+select.value,0)
    const restart=document.createElement('button')
    restart.type='button'
    restart.textContent='Play from start'
    restart.dataset.restartTrack=''
    restart.onclick=()=>deck.play()
    box.prepend(select,restart)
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
 root.innerHTML=`<style> :host{all:initial;display:inline-flex;align-items:center;font:15px/1.4 -apple-system,BlinkMacSystemFont,Inter,"Segoe UI",sans-serif;letter-spacing:-.01em;color:#f6f8fc;color-scheme:dark}
 *{box-sizing:border-box}
 :is(button,input,summary,a){cursor:pointer;touch-action:manipulation;color:inherit;font:inherit;-webkit-tap-highlight-color:transparent}
 [hidden]{display:none!important}button,a{min-height:44px}button{padding:0;display:grid;place-items:center;width:44px;border:none;border-radius:50%;background:#ffffff0c}
 button:hover{background:#ffffff1c}button:active{background:#ffffff26}
 :focus-visible{outline:2px solid #93d5ff;outline-offset:1px}
 #score-open{width:var(--atlas-tool,42px);height:var(--atlas-tool,42px);min-height:0;border:1px solid var(--atlas-tool-line,#ffffff29);background:var(--atlas-tool-bg,#141920ee);color:#eff6ff}
 #score-open:hover{background:#2b3645}#score-open[data-playing=true],#score-play{color:#031523;background:#98d6ff}
 dialog{margin:auto;color:inherit;font:inherit;background:linear-gradient(158deg,#191f29,#0f141c 46%);border:1px solid #ffffff26;border-radius:26px;box-shadow:0 24px 84px #0008;padding:20px 20px 8px;width:min(420px,calc(100vw - 24px));max-height:min(890px,calc(100dvh - 28px - env(safe-area-inset-top) - env(safe-area-inset-bottom)));overscroll-behavior:contain;overflow:auto;scrollbar-width:thin}
 dialog::backdrop{background:#02060bd1;backdrop-filter:blur(12px)}
 header,.album,footer,section,.time,.volume,.track{display:flex;align-items:center;justify-content:space-between;gap:12px}
 h2,h3{font-weight:680;margin:0;line-height:1.16;letter-spacing:-.036em}h2{font-size:23px}h3{font-size:clamp(20px,5.5vw,25px);margin:4px 0}
 #score-close{font-size:23px}small,#score-order{color:#a0d4fc;font:650 10px/1.6 ui-monospace,monospace;letter-spacing:.115em}
 .album{margin:20px 0 8px;justify-content:flex-start;gap:16px}.art{width:78px;aspect-ratio:1;border-radius:17px;overflow:hidden;background:#070a0e;border:1px solid #ffffff16;flex-shrink:0}
 .art img{width:100%;height:100%;display:block;object-fit:cover}
 .now span,.time,.volume,#score-resume,.track span,time,footer a{font-size:13px;color:#b5c1d0}
 time,.time,.volume,.track span,#score-resume{font-variant-numeric:tabular-nums}
 input{flex:1;accent-color:#96d4ff;min-width:0;margin:0;height:35px}
 section{justify-content:center;gap:24px;margin:3px 0}
 section button{background:none}
 #score-play{width:54px;height:54px}#score-play:hover{background:#c5e6ff}
 #score-resume{min-height:36px;width:fit-content;padding:0 13px;border-radius:18px;margin:6px auto;color:#a9dcff}
 .volume{margin:3px 0 12px}output{min-width:34px;text-align:right}
 .songs{padding:4px;border-radius:17px;background:#080c12a3;border:1px solid #ffffff0b}
 .track{width:100%;padding:0 11px;border-radius:12px;min-height:47px;background:none;text-align:left;letter-spacing:-.016em}
 .track b{flex:1;font-weight:560}.track svg{width:15px;height:15px;opacity:.7}
 .track[aria-current=true]{background:#87c6ff1c;color:#a4d9ff}
 .track[aria-current=true] span,.track[aria-current=true] time{color:#a4d9ff}
 .track span{font:12px ui-monospace,monospace}
 #score-status{color:#ffce87;font-size:14px}
 #score-extras{margin-top:11px;font-size:14px}
 summary{min-height:44px;padding:12px 0;list-style:none}summary::-webkit-details-marker{display:none}
 summary::after{content:'＋';float:right;color:#a7bad1}details[open] summary::after{content:'−'}
 details,footer{border-top:1px solid #ffffff16}
 #score-extras a{display:flex!important;align-items:center;font-size:14px}a{text-decoration:none;color:#a7d9ff}
 footer{padding-top:4px}footer a{display:inline-flex;align-items:center}#score-navigate{background:none;color:#a7d9ff;width:auto;font-size:14px}
 @media(max-width:450px){dialog{padding:14px 14px 6px;border-radius:22px}.album{margin-top:15px;gap:12px}.art{width:62px}.track{padding-inline:9px;gap:9px;min-height:44px}}
 @media(max-height:630px){.art{width:50px}.album{margin:10px 0 0}.now span{display:none}section{margin:0}#score-play{width:46px;height:46px}}

 </style>
 <button id="score-open" aria-label="Music and WAV downloads" title="Music and WAV downloads" aria-haspopup="dialog">`+note+`</button>
 <dialog aria-labelledby="score-heading">
 <header><div><small>NLT143 RESEARCH</small><h2 id="score-heading">Moon Music</h2></div><button id="score-close" aria-label="Close music">×</button></header>
 <div class="album"><div class="art" aria-hidden="true"><img alt="" src="`+ATLAS_BASE+`small.png"></div>
 <div class="now"><div id="score-order"></div><h3 id="score-title" aria-live="polite"></h3><span>Apollo Atlas · Original score</span></div></div>
 <label class="time"><span id="score-elapsed">0:00</span><input id="score-progress" type="range" aria-label="Track position" min="0" value="0" step="0.1"><span id="score-duration"></span></label>
 <section><button aria-label="Previous track" id="score-prev">`+icon('M5 4h3v16H5ZM20 4 8 12 20 20Z')+`</button><button id="score-play" title="Play from beginning"></button><button aria-label="Next track" id="score-next">`+icon('M16 4h3v16h-3ZM4 4 16 12 4 20Z')+`</button></section>
 <button id="score-resume" hidden></button>
 <label class="volume">Volume<input type="range" id="score-gain" min="0" max="100" value="45"><output id="score-level" for="score-gain">45%</output></label>
 <div id="score-status" role="status"></div>
 <div class="songs">`+tracks.map(([name,,length],i)=>'<button class="track" aria-label="Play '+name+' from beginning" data-track="'+i+'"><span>'+String(i+1).padStart(2,'0')+'</span><b>'+name+'</b><time>'+clock(length)+'</time>'+play+'</button>').join('')+`</div>
 <div id="score-extras"><details data-score-downloads><summary>Downloads · 48 kHz WAV</summary>`+downloads+`</details></div>
 <footer><button id="score-navigate">Explore Atlas →</button><a href="`+ATLAS_BASE+`offline.html">Save offline</a></footer></dialog>`
 const $=id=>root.getElementById('score-'+id)
 const dialog=root.querySelector('dialog')
 const buttons=[...root.querySelectorAll('.track')]
 function refresh(event='change'){
  $('elapsed').textContent=clock(position)
  $('progress').value=position
  const canResume=deck.paused&&position>.2&&position<deck.duration-.1
  $('resume').hidden=!canResume
  if(canResume)$('resume').textContent='Resume at '+clock(position)
  $('progress').setAttribute('aria-valuetext',clock(position)+' of '+clock(deck.duration))
  if(event==='progress')return
  const [name]=tracks[index]
  $('order').textContent='TRACK '+String(index+1).padStart(2,'0')+' / 05'
  $('title').textContent=name
  $('progress').max=deck.duration
  $('duration').textContent=clock(deck.duration)
  $('play').innerHTML=deck.paused?play:pause
  $('play').title=deck.paused?'Play from beginning':'Pause'
  $('play').setAttribute('aria-label',deck.paused?'Play '+name+' from beginning':'Pause '+name)
  $('open').dataset.playing=String(!deck.paused)
  $('status').textContent=event==='error'?'Playback unavailable. Try again online or save the audio pack.':''
  buttons.forEach((button,i)=>button.setAttribute('aria-current',String(i===index)))
 }
 try{
  const pref=JSON.parse(sessionStorage.getItem('atlas-score'))
  if(pref&&Number.isInteger(pref.index)&&tracks[pref.index]){
   index=pref.index
   if(Number.isFinite(+pref.gain))$('gain').value=pref.gain
  }
 }catch{}
 deck.volume=$('gain').value/100
 deck.watch(refresh)
 $('level').value=$('gain').value+'%'
 $('gain').oninput=()=>{deck.volume=$('gain').value/100;$('level').value=$('gain').value+'%'}
 $('resume').onclick=()=>deck.resume()
 $('progress').oninput=()=>deck.seek(+$('progress').value)
 $('play').onclick=()=>deck.paused?deck.play():deck.pause()
 $('next').onclick=()=>deck.play((index+1)%tracks.length,0)
 $('prev').onclick=()=>deck.play((index+tracks.length-1)%tracks.length,0)
 buttons.forEach((button,i)=>button.onclick=()=>deck.play(i,0))
 $('close').onclick=()=>dialog.close()
 $('open').onclick=()=>{dialog.showModal();dialog.scrollTop=0}
 dialog.onclick=e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.x||e.clientX>b.right||e.clientY<b.y||e.clientY>b.bottom)dialog.close()}}
 $('navigate').onclick=()=>{dialog.close();window.dispatchEvent(new Event('atlas-navigate'))}
 dialog.addEventListener('close',stopVideo)
 addVideos($('extras'))
 root.addEventListener('keydown',e=>e.stopPropagation())
 root.addEventListener('keyup',e=>e.stopPropagation())
 addEventListener('pagehide',()=>{
  try{sessionStorage.setItem('atlas-score',JSON.stringify({index,gain:$('gain').value}))}catch{}
 })
 refresh()
})()
