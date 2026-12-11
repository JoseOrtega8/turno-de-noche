// Menú principal: portada, jugar, controles y créditos (CA-01).
// Antes de jugar se piden las iniciales del jugador; se muestran en el HUD y en los resultados
// para identificar la partida de cada integrante en los videos.
import { ANCHO, ALTO, VERSION } from '../config.js';
import { Audio } from '../systems/Audio.js';
import { T, FUENTE, boton } from './estilos.js';

const CLAVE_INICIALES = 'turnoDeNoche.iniciales';

function leerIniciales() {
  try { return localStorage.getItem(CLAVE_INICIALES) || ''; } catch (e) { return ''; }
}
function guardarIniciales(ini) {
  try { localStorage.setItem(CLAVE_INICIALES, ini); } catch (e) { /* almacenamiento bloqueado: no pasa nada */ }
}

export class Menu extends Phaser.Scene {
  constructor() { super('Menu'); }

  create() {
    this.saliendo = false;
    this.panel = null;
    this.add.image(ANCHO / 2, ALTO / 2, 'portada').setDisplaySize(ANCHO, ALTO);
    this.add.rectangle(ANCHO / 2, ALTO - 38, ANCHO, 76, 0x0d0a14, 0.8);
    boton(this, 110, ALTO - 44, 'JUGAR', () => this.pedirIniciales(), 170);
    boton(this, 290, ALTO - 44, 'CONTROLES', () => this.mostrarControles(), 170);
    boton(this, 470, ALTO - 44, 'CRÉDITOS', () => this.irACreditos(), 170);
    this.add.text(574, ALTO - 56, 'Enter para jugar  ·  M silencia el audio', T.chico);
    this.add.text(574, ALTO - 34, `Versión ${VERSION} · Nivel 1: La gasolinera`, { ...T.chico, fontSize: '12px', color: '#a89bc0' });

    this.input.keyboard.on('keydown-ENTER', () => { if (!this.panel) this.pedirIniciales(); });
    // la música arranca con la primera interacción si el navegador bloquea el audio (CA-10)
    if (this.sound.locked) this.sound.once('unlocked', () => Audio.musica(this, 'musica_menu'));
    else Audio.musica(this, 'musica_menu');
  }

  /** Panel de iniciales: hasta 3 letras o números. Enter confirma, Esc cancela. */
  pedirIniciales() {
    if (this.panel || this.saliendo) return;
    let ini = leerIniciales();
    const g = this.add.container(ANCHO / 2, ALTO / 2 - 30);
    const fondo = this.add.rectangle(0, 0, 460, 250, 0x140f1f, 0.96).setStrokeStyle(3, 0xffd447).setInteractive();
    const titulo = this.add.text(0, -90, 'INICIALES DEL JUGADOR', { ...T.subtitulo, color: '#ffd447' }).setOrigin(0.5);
    const casillas = [-70, 0, 70].map(x => this.add.rectangle(x, -10, 56, 70, 0x231a33).setStrokeStyle(2, 0xffffff));
    const letras = [-70, 0, 70].map(x => this.add.text(x, -10, '', { fontFamily: FUENTE, fontSize: '44px', fontStyle: 'bold', color: '#ffffff' }).setOrigin(0.5));
    const ayuda = this.add.text(0, 52, 'Escribe hasta 3 letras  ·  Retroceso borra', T.chico).setOrigin(0.5);
    const ayuda2 = this.add.text(0, 76, 'Enter: jugar  ·  Esc: cancelar', { ...T.chico, color: '#ffd447' }).setOrigin(0.5);
    g.add([fondo, titulo, ...casillas, ...letras, ayuda, ayuda2]);
    this.panel = g;

    const pintar = () => letras.forEach((t, i) => {
      t.setText(ini[i] || '');
      casillas[i].setStrokeStyle(2, i === Math.min(ini.length, 2) ? 0xffd447 : 0xffffff);
    });
    pintar();

    const alTeclear = (e) => {
      if (/^[a-zA-Z0-9ñÑ]$/.test(e.key) && ini.length < 3) { ini += e.key.toUpperCase(); pintar(); Audio.efecto(this, 'clic', { volume: 0.3 }); }
      else if (e.key === 'Backspace') { ini = ini.slice(0, -1); pintar(); }
      else if (e.key === 'Enter') { confirmar(); }
      else if (e.key === 'Escape') { cerrar(); }
    };
    const cerrar = () => {
      this.input.keyboard.off('keydown', alTeclear);
      g.destroy();
      this.time.delayedCall(50, () => { this.panel = null; });
    };
    const confirmar = () => {
      guardarIniciales(ini);
      this.registry.set('iniciales', ini || 'JUG');
      this.input.keyboard.off('keydown', alTeclear);
      this.jugar();
    };
    // se registra en el siguiente cuadro para que el Enter que abrió el panel no lo confirme
    this.time.delayedCall(0, () => this.input.keyboard.on('keydown', alTeclear));
  }

  jugar() {
    if (this.saliendo) return;
    this.saliendo = true;
    this.cameras.main.fadeOut(400, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('Intro'));
  }

  irACreditos() {
    if (this.panel || this.saliendo) return;
    this.saliendo = true;
    this.cameras.main.fadeOut(300, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('Creditos'));
  }

  mostrarControles() {
    if (this.panel) return;
    const filas = [
      ['W A S D', 'Moverse'], ['Mouse', 'Apuntar'], ['Clic izquierdo', 'Atacar / disparar'],
      ['R', 'Recargar'], ['1 · 2 · 3 o rueda', 'Cambiar arma'], ['Q', 'Usar botiquín'],
      ['E', 'Interactuar (tienda)'], ['Esc o P', 'Pausa'], ['M', 'Silenciar'],
    ];
    const g = this.add.container(ANCHO / 2, ALTO / 2);
    const fondo = this.add.rectangle(0, 0, 520, 400, 0x140f1f, 0.96).setStrokeStyle(3, 0xffd447).setInteractive();
    g.add(fondo);
    g.add(this.add.text(0, -170, 'CONTROLES', { ...T.subtitulo, color: '#ffd447' }).setOrigin(0.5));
    filas.forEach(([tecla, accion], i) => {
      g.add(this.add.text(-40, -125 + i * 30, tecla, { fontFamily: FUENTE, fontSize: '18px', fontStyle: 'bold', color: '#ffd447' }).setOrigin(1, 0));
      g.add(this.add.text(-10, -125 + i * 30, accion, T.normal));
    });
    g.add(this.add.text(0, 172, 'Clic para cerrar', T.chico).setOrigin(0.5));
    fondo.on('pointerup', () => { g.destroy(); this.panel = null; });
    this.panel = g;
  }
}
