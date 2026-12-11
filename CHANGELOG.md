# Historial de cambios

## v1.1.0 — Versión final (diciembre 2026)

Cambios desde la última revisión (beta, PR #38) y el tag `v1.0.0`.

### Nuevo
- **Paquete descargable que se abre con doble clic:** `TurnoDeNoche-v1.1.0.zip` trae `JUGAR.html` con todas las imágenes, sonidos y el mapa embebidos (`recursos.js`). Funciona sin internet, sin servidor y sin instalar nada, también desde una USB o un disco.
- **Pantalla de Créditos** desde el menú, con la foto, el nombre y el rol de cada integrante, los datos del curso y las herramientas usadas.
- **Iniciales del jugador:** al presionar JUGAR se piden hasta 3 letras. Se muestran en el HUD («JUGADOR: XXX») y en Game Over y Victoria, para identificar la partida de cada integrante en los videos. Se recuerdan entre partidas.
- **Diseño de empaque** en `docs/empaque/`: inserto de caja tipo DVD (portada, lomo y contraportada con QR al juego en línea), etiqueta de disco, etiqueta de USB y PDF listo para imprimir.
- **Script de empaquetado** `herramientas/empaquetar.mjs`:
  - `npm run build` regenera `game.js` a partir de `src/`.
  - `npm run paquete` genera además la carpeta y el ZIP en `dist/`.

### Cambios
- El menú muestra la versión (1.1.0) y el botón **CRÉDITOS**.
- `game.js` (todo `src/` en un solo archivo, que usa `index.html`) ahora se genera con el script en lugar de a mano. Así siempre coincide con el código fuente.
- README con instrucciones de descarga e instalación corregidas, galería de escenas relevantes, sección de videos y empaque.
- Manual de usuario y reporte de pruebas actualizados a la versión 1.1.0.
- Capturas de `docs/capturas/` regeneradas con la versión final, más tres nuevas: iniciales, HUD con iniciales y créditos.

### Correcciones
- Las instrucciones anteriores decían «descarga el ZIP y abre `index.html`». Así el navegador bloquea las imágenes y salen cuadros verdes en lugar de sprites. Ahora el paquete usa `JUGAR.html` con los recursos embebidos.
- Las pruebas automáticas (`pruebas/pruebas_beta.py`) se ajustaron al paso de iniciales. Los 14 casos siguen pasando.

### Sin cambios
- La jugabilidad del Nivel 1 (oleadas, enemigos, armas, tienda, vidas y puntaje) es la misma de la beta. Los Niveles 2 y 3 descritos en el GDD no forman parte de esta versión.

## v1.0.0 — Entrega de la beta con capturas (9 de diciembre de 2026)
- README con la sección de juego en línea, descarga y capturas de pantalla.

## Beta — Nivel 1 (PR #38, noviembre de 2026)
- Nivel 1 «La gasolinera» completo: menú, introducción, jugador, llave y pistola, caminante, corredor e hinchado, tres oleadas, barriles, tienda de Doña Lupe, 3 vidas, HUD, puntaje, pausa, Game Over y Victoria.
- Música y efectos originales, manual de usuario, reporte de pruebas beta y pruebas automáticas P-01 a P-14.
