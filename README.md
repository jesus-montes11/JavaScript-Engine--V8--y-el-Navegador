# Platzi - JavaScript Engine (V8) y el Navegador

Proyecto del curso **[JavaScript Engine (V8) y el Navegador](https://platzi.com/cursos/javascript-navegador/)** de Platzi.

## 📁 Estructura del proyecto

```
platzi-js-navegador/
├── index.html          ← HTML principal con los <script defer>
├── styles.css          ← Estilos del proyecto
├── index.js            ← Lógica principal (Event Loop, Geo, LocalStorage)
├── MediaPlayer.js      ← Clase MediaPlayer (modular con plugins)
├── sw.js               ← Service Worker (caché offline)
└── plugins/
    ├── AutoPlay.js     ← Plugin: reproduce el video al cargar
    └── AutoPause.js    ← Plugin: pausa si cambias de pestaña
```

## 🚀 Cómo ejecutarlo

El Service Worker requiere un servidor HTTP (no funciona con `file://`).

**Opción 1 - VS Code Live Server:**
Instala la extensión **Live Server** y haz clic en "Go Live".

**Opción 2 - http-server (Node.js):**
```bash
npx http-server .
```
Luego abre `http://localhost:8080`

**Opción 3 - Python:**
```bash
python -m http.server 8000
```
Luego abre `http://localhost:8000`

## 📚 Temas cubiertos

| Tema | Archivo |
|---|---|
| async / defer en scripts | `index.html` |
| DOMContentLoaded | `index.js` |
| Clase MediaPlayer modular | `MediaPlayer.js` |
| Plugin AutoPlay | `plugins/AutoPlay.js` |
| Plugin AutoPause (visibilitychange) | `plugins/AutoPause.js` |
| Event Loop (Stack, Microtask, Macrotask) | `index.js` |
| Geolocalización Web API | `index.js` |
| LocalStorage | `index.js` |
| Service Worker (caché offline) | `sw.js` |

## 🔍 Ver el Event Loop en acción

Abre las DevTools (F12) → pestaña **Console** y verás:
```
1️⃣  Call Stack (síncrono)
1️⃣  Call Stack (síncrono) - fin
2️⃣  Micro-task: Promise
3️⃣  Macro-task: setTimeout
```
