import { access, stat } from 'node:fs/promises';
const required = ['Regular', 'Medium', 'Bold'].map(weight => `FoundersGrotesk-${weight}.otf`);
const missing = [];
for (const name of required) {
  try {
    const path = new URL(`../public/fonts/${name}`, import.meta.url);
    await access(path);
    if (!(await stat(path)).isFile() || !(await stat(path)).size) missing.push(name);
  } catch { missing.push(name); }
}
if (missing.length) {
  console.error('No se puede compilar la entrega: faltan fuentes oficiales en public/fonts/');
  for (const name of missing) console.error(' - ' + name);
  console.error('Consulta public/fonts/LEEME.txt y copia los archivos OTF del paquete de código fuente.');
  process.exitCode = 1;
} else console.log('Founders Grotesk: Regular, Medium y Bold disponibles.');
