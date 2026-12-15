'use strict';
const $=s=>document.querySelector(s);
const icons={home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',program:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 15h3m3 0h2"/>',menu:'<path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v19M20 3c-3 2-4 5-4 9h4m0-9v19"/>',seating:'<path d="M3 21v-2a4 4 0 0 1 4-4h5a4 4 0 0 1 4 4v2M16 15h1a4 4 0 0 1 4 4v2"/><circle cx="9.5" cy="7" r="4"/><path d="M16 3a4 4 0 0 1 0 8"/>',gallery:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m3 17 5-5 4 4 4-6 5 7"/>',share:'<path d="M12 16V3m-5 5 5-5 5 5M5 13v7h14v-7"/>',arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',pin:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',external:'<path d="M13 5h6v6m0-6-9 9M9 5H5v14h14v-4"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',play:'<path d="m8 5 12 7-12 7z"/>',pause:'<path d="M9 5v14M15 5v14"/>',chevronLeft:'<path d="m15 6-6 6 6 6"/>',chevronRight:'<path d="m9 6 6 6-6 6"/>',zoom:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5M8 10.5h5m-2.5-2.5v5"/>'};
const svg=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]||''}</svg>`;
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset=n=>window.EMBEDDED_PHOTOS?.[n]||`assets/${n}`;
const tabs=[['home','Home',''],['program','Program','Order of events'],['menu','Menu','Explore dinner'],['seating','Seating','Find your table'],['gallery','Gallery','Portrait collection']];
$('#nav').innerHTML=tabs.map(([id,label])=>`<button class="nav-item" data-go="${id}"><span class="nav-icon">${svg(id)}</span><span>${label}</span></button>`).join('');
$('#quick').innerHTML=tabs.slice(1).map(([id,label,desc])=>`<button class="quick-card" data-go="${id}"><span class="quick-icon">${svg(id)}</span><h3>${label}${svg('chevronRight')}</h3><p>${desc}</p></button>`).join('');
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=svg(e.dataset.icon));$('#share').innerHTML=svg('share');
let current='';function show(id,focus=false){if(!tabs.some(t=>t[0]===id))id='home';if(current===id)return;current=id;document.querySelectorAll('.page').forEach(e=>{e.hidden=e.id!==id;e.classList.toggle('active',e.id===id)});document.querySelectorAll('.nav-item').forEach(b=>{let selected=b.dataset.go===id;b.classList.toggle('active',selected);if(selected)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});window.scrollTo({top:0,behavior:"instant"});if(focus)$('#main').focus({preventScroll:true});document.dispatchEvent(new CustomEvent('program:pagechange',{detail:id}));}
function go(id){if(location.hash!==`#${id}`)location.hash=id;show(id,true)}document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});window.addEventListener('hashchange',()=>show(location.hash.slice(1),true));show(location.hash.slice(1)||'home');
$('#timeline').innerHTML=DATA.program.map(([t,title,desc,kind])=>`<article class="timeline-row"><time class="timeline-time">${esc(t)}</time><div class="timeline-track"><span class="timeline-dot"></span></div><div class="timeline-card"><span class="kind">${esc(kind)}</span><h3>${esc(title)}</h3>${desc?`<p>${esc(desc)}</p>`:''}</div></article>`).join('');
$('#menu-list').innerHTML=DATA.menu.map((m,i)=>`<article class="menu-card"><span class="eyebrow">0${i+1} / ${esc(m.sub)}</span><h2>${esc(m.title)}</h2>${m.items.map(x=>`<div class="menu-item">${esc(x)}</div>`).join('')}</article>`).join('');
const tableLabel=n=>n==='Head'?'Head Table':`Table ${n}`;const tableKeys=()=>['Head',...Object.keys(DATA.seats).filter(n=>n!=='Head')].filter(n=>DATA.seats[n]);const guests=Object.entries(DATA.seats).flatMap(([table,names])=>names.map(name=>({table,name})));const normal=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
function search(){const q=normal($('#guest-search').value);$('#clear-search').hidden=!q;const hint=$('#search-hint'),res=$('#seat-results');if(q.length<2){hint.textContent='Enter at least two letters to search.';res.innerHTML='';return}const results=guests.filter(g=>q.split(/\s+/).every(w=>normal(g.name).includes(w)));hint.textContent=results.length?`${results.length} ${results.length===1?'match':'matches'} found`:'No matches found. Check the spelling or ask an event host.';res.innerHTML=results.map(g=>`<div class="seat-result"><b>${esc(g.name)}</b><button class="seat-badge" data-table="${g.table}">${tableLabel(g.table)}</button></div>`).join('')}
$('#guest-search').addEventListener('input',search);$('#clear-search').addEventListener('click',()=>{$('#guest-search').value='';search();$('#guest-search').focus()});
$('#table-grid').innerHTML=tableKeys().map(n=>`<button class="table-button ${n==='Head'?'head-table-button':''}" data-table="${n}" aria-pressed="false"><small>${n==='Head'?'HONOUREES':'TABLE'}</small>${n==='Head'?'Head Table':n.padStart(2,'0')}</button>`).join('');let selectedTable=null;function table(n,scroll=false){if(!DATA.seats[n])return;selectedTable=n;document.querySelectorAll('.table-button').forEach(b=>{const yes=b.dataset.table===n;b.classList.toggle('selected',yes);b.setAttribute('aria-pressed',String(yes))});$('#table-details').innerHTML=`<div class="table-details"><span class="eyebrow">YOUR TABLE</span><h3>${tableLabel(n)}</h3><ul class="guest-list">${DATA.seats[n].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`;if(scroll)$('#table-details').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'})}document.addEventListener('click',e=>{let b=e.target.closest('[data-table]');if(b)table(b.dataset.table,true)});
$('#photo-count').textContent=`${DATA.photos.length} photos`;$('#gallery-grid').innerHTML=DATA.photos.map((n,i)=>`<button class="photo-button" data-photo="${i}" aria-label="View portrait ${i+1}"><img loading="lazy" src="${asset(n)}" alt="Birthday portrait ${i+1}"><span class="zoom">${svg('zoom')}</span></button>`).join('');
const light=$('#lightbox');let photo=0,timer=null,lastFocus=null;function renderPhoto(){const n=DATA.photos[photo];$('#full-photo').src=asset(n);$('#full-photo').alt=`Birthday portrait ${photo+1}`;$('#light-counter').textContent=`${photo+1} / ${DATA.photos.length}`;}function move(d){photo=(photo+d+DATA.photos.length)%DATA.photos.length;renderPhoto()}function play(on){if(timer)clearInterval(timer);timer=on?setInterval(()=>move(1),3500):null;$('#play-toggle').innerHTML=`${svg(timer?'pause':'play')} ${timer?'Pause':'Play'} Slideshow`;}function openPhoto(i,auto=false){lastFocus=document.activeElement;photo=i;renderPhoto();if(!light.open)light.showModal();document.body.style.overflow='hidden';play(auto);$('#close-light').focus()}function closePhoto(){if(light.open)light.close()}light.addEventListener('close',()=>{play(false);document.body.style.overflow='';lastFocus?.focus()});$('#gallery-grid').addEventListener('click',e=>{let b=e.target.closest('[data-photo]');if(b)openPhoto(+b.dataset.photo)});$('#slideshow').addEventListener('click',()=>openPhoto(0,true));$('#prev-photo').addEventListener('click',()=>move(-1));$('#next-photo').addEventListener('click',()=>move(1));$('#close-light').addEventListener('click',closePhoto);$('#play-toggle').addEventListener('click',()=>play(!timer));document.addEventListener('keydown',e=>{if(light.open){if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}});let startX=0;$('#full-photo').addEventListener('touchstart',e=>startX=e.changedTouches[0].screenX,{passive:true});$('#full-photo').addEventListener('touchend',e=>{let dx=e.changedTouches[0].screenX-startX;if(Math.abs(dx)>50)move(dx>0?-1:1)},{passive:true});
let toastTimer;function toast(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.hidden=true,3200)}$('#share').addEventListener('click',async()=>{if(location.protocol==='file:'){toast('Upload the website to hosting first to share a public link.');return}const url=location.href.split('#')[0];try{if(navigator.share){await navigator.share({title:'One Love — Pauline at 65',url});}else if(navigator.clipboard){await navigator.clipboard.writeText(url);toast('Program link copied.')}else{window.prompt('Copy the program link:',url)}}catch(e){if(e.name!=='AbortError')window.prompt('Copy the program link:',url)}});

/* Automatic page entrance + progressive below-the-fold reveal. */
(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const selector = [
    '.hero-photo', '.hero-copy', '.welcome', '.quick-card', '.venue', '.closing',
    '.page-intro', '.summary-strip', '.timeline-row', '.menu-banner',
    '.menu-card > .eyebrow', '.menu-card > h2', '.menu-item', '.search-card',
    '.table-heading', '.table-button', '.gallery-feature', '.gallery-heading',
    '.photo-button', '.footnote', '.creator-inner', '.photo-credit'
  ].join(',');
  let pending = [], frame = 0;
  function clear() {
    cancelAnimationFrame(frame); frame = 0; pending = [];
    document.querySelectorAll('.reveal-waiting,.reveal-enter,.reveal-in').forEach(el => {
      el.classList.remove('reveal-waiting','reveal-enter','reveal-in');
      el.style.removeProperty('--reveal-delay');
    });
  }
  function bounds() {
    const top = Math.max(0, document.querySelector('.topbar').getBoundingClientRect().bottom);
    const bottom = Math.min(window.innerHeight, document.querySelector('.bottom-nav').getBoundingClientRect().top);
    return {top, bottom};
  }
  function reveal(el, delay = 0, instant = false) {
    if (!el.classList.contains('reveal-waiting')) return;
    el.classList.remove('reveal-waiting');
    if (!instant) {
      el.style.setProperty('--reveal-delay', `${delay}ms`);
      el.classList.add('reveal-in');
    }
  }
  function scan() {
    frame = 0;
    if (motion.matches) return;
    const {top,bottom} = bounds();
    const atEnd = document.documentElement.scrollHeight - window.innerHeight - window.scrollY < 12;
    let i = 0;
    const eligible = pending.filter(el => el.classList.contains('reveal-waiting'))
      .map(el => ({el, r: el.getBoundingClientRect()}))
      .filter(({r}) => r.height > 0 && r.top <= bottom + (atEnd ? 100 : 75))
      .sort((a,b) => a.r.top - b.r.top || a.r.left - b.r.left);
    for (const {el,r} of eligible) {
      reveal(el, r.bottom <= top ? 0 : Math.min(i++ * 45, 135), r.bottom <= top);
    }
    pending = pending.filter(el => el.classList.contains('reveal-waiting'));
  }
  function schedule() { if (pending.length && !frame) frame = requestAnimationFrame(scan); }
  function begin() {
    clear();
    if (motion.matches) return;
    const active = document.querySelector('.page.active');
    if (!active) return;
    const {top,bottom} = bounds();
    let i = 0;
    // Never hide anything in the first viewport. Its entrance starts immediately,
    // at a readable opacity, without requiring the guest to move the screen.
    for (const el of active.querySelectorAll(selector)) {
      const r = el.getBoundingClientRect();
      if (!r.height) continue;
      if (r.top <= bottom + 75) {
        if (r.bottom > top && r.top < bottom) {
          el.style.setProperty('--reveal-delay', `${Math.min(i++ * 35, 105)}ms`);
          el.classList.add('reveal-enter');
        }
      } else {
        el.classList.add('reveal-waiting');
        pending.push(el);
      }
    }
    // Handle a font/image/layout change even before a user scrolls.
    schedule();
  }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule, {passive:true});
  window.addEventListener('load', schedule, {once:true});
  document.fonts?.ready.then(schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.querySelector('main'));
  document.addEventListener('program:pagechange', begin);
  document.addEventListener('focusin', e => {
    const el = e.target.closest('.reveal-waiting,.reveal-enter,.reveal-in');
    if (el) {
      reveal(el, 0, true); el.classList.remove('reveal-enter','reveal-in');
      el.style.removeProperty('--reveal-delay');
    }
  });
  document.addEventListener('animationend', e => {
    if (['page-content-in','scroll-content-in'].includes(e.animationName)) {
      e.target.classList.remove('reveal-enter','reveal-in');
      e.target.style.removeProperty('--reveal-delay');
    }
  });
  const change = () => { if (motion.matches) clear(); else begin(); };
  if (motion.addEventListener) motion.addEventListener('change', change);
  else if (motion.addListener) motion.addListener(change);
  begin();
})();
