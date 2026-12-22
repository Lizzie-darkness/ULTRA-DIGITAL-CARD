# ULTRA Digital Card V1 | Publicación en /contacto/ y mantenimiento

## 1. Paquetes de entrega
- **Código fuente**: proyecto Astro + TypeScript, CSS, activos, fuentes originales, pruebas, documentación y lockfile. Abrir en VS Code; no contiene node_modules ni credenciales.
- **Publicación cPanel**: contenido de dist/, listo para alojamiento web estático dentro de /contacto/, con index.html en el nivel superior del ZIP. Incluye tipografías y recursos locales. No necesita Node, npm, PHP ni base de datos en el servidor.
- Este build alternativo se mantiene en deploy/contacto-subfolder de Lizzie-darkness/ULTRA-DIGITAL-CARD; main sigue siendo el build para raíz. La rama feature/animacion-v2 no forma parte de esta entrega.

## 2. Publicar desde cPanel (proveedor)
1. Confirmar el dominio HTTPS y su raíz documental en cPanel > Dominios. La variante se aloja en la subcarpeta `contacto/`, no en la raíz de la web.
2. Respaldar cualquier contenido previo de la carpeta contacto. No modificar la página principal ni otras carpetas; si contacto ya es una sección de la web con contenido propio, acuerda otra ubicación o configura un dominio dedicado.
3. Extraer el ZIP **dentro de contacto/**, sin agregar otro nivel. Deben quedar: index.html, 404.html, _astro/, assets/, fonts/, licenses/ y las tres carpetas oscar-gomez/, adriana-martinez/ y yonatan-garnica/. Retirar el ZIP de la carpeta pública.
4. El servidor debe servir index.html al abrir cada carpeta. En Apache/LiteSpeed, si es necesario y está permitido, integrar en el .htaccess específico de contacto, sin sobrescribir reglas ajenas:

    ```apache
    DirectoryIndex index.html
    ErrorDocument 404 /contacto/404.html
    ```

   Si la web principal usa reglas CMS que interceptan /contacto/, el proveedor debe excluir esa carpeta o servirla de forma independiente. Verificar HTTPS. No aplicar fallback global al index de la web.
5. Abrir /contacto/oscar-gomez/, /contacto/adriana-martinez/ y /contacto/yonatan-garnica/. Abrir /contacto/ muestra una instrucción para usar el enlace personalizado, no un perfil. Comprobar logos, fuentes, botones y error 404. 

**Importante:** no mezclar el ZIP de raíz con esta variante. No publicar el código fuente. Para un nombre de carpeta diferente, cambiar `base` en astro.config.mjs y recompilar.

## 3. Rutas para el responsable de QR
| Ejecutivo | Ruta permanente | ID interno |
|---|---|---|
| Oscar Gómez | /contacto/oscar-gomez/ | 004 |
| Adriana Martínez | /contacto/adriana-martinez/ | 005 |
| Yonatan Garnica | /contacto/yonatan-garnica/ | 006 |

Anteponer el dominio HTTPS definitivo cuando el proveedor lo confirme. No cambiar slugs ni IDs una vez utilizados. Los alias /contacto/?id=004, 005 y 006 se mantienen para compatibilidad; las rutas directas son las recomendadas para los QR. Los IDs 001-003 se retiraron. Generar, imprimir y escanear QR corresponde a otro responsable; esta entrega únicamente incluye rutas.

## 4. Mantenimiento de perfiles
Editar src/data/profiles.ts:
- name: nombre que se muestra en la tarjeta.
- slug: identificador URL en minúsculas, sin acentos, con guiones; único.
- id: identificador técnico único, de tres o más dígitos. No reutilizar IDs retirados.
- whatsapp: teléfono internacional solo con dígitos (52 seguido del número mexicano de diez dígitos).
- active: true publica el perfil; false lo desactiva. Si el perfil ya no debe exponerse, eliminar sus datos del módulo y retirar sus archivos publicados.
- corporateLinks: Instagram, Facebook y Website de ULTRA, comunes a todos.

Para altas, bajas y cambios autorizados, actualizar también la lista expected y aserciones de estado e identificadores retirados de tests/profiles.test.mjs. No eliminar las comprobaciones. Revisar datos de contacto autorizados exclusivamente para publicación.

## 5. Recompilar y actualizar
Requiere Node.js 24+ compatible y npm en el equipo local. Desde la raíz del paquete de código fuente:
```powershell
npm ci
npm test
npm audit
npm run build
npm run preview
```
En Windows con mise, anteponer mise exec --. Consultar el puerto que indique Astro. El build verifica las tres fuentes antes de compilar. Para subir una actualización, respaldar la versión existente y desplegar todo el nuevo dist/ en la carpeta contacto dedicada; retirar archivos de perfiles que ya no existan, de forma controlada. Conservar copia de la versión anterior para reversión. No editar directamente los archivos generados.

## 6. Alcance y cierre
Diseño y responsive aprobados por ULTRA; build estático, 6 pruebas automatizadas y 93 casos responsive en Chromium comprobados en la revisión. La auditoría no detectó vulnerabilidades en la fecha de verificación; repetir antes de actualizaciones. Se comprobó la correspondencia de los destinos por URL; no se enviaron mensajes de prueba. El proveedor debe verificar dominio, HTTPS, navegador/dispositivo y destinos reales al publicar. No se configuró alojamiento o dominio. No se generaron QR.

## Referencias técnicas oficiales de cPanel
- Domains: https://docs.cpanel.net/cpanel/domains/domains/
- File Manager: https://docs.cpanel.net/cpanel/files/file-manager/
- SSL/TLS Status: https://docs.cpanel.net/cpanel/security/ssl-tls-status/
- How Domains Serve Content: https://docs.cpanel.net/knowledge-base/cpanel-product/how-domains-serve-content/
