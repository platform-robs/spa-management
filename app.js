// EDITA ESTOS DATOS
const API='https://script.google.com/macros/s/AKfycbymmDkUGei_XuSrHLLHrlO0qrzVSsZl4a4-2mbO1HWyZx5cPgd3YtAP5TokaMGfox12/exec';
const NEGOCIO={nombre:'Bella Calma',whatsapp:'524495165882',cuenta:'000000000000000000',titular:'Salvador Robles Velázquez'};

const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const wa=(tel,msg)=>`https://wa.me/${tel}?text=${encodeURIComponent(msg)}`;
const datos=f=>Object.fromEntries(new FormData(f));
async function api(action,d={}){
  const r=await fetch(API,{method:'POST',body:JSON.stringify({action,...d})}).then(r=>r.json()).catch(()=>({error:'Sin conexión. Intenta de nuevo.'}));
  if(r.error)throw Error(r.error);
  return r;
}
document.querySelectorAll('[data-negocio]').forEach(e=>e.textContent=NEGOCIO.nombre);
