# Animación V2 — ULTRA Digital Card

Rama de comparación: `feature/animacion-v2`, sin cambios en main ni develop.

- Video proporcionado por el equipo: 1080 × 1920, 30 fps, 10 s, H.264, sin audio. Optimizado para web sin cambiar resolución, duración ni movimiento: de 12.6 MB a 1.4 MB.
- Reproducción silenciosa, inline y en bucle. El fondo ocupa el viewport sin deformación (`object-fit: cover`); en tablet y escritorio se recorta el encuadre vertical original.
- Fotograma del propio video como respaldo durante la carga, si el navegador bloquea la reproducción o hay preferencia por movimiento reducido. La V2 nunca muestra los halos de la V1.
- Identidad, botones, márgenes, perfiles y QR sin cambios. Barra de desarrollo de Astro desactivada para revisión.

## Prueba local

Con Git en la carpeta V1, ejecutar `git fetch origin` y `git worktree add -b feature/animacion-v2 ../ULTRA-DIGITAL-CARD-V2 origin/feature/animacion-v2`. Si la rama ya existe localmente, usar `git worktree add ../ULTRA-DIGITAL-CARD-V2 feature/animacion-v2`.

Copiar las tipografías licenciadas desde V1 a `public/fonts/` en V2. Instalar dependencias y ejecutar `npm run dev -- --host 0.0.0.0 --port 4322` en V2. Perfil de Johan: http://localhost:4322/contacto/?id=001. V1 puede permanecer abierta en 4321.
