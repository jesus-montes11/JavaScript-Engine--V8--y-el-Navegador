// =====================================================
// sw.js - Service Worker
// IMPORTANTE: Este archivo DEBE estar en la raíz
// del proyecto para que funcione correctamente.
//
// Curso: JavaScript Engine (V8) y el Navegador
// Platzi
// =====================================================

const CACHE_NAME = 'platzi-js-v1';

// Archivos que queremos guardar en caché (modo offline)
const ARCHIVOS_CACHE = [
  '/',
  '/index.html',
  '/styles.css',
  '/index.js',
  '/MediaPlayer.js',
  '/plugins/AutoPlay.js',
  '/plugins/AutoPause.js',
];

// ─── Evento: install ───────────────────────────────
// Se ejecuta una sola vez cuando el SW se instala.
// Aquí guardamos los archivos en caché.
self.addEventListener('install', (event) => {
  console.log('[SW] Instalando Service Worker...');

  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[SW] Guardando archivos en caché');
      return cache.addAll(ARCHIVOS_CACHE);
    })
  );
});

// ─── Evento: activate ──────────────────────────────
// Se ejecuta cuando el SW toma control de la página.
// Limpia cachés viejos si cambiamos CACHE_NAME.
self.addEventListener('activate', (event) => {
  console.log('[SW] Service Worker activado');

  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => {
            console.log('[SW] Eliminando caché viejo:', key);
            return caches.delete(key);
          })
      );
    })
  );
});

// ─── Evento: fetch ─────────────────────────────────
// Intercepta TODAS las peticiones de red.
// Si el recurso está en caché → lo sirve desde ahí.
// Si no → lo busca en la red.
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        console.log('[SW] Sirviendo desde caché:', event.request.url);
        return cachedResponse;
      }
      console.log('[SW] Buscando en red:', event.request.url);
      return fetch(event.request);
    })
  );
});
