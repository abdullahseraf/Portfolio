// A few hero items start out of place; a cursor drags them back. Runs on every visit and ends on an Enter
// button: that click is what lets the showreel play with sound later.
(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
// always start from the top, also after a refresh on #projects etc.
history.scrollRestoration='manual';
if(location.hash)history.replaceState(null,'',location.pathname+location.search);
scrollTo({top:0,behavior:'instant'});
const items=['.nav .logo','.nav .links','.nav .talk','.nh .role','.nh h1','.nh>.lead-in','.nh>.btn-dark'].map(s=>document.querySelector(s))
  .filter(e=>e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'); // hidden menu links on mobile are skipped
items.forEach(e=>e.classList.add('off'));
document.body.insertAdjacentHTML('beforeend','<svg id="mouse" width="30" height="34" viewBox="0 0 30 34" aria-hidden="true"><path d="M3 2v25l7-6 5 11 6-3-5-10h10z" fill="#171717" stroke="#fff" stroke-width="2"/></svg>');
const m=document.getElementById('mouse'), timers=[];
// Skip goes straight to the site; its click also unlocks the showreel sound
const skip=document.body.appendChild(document.createElement('button'));
skip.type='button';skip.id='skip';skip.textContent='Skip';
skip.onclick=()=>{stop();skip.remove()};
let x=innerWidth*.85, y=innerHeight*.8, done=false;
const move=(nx,ny,ms,ease)=>{m.animate([{transform:`translate(${x}px,${y}px)`},{transform:`translate(${nx}px,${ny}px)`}],{duration:ms,easing:ease,fill:'forwards'});x=nx;y=ny};
const centre=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2+scrollX,Math.min(r.top+r.height/2,innerHeight-50)+scrollY]};
const wait=ms=>new Promise(f=>timers.push(setTimeout(f,ms)));
const skipOn=['pointerdown','keydown','wheel','touchstart','resize'];
// skipping the animation still lands on the Enter screen
function stop(){done=true;timers.forEach(clearTimeout);items.forEach(e=>e.classList.remove('off','drag'));m.remove();
  skipOn.forEach(n=>removeEventListener(n,end));}
function end(e){if(done||(e&&(e.target===skip||e.key==='Tab'||(e.key&&document.activeElement===skip))))return;stop();skip.remove();
  const say=document.body.appendChild(document.createElement('div'));say.id='say';
  say.innerHTML='<span>That’s what I do.</span><button type="button">Enter →</button>';
  document.documentElement.style.overflow='hidden';
  say.animate([{opacity:0},{opacity:1}],{duration:500,fill:'both'});
  const btn=say.querySelector('button');btn.focus({preventScroll:true});
  btn.onclick=()=>{document.documentElement.style.overflow='';say.style.pointerEvents='none';
    say.animate([{opacity:1},{opacity:0}],{duration:500,fill:'forwards'}).onfinish=()=>say.remove()};
}
skipOn.forEach(n=>addEventListener(n,end,{passive:true}));
move(x,y,1,'linear');
(async()=>{
  await wait(600);
  for(const el of items){
    if(done)return;
    move(...centre(el),260,'ease-in-out'); await wait(280);
    // measure the resting place, then pull the item there
    el.classList.remove('off');const to=centre(el);el.classList.add('off');el.offsetWidth;
    el.classList.add('drag');el.classList.remove('off');
    move(...to,420,'cubic-bezier(.3,1.3,.5,1)'); await wait(440);
  }
  move(x+120,y+160,250,'ease-in'); await wait(500);
  if(done)return;
  end();
})();
})();
