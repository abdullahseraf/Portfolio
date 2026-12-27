// Interactive Wireframe-to-Product Showcase
const PROJECTS = [
  {
    num: "01",
    title: "Mersal",
    category: "MOBILE APP",
    type: "mobile",
    img: "assets/projects/mersal-app.png",
    link: "https://abdullahseraf.github.io/Mersal-Landing/",
    text: "Delivery app matching senders with the nearest courier through an Arabic-first RTL experience.",
    problem: "Coordinating local deliveries without clear live status or courier matching.",
    role: "UI/UX Design & Mobile Frontend",
    result: "Full Arabic RTL app flow, landing page & admin dashboard.",
    figmaTags: ["Frame / Home", "Auto layout · 16", "Courier Card"],
    techTags: ["React Native", "Expo · TypeScript"]
  },
  {
    num: "02",
    title: "TaskMind",
    category: "MOBILE APP",
    type: "mobile",
    img: "assets/projects/taskmind-app.png",
    link: "",
    text: "Goals, tasks and daily planning, with AI suggestions.",
    problem: "Users overwhelmed by scattered to-do lists and unclear daily priorities.",
    role: "Product Design & Full-Stack Mobile",
    result: "AI-assisted daily planner with focus timer & habit tracking.",
    figmaTags: ["Frame / Home", "Auto layout · 16", "Task Card"],
    techTags: ["React Native", "Expo · TypeScript"]
  },
  {
    num: "03",
    title: "Ajir",
    category: "MOBILE APP",
    type: "mobile",
    img: "assets/projects/ajir-app.png",
    link: "https://play.google.com/store/apps/details?id=com.anonymous.ajir&pli=1",
    text: "Prayer times by location, adhkar and Quran pages with daily tracking.",
    problem: "Keeping daily worship habits consistent in one calm, distraction-free app.",
    role: "UI/UX Design & React Native Dev",
    result: "Published on Google Play with prayer tracker, Quran & Adhkar.",
    figmaTags: ["Frame / Prayers", "Auto layout · 12", "Tracker Row"],
    techTags: ["React Native", "Firebase · Adhan"]
  },
  {
    num: "04",
    title: "JS Learning",
    category: "WEB",
    type: "web",
    img: "assets/projects/alziro-web.png",
    link: "https://abdullahseraf.github.io/alziro-js/",
    text: "Interactive JavaScript learning platform with structured lessons, quizzes and exercises.",
    problem: "Making core JavaScript concepts approachable for Arabic-speaking beginners.",
    role: "UI Design & Frontend Development",
    result: "Structured lessons with interactive quizzes and instant feedback.",
    figmaTags: ["Frame / Desktop", "Lesson Grid"],
    techTags: ["JavaScript", "HTML5 · CSS3"]
  },
  {
    num: "05",
    title: "Adidas Concept",
    category: "WEB",
    type: "web",
    img: "assets/projects/adidas-web.png",
    link: "https://abdullahseraf.github.io/Adidas/",
    text: "Streetwear landing page concept with bold typography and responsive product cards.",
    problem: "Presenting seasonal drops with fast visual hierarchy across screen sizes.",
    role: "UI Concept & Frontend Dev",
    result: "Clean responsive grid with smooth hover states & card layout.",
    figmaTags: ["Frame / Desktop", "Product Grid"],
    techTags: ["HTML5 · CSS3", "Responsive"]
  }
];

(() => {
  const device = document.getElementById('sc-device');
  if (!device) return;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const elKicker = document.getElementById('sc-kicker');
  const elTitle = document.getElementById('sc-title');
  const elDesc = document.getElementById('sc-desc');
  const elProblem = document.getElementById('sc-problem');
  const elRole = document.getElementById('sc-role');
  const elResult = document.getElementById('sc-result');
  const elLink = document.getElementById('sc-link');
  const elWatermark = document.getElementById('sc-watermark');
  const elFloatL = document.getElementById('sc-float-left');
  const elFloatR = document.getElementById('sc-float-right');
  const elShot = document.getElementById('sc-shot');
  const elWire = document.getElementById('sc-wireframe');
  const elDivider = document.getElementById('sc-divider');
  const elViewport = document.getElementById('sc-viewport');
  const elList = document.getElementById('sc-list');
  const elNext = document.getElementById('sc-next');
  const elNextLabel = document.getElementById('sc-next-label');
  const elUrlBar = document.getElementById('sc-url-bar');
  const elMobileBar = document.getElementById('sc-mobile-bar');
  const elLiveBadge = document.getElementById('sc-live-badge');
  const stage = document.getElementById('showcase-stage');

  let activeIdx = 0;
  let splitPct = 12;

  const setSplit = pct => {
    splitPct = Math.max(8, Math.min(92, pct));
    device.style.setProperty('--split', splitPct.toFixed(1) + '%');
    elDivider.setAttribute('aria-valuenow', String(Math.round(splitPct)));
  };

  const wireframeMarkup = type => type === 'mobile'
    ? `<div class="wf-bar"><span class="wf-pill" style="width:46%"></span><span class="wf-dot"></span></div>
       <div class="wf-box wf-hero wf-skel"><span class="wf-line w70"></span><span class="wf-line w45"></span><span class="wf-pill" style="width:52%;margin-top:auto"></span></div>
       <div class="wf-row"><div class="wf-box wf-card wf-skel"><span class="wf-line w45"></span><span class="wf-line w70"></span></div><div class="wf-box wf-card wf-skel"><span class="wf-line w45"></span><span class="wf-line w70"></span></div></div>
       <div class="wf-box wf-list wf-skel"><span class="wf-line w85"></span><span class="wf-line w45"></span></div>
       <div class="wf-box wf-list wf-skel"><span class="wf-line w70"></span><span class="wf-line w45"></span></div>
       <div class="wf-box wf-nav"><span class="wf-dot"></span><span class="wf-dot"></span><span class="wf-dot"></span><span class="wf-dot"></span></div>`
    : `<div class="wf-bar"><span class="wf-pill" style="width:74px"></span><span class="wf-pill" style="width:156px"></span><span class="wf-dot"></span></div>
       <div class="wf-web-hero">
         <div class="wf-web-copy">
           <span class="wf-pill" style="width:62%"></span>
           <div class="wf-box wf-skel" style="height:48px"><span class="wf-line w85"></span><span class="wf-line w45"></span></div>
           <div class="wf-box wf-skel" style="height:30px;width:82%"><span class="wf-line w70"></span></div>
           <span class="wf-pill" style="width:98px;height:24px;margin-top:6px"></span>
         </div>
         <div class="wf-web-circle"><span class="wf-cross"></span></div>
       </div>`;

  const renderNav = () => {
    if (!elList.children.length) {
      elList.innerHTML = PROJECTS.map((p, i) => `
        <li>
          <button type="button" class="sc-item-btn" data-idx="${i}">
            <span>${p.num} ${esc(p.title)}</span>
          </button>
        </li>`).join('');
    }
    [...elList.querySelectorAll('.sc-item-btn')].forEach((b, i) => {
      const on = i === activeIdx;
      b.classList.toggle('on', on);
      if (on) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });

    if (elMobileBar) {
      if (!elMobileBar.children.length) {
        elMobileBar.innerHTML = PROJECTS.map((p, i) => `
          <button type="button" class="sc-m-pill" data-idx="${i}">
            <b>${p.num}</b><span>${esc(p.title)}</span>
          </button>`).join('');
      }
      [...elMobileBar.querySelectorAll('.sc-m-pill')].forEach((b, i) => {
        const on = i === activeIdx;
        b.classList.toggle('on', on);
        if (on) b.setAttribute('aria-current', 'true');
        else b.removeAttribute('aria-current');
      });
      const activePill = elMobileBar.querySelector('.sc-m-pill.on');
      if (activePill) {
        const a = activePill.getBoundingClientRect(), bar = elMobileBar.getBoundingClientRect();
        elMobileBar.scrollBy({ left: a.left - bar.left - (bar.width - a.width) / 2, behavior: 'smooth' });
      }
    }
    const next = PROJECTS[(activeIdx + 1) % PROJECTS.length];
    elNextLabel.textContent = `NEXT — ${next.title}`;
  };

  const selectProject = idx => {
    activeIdx = (idx + PROJECTS.length) % PROJECTS.length;
    const p = PROJECTS[activeIdx];
    elKicker.textContent = `${p.num} · ${p.category}`;
    elTitle.textContent = p.title;
    elDesc.textContent = p.text;
    elProblem.textContent = p.problem;
    elRole.textContent = p.role;
    elResult.textContent = p.result;
    elWatermark.textContent = p.num;

    if (elLink) {
      if (p.link) {
        elLink.href = p.link;
        elLink.classList.remove('is-hidden');
      } else {
        elLink.classList.add('is-hidden');
      }
    }
    if (elLiveBadge) elLiveBadge.classList.toggle('is-hidden', !p.link);

    device.classList.add('is-switching');
    setTimeout(() => device.classList.remove('is-switching'), 220);

    device.classList.toggle('is-mobile', p.type === 'mobile');
    device.classList.toggle('is-web', p.type === 'web');
    if (elUrlBar) {
      elUrlBar.textContent = p.link ? p.link.replace(/^https?:\/\//, '').replace(/\/$/, '') : 'abdullahseraf.github.io';
    }
    elShot.src = p.img;
    elShot.alt = `${p.title} live screenshot`;
    elWire.innerHTML = wireframeMarkup(p.type);

    const icons = ["▢", "✦", "◈"];
    elFloatL.innerHTML = p.figmaTags.map((t, i) => `<span class="sc-pill"><i class="ic">${icons[i % icons.length]}</i>${esc(t)}</span>`).join('');
    elFloatR.innerHTML = p.techTags.map(t => `<span class="sc-pill">${esc(t)}</span>`).join('');
    setSplit(splitPct);
    renderNav();
  };

  elList.addEventListener('click', e => {
    const btn = e.target.closest('.sc-item-btn');
    if (btn) selectProject(Number(btn.dataset.idx));
  });
  if (elMobileBar) {
    elMobileBar.addEventListener('click', e => {
      const btn = e.target.closest('.sc-m-pill');
      if (btn) selectProject(Number(btn.dataset.idx));
    });
  }
  elNext.addEventListener('click', () => selectProject(activeIdx + 1));

  // Pointer drag on split handle
  let dragging = false;
  const updateFromClientX = clientX => {
    const r = elViewport.getBoundingClientRect();
    if (!r.width) return;
    setSplit(((clientX - r.left) / r.width) * 100);
  };
  elDivider.addEventListener('pointerdown', e => {
    dragging = true;
    elDivider.classList.add('dragging');
    elDivider.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  });
  elDivider.addEventListener('pointermove', e => {
    if (dragging) updateFromClientX(e.clientX);
  });
  const stopDrag = () => {
    dragging = false;
    elDivider.classList.remove('dragging');
  };
  elDivider.addEventListener('pointerup', stopDrag);
  elDivider.addEventListener('pointercancel', stopDrag);
  elDivider.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') setSplit(splitPct - 5);
    if (e.key === 'ArrowRight') setSplit(splitPct + 5);
  });

  // Gentle 3D mouse tilt + glare on device stage
  if (stage && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    stage.addEventListener('pointermove', e => {
      if (dragging) return;
      const r = stage.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      device.style.transform = `rotateY(${(nx * 8).toFixed(2)}deg) rotateX(${(-ny * 6).toFixed(2)}deg)`;
      device.style.setProperty('--gx', `${((nx + 0.5) * 100).toFixed(1)}%`);
      device.style.setProperty('--gy', `${((ny + 0.5) * 100).toFixed(1)}%`);
    });
    stage.addEventListener('pointerleave', () => {
      device.style.transform = '';
    });
  }

  selectProject(0);
  setSplit(12);
})();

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

// dynamic copyright year
const yrEl=document.getElementById('yr');if(yrEl)yrEl.textContent=new Date().getFullYear();

// nav: active link + mobile menu
const links=[...document.querySelectorAll('#links a')], burger=document.getElementById('burger'), menu=document.getElementById('links'), navWrap=document.querySelector('.nav');
const closeMenu=()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded','false')};
burger.addEventListener('click',e=>{e.stopPropagation();const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',String(o))});
links.forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('click',e=>{
  if(menu.classList.contains('open')&&navWrap&&!navWrap.contains(e.target))closeMenu();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.classList.contains('open')){closeMenu();burger.focus();}
});
const ids=['home','projects','skills','about','contact'];
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const h='#'+e.target.id;links.forEach(a=>{const on=a.getAttribute('href')===h;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');})}}),{rootMargin:'-45% 0px -50% 0px'});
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
