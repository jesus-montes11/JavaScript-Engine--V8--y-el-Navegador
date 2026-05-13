// ================================
// Plugin: AutoPlay
// Reproduce el video automáticamente
// al cargar la página
// ================================

const AutoPlay = {
  run(player) {
    // Algunos navegadores bloquean autoplay sin mute
    player.media.muted = true;
    player.play();
    console.log('[AutoPlay] Video iniciado automáticamente (muted)');
  },
};
