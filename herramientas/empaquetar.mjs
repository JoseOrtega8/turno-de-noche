// Genera game.js (todo src/ en un solo archivo) y el paquete descargable dist/TurnoDeNoche-vX.Y.Z.zip.
//   npm run build     solo game.js (lo que usa index.html en GitHub Pages)
//   npm run paquete   game.js + carpeta y ZIP del paquete que se abre con doble clic, sin internet ni servidor
// El paquete incluye recursos.js con todas las imágenes, audios y mapas embebidos (ver src/recursos.js).
import { build } from 'esbuild';
import { zipSync } from 'fflate';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const r = (...p) => path.join(RAIZ, ...p);
const VERSION = fs.readFileSync(r('src/config.js'), 'utf8').match(/VERSION = '([^']+)'/)[1];

await build({ entryPoints: [r('src/main.js')], bundle: true, format: 'iife', outfile: r('game.js'), logLevel: 'warning' });
console.log('game.js listo');
if (process.argv.includes('--solo-build')) process.exit(0);

const NOMBRE = `TurnoDeNoche-v${VERSION}`;
const DIST = r('dist', NOMBRE);
fs.rmSync(r('dist'), { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, 'lib'), { recursive: true });

// 1. recursos embebidos
const MIME = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.mp3': 'audio/mpeg' };
const recursos = {};
const recorrer = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e =>
  e.isDirectory() ? recorrer(path.join(dir, e.name)) : [path.join(dir, e.name)]);
for (const archivo of recorrer(r('assets'))) {
  const rel = path.relative(RAIZ, archivo).split(path.sep).join('/');
  const ext = path.extname(archivo).toLowerCase();
  if (ext === '.json') recursos[rel] = JSON.parse(fs.readFileSync(archivo, 'utf8'));
  else if (MIME[ext]) recursos[rel] = `data:${MIME[ext]};base64,${fs.readFileSync(archivo).toString('base64')}`;
}
fs.writeFileSync(path.join(DIST, 'recursos.js'),
  `// Recursos embebidos para jugar con doble clic. Generado por herramientas/empaquetar.mjs; no editar.\nwindow.RECURSOS = ${JSON.stringify(recursos)};\n`);

// 2. página de inicio del paquete
const html = fs.readFileSync(r('index.html'), 'utf8')
  .replace('<link rel="icon" href="assets/img/barril.png">', `<link rel="icon" href="${recursos['assets/img/barril.png']}">`)
  .replace('<script src="game.js"></script>', '<script src="recursos.js"></script>\n  <script src="game.js"></script>');
fs.writeFileSync(path.join(DIST, 'JUGAR.html'), html);

// 3. juego, motor y documentos
fs.copyFileSync(r('game.js'), path.join(DIST, 'game.js'));
fs.copyFileSync(r('lib/phaser.min.js'), path.join(DIST, 'lib/phaser.min.js'));
fs.copyFileSync(r('lib/PHASER-LICENSE.md'), path.join(DIST, 'lib/PHASER-LICENSE.md'));
if (fs.existsSync(r('docs/manual-usuario.md'))) fs.copyFileSync(r('docs/manual-usuario.md'), path.join(DIST, 'MANUAL.md'));
fs.writeFileSync(path.join(DIST, 'LEEME.txt'), [
  `TURNO DE NOCHE - Gasolinera 24 h   (versión ${VERSION})`,
  '',
  'CÓMO JUGAR',
  '  1. Descomprime este ZIP (clic derecho > Extraer todo). No lo abras desde dentro del ZIP.',
  '  2. Abre JUGAR.html con doble clic. Se abre en tu navegador (Chrome, Edge o Firefox).',
  '  3. No necesita internet ni instalar nada.',
  '',
  'CONTROLES',
  '  W A S D: moverse · Mouse: apuntar · Clic: atacar · R: recargar · 1-2-3: cambiar arma',
  '  Q: botiquín · E: tienda · Esc o P: pausa · M: silenciar',
  '',
  'JUGAR EN LÍNEA: https://joseortega8.github.io/turno-de-noche/',
  'CÓDIGO: https://github.com/JoseOrtega8/turno-de-noche',
  '',
  'Equipo: Federico Antonio Gutierrez Amaya, Luis Angel Andrade Silva,',
  'Jose Carlos Calles Ortega y Jose Ramon Ibarra Fontes.',
  'Universidad Tecnológica de Hermosillo · Creación de Videojuegos · Grupo 10-2',
  '',
].join('\r\n'));

// 4. ZIP
const entradas = {};
for (const archivo of recorrer(DIST)) {
  entradas[`${NOMBRE}/${path.relative(DIST, archivo).split(path.sep).join('/')}`] = fs.readFileSync(archivo);
}
fs.writeFileSync(r('dist', `${NOMBRE}.zip`), zipSync(entradas, { level: 9 }));
const mb = (fs.statSync(r('dist', `${NOMBRE}.zip`)).size / 1048576).toFixed(1);
console.log(`dist/${NOMBRE}.zip listo (${mb} MB)`);
