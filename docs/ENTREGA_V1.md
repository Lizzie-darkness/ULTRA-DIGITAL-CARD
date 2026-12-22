# Entrega técnica — ULTRA Digital Card V1

## Alcance
- V1 aprobada, animación SVG/CSS original sin cambios; V2 de video fuera de alcance.
- Solo Oscar Gómez, Adriana Martínez y Yonatan Garnica.
- Slugs directos: `/contacto/oscar-gomez/`, `/contacto/adriana-martinez/`, `/contacto/yonatan-garnica/`.
- ID 004–006 reservados a estos perfiles; IDs de revisión 001–003 retirados.
- Alineación vertical de etiquetas, iconos y flechas sin desplazamiento de texto.
- Barra de desarrollo desactivada. Dependencias fijadas y auditoría actualizada.

## Handoff
1. Obtener copia del repo y ejecutar `npm ci` (Node 24+).
2. Las tres fuentes oficiales ya están incluidas en el paquete de código fuente. Si se usa Git, copiarlas a `public/fonts/` desde ese paquete.
3. Ejecutar `npm test`, `npm audit` y `npm run build`.
4. Entregar/publicar los archivos de `dist/` en la carpeta contacto/ del dominio HTTPS definitivo (variante de subcarpeta). Configurar `404.html` y resolución de índices de carpetas.
5. Probar las URLs reales, los cuatro botones de cada perfil, móvil Safari/Chrome y el dominio final. No enviar mensajes de prueba a terceros sin autorización.
6. Entregar las tres rutas al responsable de QR. La creación e impresión de QR no forma parte de esta entrega frontend.

## Límites y pendientes externos
- Diseño y responsive aprobados por ULTRA.
- El proveedor se encarga del dominio, hosting, HTTPS, publicación en cPanel y verificación de las URLs en producción. No se han contratado ni configurado servicios de alojamiento.
- La generación de QR se encuentra fuera de alcance. No se entregan QR ni enlaces definitivos con dominio inventado.
- Manual de publicación en subcarpeta: `docs/PUBLICACION_CPANEL.md`.
- Los números se validaron por formato y correspondencia con la lista autorizada; no se verificó que las cuentas WhatsApp estén activas mediante envío de mensajes.
- La revisión automatizada de viewport no sustituye las pruebas físicas de Safari iOS y Android.

## Evidencia de verificación
- Instalación limpia mediante `npm ci`: correcta.
- `npm test`: 6 pruebas aprobadas.
- `npm run build`: 5 páginas HTML estáticas generadas con las fuentes oficiales presentes localmente.
- `npm audit`: 0 vulnerabilidades reportadas en la revisión.
- Chromium: 93 casos responsive aprobados (31 viewports × 3 perfiles); sin errores inesperados. Las 3 rutas funcionan sin JavaScript.
- Los destinos de botones se verificaron por URL configurada, sin enviar mensajes. Verificar navegación externa y QR en dominio definitivo.
