// =====================================================
// index.js - Lógica principal
// Curso: JavaScript Engine (V8) y el Navegador
// Platzi
// =====================================================

// ─────────────────────────────────────────────
// 1. DOMContentLoaded
//    El navegador dispara este evento cuando el
//    HTML fue completamente parseado y el DOM
//    está listo para manipularse.
// ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  console.log('✅ DOM listo - DOMContentLoaded disparado');

  iniciarMediaPlayer();
  iniciarGeolocalizacion();
  iniciarLocalStorage();
});


// ─────────────────────────────────────────────
// 2. MediaPlayer
//    Instancia el player con los plugins
// ─────────────────────────────────────────────
function iniciarMediaPlayer() {
  const videoEl = document.querySelector('#video');

  const player = new MediaPlayer({
    el: videoEl,
    plugins: [AutoPlay, AutoPause],
  });

  // Botón Play/Pause
  document.querySelector('#btnPlay').addEventListener('click', () => {
    player.togglePlay();
  });

  // Botón Mute/Unmute
  document.querySelector('#btnMute').addEventListener('click', () => {
    player.toggleMute();
  });

  console.log('🎬 MediaPlayer iniciado con plugins: AutoPlay, AutoPause');
}


// ─────────────────────────────────────────────
// 3. Geolocalización (Web API del navegador)
//    Usa navigator.geolocation para obtener
//    la posición actual del usuario.
// ─────────────────────────────────────────────
function iniciarGeolocalizacion() {
  const btnGeo = document.querySelector('#btnGeo');
  const resultado = document.querySelector('#geoResultado');

  btnGeo.addEventListener('click', () => {
    if (!('geolocation' in navigator)) {
      resultado.textContent = '❌ Tu navegador no soporta geolocalización';
      return;
    }

    resultado.textContent = '📡 Obteniendo ubicación...';

    navigator.geolocation.getCurrentPosition(
      // Éxito
      (position) => {
        const lat = position.coords.latitude.toFixed(5);
        const lon = position.coords.longitude.toFixed(5);
        resultado.textContent = `📍 Latitud: ${lat} | Longitud: ${lon}`;
        console.log('Geolocalización obtenida:', { lat, lon });
      },
      // Error
      (error) => {
        resultado.textContent = `❌ Error: ${error.message}`;
        console.error('Error de geolocalización:', error);
      }
    );
  });
}


// ─────────────────────────────────────────────
// 4. LocalStorage
//    Almacena datos en el navegador de forma
//    persistente (sobrevive al recargar).
// ─────────────────────────────────────────────
function iniciarLocalStorage() {
  const input     = document.querySelector('#inputNombre');
  const btnGuardar = document.querySelector('#btnGuardar');
  const btnLeer    = document.querySelector('#btnLeer');
  const btnBorrar  = document.querySelector('#btnBorrar');
  const resultado  = document.querySelector('#storageResultado');

  // Guardar en localStorage
  btnGuardar.addEventListener('click', () => {
    const valor = input.value.trim();
    if (!valor) {
      resultado.textContent = '⚠️ Escribe algo primero';
      return;
    }
    localStorage.setItem('usuario', valor);
    resultado.textContent = `💾 Guardado: "${valor}"`;
    console.log('LocalStorage guardado:', valor);
  });

  // Leer de localStorage
  btnLeer.addEventListener('click', () => {
    const valor = localStorage.getItem('usuario');
    if (valor) {
      resultado.textContent = `📖 En localStorage: "${valor}"`;
    } else {
      resultado.textContent = '⚠️ No hay nada guardado aún';
    }
  });

  // Borrar de localStorage
  btnBorrar.addEventListener('click', () => {
    localStorage.removeItem('usuario');
    resultado.textContent = '🗑️ Dato borrado del localStorage';
    console.log('LocalStorage limpiado');
  });
}


// ─────────────────────────────────────────────
// 5. Event Loop - demostración en consola
//    Abre DevTools (F12) para ver el orden
//    de ejecución: Stack → Microtask → Macrotask
// ─────────────────────────────────────────────
console.log('--- Demostración Event Loop ---');

console.log('1️⃣  Call Stack (síncrono)');

setTimeout(() => {
  console.log('3️⃣  Macro-task: setTimeout (Queue)');
}, 0);

Promise.resolve().then(() => {
  console.log('2️⃣  Micro-task: Promise (va antes que setTimeout)');
});

console.log('1️⃣  Call Stack (síncrono) - fin');
