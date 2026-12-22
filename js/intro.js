// Opening curtain reveals the ALREADY-scattered hero, then a cursor drags items back into place.
// Also powers the hero hover spotlight (Figma tools on the left, code on the right).
(()=>{
const html=document.documentElement;
const curtain=document.getElementById('curtain');
const hero=document.getElementById('home');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;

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

// Respect only reduced motion; clear any leftover #hash so refreshing/reopening always replays the intro.
if(reduce){
  html.classList.add('ready');
  if(curtain)curtain.remove();
  return;
}

// If restored from browser back/forward cache, reload so the intro replays fresh every time.
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});

// Always reset hash and start at the top so the intro plays on every visit/refresh.
history.scrollRestoration='manual';
if(location.hash)history.replaceState(null,'',location.pathname+location.search);
scrollTo({top:0,behavior:'instant'});

const dragSelectors=['.nav .logo','.nav .links','.nav .talk','.nh .role','.nh h1','.nh>.lead-in','.nh>.btn-dark'];
const items=dragSelectors
  .map(s=>document.querySelector(s))
  .filter(e=>e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');

// CRITICAL: Scatter elements IMMEDIATELY behind the closed curtain so they never flash
// in their final position before the intro starts!
items.forEach(e=>e.classList.add('off'));

const timers=[];
const wait=ms=>new Promise(f=>timers.push(setTimeout(f,ms)));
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
  const move=(nx,ny,ms,ease)=>{m.animate([{transform:`translate(${x}px,${y}px)`},{transform:`translate(${nx}px,${ny}px)`}],{duration:ms,easing:ease,fill:'forwards'});x=nx;y=ny};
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
  skip.onclick=()=>stop();

  function end(e){
    if(done||(e&&(e.target===skip||e.key==='Tab'||(e.key&&document.activeElement===skip))))return;
    stop();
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
  timers.push(setTimeout(startDragIntro,500));
},950));
})();