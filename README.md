# Spa Management (spa, uñas y estética)

App web para celular: menú de servicios, paquetes, promociones, citas, recompensas y administración. Archivos: `index.html` (clientes), `admin.html` (negocio), `style.css`, `tema.js` (modo oscuro), `editor.js` (pestaña Mi negocio), `app.js` (datos del negocio) y `Code.gs` (Apps Script).

## Instalación
1. Crea una hoja de Google y copia su ID (entre `/d/` y `/edit`).
2. En script.google.com crea un proyecto, pega `Code.gs` y pon el ID en `ID_HOJA`. Ajusta `CAPACIDAD` (citas simultáneas).
3. Configuración del proyecto: zona horaria del negocio y propiedad `PIN` con una clave larga.
4. Ejecuta `setup` una vez y autoriza hoja, correo y calendario. Crea las pestañas y el recordatorio diario.
5. Implementar > Nueva implementación > Aplicación web. Ejecutar como: yo. Acceso: cualquier persona.
6. En `app.js` pon la URL `/exec`, nombre, WhatsApp (52 + 10 dígitos), cuenta y titular.
7. Sube los archivos (menos `Code.gs`) a GitHub y activa Pages para pruebas. Para operar un negocio real, publica en Cloudflare Pages o Netlify.

## Hoja de cálculo
- Si ya tenías la versión anterior, ejecuta `actualizar` una vez.
- Columna `personal` en SERVICIOS y PAQUETES: `SI` muestra "reserva personal".
- Varios servicios en una cita suman sus minutos; CITAS guarda el total y la hora fin.
- SERVICIOS y PAQUETES: nombres sin repetir, duración en minutos y precio.
- HORARIOS: 0 domingo a 6 sábado, formato `10:00`. Vacío significa cerrado.
- BLOQUEOS: días sin atención, `aaaa-mm-dd`.
- PROMOS: se muestran todas; la primera es el mensaje para clientes.
- CLIENTES, CITAS y VENTAS: las llena la app. No cambies el orden de columnas.

## Uso
**Cliente:** elige servicio, fecha y hora, llena sus datos, reserva y envía el WhatsApp. Puede ver sus puntos con su teléfono.

**Negocio (`admin.html`):**
- Citas: confirmar por WhatsApp (agrega al cliente al evento de Google Calendar), recordar por correo, cobrar o cancelar.
- Cobro: servicios, método de pago, canje y ticket por correo, WhatsApp o ninguno.
- Clientes: enviar promo o dar de baja cuando lo pidan.
- Ingresos: últimos 12 meses con ventas.

**Mi negocio:** edita servicios, paquetes, promociones, horarios y días cerrados desde el panel. Guarda cada sección. No cambia ni cancela citas ya reservadas.

**Cancelar y cambiar:** al cancelar, el panel abre el aviso por WhatsApp. El cliente puede cambiar una cita próxima con su teléfono y correo, si hay espacio; queda como `reprogramada` hasta confirmarla.

**Si el teléfono responde distinto que la PC:** sube el número `app.js?v=` en `index.html` y `admin.html`.

## Reglas y límites
- 1 punto por cada $10; 100 puntos = $100 de descuento (`META`, `PREMIO` y textos de los HTML).
- WhatsApp abre el mensaje; hay que pulsar enviar. La cita queda como confirmada al tocar el botón.
- Los recordatorios automáticos salen a las citas confirmadas del día siguiente.
- Se supone una sola agenda: no asigna especialista ni controla sesiones de un paquete.
- Cualquiera que conozca un teléfono puede ver el primer nombre y puntos. La reserva no verifica que el teléfono sea de quien escribe.
- Antes de usar con clientes, publica un aviso de privacidad.
- Al cambiar `.js` o `.css` sube su `?v=`. Al cambiar `Code.gs` publica una nueva versión.

## Prompt para volver a generar el proyecto
```text
Actúa como desarrollador senior y diseñador UX/UI. Crea "spa management" para un spa, uñas y estética en [PAÍS], en español, pensado primero para celular, con HTML, CSS y JavaScript en GitHub, Google Sheets y Apps Script independiente. Entrega index.html, admin.html, style.css, tema.js, editor.js, app.js, Code.gs y README.md.
Estilo muy limpio: fondo blanco, verde azulado #236b64, tenue #e6f2f0, tipografía Manrope, modo claro y oscuro con interruptor sin iconos. Diseño adaptable a celular, tablet y PC (dos columnas en pantallas anchas). Servicios con botón Agregar, selección múltiple, resumen de tiempo y precio, aviso de reserva personal (columna personal) y bloqueo del tiempo total con hora fin.
Cliente: servicios como menú con duración y precio, paquetes, promociones, citas hasta un año según horarios y bloqueos editables en la hoja, sin empalmes (capacidad configurable), registro con consentimiento opcional de promos, mensaje de WhatsApp prellenado con servicio y detalles, puntos y copia de cuenta.
Admin con PIN validado en servidor: tablero de citas, confirmación por WhatsApp, Google Calendar, recordatorio por correo manual y diario automático, cancelación, cobro (efectivo, transferencia, tarjeta), ticket por correo, WhatsApp o ninguno, canje, clientes, promos, bajas e ingresos mensuales con servicio más y menos vendido.
Incluye en admin la pestaña "Mi negocio" para crear, editar y eliminar servicios, paquetes, promociones, horarios por día y días cerrados sin abrir la hoja, con validación en el servidor y aviso de cambios sin guardar.
La cancelación envía mensaje por WhatsApp. El cliente puede reprogramar citas futuras validando teléfono y correo, sujeto a espacio; quedan "reprogramada" hasta que el negocio confirme con mensaje de actualización.
Reglas: 1 punto por cada $10; 100 puntos = $100. Precios, disponibilidad y puntos se calculan en el servidor; usa LockService, evita duplicados y escapa datos.
```
