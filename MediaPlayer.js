// ================================
// MediaPlayer - Clase principal
// Curso: JS Engine y el Navegador
// Platzi
// ================================

class MediaPlayer {
  constructor({ el, plugins = [] }) {
    // el → elemento <video> del HTML
    this.media = el;
    this.plugins = plugins;

    this._initPlugins();
  }

  // Inicializa cada plugin pasándole la instancia del player
  _initPlugins() {
    this.plugins.forEach((plugin) => {
      plugin.run(this);
    });
  }

  // Reproducir
  play() {
    this.media.play();
  }

  // Pausar
  pause() {
    this.media.pause();
  }

  // Alternar play/pause
  togglePlay() {
    if (this.media.paused) {
      this.play();
    } else {
      this.pause();
    }
  }

  // Silenciar / activar sonido
  toggleMute() {
    this.media.muted = !this.media.muted;
  }
}
