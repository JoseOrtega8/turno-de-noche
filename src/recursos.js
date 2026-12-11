// Resuelve la ruta de cada recurso. En el paquete descargable (ZIP) el juego se abre con doble clic
// (file://) y el navegador bloquea la carga de archivos sueltos; por eso ese paquete incluye recursos.js,
// que define window.RECURSOS con cada imagen, audio y mapa embebido. En la web no existe y se usa la ruta normal.
const EMB = (typeof window !== 'undefined' && window.RECURSOS) || null;

export const EMBEBIDO = !!EMB;

/** URL (o data URI embebido) de un archivo de assets/. */
export function ruta(url) {
  return EMB && EMB[url] ? EMB[url] : url;
}

/** Contenido JSON embebido (mapas de Tiled) o la ruta para cargarlo. */
export function datosOruta(url) {
  return EMB && EMB[url] ? EMB[url] : url;
}
