(()=>{
  const leer=()=>{try{return localStorage.getItem('tema')}catch{return null}};
  let t=leer()||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'),b;
  const pintar=()=>{document.documentElement.dataset.theme=t;b?.setAttribute('aria-checked',t==='dark')};
  pintar();
  document.addEventListener('DOMContentLoaded',()=>{
    b=document.createElement('button');b.type='button';b.className='tema';b.setAttribute('role','switch');b.setAttribute('aria-label','Modo oscuro');
    b.onclick=()=>{t=t==='dark'?'light':'dark';try{localStorage.setItem('tema',t)}catch{}pintar()};
    document.querySelector('header').append(b);pintar();
  });
})();
