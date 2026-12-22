// Projects (from https://abdullahseraf.github.io/Portfolio/). Featured = first three, as in the Figma design.
const PROJECTS = [
 {title:"Mersal",cat:"mobile design",badge:"Mobile App · Figma",img:"assets/mersal-1.webp",radius:20,g:["#f0efec","#c8c9cc"],link:"https://abdullahseraf.github.io/Mersal-Landing/",
  text:"Delivery app that matches a sender with the nearest courier. Arabic-first RTL interface, plus a landing page and a promo video.",tags:["Figma","UI/UX","Arabic RTL"]},
 {title:"TaskMind",cat:"mobile",badge:"Mobile App",img:"assets/Taskmind.webp",g:["#f4eadb","#d8c3a5"],link:"",
  text:"Mobile app for goals, tasks and daily planning, with AI suggestions.",tags:["React Native","Expo","TypeScript"]},
 {title:"Ajir",cat:"mobile",badge:"Google Play",img:"assets/Ajir.webp",g:["#ededeb","#b9babd"],link:"https://play.google.com/store/apps/details?id=com.anonymous.ajir&pli=1",
  text:"Prayer times by location, adhkar and Quran pages, with tracking and notifications.",tags:["React Native","Firebase","Adhan"]},
 {title:"Nike Store",cat:"web",device:"laptop",badge:"Web Project",img:"assets/nike.webp",g:["#f0efec","#c8c9cc"],link:"https://abdullahseraf.github.io/Nike-Store/",
  text:"Landing page for a shoe store, built with plain HTML, CSS and JavaScript.",tags:["HTML5","CSS3","JavaScript"]},
 {title:"Weather App",cat:"web",device:"laptop",badge:"Web Project",img:"assets/weather.webp",g:["#f4eadb","#d8c3a5"],link:"https://abdullahseraf.github.io/weather-app/",
  text:"Weather dashboard with current conditions and city search.",tags:["JavaScript","Weather API","CSS3"]},
 {title:"Adidas Concept",cat:"web",device:"laptop",badge:"Web Project",img:"assets/adidas-hero.webp",g:["#ededeb","#b9babd"],link:"https://abdullahseraf.github.io/Adidas/",
  text:"Landing page concept for Adidas: hero sections, streetwear picks and responsive product cards.",tags:["HTML5","CSS3","Responsive"]},
 {title:"نبض الحروف",cat:"design",device:"laptop",badge:"Figma UI/UX",img:"assets/nabdh-1.webp",g:["#f0efec","#c8c9cc"],link:"",
  text:"UI design for an Arabic poetry platform: poets and their works.",tags:["Figma","UI/UX","Arabic Typography"]},
 {title:"FitNest Store",cat:"design",device:"laptop",badge:"Figma UI/UX",img:"assets/fitnest.webp",g:["#f4eadb","#d8c3a5"],link:"",
  text:"Sports store UI and full UX flow, prototyped in Figma.",tags:["Figma","UI/UX","E-Commerce"]},
 {title:"Password Generator",cat:"web",device:"laptop",badge:"Web Project",img:"assets/pasword.webp",g:["#ededeb","#b9babd"],link:"https://abdullahseraf.github.io/Password-Generator/",
  text:"Password generator with adjustable options and one-click copy.",tags:["JavaScript","Web Crypto","CSS3"]},
 {title:"Portfolio Showcase",cat:"web",device:"laptop",badge:"Web Project",img:"assets/portfolio-showcase.webp",g:["#f0efec","#c8c9cc"],link:"https://abdullahseraf.github.io/Portfolio-v2/",
  text:"Portfolio site for a web developer: services, testimonials and projects.",tags:["HTML5","CSS3","JavaScript"]},
 {title:"JS Learning Platform",cat:"web",device:"laptop",badge:"Web Platform",img:"assets/alziro-3.webp",g:["#f4eadb","#d8c3a5"],link:"https://abdullahseraf.github.io/alziro-js/",
  text:"Platform for learning JavaScript with lessons, quizzes and exercises.",tags:["JavaScript","HTML5","Quizzes"]}
];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function card(p){
  const tag=p.link?'a':'div', href=p.link?` href="${p.link}" target="_blank" rel="noopener"`:'';
  const laptop=p.device==='laptop';
  const frame=laptop
    ? `<div class="laptop"><div class="screen"><img src="${p.img}" alt="${esc(p.title)} screenshot" loading="lazy" decoding="async"></div><div class="base"></div></div>`
    : `<div class="device"${p.radius?` style="border-radius:${p.radius}px"`:''}><img src="${p.img}" alt="${esc(p.title)} screenshot" loading="lazy" decoding="async"></div>`;
  const arrow=p.link?'<span class="go" aria-hidden="true">↗</span>':'';
  return `<${tag} class="card${p.link?'':' no-link'}"${href}>
    <div class="visual${laptop?' is-laptop':''}" style="--g1:${p.g[0]};--g2:${p.g[1]}">
      <i class="v-ring"><b class="v-sphere"></b></i>
      ${frame}
      <span class="badge-pill">${esc(p.badge)}</span>
    </div>
    <div class="info">
      <div class="title-row"><h3>${esc(p.title)}</h3>${arrow}</div>
      <p>${esc(p.text)}</p>
      ${[['Problem',p.problem],['My role',p.role],['Result',p.result]].filter(x=>x[1]).map(([k,v])=>`<p class="case"><b>${k}:</b> ${esc(v)}</p>`).join('')}
      <div class="tags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>
    </div></${tag}>`;
}
const featBox=document.getElementById('featured-cards'), more=document.getElementById('all-projects'), tg=document.getElementById('toggle');
const filterBtns=[...document.querySelectorAll('#project-filters .flt')];
const renderProjects=(filter='all',reveal=false)=>{
  const list=filter==='all'?PROJECTS:PROJECTS.filter(p=>(p.cat||'').split(' ').includes(filter));
  if(filter==='all'){
    featBox.classList.remove('is-filtered');
    featBox.innerHTML=list.slice(0,3).map(card).join('');
    more.innerHTML=list.slice(3).map(card).join('');
    tg.style.display='';
  }else{
    featBox.classList.add('is-filtered');
    featBox.innerHTML=list.map(card).join('');
    more.innerHTML='';
    more.classList.remove('open');
    tg.querySelector('span').textContent='All Projects';
    tg.style.display='none';
  }
  if(reveal)[...featBox.querySelectorAll('.card'),...more.querySelectorAll('.card')].forEach(c=>c.classList.add('rv','in'));
};
renderProjects('all',false);
filterBtns.forEach(btn=>btn.addEventListener('click',()=>{
  filterBtns.forEach(b=>b.classList.toggle('on',b===btn));
  renderProjects(btn.dataset.filter,true);
}));
tg.addEventListener('click',e=>{e.preventDefault();const o=more.classList.toggle('open');tg.querySelector('span').textContent=o?'Show Less':'All Projects';if(o)more.scrollIntoView({behavior:'smooth',block:'nearest'})});

// one-click copy email button (Suggestion 2)
const copyBtn=document.getElementById('copy-email');
if(copyBtn){
  let ct=0;
  copyBtn.addEventListener('click',async()=>{
    const email=copyBtn.dataset.email;
    try{await navigator.clipboard.writeText(email)}
    catch{const t=document.createElement('textarea');t.value=email;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}
    copyBtn.textContent='Copied!';copyBtn.classList.add('copied');
    clearTimeout(ct);
    ct=setTimeout(()=>{copyBtn.textContent='Copy';copyBtn.classList.remove('copied')},2000);
  });
}

// thin gold scroll-progress line
(()=>{const b=document.createElement('i');b.className='progress';document.body.appendChild(b);
  const u=()=>{const m=document.documentElement.scrollHeight-innerHeight;b.style.setProperty('--p',m>0?(scrollY/m).toFixed(4):0)};
  addEventListener('scroll',u,{passive:true});addEventListener('resize',u);u()})();

// gentle, slower smooth scrolling on desktop mouse wheel (respects reduced motion & locked overlays)
(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  if(reduce||!fine)return;
  let cur=scrollY, target=scrollY, raf=0;
  const maxY=()=>Math.max(0,document.documentElement.scrollHeight-innerHeight);
  const tick=()=>{
    const diff=target-cur;
    if(Math.abs(diff)<0.5){cur=target;scrollTo({top:cur,behavior:'instant'});raf=0;return}
    cur+=diff*0.085;
    scrollTo({top:cur,behavior:'instant'});
    raf=requestAnimationFrame(tick);
  };
  addEventListener('wheel',e=>{
    if(e.ctrlKey||e.metaKey||document.documentElement.style.overflow==='hidden')return;
    const d=e.deltaMode===1?e.deltaY*32:e.deltaMode===2?e.deltaY*innerHeight:e.deltaY;
    if(!raf)cur=target=scrollY;
    target=Math.max(0,Math.min(maxY(),target+d*0.58));
    e.preventDefault();
    if(!raf)raf=requestAnimationFrame(tick);
  },{passive:false});
  addEventListener('scroll',()=>{if(!raf)cur=target=scrollY},{passive:true});
  addEventListener('resize',()=>{target=Math.min(target,maxY())});
})();

// nav: active link + mobile menu
const links=[...document.querySelectorAll('#links a')], burger=document.getElementById('burger'), menu=document.getElementById('links');
burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',String(o))});
links.forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded','false')}));
const ids=['home','projects','skills','about','contact'];
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const h='#'+e.target.id;links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')===h))}}),{rootMargin:'-45% 0px -50% 0px'});
  ids.forEach(id=>{const el=document.getElementById(id);if(el)io.observe(el)});
}

// shared dark-section tracker so #reel and #contact never overwrite each other
const navEl=document.querySelector('.nav'), darkSet=new Set();
window.__setDarkSection=(name,on)=>{if(!navEl)return;on?darkSet.add(name):darkSet.delete(name);navEl.classList.toggle('on-dark',darkSet.size>0)};
if('IntersectionObserver' in window){
  const dark=document.getElementById('contact');
  if(navEl&&dark) new IntersectionObserver(es=>es.forEach(e=>window.__setDarkSection('contact',e.isIntersecting)),{rootMargin:'0px 0px -92% 0px'}).observe(dark);
}

// ---------- motion ----------
(()=>{
  const html=document.documentElement, hero=document.getElementById('home');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  const h2s=[...document.querySelectorAll('h2')];
  const rv=[...document.querySelectorAll('.sec-head,.card,.about-intro,.point,.skill,.step,.currently,.contact .inner>*:not(h2)')];

  const words=(node,ctr)=>[...node.childNodes].forEach(n=>{
    if(n.nodeType===3){const f=document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;
        if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(' '));return}
        const w=document.createElement('span'),i=document.createElement('span');w.className='w';i.className='wi';i.style.setProperty('--w',ctr.n++);i.textContent=p;w.appendChild(i);f.appendChild(w)});
      n.replaceWith(f)}
    else if(n.nodeType===1&&n.tagName!=='BR')words(n,ctr)});
  h2s.forEach(h=>{h.setAttribute('aria-label',h.textContent.replace(/\s+/g,' ').trim());words(h,{n:0})});

  // 3) scroll reveals
  rv.forEach(el=>{el.classList.add('rv');const sib=[...el.parentElement.children].filter(c=>c.classList.contains('rv'));el.style.setProperty('--i',Math.min(sib.indexOf(el),6))});
  const targets=[...rv,...h2s];
  if(reduce||!('IntersectionObserver' in window)){targets.forEach(el=>el.classList.add('in'))}
  else{
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -3% 0px',threshold:0});
    targets.forEach(el=>io.observe(el));
  }
  if(reduce||!fine)return;

  // 5) iPhone/iPad-style pointer: free = small glass circle, buttons/links = it morphs around them and they lift,
  //    text = thin I-beam, project cards = larger circle labelled "Open"
  const cur=document.createElement('div');cur.className='cur';
  cur.innerHTML='<div class="cur-body"><span>Open</span></div>';
  document.body.appendChild(cur);
  const body=cur.firstChild, SNAP='a:not(.card),button', TEXT='p,h1,h2,h3,.kicker,.eyebrow-line span';
  let mx=0,my=0,cx=0,cy=0,run=0,live=false,state='',snap=null,snapR=0,textH=24,textEl=null,sw=0,sh=0,sr='';
  const setSnap=el=>{if(snap&&snap!==el)snap.style.transform='';snap=el;
    if(el){const br=getComputedStyle(el).borderTopLeftRadius;snapR=br.indexOf('%')>-1?-1:(parseFloat(br)||0)}};
  const tick=()=>{
    let tx=mx,ty=my,w=22,h=22,r='50%';
    if(snap&&snap.isConnected){const b=snap.getBoundingClientRect(),pad=8,bw=b.width+pad*2,bh=b.height+pad*2,mid=Math.min(bw,bh)/2;
      w=bw;h=bh;r=(snapR<0?mid:Math.min(snapR+pad,mid)).toFixed(1)+'px';
      const ox=b.left+b.width/2,oy=b.top+b.height/2;tx=ox+(mx-ox)*.12;ty=oy+(my-oy)*.12}
    else if(state==='text'){w=3;h=textH;r='3px'}
    else if(state==='card'){w=84;h=84}
    const k=snap?.22:.6;cx+=(tx-cx)*k;cy+=(ty-cy)*k;
    cur.style.transform=`translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
    w=Math.round(w);h=Math.round(h);
    if(w!==sw||h!==sh||r!==sr){sw=w;sh=h;sr=r;body.style.setProperty('--w',w+'px');body.style.setProperty('--h',h+'px');body.style.setProperty('--r',r)}
    run=(snap||Math.abs(tx-cx)>.1||Math.abs(ty-cy)>.1)?requestAnimationFrame(tick):0};
  addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    mx=e.clientX;my=e.clientY;
    if(!live){live=true;cx=mx;cy=my;html.classList.add('has-cur');cur.classList.add('show')}
    const t=e.target, card=t.closest('a.card'), sn=card?null:t.closest(SNAP), tx=(card||sn)?null:t.closest(TEXT);
    const s=card?'card':sn?'link':tx?'text':'';
    if(sn!==snap)setSnap(sn);
    if(tx&&tx!==textEl){textEl=tx;textH=Math.max(16,Math.round(parseFloat(getComputedStyle(tx).fontSize)*1.2))}
    if(s!==state){state=s;s?cur.dataset.s=s:cur.removeAttribute('data-s')}
    if(snap){const b=snap.getBoundingClientRect();
      snap.style.transform=`translate3d(${((mx-b.left-b.width/2)*.1).toFixed(1)}px,${((my-b.top-b.height/2)*.16).toFixed(1)}px,0) scale(1.04)`}
    cur.classList.toggle('light',!!t.closest('.contact,.reel'));
    if(!run)run=requestAnimationFrame(tick);
  },{passive:true});
  addEventListener('scroll',()=>{if(live&&!run)run=requestAnimationFrame(tick)},{passive:true});
  addEventListener('pointerdown',()=>cur.classList.add('down'));
  addEventListener('pointerup',()=>cur.classList.remove('down'));
  html.addEventListener('mouseleave',()=>{cur.classList.remove('show');setSnap(null);state='';cur.removeAttribute('data-s')});
  html.addEventListener('mouseenter',()=>{if(live)cur.classList.add('show')});
})();

// touch screens have no hover: the item in the middle of the screen gets the hover effect
(()=>{
  if(!matchMedia('(hover:none)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let q=0;
  const paint=()=>{q=0;const mid=innerHeight/2;
    document.querySelectorAll('.card,.skill,.step').forEach(el=>{const r=el.getBoundingClientRect();el.classList.toggle('focus',r.top<mid&&r.bottom>mid)})};
  addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(paint)},{passive:true});paint();
})();
