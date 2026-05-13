// ================================
// Plugin: AutoPause
// Pausa el video cuando la pestaña
// pierde visibilidad (VisibilityChange API)
// ================================

const AutoPause = {
  run(player) {
    // Se ejecuta cuando el usuario cambia de pestaña
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        player.pause();
        console.log('[AutoPause] Pestaña oculta → video pausado');
      } else {
        player.play();
        console.log('[AutoPause] Pestaña visible → video reanudado');
      }
    });
  },
};
