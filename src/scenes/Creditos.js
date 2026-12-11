// Créditos: foto, nombre y rol de cada integrante, datos del curso y herramientas usadas.
// Las fotos se recortan al centro para llenar un cuadro sin deformarse.
import { ANCHO, ALTO, EQUIPO, CURSO, VERSION } from '../config.js';
import { Audio } from '../systems/Audio.js';
import { T, FUENTE, boton } from './estilos.js';

const LADO = 132;

export class Creditos extends Phaser.Scene {
  constructor() { super('Creditos'); }

  create() {
    this.cameras.main.fadeIn(400);
    Audio.musica(this, 'musica_menu');
    this.add.image(ANCHO / 2, ALTO / 2, 'portada').setDisplaySize(ANCHO, ALTO).setTint(0x3a2f55);
    this.add.rectangle(ANCHO / 2, ALTO / 2, ANCHO - 40, ALTO - 30, 0x0d0a14, 0.85).setStrokeStyle(3, 0xffd447);
    this.add.text(ANCHO / 2, 44, 'CRÉDITOS', { ...T.titulo, fontSize: '40px' }).setOrigin(0.5);
    this.add.text(ANCHO / 2, 80, `Turno de Noche — Gasolinera 24 h · versión ${VERSION}`, T.chico).setOrigin(0.5);

    const paso = (ANCHO - 80) / EQUIPO.length;
    EQUIPO.forEach((m, i) => {
      const x = 40 + paso * i + paso / 2;
      const y = 186;
      this.add.rectangle(x, y, LADO + 8, LADO + 8, 0xffd447);
      this.foto(m.clave, x, y);
      this.add.text(x, y + LADO / 2 + 14, m.nombre, {
        fontFamily: FUENTE, fontSize: '16px', fontStyle: 'bold', color: '#ffffff', align: 'center', wordWrap: { width: paso - 20 },
      }).setOrigin(0.5, 0);
      this.add.text(x, y + LADO / 2 + 58, m.rol, {
        fontFamily: FUENTE, fontSize: '13px', color: '#ffd447', align: 'center', wordWrap: { width: paso - 24 },
      }).setOrigin(0.5, 0);
    });

    const lineas = [
      `${CURSO.materia} · Maestro: ${CURSO.maestro} · Grupo ${CURSO.grupo}`,
      CURSO.escuela,
      'Motor: Phaser 4.2.1 (MIT) · Mapas: Tiled · Arte: Piskel, GIMP y Krita · Audio: BeepBox, jsfxr y Audacity',
      'Arte, música y efectos de sonido originales del equipo',
    ];
    lineas.forEach((l, i) => this.add.text(ANCHO / 2, 384 + i * 22, l, { ...T.chico, color: i < 2 ? '#ffffff' : '#c8bfdc' }).setOrigin(0.5));

    boton(this, ANCHO / 2, ALTO - 44, 'VOLVER AL MENÚ', () => this.volver(), 240);
    this.input.keyboard.once('keydown-ESC', () => this.volver());
    this.input.keyboard.once('keydown-ENTER', () => this.volver());
  }

  /** Coloca la foto recortada al centro en un cuadro de LADO × LADO. */
  foto(clave, x, y) {
    if (!this.textures.exists(clave)) return;
    const img = this.add.image(x, y, clave);
    const w = img.width, h = img.height;
    const lado = Math.min(w, h);
    img.setCrop((w - lado) / 2, (h - lado) / 2, lado, lado);
    img.setScale(LADO / lado);
  }

  volver() {
    if (this.saliendo) return;
    this.saliendo = true;
    this.cameras.main.fadeOut(300);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('Menu'));
  }
}
