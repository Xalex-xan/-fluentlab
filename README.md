# Aprende con Xanny

Laboratorio de inglés con lecciones, escucha, voz, tarjetas y 16 misiones.
Cada misión ofrece dos variantes y una decisión de transferencia en otro contexto.
En práctica libre puedes consultar soluciones sin responder. El curso evaluado
solicita un texto de al menos tres palabras y registra la entrega para
autoevaluación.

## Progreso y compatibilidad

El progreso se guarda en el navegador. La clave histórica `fluentlab_v1`,
el formato de exportación y la ruta de GitHub Pages se mantienen para conservar
los datos de FluentLab 3.0 y 3.1. Los borradores permanecen en el dispositivo.
La vista de progreso muestra sesiones, resultados por modalidad, errores por
habilidad, repasos, transferencia demostrada y las seis últimas sesiones del
nuevo historial. El historial anterior sigue disponible en la misma vista.

## Cuentas y servicios opcionales

El sitio publicado funciona con los tres servicios externos desactivados.
`cloud.js` desacopla la interfaz del proveedor y `study-profile.js` define
los campos que se sincronizan y los eventos permitidos.

1. En un proyecto de desarrollo de Supabase sin tablas previas de la app, revisa
   y aplica `supabase_setup.sql`. Activa los enlaces de correo y autoriza la
   URL de retorno de GitHub Pages con `?auth=1`.
2. Configura la URL HTTPS, la política de privacidad y la clave **publicable**
   de Supabase en `cloud-config.js`. Habilita las cuentas tras validar el
   acceso y las políticas con dos usuarios. Los permisos de docencia se
   asignan en la base a través de `study_admins`.
3. Con una sesión iniciada, guardar y restaurar copias son acciones manuales.
   Restaurar requiere confirmación. Las copias excluyen borradores y
   preferencias de consentimiento.
4. La analítica de estudio requiere un interruptor independiente y el
   consentimiento de cada estudiante. Registra inicios de práctica, misiones
   finalizadas, identificadores de errores y resultados por habilidad.
   Cloudflare Web Analytics, si se configura y activa, mide visitas agregadas
   por separado.

## Verificación

`node --test tests/fluentlab.test.cjs` comprueba lógica, progreso y recursos.
GitHub Actions también verifica el flujo en Chrome de escritorio y móvil, la PWA
sin conexión y las restricciones de acceso del esquema en PostgreSQL.

### Laboratorio de conversaciones (vista de prueba)

- Tres misiones A1–B1, con dos variantes por misión y respuestas del personaje que dependen de lo que dices.
- El borrador y el turno se guardan exclusivamente en el navegador; el borrador se elimina al terminar. Puedes practicar en voz alta sin activar el micrófono.
- El repaso propone la misma habilidad en otro contexto. La autoevaluación programa 1, 3, 7 o 28 días; no equivale a una calificación.
- Los audios MP3 son lecturas **sintéticas**, generadas a partir de guiones originales con CMU Flite (voces SLT, RMS y AWB). Se pueden regenerar con `python3 tools/render-dialog-audio.py`. Las voces de Reino Unido e India solo se ofrecen si el navegador tiene una voz local compatible. La transcripción siempre está disponible.
- El botón de reporte copia únicamente identificadores del ejercicio y un motivo que el usuario elige. La web no envía el reporte ni registra correos o grabaciones.

**Prueba para amigos**: abrir en Safari o Chrome, hacer un turno, cerrar la pestaña, volver a entrar y tocar «Continuar conversación». Enviar el reporte manualmente por el chat si hace falta; no hay que descargar archivos.
