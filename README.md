# Turno de Noche — Gasolinera 24 h

Shooter 2D de supervivencia con vista desde arriba, hecho con **Phaser 4** para el navegador.
Marco, empleado del turno nocturno de una gasolinera en el desierto de Sonora, debe aguantar hasta el amanecer.

<p align="center"><img src="docs/empaque/portada_caja.png" alt="Portada de la caja de Turno de Noche" width="320"></p>

| | |
|---|---|
| 🎮 **Jugar en línea** | https://joseortega8.github.io/turno-de-noche/ |
| 📥 **Descargar (versión final 1.1.0)** | [Releases → TurnoDeNoche-v1.1.0.zip](https://github.com/JoseOrtega8/turno-de-noche/releases/latest) |
| 🗂️ **Tablero de tarjetas** | https://github.com/users/JoseOrtega8/projects/3 |
| 📄 **Documentos** | [GDD](docs/GDD.pdf) · [Manual de usuario](docs/manual-usuario.md) · [Reporte de pruebas beta](docs/pruebas-beta.md) · [Historial de cambios](CHANGELOG.md) |

## Estado: versión final 1.1.0

Nivel 1 «La gasolinera» completo y jugable: menú, introducción, iniciales del jugador, movimiento y apuntado, llave inglesa y pistola, los tres tipos de infectado, tres oleadas, barriles explosivos, tienda de Doña Lupe, 3 vidas, HUD, puntaje con desglose, pausa, Game Over, Victoria y Créditos. Los 14 casos del plan de pruebas pasan (ver el reporte). Los Niveles 2 y 3 descritos en el GDD no forman parte de esta versión.

## 📥 Cómo descargar, instalar y jugar

### Opción 1: jugar en línea (recomendada)
1. Abre **https://joseortega8.github.io/turno-de-noche/** en Chrome, Edge o Firefox de escritorio.
2. Haz clic en la página para activar el sonido y presiona **JUGAR**.

No necesitas instalar nada.

### Opción 2: descargar el paquete (sin internet)
1. Entra a [Releases](https://github.com/JoseOrtega8/turno-de-noche/releases/latest) y descarga **`TurnoDeNoche-v1.1.0.zip`**.
2. Descomprímelo:
   - **Windows:** clic derecho → **Extraer todo**.
   - **Mac:** doble clic al ZIP.
   - **Linux:** `unzip TurnoDeNoche-v1.1.0.zip`.

   No lo abras desde dentro del ZIP.
3. Abre la carpeta `TurnoDeNoche-v1.1.0` y da doble clic en **`JUGAR.html`**. Se abre en tu navegador.

El paquete trae todas las imágenes, los sonidos y el mapa dentro de `recursos.js`, por eso funciona sin internet y sin servidor. También incluye `LEEME.txt` y el manual.

### Opción 3: desde la USB o el disco
Copia la carpeta `TurnoDeNoche-v1.1.0` a tu computadora (o ábrela directo desde la USB) y da doble clic en **`JUGAR.html`**.

### Requisitos
- Windows, macOS o Linux.
- Navegador actualizado con WebGL 2 (Chrome, Edge o Firefox).
- Teclado y mouse.

## Controles

| Tecla | Acción |
|---|---|
| W A S D | Moverse |
| Mouse / clic izquierdo | Apuntar / atacar |
| R | Recargar |
| 1 · 2 · 3 | Cambiar arma |
| Q | Usar botiquín |
| E | Interactuar (tienda) |
| Esc o P | Pausa |
| M | Silenciar |

## 📸 Escenas relevantes

| | |
|---|---|
| ![Menú principal](docs/capturas/01-menu.jpg) | ![Iniciales del jugador](docs/capturas/14-iniciales.jpg) |
| **Menú principal** con Jugar, Controles y Créditos | **Iniciales del jugador** antes de empezar la partida |
| ![Introducción](docs/capturas/02-intro.jpg) | ![HUD con iniciales](docs/capturas/16-hud-iniciales.jpg) |
| **Introducción:** escenas 1 a 4 del guion | **Inicio del nivel:** HUD con vidas, salud, oleada, puntos, pesos e iniciales |
| ![Doña Lupe entrega la pistola](docs/capturas/04-pistola.jpg) | ![Tienda de Doña Lupe](docs/capturas/06-tienda.jpg) |
| **Fin de la oleada 1:** Doña Lupe entrega la pistola | **Tienda de Doña Lupe:** compras validadas con los pesos |
| ![Barril explosivo](docs/capturas/05-barril.jpg) | ![Hinchado](docs/capturas/07-hinchado.jpg) |
| **Barril explosivo:** daño en área y +50 por baja | **Hinchado:** explota al morir |
| ![Oleada 3](docs/capturas/12-partida-oleada3.jpg) | ![Vida perdida](docs/capturas/09-vida-perdida.jpg) |
| **Oleada 3:** caminantes, corredores y el hinchado | **Vida perdida:** reaparece y la oleada se reinicia |
| ![Game Over](docs/capturas/10-game-over.jpg) | ![Victoria](docs/capturas/13-final.jpg) |
| **Game Over** con desglose del puntaje | **Victoria:** puntaje total y rango |
| ![Pausa](docs/capturas/08-pausa.jpg) | ![Créditos](docs/capturas/15-creditos.jpg) |
| **Pausa** | **Créditos** con foto y nombre de cada integrante |

<details>
<summary>Capturas de pantalla tomadas por el equipo durante las pruebas</summary>

<img width="2325" height="1297" alt="Captura de pantalla 2026-12-09 190545" src="https://github.com/user-attachments/assets/e2fe0f53-1ee4-4ba6-995d-4fe288d4bd7d" />
<img width="1407" height="1277" alt="Captura de pantalla 2026-12-09 190528" src="https://github.com/user-attachments/assets/bb0be54c-ccb8-46e6-9ed4-a7256ff7d1fb" />
<img width="1561" height="1061" alt="Captura de pantalla 2026-12-09 190356" src="https://github.com/user-attachments/assets/c75c2ea9-2d78-456f-9479-fbb0924f5875" />
<img width="1316" height="1018" alt="Captura de pantalla 2026-12-09 190304" src="https://github.com/user-attachments/assets/d8f729bb-2767-4ceb-98c3-cf62e63d97dc" />

</details>

## 🎬 Videos

Cada integrante grabó una partida completa. Sus iniciales aparecen en el HUD y en la pantalla final.

| Integrante | Iniciales | Video de su partida |
|---|---|---|
| Federico Antonio Gutierrez Amaya | FGA | _pendiente_ |
| Luis Angel Andrade Silva | LAA | _pendiente_ |
| Jose Carlos Calles Ortega | JCC | [](https://youtu.be/fTDWmJkfVa0) |
| Jose Ramon Ibarra Fontes | JRI | _pendiente_ |

**Video general del equipo** (con la pantalla de Créditos): _pendiente_

## 📦 Empaque

La aplicación se distribuye en USB o disco con la carpeta `TurnoDeNoche-v1.1.0`. El empaque está en [`docs/empaque/`](docs/empaque/) y la versión para imprimir en [`empaque_imprimible.pdf`](docs/empaque/empaque_imprimible.pdf).

| Caja (contraportada · lomo · portada) | Disco y USB |
|---|---|
| <img src="docs/empaque/caja_inserto.png" alt="Inserto de la caja" width="520"> | <img src="docs/empaque/etiqueta_disco.png" alt="Etiqueta del disco" width="220"><br><img src="docs/empaque/etiqueta_usb.png" alt="Etiqueta de la USB" width="220"> |

## 🏷️ Versiones

- **v1.1.0 (final):** paquete con doble clic, Créditos, iniciales del jugador y empaque. Ver el [historial de cambios](CHANGELOG.md) y el [release](https://github.com/JoseOrtega8/turno-de-noche/releases/tag/v1.1.0).
- **v1.0.0:** beta del Nivel 1 con capturas.

## Lo que pide la rúbrica

| Requisito | Dónde está en el código |
|---|---|
| Eventos | `src/systems/Eventos.js` (nombres) y `src/systems/Oleadas.js` (inicioOleada, finOleada) |
| Comportamientos | `src/entities/Enemigo.js` y sus subclases `Caminante`, `Corredor`, `Hinchado`; `src/systems/Navegacion.js` |
| Transacciones | `src/systems/Tienda.js` (valida y después aplica) y `src/scenes/Tienda.js` |
| Acciones | `src/entities/Jugador.js` (moverse, apuntar, atacar, recargar, botiquín, cambiar arma) |
| Colisiones | `crearColisiones()` en `src/scenes/Nivel1.js` |
| Puntaje | `src/systems/Puntaje.js` (fórmula de la sección 4.14 del GDD) |
| Oportunidades (vidas) | `src/systems/Vidas.js` y `perderVida()` en `Nivel1.js` |
| Créditos con foto y nombres | `src/scenes/Creditos.js`; fotos en `assets/img/equipo/` |

## Equipo

| Integrante | Área |
|---|---|
| Federico Antonio Gutierrez Amaya | Núcleo del juego, repositorio y publicación |
| Luis Angel Andrade Silva | Arte, animación y comportamiento de enemigos |
| Jose Carlos Calles Ortega | Sistemas (oleadas, puntaje, vidas, tienda) y documentación |
| Jose Ramon Ibarra Fontes | Niveles, música, efectos de sonido y pruebas |

Universidad Tecnológica de Hermosillo · Creación de Videojuegos · Maestro: Iván Chenoweth · Grupo: 10-2

## Para desarrolladores

1. Instala [VS Code](https://code.visualstudio.com/) con la extensión **Live Server**, Git y [Node.js](https://nodejs.org/) (LTS).
2. Clona el repositorio:
   ```bash
   git clone https://github.com/JoseOrtega8/turno-de-noche.git
   cd turno-de-noche
   npm install
   ```
3. Edita los archivos de `src/`.
4. Ejecuta `npm run build`, que regenera `game.js`, el archivo que carga `index.html`.
5. Abre la carpeta con **Go Live**. El `index.html` del repositorio necesita servidor; el que se abre con doble clic es el `JUGAR.html` del paquete.
6. Para generar el paquete del release ejecuta `npm run paquete`. Crea `dist/TurnoDeNoche-vX.Y.Z.zip`.

Phaser está en `lib/phaser.min.js` con una versión fija (4.2.1). No lo actualices sin acordarlo con el equipo. Para ver las cajas de colisión abre el juego con `?debug` al final de la URL.

### Estructura

```
index.html                     página del juego en GitHub Pages (carga lib/phaser.min.js y game.js)
game.js                        todo src/ en un archivo (lo genera npm run build)
lib/phaser.min.js              Phaser 4.2.1 (versión fija)
src/main.js                    configuración del juego
src/config.js                  valores del GDD (vida, daño, precios, oleadas, puntos), versión y equipo
src/recursos.js                rutas de recursos (normales en la web, embebidas en el paquete)
src/scenes/    Boot, Menu, Intro, Nivel1, HUD, Tienda, Pausa, Resultados (GameOver y Victoria), Creditos
src/entities/  Jugador, Enemigo, Caminante, Corredor, Hinchado, Bala, Barril, Recogible
src/systems/   Oleadas, Puntaje, Vidas, Inventario, Tienda, Navegacion, Audio, Eventos
assets/        img/ (sprites, tileset, equipo/) audio/ (OGG y MP3) maps/nivel1.json (Tiled)
herramientas/  empaquetar.mjs (genera game.js y el ZIP del release)
docs/          GDD.pdf, manual-usuario.md, pruebas-beta.md, capturas/, empaque/
pruebas/       pruebas_beta.py (casos P-01 a P-14 automatizados)
```

### Cómo contribuir

1. Toma una tarjeta del tablero y muévela a **En progreso**.
2. Actualiza `dev` (`git checkout dev && git pull`) y crea tu rama: `feat/...`, `art/...`, `audio/...`, `docs/...` o `fix/...`.
3. Haz commits pequeños: `feat: disparo de pistola`, `fix: colisión con barriles`.
4. Abre un PR hacia `dev` con `Closes #número` y una captura o GIF.
5. Otro integrante revisa y aprueba antes del merge. `dev` se une a `main` al cerrar cada semana.

## Créditos

Motor: Phaser 4 (licencia MIT). Mapas: Tiled. Arte: Piskel, GIMP y Krita. Audio: BeepBox, jsfxr y Audacity.
Arte, música y efectos originales del equipo. La portada del menú es la Figura 1 del GDD.
