// EDITA los datos del responsable del tratamiento
const RESPONSABLE={
  nombre:'[Nombre o razón social]',
  domicilio:'[Calle, número, colonia, C.P., ciudad y estado]',
  correo:'[correo para privacidad]',
  fecha:'29 de diciembre de 2026'
};
document.querySelectorAll('[data-r]').forEach(e=>e.textContent=RESPONSABLE[e.dataset.r]);
