# ULTRA Digital Card

Repositorio privado de la landing de tarjetas digitales del equipo comercial de ULTRA Brands.

## V0.3 — base de revisión interna

Esta rama conserva la estructura Astro original y el parche V0.3 (identidad, FX Glass, motion y responsive preliminar). Se reconstruyó a partir de los ZIP compartidos; no incluye cambios posteriores realizados únicamente en la computadora de desarrollo.

## Desarrollo local

Requiere Node.js compatible con Astro 5 y npm. Utilizar el lockfile original del equipo si está disponible; no se dispone de él en esta copia.

```powershell
npm install
npm run dev
```

Abrir http://localhost:4321. Para ver el perfil de prueba: http://localhost:4321/contacto/johan-rodriguez.

Copiar las fuentes Founders Grotesk autorizadas en `public/fonts/` conforme a `public/fonts/LEEME.txt`. No están incluidas en Git y se requiere validar la licencia web antes de publicar.

```powershell
npm run build
npm run preview
```

Astro genera `dist/` para la entrega estática al proveedor. No subir `node_modules/`, `dist/`, credenciales, fuentes sin autorización ni datos privados.

## Control de versiones

- `main`: base estable de revisión, no producción.
- `develop`: integración de perfiles TypeScript, ajustes editoriales, responsive y animación de fondo.

## Pendientes antes de publicar

- Confirmar datos comerciales y destinos de contacto autorizados; no hay teléfonos ni enlaces definitivos en esta base.
- Optimizar responsive y recuperar el tratamiento visual aprobado de los degradados.
- Validar proporciones, colores, fuentes y movimiento.
- Revisar dependencias y vulnerabilidades, generar y conservar lockfile, ejecutar build y QA en dispositivos reales.
- Confirmar dominio y hosting con el proveedor antes de generar los QR definitivos.

Esta versión no está validada para producción.
