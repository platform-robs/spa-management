// Pestaña "Mi negocio": edita la hoja sin abrir Google Sheets (usa adm y cargar de admin.html)
const CAMPOS={
  SERVICIOS:['Servicios',[['Categoría'],['Nombre'],['Duración en minutos','number'],['Precio','number'],['Reserva personal','si']]],
  PAQUETES:['Paquetes',[['Nombre'],['Qué incluye'],['Duración en minutos','number'],['Precio','number'],['Reserva personal','si']]],
  PROMOS:['Promociones',[['Título'],['Detalle']]],
  HORARIOS:['Horarios',[[''],['Abre','time'],['Cierra','time']]],
  BLOQUEOS:['Días cerrados',[['Fecha','date'],['Motivo']]]
};
const DIAS=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
let B=null,tabla='SERVICIOS',nota='';
const cambiadas=new Set();

function campo(valor,[nombre,tipo],i,j){
  const at=`data-i="${i}" data-j="${j}"`;
  if(tipo==='si')return `<label><input type="checkbox" ${at} ${String(valor).toUpperCase()==='SI'?'checked':''}>${nombre}</label>`;
  return `<label>${nombre}<input type="${tipo||'text'}" ${tipo==='number'?'min="0" inputmode="numeric"':''} ${at} value="${esc(valor)}"></label>`;
}
function dibujar(){
  const [titulo,campos]=CAMPOS[tabla],dias=tabla==='HORARIOS';
  $('#negocio').innerHTML=`<div class="tabs">${Object.entries(CAMPOS).map(([k,v])=>`<button class="b ${k===tabla?'':'alt'}" data-tabla="${k}">${v[0]}${cambiadas.has(k)?' •':''}</button>`).join('')}</div>
  ${dias?'<p><small>Deja vacíos los dos horarios para marcar un día como cerrado.</small></p>':''}
  <div class="rejilla">${B[tabla].map((f,i)=>`<div class="card">${dias?`<h3>${DIAS[i]}</h3>`:''}${campos.map((c,j)=>dias&&!j?'':campo(f[j]??'',c,i,j)).join('')}${dias?'':`<button class="b alt" data-borrar="${i}">Eliminar</button>`}</div>`).join('')}</div>
  ${dias?'':`<button class="b alt" data-nuevo>+ Agregar a ${titulo.toLowerCase()}</button>`}
  <button class="b" data-guardar>Guardar ${titulo.toLowerCase()}</button><p class="aviso" role="status">${esc(nota||(cambiadas.has(tabla)?'Tienes cambios sin guardar.':'Los cambios se publican al guardar.'))}</p>`;
}
async function abrirNegocio(){
  if(B)return;
  $('#negocio').textContent='Cargando…';
  try{B=(await adm('leer')).tablas;dibujar()}catch(e){$('#negocio').textContent=e.message}
}
$('[data-t=negocio]').addEventListener('click',abrirNegocio);
$('#negocio').addEventListener('input',e=>{
  const {i,j}=e.target.dataset;if(i===undefined)return;
  B[tabla][i][j]=e.target.type==='checkbox'?(e.target.checked?'SI':'NO'):e.target.value;
  cambiadas.add(tabla);nota='';
});
$('#negocio').addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.tabla){tabla=d.tabla;nota=''}
  else if('nuevo' in d){B[tabla].push(CAMPOS[tabla][1].map(c=>c[1]==='si'?'NO':''));cambiadas.add(tabla);nota=''}
  else if('borrar' in d){
    if(b.textContent!=='Confirmar eliminación')return b.textContent='Confirmar eliminación';
    B[tabla].splice(d.borrar,1);cambiadas.add(tabla);nota='';
  }else if('guardar' in d){
    const t=tabla;b.disabled=true;b.textContent='Guardando…';
    try{await adm('guardar',{tabla:t,filas:B[t]});cambiadas.delete(t);nota='Guardado.';await cargar()}catch(x){nota=x.message}
  }
  dibujar();
});
addEventListener('beforeunload',e=>{if(cambiadas.size)e.preventDefault()});
