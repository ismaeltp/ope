# OPE Medicina Intensiva 2027

Agenda diaria instalable con React, TypeScript, Vite, Tailwind y Dexie. Tras la primera carga online, el service worker permite abrir la versión de producción sin red.

## Desarrollo

Usa Node 22 o la versión de .nvmrc. Ejecuta `npm ci` y `npm run dev`. Abre la ruta /ope/. Para validar la versión de producción ejecuta `npm test && npm run build && npm run e2e` con Chrome instalado.

## GitHub Pages

En [Settings → Pages](https://github.com/ismaeltp/ope/settings/pages) selecciona GitHub Actions como fuente. Envía main a origin o ejecuta OPE Pages manualmente desde main. El flujo publica dist en https://ismaeltp.github.io/ope/ tras superar las pruebas. Trata el contenido publicado como público. En Safari usa Compartir → Añadir a pantalla de inicio.

## Supabase

La app usa por defecto la URL y la clave publicable de OPE en src/data.ts. Para cambiar de proyecto, ejecuta supabase/migrations/001_tasks.sql en un proyecto nuevo. Autoriza la URL de Pages con la barra final en Authentication → URL Configuration. Define VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY como variables de Actions y vuelve a desplegar. En desarrollo usa .env.local. Usa solo la clave publicable.

Cada cuenta mantiene una agenda independiente. Al iniciar sesión puedes pulsar «Importar actividades locales» para moverlas a la cuenta indicada. Hazlo en cada navegador donde tengas actividades y comprueba que aparece «Sincronizado» antes de borrar datos. La sincronización se ejecuta al entrar, modificar, recuperar conexión o volver a la ventana. Prevalece la edición más reciente según el reloj del dispositivo. El almacenamiento local permanece al cerrar sesión. Usa un dispositivo personal. Borrar los datos del navegador elimina los cambios pendientes y la agenda local.

Quedan para siguientes fases el almacenamiento privado de PDF, los simulacros con puntuación, los repasos automáticos y el histórico de estadísticas.
