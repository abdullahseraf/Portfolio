// Projects (from https://abdullahseraf.github.io/Portfolio/). Featured = first three, as in the Figma design.
const PROJECTS = [
 {title:"Mersal",problem:"",role:"",result:"",badge:"Mobile App · Figma",img:"assets/mersal-1.webp",radius:20,g:["#f0efec","#c8c9cc"],link:"https://abdullahseraf.github.io/Mersal-Landing/",
  text:"Delivery app that matches a sender with the nearest courier. Arabic-first RTL interface, plus a landing page and a promo video.",tags:["Figma","UI/UX","Arabic RTL"]},
 {title:"TaskMind",problem:"",role:"",result:"",badge:"Mobile App",img:"assets/Taskmind.webp",g:["#f4eadb","#d8c3a5"],link:"",
  text:"Mobile app for goals, tasks and daily planning, with AI suggestions.",tags:["React Native","Expo","TypeScript"]},
 {title:"Ajir",problem:"",role:"",result:"",badge:"Google Play",img:"assets/Ajir.webp",g:["#ededeb","#b9babd"],link:"https://play.google.com/store/apps/details?id=com.anonymous.ajir&pli=1",
  text:"Prayer times by location, adhkar and Quran pages, with tracking and notifications.",tags:["React Native","Firebase","Adhan"]},
 {title:"Nike Store",device:"laptop",badge:"Web Project",img:"assets/nike.webp",g:["#f0efec","#c8c9cc"],link:"https://abdullahseraf.github.io/Nike-Store/",
  text:"Landing page for a shoe store, built with plain HTML, CSS and JavaScript.",tags:["HTML5","CSS3","JavaScript"]},
 {title:"Weather App",device:"laptop",badge:"Web Project",img:"assets/weather.webp",g:["#f4eadb","#d8c3a5"],link:"https://abdullahseraf.github.io/weather-app/",
  text:"Weather dashboard with current conditions and city search.",tags:["JavaScript","Weather API","CSS3"]},
 {title:"Adidas Concept",device:"laptop",badge:"Web Project",img:"assets/adidas-hero.webp",g:["#ededeb","#b9babd"],link:"https://abdullahseraf.github.io/Adidas/",
  text:"Landing page concept for Adidas: hero sections, streetwear picks and responsive product cards.",tags:["HTML5","CSS3","Responsive"]},
 {title:"نبض الحروف",device:"laptop",badge:"Figma UI/UX",img:"assets/nabdh-1.webp",g:["#f0efec","#c8c9cc"],link:"",
  text:"UI design for an Arabic poetry platform: poets and their works.",tags:["Figma","UI/UX","Arabic Typography"]},
 {title:"FitNest Store",device:"laptop",badge:"Figma UI/UX",img:"assets/fitnest.webp",g:["#f4eadb","#d8c3a5"],link:"",
  text:"Sports store UI and full UX flow, prototyped in Figma.",tags:["Figma","UI/UX","E-Commerce"]},
 {title:"Password Generator",device:"laptop",badge:"Web Project",img:"assets/pasword.webp",g:["#ededeb","#b9babd"],link:"https://abdullahseraf.github.io/Password-Generator/",
  text:"Password generator with adjustable options and one-click copy.",tags:["JavaScript","Web Crypto","CSS3"]},
 {title:"Portfolio Showcase",device:"laptop",badge:"Web Project",img:"assets/portfolio-showcase.webp",g:["#f0efec","#c8c9cc"],link:"https://abdullahseraf.github.io/Portfolio-v2/",
  text:"Portfolio site for a web developer: services, testimonials and projects.",tags:["HTML5","CSS3","JavaScript"]},
 {title:"JS Learning Platform",device:"laptop",badge:"Web Platform",img:"assets/alziro-3.webp",g:["#f4eadb","#d8c3a5"],link:"https://abdullahseraf.github.io/alziro-js/",
  text:"Platform for learning JavaScript with lessons, quizzes and exercises.",tags:["JavaScript","HTML5","Quizzes"]}
];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function card(p){
  const tag=p.link?'a':'div', href=p.link?` href="${p.link}" target="_blank" rel="noopener"`:'';
  const laptop=p.device==='laptop';
  const frame=laptop
    ? `<div class="laptop"><div class="screen"><img src="${p.img}" alt="${esc(p.title)} screenshot" loading="lazy" decoding="async"></div><div class="base"></div></div>`
    : `<div class="device"${p.radius?` style="border-radius:${p.radius}px"`:''}><img src="${p.img}" alt="${esc(p.title)} screenshot" loading="lazy" decoding="async"></div>`;
  return `<${tag} class="card"${href}>
    <div class="visual${laptop?' is-laptop':''}" style="--g1:${p.g[0]};--g2:${p.g[1]}">
      <i class="v-ring"><b class="v-sphere"></b></i>
      ${frame}
      <span class="badge-pill">${esc(p.badge)}</span>
    </div>
    <div class="info">
      <div class="title-row"><h3>${esc(p.title)}</h3><span class="go">↗</span></div>
      <p>${esc(p.text)}</p>
      ${[['Problem',p.problem],['My role',p.role],['Result',p.result]].filter(x=>x[1]).map(([k,v])=>`<p class="case"><b>${k}:</b> ${esc(v)}</p>`).join('')}
      <div class="tags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>
    </div></${tag}>`;
}
document.getElementById('featured-cards').innerHTML=PROJECTS.slice(0,3).map(card).join('');
document.getElementById('all-projects').innerHTML=PROJECTS.slice(3).map(card).join('');
const more=document.getElementById('all-projects'), tg=document.getElementById('toggle');
tg.addEventListener('click',e=>{e.preventDefault();const o=more.classList.toggle('open');tg.querySelector('span').textContent=o?'Show Less':'All Projects';if(o)more.scrollIntoView({behavior:'smooth',block:'nearest'})});

// thin gold scroll-progress line
(()=>{const b=document.createElement('i');b.className='progress';document.body.appendChild(b);
  const u=()=>{const m=document.documentElement.scrollHeight-innerHeight;b.style.setProperty('--p',m>0?(scrollY/m).toFixed(4):0)};
  addEventListener('scroll',u,{passive:true});addEventListener('resize',u);u()})();

// nav: active link + mobile menu
const links=[...document.querySelectorAll('#links a')], burger=document.getElementById('burger'), menu=document.getElementById('links');
burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
links.forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));
const ids=['home','projects','about','skills','contact'];
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const h='#'+e.target.id;links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')===h))}}),{rootMargin:'-45% 0px -50% 0px'});
  ids.forEach(id=>{const el=document.getElementById(id);if(el)io.observe(el)});
}

// flip the navbar to its light-on-dark look while the dark contact section sits under it
if('IntersectionObserver' in window){
  const nav=document.querySelector('.nav'), dark=document.getElementById('contact');
  if(nav&&dark) new IntersectionObserver(es=>es.forEach(e=>nav.classList.toggle('on-dark',e.isIntersecting)),{rootMargin:'0px 0px -92% 0px'}).observe(dark);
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
    new IntersectionObserver(es=>es.forEach(e=>hero.classList.toggle('off',!e.isIntersecting))).observe(hero);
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
