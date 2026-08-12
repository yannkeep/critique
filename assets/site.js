
(()=> {
 const root=document.documentElement;
 const stored=localStorage.getItem('danger-theme');
 if(stored==='light') root.dataset.theme='light';
 const theme=document.querySelector('[data-theme-toggle]');
 if(theme){
   const sync=()=>theme.setAttribute('aria-label',root.dataset.theme==='light'?'Activer le thème sombre':'Activer le thème clair');
   sync();
   theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';localStorage.setItem('danger-theme',root.dataset.theme);sync();});
 }
 const nav=document.querySelector('[data-nav]');
 const toggle=document.querySelector('[data-nav-toggle]');
 if(nav&&toggle){
   toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
 }
 document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>nav?.classList.remove('open')));
})();


// Source filtering: enhancement only; the list remains complete without JS.
document.addEventListener('DOMContentLoaded',()=>{
 const q=document.querySelector('[data-source-filter]');
 if(q){ q.addEventListener('input',()=>{ const v=q.value.toLowerCase().trim(); document.querySelectorAll('.source-item').forEach(el=>{el.classList.toggle('hidden', v && !el.textContent.toLowerCase().includes(v));}); }); }
});
