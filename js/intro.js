// Fast, non-blocking reveal + desktop hero hover spotlight (respects deep-link #hashes).
(()=>{
const html=document.documentElement;
const curtain=document.getElementById('curtain');
const hero=document.getElementById('home');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;

const openCurtain=()=>{
  html.classList.add('ready');
  if(hero) hero.classList.add('fx-go');
  if(!curtain) return;
  curtain.classList.add('go');
  setTimeout(()=>curtain.remove(),600);
};

if(hero&&fine&&!reduce){
  let raf=0, px=0, py=0;
  const paint=()=>{
    raf=0;
    hero.style.setProperty('--mx',`${px}px`);
    hero.style.setProperty('--my',`${py}px`);
  };
  hero.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    const r=hero.getBoundingClientRect();
    px=e.clientX-r.left;
    py=e.clientY-r.top;
    hero.classList.add('fx-on');
    if(!raf)raf=requestAnimationFrame(paint);
  },{passive:true});
  hero.addEventListener('pointerleave',()=>hero.classList.remove('fx-on'));
}

if(reduce||location.hash){
  html.classList.add('ready');
  if(hero) hero.classList.add('fx-go');
  if(curtain) curtain.remove();
  if(location.hash){
    const target=document.querySelector(location.hash);
    if(target) requestAnimationFrame(()=>target.scrollIntoView({behavior:'instant'}));
  }
  return;
}

setTimeout(openCurtain,280);
})();
