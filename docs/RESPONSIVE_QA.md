# QA responsive — ULTRA Digital Card

Matriz de revisión basada en los presets de Chrome DevTools solicitados por el equipo. Dimensiones del viewport en píxeles CSS, no resolución física.

| Dispositivo | Vertical | Horizontal | Pantalla desplegada (V / H) |
|---|---:|---:|---:|
| iPhone SE | 375 × 667 | 667 × 375 | — |
| iPhone 16 | 393 × 852 | 852 × 393 | — |
| iPhone 16 Pro Max | 440 × 956 | 956 × 440 | — |
| Pixel 9 | 412 × 924 | 924 × 412 | — |
| Pixel 9 Pro | 427 × 952 | 952 × 427 | — |
| Pixel 10 | 412 × 924 | 924 × 412 | — |
| Samsung Galaxy A55 | 360 × 800 | 800 × 360 | — |
| Pixel 9 Pro Fold | 412 × 922 | 922 × 412 | 836 × 842 / 842 × 836 |
| Galaxy Z Fold 6 | 412 × 968 | 968 × 412 | 744 × 860 / 860 × 744 |
| iPad Mini | 768 × 1024 | 1024 × 768 | — |
| iPad Pro 13 | 1032 × 1376 | 1376 × 1032 | — |
| Surface Pro 10 | 960 × 1440 | 1440 × 960 | — |
| Nest Hub Max | 1280 × 800 | 1280 × 800 | — |

Fuente: [presets de Chrome DevTools](https://github.com/ChromeDevTools/devtools-frontend/blob/main/front_end/models/emulation/EmulatedDevices.ts).

## Criterios de aceptación

- [ ] Logo original, nombre y firma de marca centrados; nombres largos admiten saltos de línea.
- [ ] Márgenes laterales simétricos; respetar notch y áreas seguras.
- [ ] Botones con ancho y altura coherentes, separación constante, iconos, etiquetas y flechas centrados.
- [ ] Links accesibles y enfoque de teclado visible; brillo de contacto sin destello lateral.
- [ ] Halos superior e inferior no se tocan (incluidas las ondas) durante todo el ciclo.
- [ ] Sin desbordamiento horizontal. Si un nombre excepcionalmente largo requiere más espacio, permitir desplazamiento vertical sin ocultar acciones.
- [ ] Probar plegables cerrados y desplegados; rotación vertical/horizontal.
- [ ] Verificar un QR válido y uno inválido; no modificar los datos del perfil al ajustar la interfaz.
- [ ] Verificar también 320 × 568, 1366 × 768 y 1920 × 1080.

## Estrategia de layout

- Celulares verticales: una columna, ancho fluido, márgenes seguros.
- Celulares horizontales de poca altura: dos columnas, identidad y firma a la izquierda, acciones a la derecha.
- Tablets y plegables abiertos: una columna central de hasta 520 px. Tablet en vertical no adopta el ancho de escritorio.
- Escritorio horizontal (desde 1024 px): columna de hasta 440 px, título máximo de 64 px para conservar el eje editorial.
- Halos acotados por altura y ancho del viewport; se preserva la separación central según el formato.

## Estado de validación

Revisión matemática de reglas CSS y medidas de texto de Founders Grotesk en 29 configuraciones de presets distintas, más tres tamaños extra (320 × 568, 1366 × 768 y 1920 × 1080). Se calcularon los espacios disponibles usando cuatro acciones y los nombres «Johan Rodríguez» y «María Fernanda Hernández Rodríguez» (nombre ficticio de prueba). La estimación no indica desbordamiento ni contacto entre halos, incluidos los límites de expansión de las ondas.

La revisión matemática **no reemplaza** las capturas en DevTools ni las pruebas en navegadores y dispositivos reales (especialmente Safari iOS, barras dinámicas y plegables). Los checks permanecen pendientes de QA visual.

## Cómo revisar

1. Ejecutar `npm run dev`.
2. Abrir `/contacto/oscar-gomez/`, `/contacto/adriana-martinez/` y `/contacto/yonatan-garnica/`.
3. En Chrome, abrir DevTools y activar la barra de dispositivos (Ctrl + Shift + M en Windows).
4. Elegir los presets indicados y revisar la rotación y los modos de plegado.
5. Revisar el ciclo completo de los halos, la pulsación de los botones y un perfil con nombre largo.

## Cierre V1 — QA automatizado

Chromium: 31 configuraciones de viewport × 3 perfiles = 93 casos, sin incidencias detectadas en desbordamiento horizontal, simetría de márgenes laterales (mínimo observado/requerido en prueba: 19 px), altura de botones (≥44 px), eje vertical icono/etiqueta/flecha, carga de las tres fuentes oficiales de la copia local, URLs de acciones y errores inesperados de navegador. Las tres rutas permanentes funcionan con JavaScript desactivado. Se probaron los tres alias numéricos vigentes y cinco casos de identificador retirado o inválido.

Se mantienen pendientes las verificaciones en dispositivos físicos y Safari iOS, las áreas seguras reales y la revisión visual de todo el ciclo de animación.
