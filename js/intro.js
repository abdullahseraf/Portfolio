// Opening curtain reveals the ALREADY-scattered hero, then a cursor drags items back into place.
// Also powers the hero hover spotlight (Figma tools on the left, code on the right).
(()=>{
const html=document.documentElement;
const curtain=document.getElementById('curtain');
const hero=document.getElementById('home');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;

const fxGo=()=>hero&&hero.classList.add('fx-go');
setTimeout(fxGo,12000); // safety net

const openCurtain=()=>{
  if(html.classList.contains('ready'))return;
  html.classList.add('ready');
  if(!curtain)return;
  curtain.classList.add('go');
  setTimeout(()=>curtain.remove(),1250);
};

// Hero interactive spotlight: Figma tools (left) + Code (right)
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

// Phones: same spotlight, follows the finger; drifts on its own when not touched.
if(hero&&!reduce&&matchMedia('(max-width:900px)').matches){
  const dot=hero.appendChild(document.createElement('i'));dot.className='tdot';dot.setAttribute('aria-hidden','true');
  let tx=0,ty=0,x=0,y=0,touched=-9999,raf=0,visible=true;
  const set=e=>{const r=hero.getBoundingClientRect(),p=e.touches[0];tx=p.clientX-r.left;ty=p.clientY-r.top;touched=performance.now();dot.classList.add('show')};
  hero.addEventListener('touchstart',set,{passive:true});
  hero.addEventListener('touchmove',set,{passive:true});
  ['touchend','touchcancel'].forEach(n=>hero.addEventListener(n,()=>dot.classList.remove('show')));
  const loop=t=>{
    if(t-touched>2200){tx=hero.clientWidth*(.5+.32*Math.sin(t/1700));ty=hero.clientHeight*(.62+.27*Math.sin(t/2600))}
    x+=(tx-x)*.12;y+=(ty-y)*.12;
    hero.style.setProperty('--mx',x.toFixed(0)+'px');hero.style.setProperty('--my',y.toFixed(0)+'px');
    dot.style.transform=`translate(${x}px,${y}px)`;
    raf=visible?requestAnimationFrame(loop):0;
  };
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&!raf)raf=requestAnimationFrame(loop)}).observe(hero);
}

// Respect only reduced motion; clear any leftover #hash so refreshing/reopening always replays the intro.
if(reduce){
  html.classList.add('ready');
  if(curtain)curtain.remove();
  fxGo();
  return;
}

// First visit: full intro. Later visits: same drag, faster, hero only, no Enter screen.
let seen=false;
try{seen=!!sessionStorage.getItem('introSeen');sessionStorage.setItem('introSeen','1')}catch{}
if(seen&&location.hash){openCurtain();fxGo();return}
const k=seen?.5:1;

// First visit: start at the top so the intro is seen.
history.scrollRestoration='manual';
if(location.hash)history.replaceState(null,'',location.pathname+location.search);
scrollTo({top:0,behavior:'instant'});

const dragSelectors=[...(seen?[]:['.nav .logo','.nav .links','.nav .talk','.nh .role']),'.nh h1','.nh>.lead-in','.nh>.btn-dark'];
const items=dragSelectors
  .map(s=>document.querySelector(s))
  .filter(e=>e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');

// CRITICAL: Scatter elements IMMEDIATELY behind the closed curtain so they never flash
// in their final position before the intro starts!
items.forEach(e=>e.classList.add('off'));

const timers=[];
const wait=ms=>new Promise(f=>timers.push(setTimeout(f,ms*k)));
let done=false;

// Guaranteed fallback so the page can never stay hidden behind the curtain.
const fallback=setTimeout(()=>{
  openCurtain();
  items.forEach(e=>e.classList.remove('off','drag'));
},3500);

const startDragIntro=()=>{
  if(done||!items.length)return;

  document.body.insertAdjacentHTML('beforeend','<svg id="mouse" width="30" height="34" viewBox="0 0 30 34" aria-hidden="true"><path d="M3 2v25l7-6 5 11 6-3-5-10h10z" fill="#171717" stroke="#fff" stroke-width="2"/></svg>');
  const m=document.getElementById('mouse');

  const skip=document.body.appendChild(document.createElement('button'));
  skip.type='button';skip.id='skip';skip.textContent='Skip';

  let x=innerWidth*.85, y=innerHeight*.8;
  const move=(nx,ny,ms,ease)=>{m.animate([{transform:`translate(${x}px,${y}px)`},{transform:`translate(${nx}px,${ny}px)`}],{duration:ms*k,easing:ease,fill:'forwards'});x=nx;y=ny};
  const centre=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2+scrollX,Math.min(r.top+r.height/2,innerHeight-50)+scrollY]};
  const skipOn=['pointerdown','keydown','wheel','touchstart'];

  function stop(){
    if(done)return;
    done=true;
    clearTimeout(fallback);
    timers.forEach(clearTimeout);
    items.forEach(e=>e.classList.remove('off','drag'));
    m.remove();
    skip.remove();
    skipOn.forEach(n=>removeEventListener(n,end));
  }

  // Clicking Skip goes straight to the site without showing the Enter overlay.
  skip.onclick=()=>{stop();fxGo()};

  function end(e){
    if(done||(e&&(e.target===skip||e.key==='Tab'||(e.key&&document.activeElement===skip))))return;
    stop();
    if(seen){fxGo();return}
    const say=document.body.appendChild(document.createElement('div'));
    say.id='say';
    say.innerHTML=`<p class="say-kicker">Design &times; Code</p>
      <p class="say-title">
        <span><i style="--w:0">That’s</i></span>
        <span><i style="--w:1">what</i></span>
        <span><i style="--w:2">I</i></span>
        <span><i style="--w:3"><em>do.</em></i></span>
      </p>
      <span class="say-line" aria-hidden="true"></span>
      <button type="button"><span>Enter</span><b>→</b></button>`;
    html.style.overflow='hidden';
    say.animate([{opacity:0},{opacity:1}],{duration:420,fill:'both'});
    const btn=say.querySelector('button');
    btn.focus({preventScroll:true});
    btn.onclick=()=>{
      fxGo();
      html.style.overflow='';
      say.style.pointerEvents='none';
      say.classList.add('leave');
      setTimeout(()=>say.remove(),680);
    };
  }

  skipOn.forEach(n=>addEventListener(n,end,{passive:true}));
  move(x,y,1,'linear');

  (async()=>{
    await wait(250);
    for(const el of items){
      if(done)return;
      move(...centre(el),260,'ease-in-out'); await wait(280);
      el.classList.remove('off');
      const to=centre(el);
      el.classList.add('off');
      el.offsetWidth;
      el.classList.add('drag');
      el.classList.remove('off');
      move(...to,420,'cubic-bezier(.3,1.3,.5,1)'); await wait(440);
    }
    move(x+120,y+160,250,'ease-in'); await wait(450);
    if(done)return;
    end();
  })();
};

// Sequence: items start scattered behind curtain -> curtain lifts -> cursor drags them into place.
timers.push(setTimeout(()=>{
  clearTimeout(fallback);
  openCurtain();
  timers.push(setTimeout(startDragIntro,500*k));
},950*k));
})();