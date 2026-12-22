(()=>{
const sec=document.getElementById('reel'); if(!sec) return;
const $=s=>sec.querySelector(s), v=$('video'), screen=$('.reel-screen'), line=$('.reel-line path'),
  glow=$('.reel-glow'), words=sec.querySelectorAll('.reel-word'), bar=$('.reel-bar'), list=$('.reel-chapters'),
  soundBtn=$('[data-sound]'), fullBtn=$('[data-full]'), nav=document.querySelector('.nav');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches, saver=navigator.connection?.saveData;
const END=27, CH=[['Idea',0],['This site',3],['Mersal',7.3],['TaskMind',11.2],['Ajir',13.8],['Web work',16.7],['Outro',23.4]];
let visible=false, userPaused=reduce||!!saver, raf=0, last=0;

sec.classList.add('live'); if(!reduce) sec.classList.add('motion');
v.controls=false; v.muted=true; v.loop=true;

const label=()=>soundBtn.textContent=v.ended?'Watch again':v.paused?'Play':v.muted?'Play with sound':'Mute';
const play=()=>v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})});
const withSound=restart=>{userPaused=false;v.muted=false;v.loop=false;if(restart||v.ended)v.currentTime=0;play();label()};

const chapters=CH.map(([name,start],i)=>{
  const end=CH[i+1]?CH[i+1][1]:END, b=document.createElement('button');
  b.type='button';b.className='reel-ch';b.style.flex=`${end-start} 1 0`;b.innerHTML=`<i></i>${name}`;
  b.setAttribute('aria-label',`Jump to ${name}`);
  b.onclick=()=>{userPaused=false;const go=()=>v.currentTime=start+.05;v.readyState?go():v.addEventListener('loadedmetadata',go,{once:true});play()};
  list.appendChild(b);return{b,start,end};
});

const ctx=glow.getContext('2d');
const tick=t=>{
  chapters.forEach(c=>{const f=Math.min(1,Math.max(0,(v.currentTime-c.start)/(c.end-c.start)));
    c.b.style.setProperty('--f',f);c.b.classList.toggle('on',f>0&&f<1)});
  if(t-last>120&&v.readyState>1){last=t;ctx.drawImage(v,0,0,32,18)}
  raf=visible&&!v.paused?requestAnimationFrame(tick):0;
};
const run=()=>{if(!raf)raf=requestAnimationFrame(tick)};
v.addEventListener('play',()=>{run();label()});
['pause','ended','volumechange'].forEach(e=>v.addEventListener(e,label));
v.addEventListener('seeked',run);

soundBtn.onclick=()=>{if(v.paused||v.muted)withSound(!v.paused&&v.muted);else{v.muted=true;v.loop=true}label()};
screen.onclick=()=>{if(document.fullscreenElement)return;if(v.paused){userPaused=false;play()}else{userPaused=true;v.pause()}};
fullBtn.onclick=()=>{withSound(false);if(v.requestFullscreen)v.requestFullscreen();else if(v.webkitEnterFullscreen){const go=()=>v.webkitEnterFullscreen();v.readyState?go():v.addEventListener('loadedmetadata',go,{once:true})}};
document.addEventListener('fullscreenchange',()=>v.controls=document.fullscreenElement===v);

new IntersectionObserver(([e])=>{visible=e.isIntersecting;
  if(!visible)v.pause();else if(!userPaused&&!v.ended){play();run()}},{threshold:.25}).observe(screen);
new IntersectionObserver(([e])=>nav?.classList.toggle('on-dark',e.isIntersecting),{rootMargin:'0px 0px -92% 0px'}).observe(sec);

// "Watch Intro" in the hero: sound must start inside the click itself
document.querySelector('a.watch')?.addEventListener('click',e=>{
  e.preventDefault();withSound(true);
  const top=sec.getBoundingClientRect().top+scrollY;
  scrollTo({top:reduce?top:top+(sec.offsetHeight-innerHeight)*.8,behavior:reduce?'auto':'smooth'});
});
label();
if(reduce) return;

// the portal: an "A" (with its counter) that unfolds into the full 16:9 frame
const A=[[700,0],[900,0],[1250,900],[1025,900],[943,690],[657,690],[575,900],[350,900]],
      R=[[0,0],[1600,0],[1600,900],[1025,900],[943,900],[657,900],[575,900],[0,900]],
      H=[[800,260],[901,520],[699,520]];
const clamp=x=>Math.min(1,Math.max(0,x)), ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const pct=([x,y])=>`${(x/16).toFixed(2)}% ${(y/9).toFixed(2)}%`;
let queued=0;
const paint=()=>{
  queued=0; const r=sec.getBoundingClientRect(), h=innerHeight;
  if(r.bottom<0||r.top>h) return;
  const p=clamp(-r.top/(r.height-h)), m=ease(clamp((p-.08)/.6));
  const o=A.map((a,i)=>mix(a,R[i],m)), k=H.map(a=>mix(a,[800,390],clamp(m*1.6)));
  screen.style.clipPath=m>=1?'none':`polygon(evenodd,${[...o,o[0],...k,k[0],o[0]].map(pct).join(',')})`;
  line.setAttribute('d',`M${o.join('L')}Z`+(m<.6?`M${k.join('L')}Z`:''));
  line.style.strokeDashoffset=1-clamp((h-r.top)/h*1.1-.1);
  line.style.opacity=1-clamp(m*1.8);
  const mob=innerWidth<=720;
  words.forEach((w,i)=>{const d=(i?1:-1)*m;w.style.transform=mob?`translateY(${d*30}vh)`:`translateX(${d*35}vw)`;w.style.opacity=1-clamp(m*1.7)});
  glow.style.opacity=m*.4;
  const ready=clamp((m-.75)*4); bar.style.opacity=ready; bar.style.visibility=ready?'visible':'hidden';
};
const queue=()=>{if(!queued)queued=requestAnimationFrame(paint)};
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);paint();
})();
