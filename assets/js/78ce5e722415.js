
(()=>{
 const el=id=>document.getElementById(id),D=JSON.parse(el('lpData').textContent),before=el('lpBefore')
 const made={}
 function url(id){if(el(id).textContent.startsWith("/assets/"))return el(id).textContent;
  if(!made[id]){
   const raw=atob(el(id).textContent),bytes=new Uint8Array(raw.length)
   for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
   made[id]=URL.createObjectURL(new Blob([bytes],{type:'audio/mp4'}))
  }
  return made[id]
 }
 const table=(()=>{
  const T=D.album,sound=el('ttAudio'),arm=el('ttArm'),disc=el('ttDisc'),seek=el('ttSeek')
  const C=[222,217],P=[527,74],LEN=Math.hypot(22,283),HALF=Math.ceil(T.length/2),REST=-4
  const still=matchMedia('(prefers-reduced-motion:reduce)')
  const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
  const wait=ms=>new Promise(r=>setTimeout(r,ms))
  const sideOf=i=>i<HALF?0:1,range=s=>s?[HALF,T.length]:[0,HALF],sum=(a,b)=>T.slice(a,b).reduce((n,t)=>n+t.seconds,0)
  const ICON={play:'M4 2v16l14-8z',pause:'M4 3h4v14H4zM12 3h4v14h-4z'}
  let side=0,now=-1,on=false,run=0,dragging=false
  // 바늘 끝이 판 중심에서 r만큼 떨어지는 톤암 각도
  const base=Math.atan2(357-P[1],505-P[0])
  function angleFor(r){
   let lo=0,hi=64
   for(let i=0;i<40;i++){
    const m=(lo+hi)/2,a=base+m*Math.PI/180
    if(Math.hypot(P[0]+LEN*Math.cos(a)-C[0],P[1]+LEN*Math.sin(a)-C[1])>r)lo=m;else hi=m
   }
   return lo
  }
  const OUTER=angleFor(178),INNER=angleFor(86)
  const setArm=(deg,tracking=false)=>{arm.classList.toggle('tracking',tracking);arm.style.transform='rotate('+deg+'deg)'}
  const at=(i,t)=>{const [a,b]=range(sideOf(i));return OUTER+(INNER-OUTER)*Math.min(1,(sum(a,i)+t)/sum(a,b))}
  function grooves(){
   const g=el('ttGrooves'),ring=(r,color,w)=>{
    const c=document.createElementNS('http://www.w3.org/2000/svg','circle')
    for(const [k,v] of Object.entries({cx:C[0],cy:C[1],r,fill:'none',stroke:color,'stroke-width':w,opacity:.22}))c.setAttribute(k,v)
    g.append(c)
   }
   g.replaceChildren()
   const [a,b]=range(side)
   for(let i=a+1;i<b;i++)ring(178-92*sum(a,i)/sum(a,b),'#e8d6ba',.55)
   el('ttLabelSide').textContent=side?'SIDE B':'SIDE A'
   el('ttFlip').textContent=side?'A면으로 뒤집기':'B면으로 뒤집기'
  }
  // 판은 켜고 끌 때 서서히 빨라지고 느려진다. 멈추면 그리기도 쉰다.
  let angle=0,speed=0,target=0,last=0,frame=0
  function turn(t){
   const dt=last?Math.min(.1,(t-last)/1000):0
   last=t
   speed+=(target-speed)*Math.min(1,dt*2.2)
   angle=(angle+speed*dt)%360
   disc.style.transform='rotate('+angle+'deg)'
   frame=target||speed>1?requestAnimationFrame(turn):0
  }
  function motor(yes){
   target=yes&&!still.matches?200:0
   el('ttLamp').classList.toggle('on',yes)
   if(!frame){last=0;frame=requestAnimationFrame(turn)}
  }
  // 판 잡음은 노래와 따로 낸다
  let ctx,gain
  function noise(yes){
   if(!ctx){
    if(!yes)return
    ctx=new (window.AudioContext||window.webkitAudioContext)()
    const len=ctx.sampleRate*4,buf=ctx.createBuffer(2,len,ctx.sampleRate)
    for(let ch=0;ch<2;ch++){
     const d=buf.getChannelData(ch)
     let v=0
     for(let i=0;i<len;i++){
      v=v*.97+(Math.random()*2-1)*.03
      d[i]+=v*.5
      if(Math.random()<.00025){
       const a=(Math.random()*.5+.2)*(Math.random()<.5?-1:1)
       for(let k=0;k<40&&i+k<len;k++)d[i+k]+=a*Math.exp(-k/6)
      }
     }
    }
    const src=ctx.createBufferSource(),hp=ctx.createBiquadFilter()
    src.buffer=buf;src.loop=true;hp.type='highpass';hp.frequency.value=700
    gain=ctx.createGain();gain.gain.value=0
    src.connect(hp).connect(gain).connect(ctx.destination);src.start()
   }
   if(yes&&ctx.state==='suspended')ctx.resume()
   gain.gain.setTargetAtTime(yes&&el('ttNoise').checked?.35:0,ctx.currentTime,.08)
  }
  function draw(text){
   el('ttPlay').setAttribute('aria-label',on?'일시정지':'재생')
   el('ttPlay').querySelector('path').setAttribute('d',on?ICON.pause:ICON.play)
   const t=T[now]
   el('ttNow').textContent=text||(t?t.no+'. '+t.title:'')
   el('ttLyrics').textContent=(t||T[range(side)[0]]).lyrics
   T.forEach((_,i)=>{const b=el('ttTrack'+i);if(i===now)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})
   seek.disabled=now<0
   clockDraw()
  }
  function clockDraw(){
   const len=now<0?0:sound.duration||T[now].seconds,t=now<0?0:sound.currentTime
   if(!dragging)seek.value=len?t/len*1000:0
   el('ttTime').textContent=clock(dragging?seek.value/1000*len:t)
   el('ttLeft').textContent=clock(len)
  }
  function stop(text){
   run++
   sound.pause();on=false
   noise(false);motor(false);setArm(REST)
   draw(text)
  }
  async function flip(to){
   stop()
   const my=run,f=el('ttFlipper')
   f.classList.remove('flip');void f.getBoundingClientRect();f.classList.add('flip')
   await wait(450)
   side=to;grooves()
   await wait(450)
   return my===run
  }
  async function start(i,from=0){
   before.pause()
   if(sideOf(i)!==side&&!await flip(sideOf(i)))return
   const my=++run
   if(i!==now||!sound.src){sound.pause();now=i;sound.src=url('ttFile'+T[i].no)}
   else if(!from)sound.currentTime=0
   on=true;draw();motor(true);setArm(at(i,from))
   noise(true)
   await wait(from?700:1400)
   if(my===run)sound.play().catch(()=>{if(my===run)stop('재생하지 못했습니다. 다시 눌러 주세요.')})
  }
  const first=()=>range(side)[0]
  el('ttPlay').onclick=()=>on?stop():start(now<0?first():now,now<0?0:sound.currentTime)
  el('ttNext').onclick=()=>{if(now<0)start(first());else if(now+1<T.length)start(now+1)}
  el('ttPrev').onclick=()=>{if(now<0)return;start(sound.currentTime>4||!now?now:now-1)}
  el('ttFlip').onclick=async()=>{now=-1;const to=1-side;if(await flip(to))draw((to?'B':'A')+'면입니다. 재생을 누르면 첫 곡부터 나옵니다.')}
  el('ttNoise').onchange=()=>noise(on)
  seek.oninput=()=>{dragging=true;clockDraw()}
  seek.onchange=()=>{dragging=false;if(now>=0){sound.currentTime=seek.value/1000*(sound.duration||T[now].seconds);if(on)setArm(at(now,sound.currentTime))}clockDraw()}
  sound.ontimeupdate=()=>{clockDraw();if(on&&now>=0&&!sound.paused)setArm(at(now,sound.currentTime),true)}
  sound.onloadedmetadata=clockDraw
  sound.onended=async()=>{
   const my=run,next=now+1
   if(next<T.length&&sideOf(next)===side){
    await wait(1500)
    if(my!==run)return
    now=next;sound.src=url('ttFile'+T[next].no);draw();sound.play().catch(()=>stop('재생하지 못했습니다. 다시 눌러 주세요.'))
    return
   }
   await wait(1800)
   if(my!==run)return
   now=-1
   stop(next<T.length?'A면이 끝났습니다. 판을 뒤집어 B면을 들어보세요.':'앨범이 끝났습니다.')
  }
  for(const s of [0,1]){
   const h=document.createElement('h4'),ol=document.createElement('ol')
   h.textContent=s?'B면':'A면'
   for(let i=range(s)[0];i<range(s)[1];i++){
    const li=document.createElement('li'),b=document.createElement('button')
    b.type='button';b.id='ttTrack'+i
    for(const [c,x] of [['n',T[i].no],['t',T[i].title],['d',clock(T[i].seconds)]]){const e=document.createElement('span');e.className=c;e.textContent=x;b.append(e)}
    b.onclick=()=>start(i)
    li.append(b);ol.append(li)
   }
   el('ttList').append(h,ol)
  }
  el('ttLabelTitle').textContent='마지막 합주곡'
  setArm(REST);grooves();draw('재생을 누르면 A면 첫 곡부터 나옵니다.')
  return {stop:()=>{if(on)stop();else run++}}
 })()
 const press=(name,n,i)=>{for(let j=0;j<n;j++)el(name+j).setAttribute('aria-pressed',String(i===j))}
 function shot(i){
  const s=D.shots[i]
  el('lpCount').textContent=i+1+' / '+D.shots.length
  el('lpPrev').disabled=!i;el('lpNext').disabled=i===D.shots.length-1
  el('lpShot').src=s.src
  el('lpShot').alt='AI LP · '+s.name
  el('lpCap').textContent=s.cap
 }
 function prompt(i){
  const p=D.prompts[i]
  press('lpPrompt',D.prompts.length,i)
  el('lpPromptNote').textContent=p.note
  el('lpPromptText').textContent=p.text
  el('lpPromptText').scrollTop=0
 }
 // 화면 넘기기: 버튼, 좌우 방향키, 손가락 밀기
 let at=0
 const turnShot=d=>{const n=at+d;if(D.shots[n])shot(at=n)}
 el('lpPrev').onclick=()=>turnShot(-1)
 el('lpNext').onclick=()=>turnShot(1)
 const zoom=el('lpZoom')
 let sx=null,sy=0,swiped=false
 zoom.addEventListener('touchstart',e=>{swiped=false;sx=e.touches.length===1?e.touches[0].clientX:null;sy=e.touches[0].clientY},{passive:true})
 zoom.addEventListener('touchend',e=>{
  if(sx===null)return
  const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5){swiped=true;turnShot(dx<0?1:-1);setTimeout(()=>swiped=false,400)}
 },{passive:true})
 zoom.addEventListener('click',e=>{if(swiped){e.preventDefault();e.stopImmediatePropagation()}},true)
 zoom.closest('figure').addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.ctrlKey||e.metaKey)return
  e.preventDefault();e.stopPropagation();turnShot(e.key==='ArrowLeft'?-1:1)
 })
 // 메이킹 필름은 재생을 눌렀을 때만 공개 사이트에서 불러온다
 let film=null
 el('lpFilmPlay').onclick=()=>{
  const box=el('lpFilm'),poster=[...box.children]
  film=document.createElement('video')
  film.controls=true;film.playsInline=true;film.setAttribute('aria-label','AI LP 메이킹 필름')
  film.onplay=()=>{before.pause();table.stop()}
  film.onerror=()=>{film=null;box.replaceChildren(...poster);el('lpFilmNote').textContent='영상을 불러오지 못했습니다. AI LP 사이트의 만드는 과정에서 볼 수 있습니다.'}
  el('lpFilmNote').textContent=''
  film.src='https://yongjin-gil.github.io/ai-lp/showcase/making-film.mp4'
  box.replaceChildren(film);film.focus();film.play().catch(()=>{})
 }
 const stopFilm=()=>film?.pause()
 for(const a of [before,el('ttAudio')])a.addEventListener('play',stopFilm)
 el('workReader').addEventListener('close',stopFilm)
 D.prompts.forEach((_,i)=>el('lpPrompt'+i).onclick=()=>prompt(i))
 before.addEventListener('play',()=>table.stop())
 el('workReader').addEventListener('close',()=>{before.pause();table.stop()})
 el('lpZoom').onclick=()=>{
  const img=el('lpShot')
  figureReturn=el('lpZoom')
  el('plateTitle').textContent=img.alt
  el('plateImage').src=img.src
  el('plateImage').alt=img.alt
  el('plateCaption').textContent=el('lpCap').textContent
  plate.showModal()
  togglePlate(false)
 }
 shot(0);prompt(0)
})()
