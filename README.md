# Spa Management: spa, uñas y estética

App web adaptable a celular, tablet y computadora, con reservas, recompensas y administración. Usa HTML, CSS, JavaScript, Google Sheets, Google Calendar y Apps Script.

## Archivos
| Archivo | Función | Destino |
|---|---|---|
| `index.html` | Página del cliente | GitHub |
| `admin.html` | Panel del negocio (PIN) | GitHub |
| `style.css` | Diseño, modo claro y oscuro | GitHub |
| `tema.js` | Interruptor de modo oscuro | GitHub |
| `editor.js` | Sección "Mi negocio" | GitHub |
| `app.js` | URL, nombre, WhatsApp y cuenta | GitHub |
| `privacidad.html` | Aviso de privacidad | GitHub |
| `privacidad.js` | Datos del responsable (edítalos) | GitHub |
| `Code.gs` | Servidor | Apps Script |

## Instalación
1. Crea una hoja de Google y copia su ID (entre `/d/` y `/edit`).
2. En script.google.com crea un proyecto, pega `Code.gs` y pon el ID en `ID_HOJA`. Ajusta `CAPACIDAD` (citas simultáneas).
3. En Configuración del proyecto elige la zona horaria y crea la propiedad `PIN` con una clave larga.
4. Ejecuta `setup` y autoriza hoja, correo, calendario y activadores.
5. Implementar > Nueva implementación > Aplicación web. Ejecutar como: yo. Acceso: cualquier persona.
6. En `app.js` pon la URL `/exec`, el nombre, el WhatsApp (52 + 10 dígitos), la cuenta y el titular.
7. Sube los archivos (menos `Code.gs`) a GitHub y activa Pages para pruebas. Para un negocio real usa Cloudflare Pages o Netlify, revisando sus condiciones.

Edita `privacidad.js` con el nombre, domicilio y correo del negocio.

Si ya tenías la app instalada, ejecuta `actualizar` una vez para agregar las columnas nuevas.

## Manual del cliente
1. **Reservar:** toca "+ Agregar" en uno o varios servicios o paquetes.
2. Elige fecha y hora, llena tus datos y toca "Reservar cita".
3. Envía el WhatsApp para que te confirmen.
4. **Menú ▾:**
   - **Cambiar mi cita:** usa el teléfono y correo de la reserva, y elige un horario libre.
   - **Mis puntos:** consulta con tu teléfono.
   - **Pago por transferencia:** copia la cuenta y verifica el titular.
   - **Contactar por WhatsApp:** también está al final de la página.

## Manual del negocio
Entra en `TU-SITIO/admin.html` con el PIN.

| Opción | Qué puedes hacer |
|---|---|
| Citas | Buscar por fecha o ver las próximas; confirmar, recordar, cobrar y cancelar |
| Clientes | Ver puntos y visitas, enviar promoción o dar de baja |
| Ingresos | Total por mes, servicio más y menos vendido |
| Mi negocio | Editar servicios, paquetes, promociones, horarios y días cerrados |
| Cobrar sin cita | Vender en mostrador |

- **Cobro:** agrega servicios, elige efectivo, transferencia o tarjeta, y envía ticket por correo, WhatsApp o ninguno.
- **Cancelar:** toca "Cancelar cita" y después "Confirmar cancelación y avisar".
- **Cambios:** llegan como `reprogramada`; confírmalos por WhatsApp.
- **Mi negocio:** guarda cada sección. El punto (•) indica cambios pendientes.

## Hoja de cálculo
| Pestaña | Columnas, en orden |
|---|---|
| SERVICIOS | categoría, servicio, minutos, precio, personal |
| PAQUETES | paquete, incluye, minutos, precio, personal |
| PROMOS | título, detalle |
| HORARIOS | día (0=domingo), abre, cierra |
| BLOQUEOS | fecha (aaaa-mm-dd), motivo |
| CLIENTES | id, nombre, teléfono, correo, puntos, visitas, promos |
| CITAS | id, fecha, hora, minutos, cliente, nombre, teléfono, correo, servicio, nota, estado, evento, recordado, hora fin, consentimiento |
| VENTAS | fecha, cliente, concepto, total, método de pago |

No cambies nombres de pestañas ni orden de columnas.

## Reglas
- Los minutos de todos los servicios se suman y bloquean la agenda.
- `personal = SI` muestra el aviso de reserva personal.
- 1 punto por cada $10; 100 puntos = $100 (`META` y `PREMIO` en `Code.gs`, y textos de los HTML).
- Los recordatorios automáticos se envían a citas confirmadas del día siguiente.
- Cerrar un día o cambiar horarios no cancela citas existentes.

## Actualizaciones
- Al cambiar un `.js` o `.css`, sube su número `?v=` en los HTML que lo usan.

| Referencia | index | admin |
|---|---|---|
| `style.css` | v=5 | v=5 |
| `tema.js` | v=1 | v=1 |
| `app.js` | v=2 | v=2 |
| `editor.js` | no se usa | v=1 |
| `privacidad.js` | v=1 | no se usa |

- Al cambiar `Code.gs`: Administrar implementaciones > editar > **Nueva versión**. Conserva tu `ID_HOJA`.

## Problemas comunes
| Problema | Solución |
|---|---|
| "Acción no válida" | Publica una nueva versión y revisa que `API` tenga esa URL |
| El teléfono muestra algo anterior | Sube el `?v=` y prueba en incógnito |
| Sin horarios | Revisa HORARIOS, BLOQUEOS y la duración total |
| "PIN incorrecto" | Revisa la propiedad `PIN` |

## Límites
- Una sola agenda: no asigna especialistas ni descuenta sesiones de paquetes.
- WhatsApp no envía solo; la cita queda confirmada al tocar el botón, así que envía el mensaje.
- Quien conozca un teléfono puede ver primer nombre y puntos. La reserva no verifica la propiedad del número.
- El correo tiene cuotas diarias. No se emiten facturas.
- El aviso de privacidad es un borrador: pide que un abogado lo revise antes de usarlo con clientes.

## Prompt para volver a generar el proyecto
Crea código nuevo con estas especificaciones; no será idéntico, así que pruébalo. Para una copia exacta, duplica estos archivos y cambia los datos.

```text
Actúa como desarrollador senior y diseñador UX/UI. Crea "spa management" para un spa, uñas y estética en [PAÍS], en español, adaptable a celular, tablet y PC, con HTML, CSS y JavaScript en GitHub, Google Sheets y Apps Script independiente (openById). Entrega index.html, admin.html, style.css, tema.js, editor.js, app.js, Code.gs y README.md.

DISEÑO: muy limpio; fondo blanco, verde azulado #236b64, tenue #e6f2f0, tipografía Manrope; modo claro y oscuro con interruptor sin iconos. En PC, dos columnas con la agenda fija al lado. Jerarquía ordenada: portada y títulos centrados, tarjetas de igual altura con precio y botón al pie, pasos numerados, textos legales justificados y pie de página con contacto.

CLIENTE: promociones; servicios por categoría y paquetes como menú con botón "+ Agregar" (selección múltiple), duración, precio y aviso de reserva personal; agenda en 3 pasos (servicios, día y hora, datos) con total de tiempo y precio y botón fijo en celular; citas hasta un año según horarios y bloqueos, sin empalmes y con capacidad configurable; consentimiento opcional de promos; WhatsApp prellenado. Menú desplegable con ventanas emergentes: Cambiar mi cita (validando teléfono y correo, sujeto a espacio), Mis puntos, Pago por transferencia (copiar cuenta y titular) y Contactar por WhatsApp. El contacto también va al final de la página.

ADMIN (PIN validado en servidor): opciones Citas, Clientes, Ingresos, Mi negocio y Cobrar sin cita. Citas con campo "Buscar citas por fecha" con explicación y botón para ver las próximas; confirmar por WhatsApp (mensaje distinto si fue reprogramada), Google Calendar, recordatorio por correo manual y diario, cobrar, y cancelar con confirmación y mensaje de WhatsApp. Cobro con efectivo, transferencia o tarjeta, ticket por correo, WhatsApp o ninguno y canje. Clientes, promos y bajas. Ingresos mensuales con servicio más y menos vendido. Mi negocio: editar servicios, paquetes, promos, horarios y días cerrados con validación y aviso de cambios sin guardar.

DATOS: SERVICIOS(categoría, servicio, minutos, precio, personal); PAQUETES(paquete, incluye, minutos, precio, personal); PROMOS(título, detalle); HORARIOS(día, abre, cierra); BLOQUEOS(fecha, motivo); CLIENTES(id, nombre, teléfono, correo, puntos, visitas, promos); CITAS(id, fecha, hora, minutos, cliente, nombre, teléfono, correo, servicio, nota, estado, evento, recordado, hora fin, consentimiento); VENTAS(fecha, cliente, concepto, total, método de pago). Incluye setup y actualizar.

PRIVACIDAD: privacidad.html y privacidad.js con aviso integral y simplificado según la LFPDPPP 2025, casilla obligatoria, autorización aparte para datos de salud, promos opcionales y registro del consentimiento en CITAS.

REGLAS: 1 punto por cada $10; 100 puntos = $100. Precios, disponibilidad y puntos se calculan en el servidor; usa LockService, evita cobros duplicados, valida y escapa datos. Prueba la disponibilidad y di qué no se probó.
```
