# OPE Medicina Intensiva 2027

Agenda diaria instalable con React, TypeScript, Vite, Tailwind y Dexie. Tras la primera carga online, el service worker permite abrir la versión de producción sin red.

## Desarrollo

Usa Node 22 o la versión de .nvmrc. Ejecuta `npm ci` y `npm run dev`. Abre la ruta /ope/. Para validar la versión de producción ejecuta `npm test && npm run build && npm run e2e` con Chrome instalado.

## GitHub Pages

En [Settings → Pages](https://github.com/ismaeltp/ope/settings/pages) selecciona GitHub Actions como fuente. Envía main a origin o ejecuta OPE Pages manualmente desde main. El flujo publica dist en https://ismaeltp.github.io/ope/ tras superar las pruebas. Trata el contenido publicado como público. En Safari usa Compartir → Añadir a pantalla de inicio.

## Supabase

La app usa por defecto la URL y la clave publicable de OPE en src/data.ts. Para cambiar de proyecto, aplica supabase/migrations/003_shared.sql y después supabase/migrations/004_delete.sql y configura VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY en Actions o .env.local.

La agenda pública usa shared_tasks sin sesión. Cualquiera puede leer, añadir, marcar y eliminar actividades. Al eliminar se reemplazan título y categoría y se conserva la fila marcada para evitar que vuelva desde otro dispositivo. Las actividades locales previas solo se publican desde el botón de importación. La tabla privada tasks permanece separada. La agenda se sincroniza al modificarla, recuperar la conexión o volver a la ventana y cada 30 segundos mientras esté visible. Prevalece la edición más reciente según el reloj del dispositivo. Usa un dispositivo personal. Borrar los datos del navegador elimina los cambios pendientes y la agenda local.

Quedan para siguientes fases el almacenamiento privado de PDF, los simulacros con puntuación, los repasos automáticos y el histórico de estadísticas.
