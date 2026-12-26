/* Garden sounds, shared by both pages. Off until tapped; then it loops for as long as the site is open,
   carries on from the same moment on the other page, and goes quiet only while a film plays. */
(function(){
const KEY='bd-sound',box=document.getElementById('box');
let S=document.getElementById('snd'),C,G,src,buf,t0=0,from=0,on=false,loading=null;
const read=()=>{try{return JSON.parse(sessionStorage.getItem(KEY))||{}}catch(_){return{}}};
const pos=()=>src?(from+C.currentTime-t0)%buf.duration:from;
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify({on,t:pos()}))}catch(_){}};
if(!S){ /* calendar page: a small button beside the bell, shown only once the sound is on */
  const bell=document.getElementById('remindbtn');if(!bell)return;
  S=document.createElement('button');S.type='button';S.id='snd';S.className=bell.className;S.hidden=true;S.setAttribute('aria-label','Garden sounds');
  S.innerHTML='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.500v-13L7.500 9.500z"/><path class="on" d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/><path class="off" d="M16 9.500l5 5M21 9.500l-5 5"/></svg>';
  bell.after(S);
}
const show=()=>{S.setAttribute('aria-pressed',on);S.title=on?'Sound on':'Sound off';if(on)S.hidden=false;const a=S.querySelector('.on'),b=S.querySelector('.off');a.style.display=on?'inline':'none';b.style.display=on?'none':'inline'};
const vol=()=>{if(!C)return;const g=on&&!(box&&box.open)?.8:0;G.gain.cancelScheduledValues(C.currentTime);G.gain.setTargetAtTime(g,C.currentTime,g?.5:.12)};
function play(t){if(src)try{src.stop()}catch(_){}src=C.createBufferSource();src.buffer=buf;src.loop=true;src.connect(G);from=(t||0)%buf.duration;t0=C.currentTime;src.start(0,from)}
function ready(t){if(!C){C=new(window.AudioContext||window.webkitAudioContext)();G=C.createGain();G.gain.value=0;G.connect(C.destination)}
  if(on)C.resume().catch(()=>{});
  return loading||(loading=fetch('plants/garden-sounds.mp3').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(d=>new Promise((y,n)=>C.decodeAudioData(d,y,n))).then(b=>{buf=b;play(t);vol()}).catch(()=>{loading=null;on=false;show();save()}))}
S.addEventListener('click',()=>{
  if(on&&C&&C.state!=='running'){C.resume();return}
  on=!on;show();ready(from);vol();save()});
/* some browsers wait for a tap on each new page before they allow sound */
const wake=e=>{if(on&&C&&C.state!=='running'&&!S.contains(e.target))C.resume().catch(()=>{})};
for(const k of['pointerup','touchend','keydown'])document.addEventListener(k,wake,{passive:true});
if(box)new MutationObserver(vol).observe(box,{attributes:true,attributeFilter:['open']});
addEventListener('pagehide',()=>{save();if(C)C.suspend()});
function start(){const s=read();on=!!s.on;show();if(on){if(buf){C.resume().catch(()=>{});play(s.t);vol()}else ready(s.t||0)}else vol()}
addEventListener('pageshow',e=>{if(e.persisted)start()});
start();
})();
