'use strict';

/* IntersectionObserver fade-in */
(function(){
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
  },{threshold:.1,rootMargin:'0px 0px -40px 0px'});
  els.forEach(el=>io.observe(el));
})();

/* Header bg + floating CTA */
(function(){
  const hdr = document.getElementById('header');
  const fcta = document.getElementById('fcta');
  window.addEventListener('scroll',()=>{
    const y = window.scrollY;
    hdr && hdr.classList.toggle('bg',y>10);
    fcta && fcta.classList.toggle('show',y>500);
  },{passive:true});
})();

/* Smooth scroll */
document.addEventListener('click',e=>{
  const a = e.target.closest('[href^="#"]');
  if(!a) return;
  const id = a.getAttribute('href');
  if(id==='#') return;
  const el = document.querySelector(id);
  if(!el) return;
  e.preventDefault();
  const top = el.getBoundingClientRect().top + window.scrollY - 68 - 8;
  window.scrollTo({top,behavior:'smooth'});
});

/* Form */
(function(){
  const form = document.getElementById('contact-form');
  const btn  = document.getElementById('form-submit');
  if(!form||!btn) return;
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const name  = form.querySelector('#f-name')?.value.trim();
    const phone = form.querySelector('#f-phone')?.value.trim();
    if(!name){showErr(form.querySelector('#f-name'),'お名前を入力してください');return}
    if(!phone){showErr(form.querySelector('#f-phone'),'電話番号を入力してください');return}
    btn.disabled=true; btn.textContent='送信中...';
    setTimeout(()=>{
      form.innerHTML=`<div style="text-align:center;padding:40px 0">
        <div style="width:60px;height:60px;background:var(--line);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 20px">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="26" height="26"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <p style="font-family:'Noto Serif JP',serif;font-size:1.1rem;font-weight:700;color:var(--charcoal);margin-bottom:10px">送信が完了しました</p>
        <p style="font-size:.85rem;color:var(--muted);line-height:1.7">担当スタッフより折り返しご連絡いたします。</p>
      </div>`;
    },1200);
  });
  function showErr(el,msg){
    if(!el) return;
    el.style.borderColor='#e05';el.style.boxShadow='0 0 0 3px rgba(220,0,80,.1)';
    const p=document.createElement('p');
    p.textContent=msg;p.style.cssText='color:#e05;font-size:.72rem;margin-top:4px';
    el.insertAdjacentElement('afterend',p);
    setTimeout(()=>p.remove(),2400);
  }
})();