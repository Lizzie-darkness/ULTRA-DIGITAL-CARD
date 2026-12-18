# ULTRA Digital Card · V0.4 (desarrollo)

Un dominio, una landing maestra y un identificador permanente por ejecutivo. Proyecto Astro estático para posterior entrega al proveedor.

## Cómo funciona

El QR apunta a una URL como `https://dominio.example/contacto/?id=001`.
El navegador lee el ID de la URL y el módulo `src/data/profiles.ts` devuelve el perfil activo correspondiente. La misma interfaz muestra el nombre y WhatsApp individual, más Instagram, Facebook y website compartidos.

- `/contacto/?id=001`: Johan Rodríguez (perfil de revisión).
- `/contacto/?id=002`: ejecutivo ficticio para comprobar que la UI cambia de perfil.
- `/contacto/?id=003`: ejemplo inactivo; no se muestra la tarjeta.
- Sin ID, ID desconocido o ID repetido: perfil no disponible; nunca se muestra por defecto el WhatsApp de otra persona.
- `/`: redirección a la landing, sin perfil predeterminado.
- `/contacto/johan-rodriguez/`: alias del enlace anterior de revisión.

El diseño, los estilos y los recursos se comparten. No se requiere base de datos ni servidor dedicado. El ref de la rama `main` conserva la V0.3 para comparación.

### Administración

Editar `src/data/profiles.ts`: agregar objetos con ID único permanente, nombre, número WhatsApp (código internacional y número, sin extensiones) y estado activo. Editar `corporateLinks` una sola vez. Los enlaces vacíos se mantienen deshabilitados y nunca se inventan destinos de contacto. Retirar perfiles ficticios antes de producción.

**Privacidad:** los datos incluidos en el archivo se compilan en JavaScript público. Solo almacenar información comercial expresamente autorizada para difusión. Desactivar un perfil impide mostrarlo en la interfaz, pero no convierte sus datos en privados: retirar los datos no autorizados del módulo y publicar la nueva compilación.

Después de modificar perfiles, ejecutar build y publicar todo `dist/`. No cambiar los ID ni las URLs definitivas una vez impresos los QR.

## Desarrollo local

Utilizar Node.js 24 (incluye soporte para ejecutar los tests TypeScript) y npm. Si tienes el lockfile original, validar la versión de dependencias y usar `npm ci`; de lo contrario:

```powershell
npm install
npm test
npm run dev
```

Abrir http://localhost:4321/contacto/?id=001 o http://localhost:4321/contacto/?id=002.

Founders Grotesk no se distribuye en Git. Copiar las fuentes autorizadas desde los recursos oficiales a `public/fonts/`, siguiendo `public/fonts/LEEME.txt`. Confirmar licencia web antes de publicar. Si no están presentes, el navegador utiliza el fallback Arial.

## Compilación y entrega

```powershell
npm run build
npm run preview
```

`dist/` se publica en la raíz del dominio de hosting estático. Si el proveedor asigna una subruta, ajustar y probar todas las rutas de los recursos antes de entregar. Crear los QR definitivos solo después de confirmar dominio/URLs y datos reales.

## Control de versiones

- `main`: V0.3 de revisión interna, reconstruida desde el ZIP base y el parche V0.3.
- `develop`: perfiles TypeScript, selector y primeros ajustes editoriales.
- Las ramas no representan una versión publicada en producción.

## Pendientes antes de aprobar

- Validar logo, uso de fuentes comerciales y degradados con dirección de arte.
- QA responsive (320 px, móviles, iPad vertical y horizontal, web/4K); restaurar profundidad del tratamiento visual inicial.
- Integrar referencia de movimiento de círculos cuando sea aprobada.
- Validar en navegador los destinos corporativos y el WhatsApp de Johan facilitados para revisión; completar los datos autorizados de los demás ejecutivos y eliminar perfiles ficticios.
- Revisar dependencias (en la instalación previa se reportaron vulnerabilidades), obtener lockfile y ejecutar build, pruebas funcionales y accesibilidad en navegador.
- Validar dominio y hosting, QR definitivos y documentación de handoff.

Los tests de Node validan la selección y los enlaces; no sustituyen la compilación ni las pruebas visuales de Astro.
