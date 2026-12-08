# JOSE 360 — versión inicial local
Tu vida. Tus objetivos. Tu control.

## Publicar gratis
1. Crea una cuenta en https://github.com/signup y un repositorio público llamado `jose-360` (no subas datos personales ni claves).
2. Descomprime el ZIP. En el repositorio, Add file > Upload files; sube todos los archivos de esta carpeta a la raíz. Commit changes.
3. En Settings > Pages, elige Deploy from a branch, main, / (root), Save. GitHub mostrará la dirección cuando termine el despliegue. Los nombres de los menús pueden variar.
4. Abre esa dirección HTTPS en Safari de tu iPhone. Compartir > Añadir a pantalla de inicio. Comprueba que abre y guarda registros.

## Qué funciona
Fecha editable, menú y entrenamiento editable por día, lista semanal y presupuesto, macros manuales para todas las comidas (incluido almuerzo), suplementos marcables, agenda y turnos, enlaces de búsqueda de vídeos, temporizador, registro de cargas y progreso, importación de actividad, dos cuentas, ingresos/gastos/transferencias, lista manual de pagos recurrentes y copia local. El saldo inicial se introduce en Ajustes; una transferencia semanal de 100 € se registra desde ahorro a gastos. No se crea dinero automáticamente. La cesta registra el importe real del ticket si lo confirmas.

Los menús posteriores a esta primera semana son una plantilla repetible editable; no son generados por IA ni se garantiza que cubran todos tus macros. La cesta usa precios de ejemplo sin verificar. Las metas nutricionales son orientativas. No guardes datos clínicos ni bancarios sensibles en dispositivos compartidos.

## Apple Salud: importación manual
La app web no puede leer HealthKit. Un Atajo de iPhone puede consultar los datos que Salud permita, sumar pasos/energía por fecha y guardar un JSON en Archivos. En Actividad, selecciona Importar JSON. Ejemplo (datos ficticios):
```
{"date":"2026-12-09","steps":8000,"active":450,"rest":1800,"km":5.2,"sleep":7.5,"heart":65}
```
Campos numéricos opcionales, unidades kcal, km, horas, bpm. No sumes calorías totales como activas. No se incluye un Atajo instalable ni se ha probado con Apple Watch.

## Integraciones pendientes
- Gemini: requiere un backend con autenticación y clave secreta en variables de entorno, nunca en GitHub Pages ni en el JavaScript. No hay IA ni análisis de fotos de comida aún. No envíes datos financieros o de salud a la IA sin revisar sus condiciones y privacidad.
- Avisos semanales: requiere programador y servidor de Web Push, consentimiento del usuario y prueba en iPhone. No basta con GitHub Pages. No hay avisos automáticos en esta versión.
- Sincronización automática de Salud, voz IA, estadísticas avanzadas y recomendaciones adaptativas: pendientes. No se garantiza coste cero de servicios externos futuros.

## Datos
Se guardan en localStorage del dispositivo; no se sincronizan con otros dispositivos. Exporta copias privadas desde Ajustes periódicamente. Borrar datos de Safari puede eliminarlos. No subas las copias al repositorio público. La app almacena fotos de progreso comprimidas, con límite de almacenamiento del navegador. La app funciona sin conexión tras la primera carga HTTPS si el navegador conserva la caché.

## Sport 360 (v1.2)
Registro manual de apuestas existentes, límite semanal informativo, cálculo de cuotas y balance liquidado. No conecta con Bet365, no genera recomendaciones automáticas ni ejecuta apuestas. Los registros se guardan localmente y están separados del saldo financiero.

Competiciones del registro: LaLiga, UEFA Champions League, Premier League y NBA. Enlaces a fuentes oficiales; sin datos en directo ni conexión a casas de apuestas.

## v1.4 — Configuración de nube y Gemini
1. En Supabase ejecuta `supabase.sql` en SQL Editor. Crea o confirma tu usuario en Authentication. Deshabilita registros públicos si solo la usarás tú.
2. Publica los archivos web en GitHub Pages. En Ajustes de JOSE 360 introduce la URL del proyecto y la clave publishable (o anon, nunca service_role). Inicia sesión con el usuario de Supabase.
3. Desde el dispositivo con tus datos, exporta una copia y pulsa Subir datos. En el otro inicia sesión y pulsa Descargar datos. La sincronización es manual y reemplaza la copia completa; no edites simultáneamente. Las fotos y finanzas también se incluyen en la copia, solo si tú la subes. Cerrar sesión no borra datos locales.
4. Para Gemini despliega la función `supabase/functions/j360-gemini/index.ts` como Edge Function `j360-gemini`. Configura los secretos GEMINI_API_KEY, GEMINI_MODEL (identificador de modelo disponible en tu cuenta, sin prefijo models/) y J360_ALLOWED_USER (UUID de tu usuario en Authentication). No publiques secretos en GitHub. La función exige autenticación y el UUID permitido. Comprueba las cuotas gratuitas antes de usarla.
5. Abre la pestaña Gemini y prueba una consulta. No se envía tu base de datos automáticamente.

WORK 360 incluye tareas diarias/semanales/mensuales y el historial de fechas completadas. El menú inferior es desplazable; en pantallas amplias pasa a lateral. La conexión real a tus cuentas y las pruebas en iOS siguen pendientes. Esta versión no implementa sincronización automática ni fusión de cambios.
