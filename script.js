"use strict";
const menu = document.querySelector('.menu-toggle');
const links = document.getElementById('nav-links');
function closeMenu() { links.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }
menu.addEventListener('click',()=>{ const open = links.classList.toggle('open'); menu.setAttribute('aria-expanded',String(open)); });
links.addEventListener('click', event=>{ if(event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event=>{ if(event.key==='Escape') closeMenu(); });
function openCaseFromHash() {
  const id=decodeURIComponent(location.hash.slice(1));
  const details=document.getElementById(id);
  if(details?.tagName==='DETAILS') {
    details.open=true;
    requestAnimationFrame(()=>details.scrollIntoView({block:'start'}));
  }
}
window.addEventListener('hashchange',openCaseFromHash);
if(location.hash) openCaseFromHash();
