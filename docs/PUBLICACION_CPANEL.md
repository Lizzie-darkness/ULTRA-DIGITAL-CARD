# ULTRA Digital Card V1 | Publicación y mantenimiento

## 1. Paquetes de entrega
- **Código fuente**: proyecto Astro + TypeScript, CSS, activos, fuentes originales, pruebas, documentación y lockfile. Abrir en VS Code; no contiene node_modules ni credenciales.
- **Publicación cPanel**: contenido de dist/, listo para alojamiento web estático, con index.html en el nivel superior del ZIP. Incluye tipografías y recursos locales. No necesita Node, npm, PHP ni base de datos en el servidor.
- El código de referencia se mantiene en main de Lizzie-darkness/ULTRA-DIGITAL-CARD. La rama feature/animacion-v2 no forma parte de esta entrega.

## 2. Publicar desde cPanel (proveedor)
1. Confirmar el dominio o subdominio definitivo, con HTTPS. En **Dominios (Domains)** localizar la raíz documental (Document Root) que corresponde al sitio. Recomendamos un dominio/subdominio con raíz independiente para no alterar otras webs. No asumir que la carpeta es public_html: consultar la configuración real.
2. Hacer un respaldo de los archivos y configuración existentes. Si otra web usa esa raíz, solicitar una raíz independiente; no sobrescribirla.
3. En **Administrador de archivos (File Manager)** entrar a esa raíz. Subir el ZIP de publicación y extraerlo allí. Comprobar que index.html, 404.html, _astro/, assets/, contacto/, fonts/ y licenses/ queden al mismo nivel; no dentro de otra carpeta dist/ o del nombre del ZIP. Borrar el ZIP del directorio público una vez extraído.
4. Comprobar que el servidor entrega index.html al entrar a cada carpeta. En Apache/LiteSpeed, si se requiere y el hosting admite estas directivas, el proveedor puede integrar al .htaccess existente (sin reemplazar reglas ajenas):

    ```apache
    DirectoryIndex index.html
    ErrorDocument 404 /404.html
    ```

   No agregar estas directivas si ya están configuradas. Si el hosting no permite .htaccess, configurar los equivalentes en el panel/servidor. No aplicar una redirección global a index.html: las rutas permanentes son páginas estáticas distintas y los perfiles inválidos deben conservar HTTP 404.
5. En **SSL/TLS Status** comprobar el certificado para el dominio seleccionado (AutoSSL si el proveedor lo tiene habilitado). Habilitar redirección HTTPS según la configuración del dominio. No editar DNS sin autorización del responsable.
6. Abrir las tres rutas reales y verificar logo, fuentes, halos, botones, ausencia de barra de desarrollo; probar en móvil y escritorio. Revisar también que un slug inexistente devuelva 404. Verificar que no haya errores 404 de recursos.

**Importante:** el build está configurado para la raíz de un dominio o subdominio. Si el proveedor necesita montarlo dentro de una subcarpeta de otra web, ajustar antes base en Astro y las rutas absolutas de assets/fonts; recompilar y volver a probar. No subir el código fuente, .git, node_modules ni el ZIP a la web pública.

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
En Windows con mise, anteponer mise exec --. Consultar el puerto que indique Astro. El build verifica las tres fuentes antes de compilar. Para subir una actualización, respaldar la versión existente y desplegar todo el nuevo dist/ en la raíz dedicada; retirar archivos de perfiles que ya no existan, de forma controlada. Conservar copia de la versión anterior para reversión. No editar directamente los archivos generados.

## 6. Alcance y cierre
Diseño y responsive aprobados por ULTRA; build estático, 6 pruebas automatizadas y 93 casos responsive en Chromium comprobados en la revisión. La auditoría no detectó vulnerabilidades en la fecha de verificación; repetir antes de actualizaciones. Se comprobó la correspondencia de los destinos por URL; no se enviaron mensajes de prueba. El proveedor debe verificar dominio, HTTPS, navegador/dispositivo y destinos reales al publicar. No se configuró alojamiento o dominio. No se generaron QR.

## Referencias técnicas oficiales de cPanel
- Domains: https://docs.cpanel.net/cpanel/domains/domains/
- File Manager: https://docs.cpanel.net/cpanel/files/file-manager/
- SSL/TLS Status: https://docs.cpanel.net/cpanel/security/ssl-tls-status/
- How Domains Serve Content: https://docs.cpanel.net/knowledge-base/cpanel-product/how-domains-serve-content/
