(() => {
  // src/config.js
  var VERSION = "1.1.0";
  var ANCHO = 960;
  var ALTO = 540;
  var MOSAICO = 32;
  var JUGADOR = {
    salud: 100,
    vidas: 3,
    vidasMax: 5,
    velocidad: 150,
    // px/s
    invulnerableGolpe: 1e3,
    // ms después de recibir daño
    invulnerableReaparecer: 2e3,
    vidaExtraCada: 1e4,
    // puntos
    botiquinCura: 30,
    botiquinesMax: 2
  };
  var ARMAS = {
    llave: { nombre: "Llave", tecla: 1, danio: 15, cadencia: 1.5, alcance: 46, arco: 110 },
    pistola: { nombre: "Pistola", tecla: 2, danio: 10, cadencia: 3, cargador: 12, reservaMax: 60, velocidadBala: 520, recarga: 1e3 },
    escopeta: { nombre: "Escopeta", tecla: 3, danio: 8, cadencia: 1, cargador: 6, reservaMax: 24, perdigones: 5, recarga: 1e3 }
  };
  var ENEMIGOS = {
    caminante: { salud: 30, danio: 10, velocidad: 60, pesos: 5, puntos: 100 },
    corredor: { salud: 15, danio: 8, velocidad: 160, pesos: 8, puntos: 150, pausaTrasGolpe: 500 },
    hinchado: { salud: 60, danio: 10, velocidad: 40, pesos: 15, puntos: 250, radioExplosion: 80, danioExplosion: 15, parpadeo: 500 }
  };
  var BARRIL = { radio: 80, danioInfectados: 40, danioJugador: 20 };
  var OLEADAS_NIVEL1 = [
    { entradas: ["E1"], enemigos: { caminante: 6 } },
    { entradas: ["E1", "E2"], enemigos: { caminante: 5, corredor: 3 } },
    { entradas: ["E1", "E2", "E3"], enemigos: { caminante: 6, corredor: 3, hinchado: 1 } }
  ];
  var ESPERA_PRIMERA_OLEADA = 5;
  var DESCANSO_ENTRE_OLEADAS = 15;
  var CUENTA_AL_CERRAR_TIENDA = 5;
  var INTERVALO_APARICION = 1100;
  var PUNTOS = {
    oleadaSuperada: 200,
    // × número de oleada
    oleadaSinDanio: 300,
    bajaPorBarril: 50,
    objetoMision: 250,
    nivelCompletado: 500,
    bonoTiempoPorSegundo: 2,
    golpeRecibido: -50,
    vidaPerdida: -500
  };
  var TIEMPO_OBJETIVO_NIVEL1 = 300;
  var PESOS = { oleadaSuperada: 10, nivelCompletado: 25, inicial: 0 };
  var TIENDA = [
    { id: "balas", nombre: "Balas de pistola (12)", precio: 20, tecla: 1 },
    { id: "cartuchos", nombre: "Cartuchos de escopeta (6)", precio: 30, tecla: 2 },
    { id: "botiquin", nombre: "Botiqu\xEDn (+30 de salud)", precio: 25, tecla: 3 },
    { id: "barrera", nombre: "Barrera de tablas", precio: 40, tecla: 4 }
  ];
  var RANGOS = [
    { rango: "S", min: 12e3 },
    { rango: "A", min: 9e3 },
    { rango: "B", min: 6e3 },
    { rango: "C", min: 3e3 },
    { rango: "D", min: 0 }
  ];
  var EQUIPO = [
    { clave: "foto_federico", foto: "assets/img/equipo/federico.png", nombre: "Federico Antonio Gutierrez Amaya", rol: "N\xFAcleo del juego, repositorio y publicaci\xF3n" },
    { clave: "foto_luis", foto: "assets/img/equipo/luis.png", nombre: "Luis Angel Andrade Silva", rol: "Arte, animaci\xF3n y comportamiento de enemigos" },
    { clave: "foto_josecarlos", foto: "assets/img/equipo/josecarlos.png", nombre: "Jose Carlos Calles Ortega", rol: "Sistemas de juego y documentaci\xF3n" },
    { clave: "foto_joseramon", foto: "assets/img/equipo/joseramon.png", nombre: "Jose Ramon Ibarra Fontes", rol: "Niveles, m\xFAsica, efectos y pruebas" }
  ];
  var CURSO = { materia: "Creaci\xF3n de Videojuegos", maestro: "Iv\xE1n Chenoweth", grupo: "10-2", escuela: "Universidad Tecnol\xF3gica de Hermosillo" };
  var PROFUNDIDAD = { suelo: 0, charcos: 1, objetos: 5, personajes: 10, balas: 12, efectos: 20, techo: 30 };

  // src/systems/Eventos.js
  var EV = {
    INICIO_OLEADA: "inicioOleada",
    FIN_OLEADA: "finOleada",
    ENEMIGO_ELIMINADO: "enemigoEliminado",
    EXPLOSION_BARRIL: "explosionBarril",
    JUGADOR_DANADO: "jugadorDa\xF1ado",
    VIDA_PERDIDA: "vidaPerdida",
    VIDA_EXTRA: "vidaExtra",
    OBJETO_RECOGIDO: "objetoRecogido",
    COMPRA: "compra",
    NIVEL_COMPLETADO: "nivelCompletado",
    GAME_OVER: "gameOver",
    // eventos de interfaz
    HUD_ACTUALIZAR: "hudActualizar",
    MENSAJE: "mensaje",
    AVISO_INTERACCION: "avisoInteraccion",
    CUENTA_REGRESIVA: "cuentaRegresiva",
    SILENCIO: "silencio"
  };
  var bus = new Phaser.Events.EventEmitter();

  // src/recursos.js
  var EMB = typeof window !== "undefined" && window.RECURSOS || null;
  var EMBEBIDO = !!EMB;
  function ruta(url) {
    return EMB && EMB[url] ? EMB[url] : url;
  }
  function datosOruta(url) {
    return EMB && EMB[url] ? EMB[url] : url;
  }

  // src/systems/Audio.js
  var SONIDOS = [
    "disparo",
    "clic",
    "llave",
    "impacto",
    "grunido",
    "explosion",
    "recoger",
    "compra",
    "error",
    "dano",
    "vidaPerdida",
    "sirena",
    "aviso"
  ];
  var MUSICAS = ["musica_menu", "musica_nivel1", "musica_tienda", "musica_victoria", "musica_derrota"];
  var VOL = { disparo: 0.5, explosion: 0.8, grunido: 0.5, sirena: 0.5, clic: 0.6 };
  var Audio = class {
    static cargar(scene) {
      for (const s of [...SONIDOS, ...MUSICAS]) {
        scene.load.audio(s, EMBEBIDO ? [ruta(`assets/audio/${s}.mp3`)] : [`assets/audio/${s}.ogg`, `assets/audio/${s}.mp3`]);
      }
    }
    static efecto(scene, clave, config = {}) {
      try {
        if (!scene.cache.audio.exists(clave)) return;
        scene.sound.play(clave, { volume: VOL[clave] ?? 0.6, ...config });
      } catch (e) {
      }
    }
    static musica(scene, clave, volumen = 0.35) {
      try {
        const actual = scene.registry.get("musicaActual");
        if (actual && actual.key === clave && actual.isPlaying) return actual;
        if (actual) actual.stop();
        if (!scene.cache.audio.exists(clave)) return null;
        const m = scene.sound.add(clave, { loop: !clave.includes("victoria") && !clave.includes("derrota"), volume: volumen });
        m.play();
        scene.registry.set("musicaActual", m);
        return m;
      } catch (e) {
        return null;
      }
    }
    static detenerMusica(scene) {
      const actual = scene.registry.get("musicaActual");
      if (actual) {
        actual.stop();
        scene.registry.set("musicaActual", null);
      }
    }
    static alternarSilencio(game2) {
      game2.sound.mute = !game2.sound.mute;
      bus.emit(EV.SILENCIO, game2.sound.mute);
      return game2.sound.mute;
    }
  };

  // src/animaciones.js
  function crearAnimaciones(scene) {
    const a = scene.anims;
    const rango2 = (key, start, end) => a.generateFrameNumbers(key, { start, end });
    a.create({ key: "marco-caminar-llave", frames: rango2("marco", 0, 3), frameRate: 9, repeat: -1 });
    a.create({ key: "marco-caminar-pistola", frames: rango2("marco", 6, 9), frameRate: 9, repeat: -1 });
    a.create({ key: "marco-llave", frames: rango2("marco", 4, 5), frameRate: 14, repeat: 0 });
    const velocidades = { caminante: 5, corredor: 12, hinchado: 4 };
    for (const tipo of ["caminante", "corredor", "hinchado"]) {
      a.create({ key: `${tipo}-caminar`, frames: rango2(tipo, 0, 3), frameRate: velocidades[tipo], repeat: -1 });
      a.create({ key: `${tipo}-morir`, frames: rango2(tipo, 4, 6), frameRate: 7, repeat: 0 });
    }
    a.create({ key: "explosion", frames: rango2("explosion", 0, 5), frameRate: 16, repeat: 0, hideOnComplete: true });
  }

  // src/scenes/Boot.js
  var Boot = class extends Phaser.Scene {
    constructor() {
      super("Boot");
    }
    preload() {
      const barra = this.add.rectangle(ANCHO / 2 - 200, ALTO / 2, 0, 16, 16766023).setOrigin(0, 0.5);
      this.add.rectangle(ANCHO / 2, ALTO / 2, 404, 20).setStrokeStyle(2, 16777215);
      this.add.text(ANCHO / 2, ALTO / 2 - 34, "Cargando el turno\u2026", { fontFamily: "monospace", fontSize: "18px", color: "#ffffff" }).setOrigin(0.5);
      this.load.on("progress", (v) => {
        barra.width = 400 * v;
      });
      const img = "assets/img/";
      for (const s of ["marco", "caminante", "corredor", "hinchado", "lupe"]) {
        this.load.spritesheet(s, ruta(`${img}${s}.png`), { frameWidth: 32, frameHeight: 32 });
      }
      this.load.spritesheet("explosion", ruta(`${img}explosion.png`), { frameWidth: 96, frameHeight: 96 });
      for (const s of [
        "tileset",
        "bomba",
        "barril",
        "cactus",
        "auto",
        "neon",
        "municion",
        "botiquin",
        "peso",
        "bala",
        "barrera",
        "fogonazo",
        "luz",
        "portada",
        "ico_llave",
        "ico_pistola",
        "ico_escopeta"
      ]) {
        this.load.image(s, ruta(`${img}${s}.png`));
      }
      for (const m of EQUIPO) this.load.image(m.clave, ruta(m.foto));
      this.load.tilemapTiledJSON("nivel1", datosOruta("assets/maps/nivel1.json"));
      Audio.cargar(this);
    }
    create() {
      crearAnimaciones(this);
      this.scene.start("Menu");
    }
  };

  // src/scenes/estilos.js
  var FUENTE = '"Trebuchet MS", "Segoe UI", Verdana, sans-serif';
  var T = {
    titulo: { fontFamily: FUENTE, fontSize: "52px", fontStyle: "bold", color: "#ffd447", stroke: "#6b1515", strokeThickness: 8 },
    subtitulo: { fontFamily: FUENTE, fontSize: "22px", color: "#ffffff", stroke: "#000000", strokeThickness: 4 },
    normal: { fontFamily: FUENTE, fontSize: "18px", color: "#ffffff" },
    chico: { fontFamily: FUENTE, fontSize: "14px", color: "#d8d0e8" },
    hud: { fontFamily: FUENTE, fontSize: "18px", fontStyle: "bold", color: "#ffffff", stroke: "#000000", strokeThickness: 3 },
    hudAmarillo: { fontFamily: FUENTE, fontSize: "18px", fontStyle: "bold", color: "#ffd447", stroke: "#000000", strokeThickness: 3 }
  };
  function boton(scene, x, y, texto, alPresionar, ancho = 260) {
    const fondo = scene.add.rectangle(x, y, ancho, 44, 2300467, 0.92).setStrokeStyle(2, 16766023).setInteractive({ useHandCursor: true });
    const label = scene.add.text(x, y, texto, { fontFamily: FUENTE, fontSize: "20px", fontStyle: "bold", color: "#ffffff" }).setOrigin(0.5);
    fondo.on("pointerover", () => {
      fondo.setFillStyle(4009047, 1);
      label.setColor("#ffd447");
    });
    fondo.on("pointerout", () => {
      fondo.setFillStyle(2300467, 0.92);
      label.setColor("#ffffff");
    });
    fondo.on("pointerup", () => alPresionar());
    return { fondo, label, setDestruir() {
      fondo.destroy();
      label.destroy();
    } };
  }

  // src/scenes/Menu.js
  var CLAVE_INICIALES = "turnoDeNoche.iniciales";
  function leerIniciales() {
    try {
      return localStorage.getItem(CLAVE_INICIALES) || "";
    } catch (e) {
      return "";
    }
  }
  function guardarIniciales(ini) {
    try {
      localStorage.setItem(CLAVE_INICIALES, ini);
    } catch (e) {
    }
  }
  var Menu = class extends Phaser.Scene {
    constructor() {
      super("Menu");
    }
    create() {
      this.saliendo = false;
      this.panel = null;
      this.add.image(ANCHO / 2, ALTO / 2, "portada").setDisplaySize(ANCHO, ALTO);
      this.add.rectangle(ANCHO / 2, ALTO - 38, ANCHO, 76, 854548, 0.8);
      boton(this, 110, ALTO - 44, "JUGAR", () => this.pedirIniciales(), 170);
      boton(this, 290, ALTO - 44, "CONTROLES", () => this.mostrarControles(), 170);
      boton(this, 470, ALTO - 44, "CR\xC9DITOS", () => this.irACreditos(), 170);
      this.add.text(574, ALTO - 56, "Enter para jugar  \xB7  M silencia el audio", T.chico);
      this.add.text(574, ALTO - 34, `Versi\xF3n ${VERSION} \xB7 Nivel 1: La gasolinera`, { ...T.chico, fontSize: "12px", color: "#a89bc0" });
      this.input.keyboard.on("keydown-ENTER", () => {
        if (!this.panel) this.pedirIniciales();
      });
      if (this.sound.locked) this.sound.once("unlocked", () => Audio.musica(this, "musica_menu"));
      else Audio.musica(this, "musica_menu");
    }
    /** Panel de iniciales: hasta 3 letras o números. Enter confirma, Esc cancela. */
    pedirIniciales() {
      if (this.panel || this.saliendo) return;
      let ini = leerIniciales();
      const g = this.add.container(ANCHO / 2, ALTO / 2 - 30);
      const fondo = this.add.rectangle(0, 0, 460, 250, 1314591, 0.96).setStrokeStyle(3, 16766023).setInteractive();
      const titulo = this.add.text(0, -90, "INICIALES DEL JUGADOR", { ...T.subtitulo, color: "#ffd447" }).setOrigin(0.5);
      const casillas = [-70, 0, 70].map((x) => this.add.rectangle(x, -10, 56, 70, 2300467).setStrokeStyle(2, 16777215));
      const letras = [-70, 0, 70].map((x) => this.add.text(x, -10, "", { fontFamily: FUENTE, fontSize: "44px", fontStyle: "bold", color: "#ffffff" }).setOrigin(0.5));
      const ayuda = this.add.text(0, 52, "Escribe hasta 3 letras  \xB7  Retroceso borra", T.chico).setOrigin(0.5);
      const ayuda2 = this.add.text(0, 76, "Enter: jugar  \xB7  Esc: cancelar", { ...T.chico, color: "#ffd447" }).setOrigin(0.5);
      g.add([fondo, titulo, ...casillas, ...letras, ayuda, ayuda2]);
      this.panel = g;
      const pintar = () => letras.forEach((t, i) => {
        t.setText(ini[i] || "");
        casillas[i].setStrokeStyle(2, i === Math.min(ini.length, 2) ? 16766023 : 16777215);
      });
      pintar();
      const alTeclear = (e) => {
        if (/^[a-zA-Z0-9ñÑ]$/.test(e.key) && ini.length < 3) {
          ini += e.key.toUpperCase();
          pintar();
          Audio.efecto(this, "clic", { volume: 0.3 });
        } else if (e.key === "Backspace") {
          ini = ini.slice(0, -1);
          pintar();
        } else if (e.key === "Enter") {
          confirmar();
        } else if (e.key === "Escape") {
          cerrar();
        }
      };
      const cerrar = () => {
        this.input.keyboard.off("keydown", alTeclear);
        g.destroy();
        this.time.delayedCall(50, () => {
          this.panel = null;
        });
      };
      const confirmar = () => {
        guardarIniciales(ini);
        this.registry.set("iniciales", ini || "JUG");
        this.input.keyboard.off("keydown", alTeclear);
        this.jugar();
      };
      this.time.delayedCall(0, () => this.input.keyboard.on("keydown", alTeclear));
    }
    jugar() {
      if (this.saliendo) return;
      this.saliendo = true;
      this.cameras.main.fadeOut(400, 0, 0, 0);
      this.cameras.main.once("camerafadeoutcomplete", () => this.scene.start("Intro"));
    }
    irACreditos() {
      if (this.panel || this.saliendo) return;
      this.saliendo = true;
      this.cameras.main.fadeOut(300, 0, 0, 0);
      this.cameras.main.once("camerafadeoutcomplete", () => this.scene.start("Creditos"));
    }
    mostrarControles() {
      if (this.panel) return;
      const filas = [
        ["W A S D", "Moverse"],
        ["Mouse", "Apuntar"],
        ["Clic izquierdo", "Atacar / disparar"],
        ["R", "Recargar"],
        ["1 \xB7 2 \xB7 3 o rueda", "Cambiar arma"],
        ["Q", "Usar botiqu\xEDn"],
        ["E", "Interactuar (tienda)"],
        ["Esc o P", "Pausa"],
        ["M", "Silenciar"]
      ];
      const g = this.add.container(ANCHO / 2, ALTO / 2);
      const fondo = this.add.rectangle(0, 0, 520, 400, 1314591, 0.96).setStrokeStyle(3, 16766023).setInteractive();
      g.add(fondo);
      g.add(this.add.text(0, -170, "CONTROLES", { ...T.subtitulo, color: "#ffd447" }).setOrigin(0.5));
      filas.forEach(([tecla, accion], i) => {
        g.add(this.add.text(-40, -125 + i * 30, tecla, { fontFamily: FUENTE, fontSize: "18px", fontStyle: "bold", color: "#ffd447" }).setOrigin(1, 0));
        g.add(this.add.text(-10, -125 + i * 30, accion, T.normal));
      });
      g.add(this.add.text(0, 172, "Clic para cerrar", T.chico).setOrigin(0.5));
      fondo.on("pointerup", () => {
        g.destroy();
        this.panel = null;
      });
      this.panel = g;
    }
  };

  // src/scenes/Intro.js
  var DIALOGOS = [
    { hora: "11:58 PM", quien: "MARCO", texto: "Qu\xE9 larga noche\u2026 Todav\xEDa faltan seis horas." },
    { hora: "11:58 PM", quien: "DO\xD1A LUPE", texto: "Marquitos, \xBFya cerraste la caja?" },
    { hora: "12:00 AM", quien: "", texto: "En la carretera, una pipa se voltea. Una nube verde avanza hacia la gasolinera\u2026" },
    { hora: "12:05 AM", quien: "MARCO", texto: "\xBFHay alguien ah\xED? \xBFNecesita ayuda?\u2026 Esto no est\xE1 bien." },
    { hora: "12:10 AM", quien: "DO\xD1A LUPE", texto: "\xA1Cierra la puerta, hijo! Tengo la pistola de mi viejo, pero no encuentro las balas. Aguanta con la llave mientras las busco." }
  ];
  var Intro = class extends Phaser.Scene {
    constructor() {
      super("Intro");
    }
    create() {
      this.cameras.main.fadeIn(400);
      this.add.image(ANCHO / 2, ALTO / 2, "portada").setDisplaySize(ANCHO, ALTO).setTint(5588070);
      this.caja = this.add.rectangle(ANCHO / 2, ALTO - 110, ANCHO - 80, 150, 854548, 0.92).setStrokeStyle(3, 16766023);
      this.hora = this.add.text(60, ALTO - 176, "", { ...T.chico, color: "#7fe9ff" });
      this.quien = this.add.text(60, ALTO - 154, "", { fontFamily: FUENTE, fontSize: "20px", fontStyle: "bold", color: "#ffd447" });
      this.texto = this.add.text(60, ALTO - 124, "", { ...T.normal, fontSize: "20px", wordWrap: { width: ANCHO - 130 } });
      this.add.text(ANCHO - 60, ALTO - 50, "Clic / Espacio: siguiente  \xB7  Esc: saltar", T.chico).setOrigin(1, 0.5);
      this.i = -1;
      this.siguiente();
      this.input.on("pointerup", () => this.siguiente());
      this.input.keyboard.on("keydown-SPACE", () => this.siguiente());
      this.input.keyboard.on("keydown-ENTER", () => this.siguiente());
      this.input.keyboard.once("keydown-ESC", () => this.empezar());
    }
    siguiente() {
      this.i++;
      if (this.i >= DIALOGOS.length) return this.empezar();
      const d = DIALOGOS[this.i];
      this.hora.setText(d.hora);
      this.quien.setText(d.quien);
      this.texto.setText(d.texto);
      Audio.efecto(this, "clic", { volume: 0.3, detune: 800 });
    }
    empezar() {
      if (this.saliendo) return;
      this.saliendo = true;
      this.cameras.main.fadeOut(400);
      this.cameras.main.once("camerafadeoutcomplete", () => this.scene.start("Nivel1"));
    }
  };

  // src/systems/Inventario.js
  var Inventario = class {
    constructor() {
      this.desbloqueadas = { llave: true, pistola: false, escopeta: false };
      this.municion = {
        pistola: { cargador: 0, reserva: 0 },
        escopeta: { cargador: 0, reserva: 0 }
      };
      this.armaActual = "llave";
      this.botiquines = 0;
      this.pesos = PESOS.inicial;
    }
    get orden() {
      return ["llave", "pistola", "escopeta"];
    }
    desbloquear(arma, cargador = 0, reserva = 0) {
      this.desbloqueadas[arma] = true;
      if (this.municion[arma]) {
        this.municion[arma].cargador = Math.min(ARMAS[arma].cargador, cargador);
        this.municion[arma].reserva = Math.min(ARMAS[arma].reservaMax, reserva);
      }
    }
    cambiarArma(arma) {
      if (!this.desbloqueadas[arma] || this.armaActual === arma) return false;
      this.armaActual = arma;
      return true;
    }
    /** Rueda del mouse: siguiente arma desbloqueada. */
    ciclarArma(dir) {
      const lista = this.orden.filter((a) => this.desbloqueadas[a]);
      const i = lista.indexOf(this.armaActual);
      return this.cambiarArma(lista[(i + dir + lista.length) % lista.length]);
    }
    /** Gasta una bala del cargador. Devuelve false si está vacío (suena clic). */
    gastarBala(arma = this.armaActual) {
      const m = this.municion[arma];
      if (!m) return true;
      if (m.cargador <= 0) return false;
      m.cargador -= 1;
      return true;
    }
    puedeRecargar(arma = this.armaActual) {
      const m = this.municion[arma];
      return !!m && m.cargador < ARMAS[arma].cargador && m.reserva > 0;
    }
    /** Pasa balas de la reserva al cargador sin rebasar su capacidad (CA-03). */
    recargar(arma = this.armaActual) {
      if (!this.puedeRecargar(arma)) return 0;
      const m = this.municion[arma];
      const pasar = Math.min(ARMAS[arma].cargador - m.cargador, m.reserva);
      m.cargador += pasar;
      m.reserva -= pasar;
      return pasar;
    }
    espacioReserva(arma) {
      return ARMAS[arma].reservaMax - this.municion[arma].reserva;
    }
    /** Agrega munición a la reserva sin rebasar el máximo. Devuelve cuántas entraron. */
    agregarMunicion(arma, cantidad) {
      const entra = Math.max(0, Math.min(cantidad, this.espacioReserva(arma)));
      this.municion[arma].reserva += entra;
      return entra;
    }
    agregarBotiquin() {
      if (this.botiquines >= JUGADOR.botiquinesMax) return false;
      this.botiquines += 1;
      return true;
    }
    usarBotiquin() {
      if (this.botiquines <= 0) return false;
      this.botiquines -= 1;
      return true;
    }
    agregarPesos(n) {
      this.pesos += n;
    }
    /** Valida antes de aplicar: nunca quedan pesos negativos (CA-06). */
    gastarPesos(n) {
      if (n < 0 || this.pesos < n) return false;
      this.pesos -= n;
      return true;
    }
  };

  // src/systems/Vidas.js
  var Vidas = class {
    constructor() {
      this.vidas = JUGADOR.vidas;
      this.salud = JUGADOR.salud;
      this.invulnerableHasta = 0;
    }
    esInvulnerable(ahora) {
      return ahora < this.invulnerableHasta;
    }
    /**
     * Aplica daño respetando la invulnerabilidad.
     * @returns {'ignorado'|'danado'|'muerto'}
     */
    recibirDanio(cantidad, ahora) {
      if (this.salud <= 0 || this.esInvulnerable(ahora)) return "ignorado";
      this.salud = Math.max(0, this.salud - cantidad);
      this.invulnerableHasta = ahora + JUGADOR.invulnerableGolpe;
      return this.salud === 0 ? "muerto" : "danado";
    }
    /** Quita una vida. Devuelve true si todavía quedan vidas (reaparece). */
    perderVida(ahora) {
      this.vidas = Math.max(0, this.vidas - 1);
      if (this.vidas > 0) {
        this.salud = JUGADOR.salud;
        this.invulnerableHasta = ahora + JUGADOR.invulnerableReaparecer;
        return true;
      }
      return false;
    }
    curar(cantidad) {
      if (this.salud >= JUGADOR.salud) return false;
      this.salud = Math.min(JUGADOR.salud, this.salud + cantidad);
      return true;
    }
    ganarVida() {
      if (this.vidas >= JUGADOR.vidasMax) return false;
      this.vidas += 1;
      return true;
    }
  };

  // src/systems/Puntaje.js
  var Puntaje = class {
    constructor(acumuladoPrevio = 0) {
      this.previo = acumuladoPrevio;
      this.reiniciar();
    }
    reiniciar() {
      this.bajas = { caminante: 0, corredor: 0, hinchado: 0, trailero: 0 };
      this.puntosBajas = 0;
      this.oleadas = [];
      this.bajasPorBarril = 0;
      this.oleadasSinDanio = 0;
      this.objetosMision = 0;
      this.nivelesCompletados = 0;
      this.bonoTiempo = 0;
      this.golpes = 0;
      this.vidasPerdidas = 0;
      this.siguienteVidaExtra = JUGADOR.vidaExtraCada;
    }
    get totalNivel() {
      return this.puntosBajas + this.oleadas.reduce((s, n) => s + PUNTOS.oleadaSuperada * n, 0) + PUNTOS.bajaPorBarril * this.bajasPorBarril + PUNTOS.oleadaSinDanio * this.oleadasSinDanio + PUNTOS.objetoMision * this.objetosMision + PUNTOS.nivelCompletado * this.nivelesCompletados + this.bonoTiempo + PUNTOS.golpeRecibido * this.golpes + PUNTOS.vidaPerdida * this.vidasPerdidas;
    }
    // El puntaje mostrado nunca baja de 0
    get total() {
      return Math.max(0, this.previo + this.totalNivel);
    }
    /** Suma la baja una sola vez por enemigo (CA-09). Devuelve los puntos sumados. */
    registrarBaja(enemigo) {
      if (enemigo.puntuado) return 0;
      enemigo.puntuado = true;
      const base = ENEMIGOS[enemigo.tipo]?.puntos ?? 0;
      this.bajas[enemigo.tipo] = (this.bajas[enemigo.tipo] ?? 0) + 1;
      this.puntosBajas += base;
      let extra = 0;
      if (enemigo.causaMuerte === "barril") {
        this.bajasPorBarril += 1;
        extra = PUNTOS.bajaPorBarril;
      }
      this._cambio();
      return base + extra;
    }
    oleadaSuperada(n, sinDanio) {
      if (this.oleadas.includes(n)) return 0;
      this.oleadas.push(n);
      let p = PUNTOS.oleadaSuperada * n;
      if (sinDanio) {
        this.oleadasSinDanio += 1;
        p += PUNTOS.oleadaSinDanio;
      }
      this._cambio();
      return p;
    }
    golpeRecibido() {
      this.golpes += 1;
      this._cambio();
    }
    vidaPerdida() {
      this.vidasPerdidas += 1;
      this._cambio();
    }
    nivelCompletado(tiempoObjetivo, tiempoReal) {
      this.nivelesCompletados += 1;
      this.bonoTiempo = PUNTOS.bonoTiempoPorSegundo * Math.max(0, Math.floor(tiempoObjetivo - tiempoReal));
      this._cambio();
    }
    desglose() {
      const filas = [
        ["Caminantes", `${this.bajas.caminante} \xD7 ${ENEMIGOS.caminante.puntos}`, this.bajas.caminante * ENEMIGOS.caminante.puntos],
        ["Corredores", `${this.bajas.corredor} \xD7 ${ENEMIGOS.corredor.puntos}`, this.bajas.corredor * ENEMIGOS.corredor.puntos],
        ["Hinchados", `${this.bajas.hinchado} \xD7 ${ENEMIGOS.hinchado.puntos}`, this.bajas.hinchado * ENEMIGOS.hinchado.puntos],
        ["Bajas por barril", `${this.bajasPorBarril} \xD7 ${PUNTOS.bajaPorBarril}`, this.bajasPorBarril * PUNTOS.bajaPorBarril],
        ["Oleadas superadas", this.oleadas.length ? this.oleadas.map((n) => `200\xD7${n}`).join(" + ") : "0", this.oleadas.reduce((s, n) => s + 200 * n, 0)],
        ["Oleadas sin da\xF1o", `${this.oleadasSinDanio} \xD7 ${PUNTOS.oleadaSinDanio}`, this.oleadasSinDanio * PUNTOS.oleadaSinDanio],
        ["Nivel completado", `${this.nivelesCompletados} \xD7 ${PUNTOS.nivelCompletado}`, this.nivelesCompletados * PUNTOS.nivelCompletado],
        ["Bono de tiempo", "", this.bonoTiempo],
        ["Golpes recibidos", `${this.golpes} \xD7 (\u221250)`, this.golpes * PUNTOS.golpeRecibido],
        ["Vidas perdidas", `${this.vidasPerdidas} \xD7 (\u2212500)`, this.vidasPerdidas * PUNTOS.vidaPerdida]
      ];
      return filas;
    }
    /** Revisa si se cruzó un múltiplo de 10 000 para dar vida extra. */
    revisarVidaExtra() {
      if (this.total >= this.siguienteVidaExtra) {
        this.siguienteVidaExtra += JUGADOR.vidaExtraCada;
        return true;
      }
      return false;
    }
    _cambio() {
      bus.emit(EV.HUD_ACTUALIZAR);
    }
  };

  // src/systems/Tienda.js
  var Tienda = class {
    /**
     * @param {import('./Inventario.js').Inventario} inventario
     * @param {{ barreraPendiente: boolean }} estadoNivel
     */
    constructor(inventario, estadoNivel) {
      this.inv = inventario;
      this.estado = estadoNivel;
    }
    articulo(id) {
      return TIENDA.find((a) => a.id === id);
    }
    /** @returns {{ ok: boolean, motivo?: string }} */
    validar(id) {
      const a = this.articulo(id);
      if (!a) return { ok: false, motivo: "No existe" };
      switch (id) {
        case "balas":
          if (!this.inv.desbloqueadas.pistola) return { ok: false, motivo: "Requiere pistola" };
          if (this.inv.espacioReserva("pistola") < 12) return { ok: false, motivo: "Reserva llena (m\xE1x. 60)" };
          break;
        case "cartuchos":
          if (!this.inv.desbloqueadas.escopeta) return { ok: false, motivo: "Requiere escopeta" };
          if (this.inv.espacioReserva("escopeta") < 6) return { ok: false, motivo: "Reserva llena (m\xE1x. 24)" };
          break;
        case "botiquin":
          if (this.inv.botiquines >= 2) return { ok: false, motivo: "M\xE1ximo 2 guardados" };
          break;
        case "barrera":
          if (this.estado.barreraPendiente) return { ok: false, motivo: "Ya compraste una" };
          break;
      }
      if (this.inv.pesos < a.precio) return { ok: false, motivo: "Pesos insuficientes" };
      return { ok: true };
    }
    /** @returns {{ ok: boolean, motivo?: string }} */
    comprar(id) {
      const v = this.validar(id);
      if (!v.ok) return v;
      const a = this.articulo(id);
      if (!this.inv.gastarPesos(a.precio)) return { ok: false, motivo: "Pesos insuficientes" };
      switch (id) {
        case "balas":
          this.inv.agregarMunicion("pistola", 12);
          break;
        case "cartuchos":
          this.inv.agregarMunicion("escopeta", 6);
          break;
        case "botiquin":
          this.inv.agregarBotiquin();
          break;
        case "barrera":
          this.estado.barreraPendiente = true;
          break;
      }
      bus.emit(EV.COMPRA, a);
      bus.emit(EV.HUD_ACTUALIZAR);
      return { ok: true };
    }
  };

  // src/systems/Oleadas.js
  var ESTADO = { ESPERA: "espera", ACTIVA: "activa", DESCANSO: "descanso", TERMINADO: "terminado" };
  var Oleadas = class {
    /**
     * @param {Array} definicion lista de oleadas { entradas, enemigos }
     * @param {(tipo: string, entrada: string) => any} crearEnemigo callback de la escena
     * @param {() => number} contarVivos callback que regresa los infectados vivos
     */
    constructor(definicion, crearEnemigo, contarVivos) {
      this.def = definicion;
      this.crearEnemigo = crearEnemigo;
      this.contarVivos = contarVivos;
      this.numero = 0;
      this.estado = ESTADO.ESPERA;
      this.cuenta = ESPERA_PRIMERA_OLEADA;
      this.cola = [];
      this.porAparecer = 0;
      this.siguienteAparicion = 0;
      this.entradasBloqueadas = /* @__PURE__ */ new Set();
      this.recibioDanio = false;
    }
    get total() {
      return this.def.length;
    }
    /** Mezcla la composición de la oleada y reparte las entradas en orden. */
    _armarCola(n) {
      const d = this.def[n - 1];
      const tipos = [];
      for (const [tipo, cant] of Object.entries(d.enemigos)) {
        for (let i = 0; i < cant; i++) tipos.push(tipo);
      }
      const normales = Phaser.Utils.Array.Shuffle(tipos.filter((t) => t !== "hinchado"));
      const orden = [...normales, ...tipos.filter((t) => t === "hinchado")];
      let entradas = d.entradas.filter((e) => !this.entradasBloqueadas.has(e));
      if (entradas.length === 0) entradas = d.entradas;
      return orden.map((tipo, i) => ({ tipo, entrada: entradas[i % entradas.length] }));
    }
    iniciarOleada() {
      this.numero += 1;
      this.alPrepararOleada?.(this.numero, this.def[this.numero - 1]);
      this.cola = this._armarCola(this.numero);
      this.porAparecer = this.cola.length;
      this.siguienteAparicion = 600;
      this.estado = ESTADO.ACTIVA;
      this.recibioDanio = false;
      bus.emit(EV.INICIO_OLEADA, this.numero, this.def[this.numero - 1]);
    }
    /** Reinicia la oleada actual (se usa al perder una vida). */
    reiniciarOleadaActual() {
      if (this.numero === 0) return;
      this.numero -= 1;
      this.estado = ESTADO.ESPERA;
      this.cuenta = 3;
      this.cola = [];
    }
    /** Al cerrar la tienda la siguiente oleada empieza en 5 s. */
    tiendaCerrada() {
      if (this.estado === ESTADO.DESCANSO) this.cuenta = Math.min(this.cuenta, CUENTA_AL_CERRAR_TIENDA);
    }
    update(deltaMs) {
      if (this.estado === ESTADO.ESPERA || this.estado === ESTADO.DESCANSO) {
        const antes = Math.ceil(this.cuenta);
        this.cuenta -= deltaMs / 1e3;
        const ahora = Math.ceil(this.cuenta);
        if (ahora !== antes) bus.emit(EV.CUENTA_REGRESIVA, Math.max(0, ahora), this.numero + 1);
        if (this.cuenta <= 0) this.iniciarOleada();
        return;
      }
      if (this.estado !== ESTADO.ACTIVA) return;
      if (this.cola.length > 0) {
        this.siguienteAparicion -= deltaMs;
        if (this.siguienteAparicion <= 0) {
          const { tipo, entrada } = this.cola.shift();
          this.crearEnemigo(tipo, entrada);
          this.porAparecer = this.cola.length;
          this.siguienteAparicion = INTERVALO_APARICION;
        }
        return;
      }
      if (this.contarVivos() === 0) {
        this.entradasBloqueadas.clear();
        const ultima = this.numero >= this.total;
        bus.emit(EV.FIN_OLEADA, this.numero, !this.recibioDanio, ultima);
        if (ultima) {
          this.estado = ESTADO.TERMINADO;
        } else {
          this.estado = ESTADO.DESCANSO;
          this.cuenta = DESCANSO_ENTRE_OLEADAS;
        }
      }
    }
  };

  // src/systems/Navegacion.js
  var VECINOS = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1]
  ];
  var Navegacion = class {
    constructor(anchoCasillas, altoCasillas) {
      this.w = anchoCasillas;
      this.h = altoCasillas;
      this.bloqueado = new Uint8Array(this.w * this.h);
      this.distancia = new Int32Array(this.w * this.h).fill(-1);
      this.origen = -1;
      this.recalcularEn = 0;
    }
    idx(cx, cy) {
      return cy * this.w + cx;
    }
    dentro(cx, cy) {
      return cx >= 0 && cy >= 0 && cx < this.w && cy < this.h;
    }
    casilla(px) {
      return Math.floor(px / MOSAICO);
    }
    estaBloqueada(cx, cy) {
      return !this.dentro(cx, cy) || this.bloqueado[this.idx(cx, cy)] === 1;
    }
    marcarCasilla(cx, cy, valor = 1) {
      if (this.dentro(cx, cy)) this.bloqueado[this.idx(cx, cy)] = valor;
      this.origen = -1;
    }
    /** Marca las casillas que toca un rectángulo en pixeles (props como bombas, autos o barriles). */
    marcarRect(x, y, ancho, alto, valor = 1) {
      const x0 = this.casilla(x + 2), y0 = this.casilla(y + 2);
      const x1 = this.casilla(x + ancho - 3), y1 = this.casilla(y + alto - 3);
      for (let cy = y0; cy <= y1; cy++) {
        for (let cx = x0; cx <= x1; cx++) this.marcarCasilla(cx, cy, valor);
      }
    }
    /** Recorrido en anchura desde la casilla del jugador. */
    calcular(px, py) {
      let cx = this.casilla(px), cy = this.casilla(py);
      if (!this.dentro(cx, cy)) return;
      const inicio = this.idx(cx, cy);
      this.origen = inicio;
      this.distancia.fill(-1);
      const cola = new Int32Array(this.w * this.h);
      let cabeza = 0, fin = 0;
      this.distancia[inicio] = 0;
      cola[fin++] = inicio;
      while (cabeza < fin) {
        const actual = cola[cabeza++];
        const ax = actual % this.w, ay = actual / this.w | 0;
        for (const [dx, dy] of VECINOS) {
          const nx = ax + dx, ny = ay + dy;
          if (this.estaBloqueada(nx, ny)) continue;
          if (dx !== 0 && dy !== 0 && (this.estaBloqueada(ax + dx, ay) || this.estaBloqueada(ax, ay + dy))) continue;
          const ni = this.idx(nx, ny);
          if (this.distancia[ni] !== -1) continue;
          this.distancia[ni] = this.distancia[actual] + 1;
          cola[fin++] = ni;
        }
      }
    }
    /** Recalcula como máximo cada 200 ms o cuando el jugador cambia de casilla. */
    actualizar(px, py, ahora) {
      const i = this.idx(this.casilla(px), this.casilla(py));
      if (i !== this.origen || ahora >= this.recalcularEn) {
        this.calcular(px, py);
        this.recalcularEn = ahora + 200;
      }
    }
    /** Punto (centro de casilla) al que debe ir un infectado parado en (x, y). */
    siguientePaso(x, y) {
      const cx = this.casilla(x), cy = this.casilla(y);
      if (!this.dentro(cx, cy)) return null;
      let mejor = null, mejorDist = this.distancia[this.idx(cx, cy)];
      if (mejorDist === -1) mejorDist = Infinity;
      for (const [dx, dy] of VECINOS) {
        const nx = cx + dx, ny = cy + dy;
        if (this.estaBloqueada(nx, ny)) continue;
        if (dx !== 0 && dy !== 0 && (this.estaBloqueada(cx + dx, cy) || this.estaBloqueada(cx, cy + dy))) continue;
        const d = this.distancia[this.idx(nx, ny)];
        if (d !== -1 && d < mejorDist) {
          mejorDist = d;
          mejor = [nx, ny];
        }
      }
      if (!mejor) return null;
      return { x: mejor[0] * MOSAICO + MOSAICO / 2, y: mejor[1] * MOSAICO + MOSAICO / 2 };
    }
    /** ¿Hay línea de vista libre entre dos puntos? Revisa tres líneas paralelas por el ancho del cuerpo. */
    hayLineaDeVista(ax, ay, bx, by, radio = 10) {
      const dx = bx - ax, dy = by - ay;
      const largo = Math.hypot(dx, dy);
      if (largo < 1) return true;
      const nx = -dy / largo * radio, ny = dx / largo * radio;
      for (const off of [0, 1, -1]) {
        const ox = nx * off, oy = ny * off;
        for (let t = 0; t <= largo; t += 8) {
          const x = ax + ox + dx * t / largo, y = ay + oy + dy * t / largo;
          if (this.estaBloqueada(this.casilla(x), this.casilla(y))) return false;
        }
      }
      return true;
    }
  };

  // src/entities/Jugador.js
  var Jugador = class extends Phaser.Physics.Arcade.Sprite {
    /**
     * @param {Phaser.Scene} scene
     * @param {import('../systems/Inventario.js').Inventario} inventario
     * @param {import('../systems/Vidas.js').Vidas} vidas
     */
    constructor(scene, x, y, inventario, vidas) {
      super(scene, x, y, "marco", 0);
      this.inv = inventario;
      this.vidas = vidas;
      this.activoEnJuego = true;
      this.siguienteAtaque = 0;
      this.recargando = false;
      this.timerRecarga = null;
      this.atacandoHasta = 0;
      scene.add.existing(this);
      scene.physics.add.existing(this);
      this.setDepth(PROFUNDIDAD.personajes + 1);
      this.body.setCircle(10, 5, 6);
      this.body.setCollideWorldBounds(true);
      const k = scene.input.keyboard;
      this.teclas = k.addKeys({ arriba: "W", abajo: "S", izq: "A", der: "D", recargar: "R", botiquin: "Q", uno: "ONE", dos: "TWO", tres: "THREE" });
      this.teclas.recargar.on("down", () => this.recargar());
      this.teclas.botiquin.on("down", () => this.usarBotiquin());
      this.teclas.uno.on("down", () => this.cambiarArma("llave"));
      this.teclas.dos.on("down", () => this.cambiarArma("pistola"));
      this.teclas.tres.on("down", () => this.cambiarArma("escopeta"));
      scene.input.on("wheel", (p, objs, dx, dy) => {
        if (!this.activoEnJuego) return;
        if (this.inv.ciclarArma(dy > 0 ? 1 : -1)) this.alCambiarArma();
      });
    }
    get puntaMira() {
      const a = this.rotation;
      return { x: this.x + Math.cos(a) * 16 - Math.sin(a) * 6, y: this.y + Math.sin(a) * 16 + Math.cos(a) * 6 };
    }
    update(time) {
      if (!this.activoEnJuego) {
        this.setVelocity(0, 0);
        return;
      }
      const t = this.teclas;
      const v = new Phaser.Math.Vector2(
        (t.der.isDown ? 1 : 0) - (t.izq.isDown ? 1 : 0),
        (t.abajo.isDown ? 1 : 0) - (t.arriba.isDown ? 1 : 0)
      );
      v.normalize().scale(JUGADOR.velocidad);
      this.setVelocity(v.x, v.y);
      const p = this.scene.input.activePointer;
      const mundo = this.scene.cameras.main.getWorldPoint(p.x, p.y);
      this.rotation = Phaser.Math.Angle.Between(this.x, this.y, mundo.x, mundo.y);
      if (p.isDown && p.button === 0 && !this.scene.mouseSobreHUD) this.atacar(time);
      if (time > this.atacandoHasta) {
        const arma = this.inv.armaActual === "llave" ? "llave" : "pistola";
        if (v.lengthSq() > 0) this.anims.play(`marco-caminar-${arma}`, true);
        else {
          this.anims.stop();
          this.setFrame(arma === "llave" ? 1 : 7);
        }
      }
      this.setAlpha(this.vidas.esInvulnerable(time) ? Math.floor(time / 80) % 2 ? 0.35 : 1 : 1);
    }
    atacar(time) {
      if (time < this.siguienteAtaque) return;
      const arma = this.inv.armaActual;
      const datos = ARMAS[arma];
      if (arma === "llave") {
        this.siguienteAtaque = time + 1e3 / datos.cadencia;
        this.atacandoHasta = time + 220;
        this.anims.play("marco-llave", true);
        Audio.efecto(this.scene, "llave");
        this.scene.time.delayedCall(90, () => this.scene.golpeLlave(this));
        return;
      }
      if (this.recargando) return;
      if (!this.inv.gastarBala(arma)) {
        this.siguienteAtaque = time + 300;
        Audio.efecto(this.scene, "clic");
        bus.emit(EV.MENSAJE, this.inv.puedeRecargar() ? "Sin balas \xB7 R para recargar" : "Sin munici\xF3n", "aviso");
        return;
      }
      this.siguienteAtaque = time + 1e3 / datos.cadencia;
      this.atacandoHasta = time + 90;
      this.setFrame(10);
      const p = this.puntaMira;
      if (arma === "escopeta") {
        for (let i = 0; i < datos.perdigones; i++) {
          this.scene.disparar(p.x, p.y, this.rotation + Phaser.Math.DegToRad(-16 + i * 8), datos.danio);
        }
      } else {
        this.scene.disparar(p.x, p.y, this.rotation + Phaser.Math.FloatBetween(-0.03, 0.03), datos.danio);
      }
      this.scene.fogonazo(p.x, p.y, this.rotation);
      Audio.efecto(this.scene, "disparo", { detune: Phaser.Math.Between(-100, 100) });
      bus.emit(EV.HUD_ACTUALIZAR);
    }
    recargar() {
      const arma = this.inv.armaActual;
      if (!this.activoEnJuego || this.recargando || !this.inv.puedeRecargar(arma)) return;
      this.recargando = true;
      bus.emit(EV.MENSAJE, "Recargando\u2026", "info");
      bus.emit(EV.HUD_ACTUALIZAR);
      this.timerRecarga = this.scene.time.delayedCall(ARMAS[arma].recarga, () => {
        this.inv.recargar(arma);
        this.recargando = false;
        Audio.efecto(this.scene, "clic", { detune: -600 });
        bus.emit(EV.HUD_ACTUALIZAR);
      });
    }
    cambiarArma(arma) {
      if (!this.activoEnJuego) return;
      if (!this.inv.desbloqueadas[arma]) {
        bus.emit(EV.MENSAJE, `${ARMAS[arma].nombre}: bloqueada`, "aviso");
        return;
      }
      if (this.inv.cambiarArma(arma)) this.alCambiarArma();
    }
    alCambiarArma() {
      if (this.timerRecarga) {
        this.timerRecarga.remove();
        this.timerRecarga = null;
      }
      this.recargando = false;
      this.siguienteAtaque = this.scene.time.now + 150;
      bus.emit(EV.HUD_ACTUALIZAR);
    }
    usarBotiquin() {
      if (!this.activoEnJuego) return;
      if (this.vidas.salud >= JUGADOR.salud) {
        bus.emit(EV.MENSAJE, "Salud completa", "aviso");
        return;
      }
      if (!this.inv.usarBotiquin()) {
        bus.emit(EV.MENSAJE, "No tienes botiquines", "aviso");
        return;
      }
      this.vidas.curar(JUGADOR.botiquinCura);
      Audio.efecto(this.scene, "recoger", { detune: 300 });
      bus.emit(EV.MENSAJE, `+${JUGADOR.botiquinCura} de salud`, "bien");
      bus.emit(EV.HUD_ACTUALIZAR);
    }
  };

  // src/entities/Enemigo.js
  var Enemigo = class extends Phaser.Physics.Arcade.Sprite {
    /**
     * @param {Phaser.Scene} scene escena Nivel
     * @param {string} tipo 'caminante' | 'corredor' | 'hinchado'
     */
    constructor(scene, x, y, tipo) {
      super(scene, x, y, tipo, 0);
      this.tipo = tipo;
      this.datos = ENEMIGOS[tipo];
      this.salud = this.datos.salud;
      this.vivo = true;
      this.puntuado = false;
      this.causaMuerte = null;
      this.siguienteAtaque = 0;
      this.pausadoHasta = 0;
      this.atascadoMs = 0;
      this.desvio = null;
      this.desvioHasta = 0;
      this.retrocesoHasta = 0;
      scene.add.existing(this);
      scene.physics.add.existing(this);
      this.setDepth(PROFUNDIDAD.personajes);
      this.body.setCircle(10, 6, 6);
      this.body.setCollideWorldBounds(true);
      this.body.setBounce(0);
      this.play(`${tipo}-caminar`);
      this.anims.setProgress(Math.random());
    }
    /** Velocidad en px/s; las subclases la pueden cambiar según su estado. */
    velocidadActual() {
      return this.datos.velocidad;
    }
    /** Comportamiento por cuadro: perseguir al jugador. */
    update(time, delta) {
      if (!this.vivo) return;
      if (time < this.retrocesoHasta) return;
      const jugador = this.scene.jugador;
      if (!jugador || !jugador.activoEnJuego || time < this.pausadoHasta) {
        this.setVelocity(0, 0);
        this.anims.pause();
        return;
      }
      if (this.anims.isPaused) this.anims.resume();
      const destino = this.elegirDestino(jugador);
      let ang = Phaser.Math.Angle.Between(this.x, this.y, destino.x, destino.y);
      if (this.desvio !== null && time < this.desvioHasta) {
        ang = this.desvio;
      } else {
        this.desvio = null;
        const b = this.body;
        const frenado = b.speed < this.velocidadActual() * 0.35;
        const tocando = !b.blocked.none || !b.touching.none;
        this.atascadoMs = frenado && tocando ? this.atascadoMs + delta : 0;
        if (this.atascadoMs > 250) {
          const a1 = ang + Math.PI / 2, a2 = ang - Math.PI / 2;
          const d1 = Phaser.Math.Distance.Between(this.x + Math.cos(a1) * 32, this.y + Math.sin(a1) * 32, jugador.x, jugador.y);
          const d2 = Phaser.Math.Distance.Between(this.x + Math.cos(a2) * 32, this.y + Math.sin(a2) * 32, jugador.x, jugador.y);
          this.desvio = d1 < d2 ? a1 : a2;
          this.desvioHasta = time + 400;
          this.atascadoMs = 0;
        }
      }
      const v = this.velocidadActual();
      this.setVelocity(Math.cos(ang) * v, Math.sin(ang) * v);
      this.rotation = Phaser.Math.Angle.RotateTo(this.rotation, ang, 0.15);
    }
    /** Línea recta si ve al jugador; si no, el siguiente paso del campo de flujo. */
    elegirDestino(jugador) {
      const nav = this.scene.navegacion;
      if (!nav || nav.hayLineaDeVista(this.x, this.y, jugador.x, jugador.y)) return jugador;
      return nav.siguientePaso(this.x, this.y) ?? jugador;
    }
    /** Se llama mientras el infectado toca a Marco. Ataca una vez por segundo. */
    intentarAtacar(jugador, time) {
      if (!this.vivo || time < this.siguienteAtaque || time < this.pausadoHasta) return;
      this.siguienteAtaque = time + 1e3;
      const recibio = this.scene.danarJugador(this.datos.danio, this);
      if (recibio) this.alGolpear(time);
    }
    /** Gancho para las subclases (el corredor se detiene después de golpear). */
    alGolpear(time) {
    }
    /**
     * Aplica daño una sola vez por impacto (CA-03).
     * @param {number} cantidad
     * @param {'llave'|'bala'|'barril'|'hinchado'} causa
     * @param {number} [angulo] dirección del golpe para el retroceso
     */
    recibirDanio(cantidad, causa, angulo) {
      if (!this.vivo) return false;
      this.salud -= cantidad;
      this.setTint(16777215).setTintMode(Phaser.TintModes.FILL);
      this.scene.time.delayedCall(70, () => {
        if (this.active) this.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
      });
      if (angulo !== void 0 && this.body) {
        this.setVelocity(Math.cos(angulo) * 160, Math.sin(angulo) * 160);
        this.retrocesoHasta = this.scene.time.now + 90;
      }
      if (this.salud <= 0) this.morir(causa);
      else Audio.efecto(this.scene, "impacto", { volume: 0.4 });
      return true;
    }
    morir(causa) {
      if (!this.vivo) return;
      this.vivo = false;
      this.causaMuerte = causa;
      this.body.enable = false;
      this.setVelocity(0, 0);
      this.scene.alEliminarEnemigo(this);
      this.animacionMuerte();
    }
    /** Animación de desaparición: cae, queda un charco y se desvanece. */
    animacionMuerte() {
      Audio.efecto(this.scene, "grunido", { detune: Phaser.Math.Between(-300, 300), volume: 0.35 });
      this.setDepth(PROFUNDIDAD.charcos);
      this.play(`${this.tipo}-morir`);
      this.once(Phaser.Animations.Events.ANIMATION_COMPLETE, () => {
        this.scene.tweens.add({ targets: this, alpha: 0, delay: 2500, duration: 1200, onComplete: () => this.destroy() });
      });
    }
  };

  // src/entities/Caminante.js
  var Caminante = class extends Enemigo {
    constructor(scene, x, y) {
      super(scene, x, y, "caminante");
    }
  };

  // src/entities/Corredor.js
  var Corredor = class extends Enemigo {
    constructor(scene, x, y) {
      super(scene, x, y, "corredor");
    }
    alGolpear(time) {
      this.pausadoHasta = time + this.datos.pausaTrasGolpe;
      this.setVelocity(0, 0);
    }
  };

  // src/entities/Hinchado.js
  var Hinchado = class extends Enemigo {
    constructor(scene, x, y) {
      super(scene, x, y, "hinchado");
      this.setScale(1.25);
      this.body.setCircle(11, 5, 5);
    }
    animacionMuerte() {
      this.anims.pause();
      this.setDepth(PROFUNDIDAD.personajes);
      this.scene.tweens.add({ targets: this, scale: 1.55, duration: this.datos.parpadeo, ease: "Quad.easeIn" });
      let n = 0;
      this.scene.time.addEvent({
        delay: 70,
        repeat: Math.floor(this.datos.parpadeo / 70) - 1,
        callback: () => {
          n++;
          if (n % 2) this.setTint(16777062).setTintMode(Phaser.TintModes.FILL);
          else this.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
        }
      });
      this.scene.time.delayedCall(this.datos.parpadeo, () => {
        if (!this.scene) return;
        this.clearTint().setTintMode(Phaser.TintModes.MULTIPLY).setScale(1.25);
        this.scene.explosion(this.x, this.y, {
          radio: this.datos.radioExplosion,
          danioInfectados: this.datos.danioExplosion,
          danioJugador: this.datos.danioExplosion,
          causa: "hinchado"
        });
        super.animacionMuerte();
      });
    }
  };

  // src/entities/Bala.js
  var Bala = class extends Phaser.Physics.Arcade.Image {
    constructor(scene, x, y) {
      super(scene, x, y, "bala");
      this.danio = 0;
      this.vidaMs = 0;
    }
    disparar(x, y, angulo, velocidad, danio) {
      this.enableBody(true, x, y, true, true);
      this.setDepth(PROFUNDIDAD.balas);
      this.body.setSize(6, 6);
      this.setRotation(angulo);
      this.danio = danio;
      this.vidaMs = 1100;
      this.scene.physics.velocityFromRotation(angulo, velocidad, this.body.velocity);
    }
    /** Desactiva la bala; así un mismo disparo nunca daña dos veces (CA-03). */
    apagar() {
      this.disableBody(true, true);
    }
    preUpdate(time, delta) {
      super.preUpdate?.(time, delta);
      this.vidaMs -= delta;
      if (this.vidaMs <= 0) this.apagar();
    }
  };

  // src/entities/Barril.js
  var Barril = class extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
      super(scene, x, y, "barril");
      this.explotado = false;
      scene.add.existing(this);
      scene.physics.add.existing(this, true);
      this.body.setCircle(13, 3, 3);
      this.setDepth(PROFUNDIDAD.objetos);
    }
    explotar() {
      if (this.explotado) return;
      this.explotado = true;
      const { x, y, scene } = this;
      scene.navegacion.marcarRect(x - 16, y - 16, 32, 32, 0);
      this.destroy();
      scene.explosion(x, y, {
        radio: BARRIL.radio,
        danioInfectados: BARRIL.danioInfectados,
        danioJugador: BARRIL.danioJugador,
        causa: "barril"
      });
    }
  };

  // src/entities/Recogible.js
  var Recogible = class extends Phaser.Physics.Arcade.Image {
    /** @param {'municion'|'botiquin'} tipo */
    constructor(scene, x, y, tipo) {
      super(scene, x, y, tipo);
      this.tipo = tipo;
      this.inicio = { x, y };
      scene.add.existing(this);
      scene.physics.add.existing(this, true);
      this.setDepth(PROFUNDIDAD.objetos);
      this.flotar = scene.tweens.add({ targets: this, y: y - 3, yoyo: true, repeat: -1, duration: 700, ease: "Sine.easeInOut" });
    }
    get disponible() {
      return this.active && this.visible;
    }
    recoger() {
      this.disableBody(true, true);
    }
    reponer() {
      if (this.disponible) return;
      this.enableBody(true, this.inicio.x, this.inicio.y, true, true);
    }
  };

  // src/scenes/Nivel1.js
  var CLASES = { caminante: Caminante, corredor: Corredor, hinchado: Hinchado };
  var DISTANCIA_LUPE = 90;
  var Nivel1 = class extends Phaser.Scene {
    constructor() {
      super("Nivel1");
    }
    init(data) {
      this.puntajePrevio = data?.puntajePrevio ?? 0;
    }
    create() {
      this.estado = { barreraPendiente: false };
      this.inventario = new Inventario();
      this.vidas = new Vidas();
      this.puntaje = new Puntaje(this.puntajePrevio);
      this.tiendaSistema = new Tienda(this.inventario, this.estado);
      this.tiempoNivel = 0;
      this.terminado = false;
      this.mouseSobreHUD = false;
      this.crearMapa();
      this.crearObjetos();
      this.jugador = new Jugador(this, this.inicio.x, this.inicio.y, this.inventario, this.vidas);
      this.crearGrupos();
      this.crearColisiones();
      this.crearIluminacion();
      this.cameras.main.setBounds(0, 0, this.mapa.widthInPixels, this.mapa.heightInPixels);
      this.cameras.main.startFollow(this.jugador, true, 0.12, 0.12);
      this.cameras.main.setRoundPixels(true);
      this.cameras.main.setZoom(1.25);
      this.cameras.main.fadeIn(500);
      this.oleadas = new Oleadas(OLEADAS_NIVEL1, (tipo, entrada) => this.crearEnemigo(tipo, entrada), () => this.contarVivos());
      this.oleadas.alPrepararOleada = (n, def) => this.colocarBarrera(def);
      this.registrarEventos();
      this.crearTeclas();
      this.scene.launch("HUD", { nivel: this });
      this.scene.bringToTop("HUD");
      this.musica = Audio.musica(this, "musica_nivel1", 0.3);
      bus.emit(EV.MENSAJE, "Aguanta hasta el amanecer", "grande");
    }
    // ---------------------------------------------------------------- mapa
    crearMapa() {
      this.mapa = this.make.tilemap({ key: "nivel1" });
      const ts = this.mapa.addTilesetImage("tileset", "tileset");
      this.capaSuelo = this.mapa.createLayer("suelo", ts, 0, 0).setDepth(PROFUNDIDAD.suelo);
      this.capaMuros = this.mapa.createLayer("muros", ts, 0, 0).setDepth(PROFUNDIDAD.objetos);
      this.capaMuros.setCollisionByProperty({ colisiona: true });
      this.physics.world.setBounds(0, 0, this.mapa.widthInPixels, this.mapa.heightInPixels);
      this.navegacion = new Navegacion(this.mapa.width, this.mapa.height);
      this.capaMuros.forEachTile((t) => {
        if (t.collides) this.navegacion.marcarCasilla(t.x, t.y);
      });
    }
    crearObjetos() {
      this.obstaculos = this.physics.add.staticGroup();
      this.barriles = this.physics.add.staticGroup();
      this.recogibles = [];
      this.entradas = {};
      this.luces = [];
      for (const o of this.mapa.getObjectLayer("objetos").objects) {
        const cx = o.x + o.width / 2, cy = o.y + o.height / 2;
        const prop = (n) => o.properties?.find((p) => p.name === n)?.value;
        switch (o.name) {
          case "jugador":
            this.inicio = { x: cx, y: cy };
            break;
          case "zonaSegura":
            this.zonaSegura = new Phaser.Geom.Rectangle(o.x, o.y, o.width, o.height);
            break;
          case "entrada":
            this.entradas[prop("id")] = { x: cx, y: cy };
            break;
          case "lupe":
            this.lupe = this.add.sprite(cx, cy, "lupe", 0).setRotation(Math.PI / 2).setDepth(PROFUNDIDAD.personajes);
            break;
          case "neon": {
            const n = this.add.image(cx, cy, "neon").setDepth(PROFUNDIDAD.objetos);
            this.tweens.add({ targets: n, alpha: 0.75, yoyo: true, repeat: -1, duration: 120, repeatDelay: 2600, hold: 60 });
            this.luces.push({ x: cx, y: cy + 10, escala: 1.6, color: 16743120 });
            break;
          }
          case "bomba": {
            const b = this.obstaculos.create(cx, cy, "bomba").setDepth(PROFUNDIDAD.objetos);
            b.body.setSize(24, 26).setOffset(4, 3);
            this.navegacion.marcarRect(o.x, o.y, o.width, o.height);
            this.luces.push({ x: cx, y: cy, escala: 2.2 });
            break;
          }
          case "auto": {
            const a = this.obstaculos.create(cx, cy, "auto").setDepth(PROFUNDIDAD.objetos);
            a.body.setSize(88, 40).setOffset(4, 4);
            this.navegacion.marcarRect(o.x, o.y, o.width, o.height);
            break;
          }
          case "cactus": {
            const c = this.obstaculos.create(cx, cy, "cactus").setDepth(PROFUNDIDAD.objetos + 1);
            c.body.setSize(14, 14).setOffset(9, 32);
            this.navegacion.marcarRect(cx - 7, o.y + 32, 14, 14);
            break;
          }
          case "barril": {
            this.barriles.add(new Barril(this, cx, cy));
            this.navegacion.marcarRect(o.x, o.y, 32, 32);
            break;
          }
          case "municion":
          case "botiquin":
            this.recogibles.push(new Recogible(this, cx, cy, o.name));
            break;
        }
      }
      this.capaMuros.forEachTile((t) => {
        if (t.index === 11) this.luces.push({ x: t.pixelX + 16, y: t.pixelY + 40, escala: 1.3 });
      });
      this.marcasEntrada = {};
      for (const [id, p] of Object.entries(this.entradas)) {
        const m = this.add.text(p.x, p.y, id, { fontFamily: FUENTE, fontSize: "16px", fontStyle: "bold", color: "#ffffff", backgroundColor: "#b51f1f", padding: { x: 5, y: 2 } }).setOrigin(0.5).setDepth(PROFUNDIDAD.efectos).setAlpha(0);
        this.marcasEntrada[id] = m;
      }
    }
    crearGrupos() {
      this.enemigos = this.physics.add.group();
      this.balas = this.physics.add.group({ classType: Bala, maxSize: 80, runChildUpdate: false });
      this.barreras = this.physics.add.staticGroup();
    }
    crearColisiones() {
      const f = this.physics;
      const solidos = [this.capaMuros, this.obstaculos, this.barriles, this.barreras];
      for (const s of solidos) {
        f.add.collider(this.jugador, s);
        f.add.collider(this.enemigos, s);
      }
      f.add.collider(this.enemigos, this.enemigos);
      const apagar = (bala) => bala.apagar();
      f.add.collider(this.balas, this.capaMuros, apagar);
      f.add.overlap(this.balas, this.obstaculos, apagar);
      f.add.overlap(this.balas, this.barreras, apagar);
      f.add.overlap(this.balas, this.barriles, (bala, barril) => {
        if (!bala.active) return;
        bala.apagar();
        barril.explotar();
      });
      f.add.overlap(this.balas, this.enemigos, (bala, enemigo) => {
        if (!bala.active || !enemigo.vivo) return;
        bala.apagar();
        enemigo.recibirDanio(bala.danio, "bala", bala.rotation);
      });
      f.add.overlap(this.jugador, this.enemigos, (j, enemigo) => enemigo.intentarAtacar(j, this.time.now));
      for (const r of this.recogibles) f.add.overlap(this.jugador, r, () => this.recoger(r));
    }
    crearIluminacion() {
      this.add.rectangle(0, 0, this.mapa.widthInPixels, this.mapa.heightInPixels, 5921430).setOrigin(0).setBlendMode(Phaser.BlendModes.MULTIPLY).setDepth(PROFUNDIDAD.techo);
      for (const l of this.luces) {
        const img = this.add.image(l.x, l.y, "luz").setScale(l.escala).setBlendMode(Phaser.BlendModes.ADD).setDepth(PROFUNDIDAD.techo + 1);
        if (l.color) img.setTint(l.color);
      }
      this.luzJugador = this.add.image(0, 0, "luz").setScale(2.6).setAlpha(0.8).setBlendMode(Phaser.BlendModes.ADD).setDepth(PROFUNDIDAD.techo + 1);
    }
    crearTeclas() {
      this.teclasBloqueadasHasta = 0;
      this.events.on(Phaser.Scenes.Events.RESUME, () => {
        this.teclasBloqueadasHasta = performance.now() + 250;
      });
      const k = this.input.keyboard;
      k.on("keydown-E", () => this.interactuar());
      k.on("keydown-ESC", () => this.pausar());
      k.on("keydown-P", () => this.pausar());
      this.input.mouse?.disableContextMenu();
    }
    // ---------------------------------------------------------------- eventos
    registrarEventos() {
      this.suscripciones = [];
      const on = (ev, fn) => {
        bus.on(ev, fn, this);
        this.suscripciones.push([ev, fn]);
      };
      on(EV.INICIO_OLEADA, this.alIniciarOleada);
      on(EV.FIN_OLEADA, this.alTerminarOleada);
      on(EV.CUENTA_REGRESIVA, (s) => {
        if (s > 0 && s <= 5) Audio.efecto(this, "clic", { volume: 0.3, detune: 1200 });
      });
      this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
        for (const [ev, fn] of this.suscripciones) bus.off(ev, fn, this);
      });
    }
    alIniciarOleada(n, def) {
      Audio.efecto(this, "sirena");
      bus.emit(EV.MENSAJE, `Oleada ${n}`, "grande");
      this.recogibles.forEach((r) => r.reponer());
      for (const id of def.entradas) {
        const m = this.marcasEntrada[id];
        if (!m || this.oleadas.entradasBloqueadas.has(id)) continue;
        this.tweens.add({ targets: m, alpha: { from: 1, to: 0.25 }, yoyo: true, repeat: 5, duration: 300, onComplete: () => m.setAlpha(0) });
      }
      this.musica?.setRate?.(1 + (n - 1) * 0.05);
      bus.emit(EV.HUD_ACTUALIZAR);
    }
    alTerminarOleada(n, sinDanio, ultima) {
      const pts = this.puntaje.oleadaSuperada(n, sinDanio);
      this.inventario.agregarPesos(PESOS.oleadaSuperada);
      this.quitarBarreras();
      bus.emit(EV.MENSAJE, `\xA1Oleada ${n} superada!  +${pts}${sinDanio ? " (sin da\xF1o)" : ""}  +$${PESOS.oleadaSuperada}`, "grande");
      Audio.efecto(this, "compra");
      if (n === 1 && !this.inventario.desbloqueadas.pistola) {
        this.inventario.desbloquear("pistola", ARMAS.pistola.cargador, 24);
        this.inventario.cambiarArma("pistola");
        this.time.delayedCall(1800, () => {
          bus.emit(EV.MENSAJE, "Do\xF1a Lupe: \xAB\xA1Ya las encontr\xE9! Tenla, y no la desperdicies.\xBB  [2] Pistola", "dialogo");
          this.lupe.setFrame(1);
          this.time.delayedCall(2500, () => this.lupe.setFrame(0));
        });
      } else if (!ultima) {
        this.time.delayedCall(1800, () => bus.emit(EV.MENSAJE, "Ve con Do\xF1a Lupe a la tienda [E] antes de la siguiente oleada", "dialogo"));
      }
      if (ultima) this.completarNivel();
      bus.emit(EV.HUD_ACTUALIZAR);
    }
    completarNivel() {
      if (this.terminado) return;
      this.terminado = true;
      this.puntaje.nivelCompletado(TIEMPO_OBJETIVO_NIVEL1, this.tiempoNivel);
      this.inventario.agregarPesos(PESOS.nivelCompletado);
      bus.emit(EV.NIVEL_COMPLETADO, this.puntaje.total);
      this.time.delayedCall(2600, () => {
        bus.emit(EV.MENSAJE, "M\xE1s tarde\u2026 3:00 AM", "grande");
        this.cameras.main.fadeOut(1800, 0, 0, 0);
        this.cameras.main.once("camerafadeoutcomplete", () => {
          this.scene.stop("HUD");
          this.scene.start("Victoria", this.resumen());
        });
      });
    }
    resumen() {
      return {
        total: this.puntaje.total,
        desglose: this.puntaje.desglose(),
        tiempo: Math.round(this.tiempoNivel),
        vidas: this.vidas.vidas,
        puntajePrevio: this.puntajePrevio
      };
    }
    // ---------------------------------------------------------------- enemigos
    crearEnemigo(tipo, entradaId) {
      const p = this.entradas[entradaId];
      const x = Phaser.Math.Clamp(p.x + Phaser.Math.Between(-14, 14), 16, this.mapa.widthInPixels - 16);
      const y = Phaser.Math.Clamp(p.y + Phaser.Math.Between(-14, 14), 16, this.mapa.heightInPixels - 16);
      const e = new CLASES[tipo](this, x, y);
      this.enemigos.add(e);
      e.body.setCollideWorldBounds(true);
      e.rotation = Phaser.Math.Angle.Between(x, y, this.jugador.x, this.jugador.y);
      return e;
    }
    contarVivos() {
      return this.enemigos.getChildren().filter((e) => e.vivo).length;
    }
    /** enemigoEliminado: suma puntos y pesos una sola vez. */
    alEliminarEnemigo(e) {
      const pts = this.puntaje.registrarBaja(e);
      if (pts <= 0) return;
      this.inventario.agregarPesos(e.datos.pesos);
      this.textoFlotante(e.x, e.y - 10, `+${pts}`, "#ffffff");
      this.textoFlotante(e.x, e.y + 8, `+$${e.datos.pesos}`, "#ffd447", 200);
      this.monedas(e.x, e.y);
      bus.emit(EV.ENEMIGO_ELIMINADO, e.tipo, pts);
      if (this.puntaje.revisarVidaExtra() && this.vidas.ganarVida()) {
        bus.emit(EV.VIDA_EXTRA);
        bus.emit(EV.MENSAJE, "\xA1Vida extra!", "bien");
      }
      bus.emit(EV.HUD_ACTUALIZAR);
    }
    // ---------------------------------------------------------------- combate
    disparar(x, y, angulo, danio) {
      const b = this.balas.get(x, y);
      if (b) b.disparar(x, y, angulo, ARMAS.pistola.velocidadBala, danio);
    }
    golpeLlave(jugador) {
      if (!jugador.activoEnJuego) return;
      const d = ARMAS.llave;
      const golpeados = /* @__PURE__ */ new Set();
      for (const e of this.enemigos.getChildren()) {
        if (!e.vivo || golpeados.has(e)) continue;
        const dist = Phaser.Math.Distance.Between(jugador.x, jugador.y, e.x, e.y);
        if (dist > d.alcance + 12) continue;
        const ang = Phaser.Math.Angle.Between(jugador.x, jugador.y, e.x, e.y);
        const dif = Math.abs(Phaser.Math.Angle.Wrap(ang - jugador.rotation));
        if (dif > Phaser.Math.DegToRad(d.arco / 2)) continue;
        golpeados.add(e);
        e.recibirDanio(d.danio, "llave", ang);
      }
      const g = this.add.graphics().setDepth(PROFUNDIDAD.efectos);
      g.lineStyle(3, 16777215, 0.7);
      g.beginPath();
      g.arc(jugador.x, jugador.y, d.alcance - 6, jugador.rotation - Phaser.Math.DegToRad(d.arco / 2), jugador.rotation + Phaser.Math.DegToRad(d.arco / 2));
      g.strokePath();
      this.tweens.add({ targets: g, alpha: 0, duration: 140, onComplete: () => g.destroy() });
    }
    fogonazo(x, y, ang) {
      const f = this.add.image(x + Math.cos(ang) * 6, y + Math.sin(ang) * 6, "fogonazo").setRotation(ang).setDepth(PROFUNDIDAD.efectos).setBlendMode(Phaser.BlendModes.ADD);
      this.time.delayedCall(50, () => f.destroy());
    }
    /** Daño en área de barriles y del hinchado. */
    explosion(x, y, { radio, danioInfectados, danioJugador, causa }) {
      const ex = this.add.sprite(x, y, "explosion").setDepth(PROFUNDIDAD.efectos).setScale(radio / 40);
      ex.play("explosion");
      ex.once(Phaser.Animations.Events.ANIMATION_COMPLETE, () => ex.destroy());
      const mancha = this.add.circle(x, y, radio * 0.45, 1709076, 0.45).setDepth(PROFUNDIDAD.charcos);
      this.tweens.add({ targets: mancha, alpha: 0, delay: 6e3, duration: 2e3, onComplete: () => mancha.destroy() });
      Audio.efecto(this, "explosion");
      this.cameras.main.shake(220, 8e-3);
      if (causa === "barril") bus.emit(EV.EXPLOSION_BARRIL, x, y);
      for (const e of [...this.enemigos.getChildren()]) {
        if (e.vivo && Phaser.Math.Distance.Between(x, y, e.x, e.y) <= radio) {
          e.recibirDanio(danioInfectados, causa, Phaser.Math.Angle.Between(x, y, e.x, e.y));
        }
      }
      if (this.jugador.activoEnJuego && Phaser.Math.Distance.Between(x, y, this.jugador.x, this.jugador.y) <= radio) {
        this.danarJugador(danioJugador, { tipo: causa });
      }
      for (const b of [...this.barriles.getChildren()]) {
        if (!b.explotado && Phaser.Math.Distance.Between(x, y, b.x, b.y) <= radio) {
          this.time.delayedCall(140, () => b.active && b.explotar());
        }
      }
    }
    /** jugadorDañado. Devuelve true si el golpe sí se aplicó. */
    danarJugador(cantidad, fuente) {
      if (!this.jugador.activoEnJuego || this.terminado) return false;
      const r = this.vidas.recibirDanio(cantidad, this.time.now);
      if (r === "ignorado") return false;
      this.puntaje.golpeRecibido();
      this.oleadas.recibioDanio = true;
      Audio.efecto(this, "dano");
      this.cameras.main.shake(120, 5e-3);
      this.textoFlotante(this.jugador.x, this.jugador.y - 18, `-${cantidad}`, "#ff5050");
      bus.emit(EV.JUGADOR_DANADO, cantidad, fuente?.tipo);
      bus.emit(EV.HUD_ACTUALIZAR);
      if (r === "muerto") this.perderVida();
      return true;
    }
    /** vidaPerdida: −500, reaparece en la tienda o Game Over. */
    perderVida() {
      const j = this.jugador;
      j.activoEnJuego = false;
      j.setVelocity(0, 0);
      this.puntaje.vidaPerdida();
      Audio.efecto(this, "vidaPerdida");
      bus.emit(EV.MENSAJE, "\xA1Marco cay\xF3!", "grande");
      this.tweens.add({ targets: j, angle: j.angle + 90, alpha: 0.4, duration: 600 });
      this.time.delayedCall(1500, () => {
        const quedan = this.vidas.perderVida(this.time.now);
        bus.emit(EV.VIDA_PERDIDA, this.vidas.vidas);
        if (!quedan) return this.gameOver();
        if (this.oleadas.estado === ESTADO.ACTIVA) {
          for (const e of this.enemigos.getChildren()) {
            e.vivo = false;
            e.puntuado = true;
          }
          this.enemigos.clear(true, true);
          this.oleadas.reiniciarOleadaActual();
          bus.emit(EV.MENSAJE, `Te quedan ${this.vidas.vidas} vidas \xB7 la oleada se reinicia`, "grande");
        } else {
          bus.emit(EV.MENSAJE, `Te quedan ${this.vidas.vidas} vidas`, "grande");
        }
        j.setPosition(this.inicio.x, this.inicio.y).setAlpha(1).setAngle(0);
        j.activoEnJuego = true;
        bus.emit(EV.HUD_ACTUALIZAR);
      });
    }
    gameOver() {
      this.terminado = true;
      bus.emit(EV.GAME_OVER, this.puntaje.total);
      this.cameras.main.fadeOut(900, 40, 0, 0);
      this.cameras.main.once("camerafadeoutcomplete", () => {
        this.scene.stop("HUD");
        this.scene.start("GameOver", this.resumen());
      });
    }
    // ---------------------------------------------------------------- objetos
    recoger(r) {
      if (!r.disponible || !this.jugador.activoEnJuego) return;
      if (r.tipo === "municion") {
        if (!this.inventario.desbloqueadas.pistola) return this.avisoUnaVez(r, "Todav\xEDa no tienes pistola");
        const entra = this.inventario.agregarMunicion("pistola", 12);
        if (entra === 0) return this.avisoUnaVez(r, "Reserva llena (m\xE1x. 60)");
        this.textoFlotante(r.x, r.y - 10, `+${entra} balas`, "#ffd447");
      } else {
        if (this.inventario.agregarBotiquin()) {
          this.textoFlotante(r.x, r.y - 10, "+1 botiqu\xEDn [Q]", "#ffffff");
        } else if (this.vidas.curar(30)) {
          this.textoFlotante(r.x, r.y - 10, "+30 salud", "#7fe07f");
        } else return this.avisoUnaVez(r, "Botiquines llenos");
      }
      r.recoger();
      Audio.efecto(this, "recoger");
      bus.emit(EV.OBJETO_RECOGIDO, r.tipo);
      bus.emit(EV.HUD_ACTUALIZAR);
    }
    avisoUnaVez(r, texto) {
      const ahora = this.time.now;
      if ((r.ultimoAviso ?? 0) + 2e3 > ahora) return;
      r.ultimoAviso = ahora;
      bus.emit(EV.MENSAJE, texto, "aviso");
    }
    // ---------------------------------------------------------------- barrera
    colocarBarrera(def) {
      if (!this.estado.barreraPendiente) return;
      const candidatas = def.entradas.length > 1 ? def.entradas : [];
      if (candidatas.length === 0) return;
      const id = candidatas.reduce((a, b) => Phaser.Math.Distance.BetweenPoints(this.entradas[a], this.jugador) <= Phaser.Math.Distance.BetweenPoints(this.entradas[b], this.jugador) ? a : b);
      const p = this.entradas[id];
      const vertical = p.x < 40 || p.x > this.mapa.widthInPixels - 40;
      const bx = vertical ? p.x < 40 ? p.x + 16 : p.x - 16 : p.x;
      const by = vertical ? p.y : p.y + 16;
      const barrera = this.barreras.create(bx, by, "barrera").setDepth(PROFUNDIDAD.objetos);
      if (vertical) {
        barrera.setAngle(90);
        barrera.body.setSize(32, 64);
      }
      barrera.refreshBody?.();
      if (vertical) barrera.body.setSize(32, 64).setOffset(16, -16);
      this.oleadas.entradasBloqueadas.add(id);
      bus.emit(EV.MENSAJE, `La barrera de tablas bloquea la entrada ${id}`, "bien");
    }
    quitarBarreras() {
      if (this.barreras.getLength() > 0) {
        this.barreras.clear(true, true);
        this.estado.barreraPendiente = false;
      }
    }
    // ---------------------------------------------------------------- tienda y pausa
    puedeAbrirTienda() {
      return this.oleadas.estado === ESTADO.DESCANSO && this.jugador.activoEnJuego && !this.terminado && Phaser.Math.Distance.Between(this.jugador.x, this.jugador.y, this.lupe.x, this.lupe.y) <= DISTANCIA_LUPE;
    }
    interactuar() {
      if (performance.now() < this.teclasBloqueadasHasta || !this.puedeAbrirTienda()) return;
      this.jugador.setVelocity(0, 0);
      this.ultimoAviso = null;
      bus.emit(EV.AVISO_INTERACCION, null);
      this.scene.pause();
      this.scene.launch("TiendaEscena", { nivel: this });
      Audio.musica(this, "musica_tienda", 0.3);
    }
    alCerrarTienda() {
      this.oleadas.tiendaCerrada();
      this.musica = Audio.musica(this, "musica_nivel1", 0.3);
      this.musica?.setRate?.(1 + this.oleadas.numero * 0.05);
      this.scene.resume();
      bus.emit(EV.HUD_ACTUALIZAR);
    }
    pausar() {
      if (this.terminado || performance.now() < this.teclasBloqueadasHasta) return;
      this.scene.pause();
      this.scene.launch("Pausa");
    }
    // ---------------------------------------------------------------- utilidades visuales
    textoFlotante(x, y, texto, color, retraso = 0) {
      const t = this.add.text(x, y, texto, { fontFamily: FUENTE, fontSize: "15px", fontStyle: "bold", color, stroke: "#000000", strokeThickness: 3 }).setOrigin(0.5).setDepth(PROFUNDIDAD.techo + 5);
      this.tweens.add({ targets: t, y: y - 26, alpha: 0, delay: retraso, duration: 900, onComplete: () => t.destroy() });
    }
    monedas(x, y) {
      for (let i = 0; i < 3; i++) {
        const m = this.add.image(x, y, "peso").setDepth(PROFUNDIDAD.efectos);
        this.tweens.add({
          targets: m,
          x: x + Phaser.Math.Between(-18, 18),
          y: y + Phaser.Math.Between(-18, 18),
          duration: 200,
          onComplete: () => this.tweens.add({ targets: m, x: this.jugador.x, y: this.jugador.y, alpha: 0.2, duration: 300, delay: 100, onComplete: () => m.destroy() })
        });
      }
      Audio.efecto(this, "recoger", { volume: 0.25, detune: 600 });
    }
    /** Hora de la noche: el nivel va de 12:00 a 2:00 AM. */
    get horaNoche() {
      const min = Math.min(119, Math.floor(this.tiempoNivel / 3));
      const h = Math.floor(min / 60), m = min % 60;
      return `${h === 0 ? 12 : h}:${String(m).padStart(2, "0")} AM`;
    }
    update(time, delta) {
      if (!this.terminado) this.tiempoNivel += delta / 1e3;
      this.jugador.update(time);
      this.luzJugador.setPosition(this.jugador.x, this.jugador.y);
      if (this.jugador.activoEnJuego) this.navegacion.actualizar(this.jugador.x, this.jugador.y, time);
      for (const e of this.enemigos.getChildren()) e.update(time, delta);
      if (!this.terminado) this.oleadas.update(delta);
      const cerca = Phaser.Math.Distance.Between(this.jugador.x, this.jugador.y, this.lupe.x, this.lupe.y) <= DISTANCIA_LUPE;
      let aviso = null;
      if (cerca && this.puedeAbrirTienda()) aviso = "[E] Abrir tienda";
      else if (cerca && this.oleadas.estado === ESTADO.ACTIVA) aviso = "Do\xF1a Lupe: \xAB\xA1Primero acaba con esos!\xBB";
      if (aviso !== this.ultimoAviso) {
        this.ultimoAviso = aviso;
        bus.emit(EV.AVISO_INTERACCION, aviso);
      }
    }
  };

  // src/scenes/HUD.js
  var HUD = class extends Phaser.Scene {
    constructor() {
      super("HUD");
    }
    init(data) {
      this.nivel = data.nivel;
    }
    create() {
      this.destello = this.add.rectangle(0, 0, ANCHO, ALTO, 13639712, 1).setOrigin(0).setAlpha(0);
      this.add.rectangle(0, 0, ANCHO, 64, 854548, 0.55).setOrigin(0);
      this.circulosVida = [];
      for (let i = 0; i < JUGADOR.vidasMax; i++) {
        this.circulosVida.push(this.add.circle(24 + i * 26, 20, 9, 13774896).setStrokeStyle(2, 0));
      }
      this.txtVidas = this.add.text(24 + JUGADOR.vidasMax * 26 - 4, 10, "", T.hud);
      this.add.rectangle(16, 38, 204, 18, 0).setOrigin(0, 0);
      this.barraFondo = this.add.rectangle(18, 40, 200, 14, 3814208).setOrigin(0, 0);
      this.barraSalud = this.add.rectangle(18, 40, 200, 14, 5947226).setOrigin(0, 0);
      this.txtSalud = this.add.text(228, 36, "", { ...T.hud, fontSize: "16px" });
      this.txtOleada = this.add.text(ANCHO / 2, 18, "", { ...T.hudAmarillo, fontSize: "20px" }).setOrigin(0.5);
      this.txtCuenta = this.add.text(ANCHO / 2, 44, "", { ...T.hud, fontSize: "15px", color: "#7fe9ff" }).setOrigin(0.5);
      this.txtPuntos = this.add.text(ANCHO - 16, 10, "", { ...T.hud, fontSize: "20px" }).setOrigin(1, 0);
      this.txtPesos = this.add.text(ANCHO - 16, 36, "", { ...T.hudAmarillo, fontSize: "18px" }).setOrigin(1, 0);
      this.add.text(16, 66, `JUGADOR: ${this.registry.get("iniciales") || "JUG"}`, { ...T.hud, fontSize: "13px", color: "#d8d0e8" });
      this.txtSilencio = this.add.text(ANCHO - 16, 66, "SILENCIO (M)", { ...T.hud, fontSize: "12px", color: "#ff9a9a" }).setOrigin(1, 0).setVisible(this.sound.mute);
      this.ranuras = ["llave", "pistola", "escopeta"].map((arma, i) => {
        const x = 16 + i * 112, y = ALTO - 66;
        const fondo = this.add.rectangle(x, y, 104, 54, 2300467, 0.88).setOrigin(0).setStrokeStyle(2, 16777215);
        const ico = this.add.image(x + 18, y + 18, `ico_${arma}`);
        const nombre = this.add.text(x + 34, y + 6, `${i + 1} ${ARMAS[arma].nombre}`, { fontFamily: FUENTE, fontSize: "13px", fontStyle: "bold", color: "#ffffff" });
        const muni = this.add.text(x + 8, y + 32, "", { fontFamily: FUENTE, fontSize: "15px", fontStyle: "bold", color: "#ffd447" });
        return { arma, fondo, ico, nombre, muni };
      });
      this.add.rectangle(ANCHO - 76, ALTO - 66, 60, 54, 2300467, 0.88).setOrigin(0).setStrokeStyle(2, 16777215);
      this.add.image(ANCHO - 46, ALTO - 48, "botiquin").setScale(1.4);
      this.txtBotiquin = this.add.text(ANCHO - 46, ALTO - 28, "", { fontFamily: FUENTE, fontSize: "13px", fontStyle: "bold", color: "#ffffff" }).setOrigin(0.5, 0);
      this.txtInfectados = this.add.text(ANCHO - 90, ALTO - 40, "", { ...T.hud, fontSize: "15px", color: "#ff8a8a" }).setOrigin(1, 0.5);
      this.aviso = this.add.text(ANCHO / 2, ALTO - 96, "", { fontFamily: FUENTE, fontSize: "16px", fontStyle: "bold", color: "#ffffff", backgroundColor: "#000000", padding: { x: 10, y: 5 } }).setOrigin(0.5).setVisible(false);
      this.msgGrande = this.add.text(ANCHO / 2, ALTO / 2 - 90, "", { ...T.titulo, fontSize: "40px", align: "center" }).setOrigin(0.5).setAlpha(0);
      this.msgChico = this.add.text(ANCHO / 2, ALTO - 130, "", { fontFamily: FUENTE, fontSize: "17px", fontStyle: "bold", color: "#ffffff", stroke: "#000000", strokeThickness: 4, align: "center", wordWrap: { width: 760 } }).setOrigin(0.5).setAlpha(0);
      this.suscripciones = [];
      const on = (ev, fn) => {
        bus.on(ev, fn, this);
        this.suscripciones.push([ev, fn]);
      };
      on(EV.HUD_ACTUALIZAR, this.refrescar);
      on(EV.MENSAJE, this.mensaje);
      on(EV.AVISO_INTERACCION, (t) => {
        this.aviso.setText(t ?? "").setVisible(!!t);
      });
      on(EV.CUENTA_REGRESIVA, (s, n) => {
        this.cuenta = { s, n };
        this.refrescar();
      });
      on(EV.INICIO_OLEADA, () => {
        this.cuenta = null;
        this.refrescar();
      });
      on(EV.SILENCIO, (m) => this.txtSilencio.setVisible(m));
      on(EV.JUGADOR_DANADO, () => {
        this.tweens.killTweensOf(this.destello);
        this.destello.setAlpha(0.22);
        this.tweens.add({ targets: this.destello, alpha: 0, duration: 250 });
      });
      this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
        for (const [ev, fn] of this.suscripciones) bus.off(ev, fn, this);
      });
      this.time.addEvent({ delay: 250, loop: true, callback: () => this.refrescar() });
      this.refrescar();
    }
    refrescar() {
      const n = this.nivel;
      if (!n || !n.vidas) return;
      const { vidas, inventario: inv, puntaje, oleadas } = n;
      this.circulosVida.forEach((c, i) => {
        c.setVisible(i < Math.max(JUGADOR.vidas, vidas.vidas));
        c.setFillStyle(i < vidas.vidas ? 13774896 : 3814208);
      });
      this.txtVidas.setText(`x${vidas.vidas}`).setX(24 + Math.max(JUGADOR.vidas, vidas.vidas) * 26 - 4);
      const pct = vidas.salud / JUGADOR.salud;
      this.barraSalud.width = 200 * pct;
      this.barraSalud.setFillStyle(pct > 0.5 ? 5947226 : pct > 0.25 ? 14923052 : 13774896);
      this.txtSalud.setText(`${vidas.salud}/${JUGADOR.salud}`);
      if (oleadas) {
        const num = Math.max(1, oleadas.numero);
        this.txtOleada.setText(`OLEADA ${num}/${oleadas.total}  \xB7  ${n.horaNoche}`);
        const vivos = n.contarVivos();
        const pendientes = oleadas.estado === ESTADO.ACTIVA ? vivos + oleadas.cola.length : 0;
        this.txtInfectados.setText(pendientes > 0 ? `Infectados: ${pendientes}` : "");
        if ((oleadas.estado === ESTADO.ESPERA || oleadas.estado === ESTADO.DESCANSO) && oleadas.cuenta > 0) {
          this.txtCuenta.setText(`Oleada ${oleadas.numero + 1} en ${Math.ceil(oleadas.cuenta)} s`);
        } else if (oleadas.estado === ESTADO.TERMINADO) {
          this.txtCuenta.setText("\xA1Nivel completado!");
        } else this.txtCuenta.setText("");
      }
      this.txtPuntos.setText(`PUNTOS ${puntaje.total.toLocaleString("es-MX")}`);
      this.txtPesos.setText(`$ ${inv.pesos}`);
      for (const r of this.ranuras) {
        const desbloq = inv.desbloqueadas[r.arma];
        const actual = inv.armaActual === r.arma;
        r.fondo.setStrokeStyle(actual ? 3 : 2, actual ? 16766023 : desbloq ? 16777215 : 6709360);
        r.ico.setAlpha(desbloq ? 1 : 0.3);
        r.nombre.setColor(desbloq ? "#ffffff" : "#777080");
        if (!desbloq) r.muni.setText("bloqueada").setColor("#777080");
        else if (r.arma === "llave") r.muni.setText("\u221E").setColor("#ffd447");
        else if (actual && n.jugador.recargando) r.muni.setText("recargando\u2026").setColor("#7fe9ff");
        else {
          const m = inv.municion[r.arma];
          r.muni.setText(`${m.cargador} / ${m.reserva}`).setColor(m.cargador === 0 ? "#ff6b6b" : "#ffd447");
        }
      }
      this.txtBotiquin.setText(`Q x${inv.botiquines}`);
    }
    /** @param {'grande'|'aviso'|'info'|'bien'|'dialogo'} tipo */
    mensaje(texto, tipo = "info") {
      if (tipo === "grande") {
        this.tweens.killTweensOf(this.msgGrande);
        this.msgGrande.setText(texto).setAlpha(1).setScale(0.8);
        this.tweens.add({ targets: this.msgGrande, scale: 1, duration: 180, ease: "Back.easeOut" });
        this.tweens.add({ targets: this.msgGrande, alpha: 0, delay: 1700, duration: 500 });
        return;
      }
      const colores = { aviso: "#ffb347", info: "#ffffff", bien: "#8af08a", dialogo: "#ffe9a8" };
      this.tweens.killTweensOf(this.msgChico);
      this.msgChico.setText(texto).setColor(colores[tipo] ?? "#ffffff").setAlpha(1);
      this.tweens.add({ targets: this.msgChico, alpha: 0, delay: tipo === "dialogo" ? 3500 : 1400, duration: 400 });
    }
  };

  // src/scenes/Tienda.js
  var Tienda2 = class extends Phaser.Scene {
    constructor() {
      super("TiendaEscena");
    }
    init(data) {
      this.nivel = data.nivel;
    }
    create() {
      this.sistema = this.nivel.tiendaSistema;
      this.inv = this.nivel.inventario;
      this.abiertaEn = this.time.now;
      this.add.rectangle(0, 0, ANCHO, ALTO, 0, 0.55).setOrigin(0).setInteractive();
      this.add.rectangle(ANCHO / 2, ALTO / 2, 600, 400, 1708838, 0.97).setStrokeStyle(3, 16766023);
      this.add.image(ANCHO / 2 - 250, ALTO / 2 - 160, "lupe", 0).setScale(2).setRotation(Math.PI / 2);
      this.add.text(ANCHO / 2 - 215, ALTO / 2 - 178, "Tienda de Do\xF1a Lupe", { ...T.subtitulo, color: "#ffd447" });
      this.add.text(ANCHO / 2 - 215, ALTO / 2 - 148, "\xABLl\xE9vate lo que ocupes, mijo. Pero se paga.\xBB", T.chico);
      this.txtPesos = this.add.text(ANCHO / 2 + 280, ALTO / 2 - 176, "", { ...T.hudAmarillo, fontSize: "24px" }).setOrigin(1, 0);
      this.filas = TIENDA.map((art, i) => {
        const y = ALTO / 2 - 90 + i * 62;
        const fondo = this.add.rectangle(ANCHO / 2, y, 560, 54, 2761024, 1).setStrokeStyle(1, 5917304);
        const nombre = this.add.text(ANCHO / 2 - 266, y - 18, `[${art.tecla}] ${art.nombre}`, { fontFamily: FUENTE, fontSize: "17px", fontStyle: "bold", color: "#ffffff" });
        const motivo = this.add.text(ANCHO / 2 - 266, y + 4, "", { fontFamily: FUENTE, fontSize: "13px", color: "#ff9a9a" });
        const precio = this.add.text(ANCHO / 2 + 110, y, `$${art.precio}`, { ...T.hudAmarillo, fontSize: "20px" }).setOrigin(0.5);
        const btn = this.add.rectangle(ANCHO / 2 + 210, y, 120, 38, 4033094).setStrokeStyle(2, 0).setInteractive({ useHandCursor: true });
        const btnTxt = this.add.text(ANCHO / 2 + 210, y, "Comprar", { fontFamily: FUENTE, fontSize: "16px", fontStyle: "bold", color: "#ffffff" }).setOrigin(0.5);
        btn.on("pointerup", () => this.comprar(art.id));
        return { art, fondo, nombre, motivo, precio, btn, btnTxt };
      });
      this.txtResultado = this.add.text(ANCHO / 2, ALTO / 2 + 158, "", { fontFamily: FUENTE, fontSize: "18px", fontStyle: "bold", color: "#8af08a" }).setOrigin(0.5);
      const cerrar = this.add.text(ANCHO / 2 + 280, ALTO / 2 + 182, "Cerrar  [E / Esc]", { ...T.normal, fontSize: "15px", color: "#d8d0e8" }).setOrigin(1, 0.5).setInteractive({ useHandCursor: true });
      cerrar.on("pointerup", () => this.cerrar());
      const k = this.input.keyboard;
      TIENDA.forEach((a) => k.on(`keydown-${["ONE", "TWO", "THREE", "FOUR"][a.tecla - 1]}`, () => this.comprar(a.id)));
      k.on("keydown-E", () => this.cerrar());
      k.on("keydown-ESC", () => this.cerrar());
      this.refrescar();
    }
    refrescar() {
      this.txtPesos.setText(`$ ${this.inv.pesos}`);
      for (const f of this.filas) {
        const v = this.sistema.validar(f.art.id);
        f.btn.setFillStyle(v.ok ? 4033094 : 5591134);
        f.btnTxt.setColor(v.ok ? "#ffffff" : "#a8a2b4");
        f.motivo.setText(v.ok ? "" : v.motivo);
        f.nombre.setColor(v.ok ? "#ffffff" : "#b8b0c8");
      }
    }
    comprar(id) {
      const r = this.sistema.comprar(id);
      if (r.ok) {
        Audio.efecto(this, "compra");
        this.txtResultado.setText("\xA1Comprado!").setColor("#8af08a");
      } else {
        Audio.efecto(this, "error");
        this.txtResultado.setText(r.motivo).setColor("#ff8a8a");
        this.cameras.main.shake(80, 3e-3);
      }
      this.refrescar();
    }
    cerrar() {
      if (this.time.now - this.abiertaEn < 200) return;
      this.scene.stop();
      this.nivel.alCerrarTienda();
    }
  };

  // src/scenes/Pausa.js
  var Pausa = class extends Phaser.Scene {
    constructor() {
      super("Pausa");
    }
    create() {
      this.abiertaEn = this.time.now;
      this.add.rectangle(0, 0, ANCHO, ALTO, 0, 0.6).setOrigin(0).setInteractive();
      this.add.text(ANCHO / 2, ALTO / 2 - 130, "PAUSA", T.titulo).setOrigin(0.5);
      boton(this, ANCHO / 2, ALTO / 2 - 40, "CONTINUAR", () => this.continuar());
      boton(this, ANCHO / 2, ALTO / 2 + 16, "REINICIAR NIVEL", () => this.salir("Nivel1"));
      boton(this, ANCHO / 2, ALTO / 2 + 72, "VOLVER AL MEN\xDA", () => this.salir("Menu"));
      this.add.text(ANCHO / 2, ALTO / 2 + 140, "WASD moverse \xB7 Clic atacar \xB7 R recargar \xB7 1-2-3 armas \xB7 Q botiqu\xEDn \xB7 E tienda \xB7 M silenciar", T.chico).setOrigin(0.5);
      const k = this.input.keyboard;
      k.on("keydown-ESC", () => this.continuar());
      k.on("keydown-P", () => this.continuar());
      this.sound.pauseAll?.();
    }
    continuar() {
      if (this.time.now - this.abiertaEn < 150) return;
      this.sound.resumeAll?.();
      this.scene.stop();
      this.scene.resume("Nivel1");
    }
    salir(destino) {
      this.sound.resumeAll?.();
      Audio.detenerMusica(this);
      this.scene.stop("HUD");
      this.scene.stop("Nivel1");
      this.scene.start(destino);
    }
  };

  // src/scenes/Resultados.js
  var scene_ini = (scene) => scene.registry.get("iniciales") || "JUG";
  function rango(total) {
    return RANGOS.find((r) => total >= r.min).rango;
  }
  function tablaDesglose(scene, x, y, desglose, total) {
    const filas = desglose.filter((f) => f[2] !== 0 || ["Caminantes", "Oleadas superadas"].includes(f[0]));
    filas.forEach(([concepto, calculo, puntos], i) => {
      const yy = y + i * 22;
      scene.add.text(x - 230, yy, concepto, { fontFamily: FUENTE, fontSize: "15px", color: "#d8d0e8" });
      scene.add.text(x + 40, yy, calculo, { fontFamily: FUENTE, fontSize: "14px", color: "#8f84a8" }).setOrigin(0.5, 0);
      scene.add.text(x + 230, yy, puntos.toLocaleString("es-MX"), { fontFamily: FUENTE, fontSize: "15px", fontStyle: "bold", color: puntos < 0 ? "#ff8a8a" : "#ffffff" }).setOrigin(1, 0);
    });
    const yt = y + filas.length * 22 + 8;
    scene.add.rectangle(x, yt, 460, 2, 16766023).setOrigin(0.5, 0);
    scene.add.text(x - 230, yt + 8, "TOTAL", { ...T.hudAmarillo, fontSize: "20px" });
    scene.add.text(x + 230, yt + 8, total.toLocaleString("es-MX"), { ...T.hudAmarillo, fontSize: "20px" }).setOrigin(1, 0);
    return yt + 40;
  }
  var GameOver = class extends Phaser.Scene {
    constructor() {
      super("GameOver");
    }
    create(data) {
      this.cameras.main.fadeIn(500);
      Audio.musica(this, "musica_derrota", 0.4);
      this.add.image(ANCHO / 2, ALTO / 2, "portada").setDisplaySize(ANCHO, ALTO).setTint(4465186);
      this.add.rectangle(ANCHO / 2, ALTO / 2, 560, 500, 854548, 0.9).setStrokeStyle(3, 13774896);
      this.add.text(ANCHO / 2, 50, "GAME OVER", { ...T.titulo, color: "#ff5050", stroke: "#2a0000" }).setOrigin(0.5);
      this.add.text(ANCHO / 2, 92, `Jugador ${scene_ini(this)} \xB7 Marco no aguant\xF3 el turno \xB7 ${data.tiempo} s \xB7 rango ${rango(data.total)}`, T.chico).setOrigin(0.5);
      tablaDesglose(this, ANCHO / 2, 116, data.desglose, data.total);
      boton(this, ANCHO / 2 - 140, ALTO - 44, "REINTENTAR NIVEL", () => this.scene.start("Nivel1", { puntajePrevio: data.puntajePrevio }), 250);
      boton(this, ANCHO / 2 + 140, ALTO - 44, "VOLVER AL MEN\xDA", () => this.scene.start("Menu"), 250);
      this.input.keyboard.once("keydown-ENTER", () => this.scene.start("Nivel1", { puntajePrevio: data.puntajePrevio }));
    }
  };
  var Victoria = class extends Phaser.Scene {
    constructor() {
      super("Victoria");
    }
    create(data) {
      this.cameras.main.fadeIn(800);
      Audio.musica(this, "musica_victoria", 0.45);
      this.add.image(ANCHO / 2, ALTO / 2, "portada").setDisplaySize(ANCHO, ALTO).setTint(8943530);
      this.add.rectangle(ANCHO / 2, ALTO / 2, 560, 510, 854548, 0.9).setStrokeStyle(3, 16766023);
      this.add.text(ANCHO / 2, 46, "\xA1NIVEL 1 COMPLETADO!", { ...T.titulo, fontSize: "40px" }).setOrigin(0.5);
      this.add.text(ANCHO / 2, 84, `Jugador ${scene_ini(this)} \xB7 Aguantaste hasta las 2:00 AM \xB7 ${data.tiempo} s \xB7 ${data.vidas} vidas \xB7 rango ${rango(data.total)}`, T.chico).setOrigin(0.5);
      const y = tablaDesglose(this, ANCHO / 2, 108, data.desglose, data.total);
      this.add.text(ANCHO / 2, Math.min(y + 4, ALTO - 84), "Continuar\xE1: Nivel 2 \xABLa carretera\xBB y Nivel 3 \xABLa pipa\xBB (versi\xF3n completa)", { ...T.chico, color: "#7fe9ff" }).setOrigin(0.5);
      boton(this, ANCHO / 2 - 140, ALTO - 44, "JUGAR DE NUEVO", () => this.scene.start("Nivel1"), 250);
      boton(this, ANCHO / 2 + 140, ALTO - 44, "VOLVER AL MEN\xDA", () => this.scene.start("Menu"), 250);
    }
  };

  // src/scenes/Creditos.js
  var LADO = 132;
  var Creditos = class extends Phaser.Scene {
    constructor() {
      super("Creditos");
    }
    create() {
      this.cameras.main.fadeIn(400);
      Audio.musica(this, "musica_menu");
      this.add.image(ANCHO / 2, ALTO / 2, "portada").setDisplaySize(ANCHO, ALTO).setTint(3813205);
      this.add.rectangle(ANCHO / 2, ALTO / 2, ANCHO - 40, ALTO - 30, 854548, 0.85).setStrokeStyle(3, 16766023);
      this.add.text(ANCHO / 2, 44, "CR\xC9DITOS", { ...T.titulo, fontSize: "40px" }).setOrigin(0.5);
      this.add.text(ANCHO / 2, 80, `Turno de Noche \u2014 Gasolinera 24 h \xB7 versi\xF3n ${VERSION}`, T.chico).setOrigin(0.5);
      const paso = (ANCHO - 80) / EQUIPO.length;
      EQUIPO.forEach((m, i) => {
        const x = 40 + paso * i + paso / 2;
        const y = 186;
        this.add.rectangle(x, y, LADO + 8, LADO + 8, 16766023);
        this.foto(m.clave, x, y);
        this.add.text(x, y + LADO / 2 + 14, m.nombre, {
          fontFamily: FUENTE,
          fontSize: "16px",
          fontStyle: "bold",
          color: "#ffffff",
          align: "center",
          wordWrap: { width: paso - 20 }
        }).setOrigin(0.5, 0);
        this.add.text(x, y + LADO / 2 + 58, m.rol, {
          fontFamily: FUENTE,
          fontSize: "13px",
          color: "#ffd447",
          align: "center",
          wordWrap: { width: paso - 24 }
        }).setOrigin(0.5, 0);
      });
      const lineas = [
        `${CURSO.materia} \xB7 Maestro: ${CURSO.maestro} \xB7 Grupo ${CURSO.grupo}`,
        CURSO.escuela,
        "Motor: Phaser 4.2.1 (MIT) \xB7 Mapas: Tiled \xB7 Arte: Piskel, GIMP y Krita \xB7 Audio: BeepBox, jsfxr y Audacity",
        "Arte, m\xFAsica y efectos de sonido originales del equipo"
      ];
      lineas.forEach((l, i) => this.add.text(ANCHO / 2, 384 + i * 22, l, { ...T.chico, color: i < 2 ? "#ffffff" : "#c8bfdc" }).setOrigin(0.5));
      boton(this, ANCHO / 2, ALTO - 44, "VOLVER AL MEN\xDA", () => this.volver(), 240);
      this.input.keyboard.once("keydown-ESC", () => this.volver());
      this.input.keyboard.once("keydown-ENTER", () => this.volver());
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
      this.cameras.main.once("camerafadeoutcomplete", () => this.scene.start("Menu"));
    }
  };

  // src/main.js
  var debug = new URLSearchParams(location.search).has("debug");
  var game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: "juego",
    width: ANCHO,
    height: ALTO,
    backgroundColor: "#0d0a14",
    pixelArt: true,
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    physics: { default: "arcade", arcade: { debug } },
    audio: { disableWebAudio: false },
    scene: [Boot, Menu, Intro, Nivel1, HUD, Tienda2, Pausa, GameOver, Victoria, Creditos]
  });
  window.addEventListener("keydown", (e) => {
    if (e.code === "KeyM" && !e.repeat) Audio.alternarSilencio(game);
  });
  window.__juego = game;
})();
