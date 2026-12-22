# ULTRA Digital Card · V1 — despliegue en /contacto/

**Variante de publicación en una web existente:** esta rama conserva las tres URLs originales, pero el ZIP se extrae exclusivamente dentro de la carpeta `contacto/` del dominio. Para desplegar en la raíz de un dominio dedicado, usar `main`.

V1 visual aprobada: fondo ULTRA animado mediante CSS/SVG, botones glass, tipografía y retícula originales. La propuesta de video V2 permanece independiente en `feature/animacion-v2`.

## Perfiles y QR

Una plantilla Astro estática, tres perfiles en `src/data/profiles.ts`. El build genera una URL directa por ejecutivo, con nombre y destinos de contacto ya presentes en el HTML (no depende de JavaScript para mostrar la tarjeta). Sin servidor de aplicación ni base de datos.

| Ejecutivo | URL permanente (ruta) | ID técnico |
|---|---|---|
| Oscar Gómez | `/contacto/oscar-gomez/` | 004 |
| Adriana Martínez | `/contacto/adriana-martinez/` | 005 |
| Yonatan Garnica | `/contacto/yonatan-garnica/` | 006 |

Los QR deben apuntar a estas rutas bajo el dominio HTTPS definitivo del proveedor. No reutilizar los IDs 001–003 de revisión: se retiraron junto con sus perfiles ficticios. Los alias `/contacto/?id=004`, `005`, `006` funcionan, pero no son las URLs recomendadas para impresión. Un ID desconocido o repetido nunca muestra el contacto de otro ejecutivo; los slugs desconocidos deben responder con `404.html`.

Las redes corporativas se administran una sola vez en `corporateLinks`. El WhatsApp es individual. No editar un slug/ID después de imprimir el QR. Para altas/bajas, editar el módulo de perfiles, actualizar la lista `expected` y las aserciones de estado en `tests/profiles.test.mjs` en función de los perfiles aprobados, ejecutar pruebas y recompilar.

**Privacidad:** los nombres y teléfonos comerciales se publican en HTML/JS; solo incluir datos autorizados para difusión. Retirar los datos de los perfiles dados de baja si ya no deben publicarse.

## Requisitos y ejecución

Node.js 24 LTS o superior compatible, npm. Astro y dependencias fijados con `package-lock.json`. El proyecto usa Astro 7.5.3 y overrides de `css-select` 7.0.0 y `css-what` 8.1.0 para corregir las alertas de auditoría; se verificó build y optimización SVG. Revisar y retirar los overrides cuando Astro/SVGO integren versiones corregidas de forma nativa.

Desde la carpeta del proyecto:

```powershell
npm ci
npm test
npm run dev
```

Si Node se administra con mise en Windows, anteponer `mise exec --` a cada comando, por ejemplo `mise exec -- npm ci`.

### Tipografías de marca

Las tres fuentes oficiales Founders Grotesk (**Regular, Medium y Bold**) se entregan dentro de los ZIP de código fuente y publicación. Los archivos binarios se mantienen fuera de Git; al clonar el repositorio, copiar los tres OTF desde el paquete de código fuente a `public/fonts/`. La compilación verifica que estén presentes para evitar fallbacks tipográficos.

## Compilación y entrega al proveedor

```powershell
npm run build
npm run preview
```

Entregar el código del repositorio, su lockfile y la carpeta `dist/` generada con las tres fuentes oficiales. Publicar el contenido de `dist/` directamente en la subcarpeta `contacto/` de la raíz documental del dominio HTTPS, sin anidar otra carpeta. El build usa base `/contacto`, con índices de carpetas y página 404 en `/contacto/404.html`. No sobrescribir ni cambiar el index de la web principal. Para otra subruta, ajustar la base y verificar el despliegue.

No publicar `node_modules/`, `.git/`, ni datos privados. La V1 no requiere procesos Node en el servidor; Node se usa para compilar. Mantén control de versiones de todos los perfiles y no cambies las rutas ya impresas.

## Validación y cierre

- `npm test`: pruebas de ID, slugs, perfiles autorizados y enlaces.
- `npm run build`: verificación previa de tipografías y compilación estática.
- `npm audit`: ejecutar en la copia final; las alertas pueden cambiar con el tiempo.
- `docs/RESPONSIVE_QA.md`: matriz de tamaños y criterios.
- `docs/ENTREGA_V1.md`: checklist de handoff, pruebas y pendientes externos.

El hosting y dominio definitivos, la configuración en cPanel y la generación de QR corresponden al proveedor/equipo responsable de publicación; no forman parte de esta entrega frontend. Consultar [PUBLICACION_CPANEL.md](docs/PUBLICACION_CPANEL.md). Los destinos de WhatsApp corresponden a la lista confirmada y se verificaron por URL; el proveedor debe comprobar el funcionamiento en producción.
