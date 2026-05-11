# Pausas Activas

## Tech Stack
- Electron 33
- better-sqlite3 (native SQLite binding)
- No bundler (plain HTML/CSS/JS)

## Key Commands
```bash
npm start          # Run the app
npm rebuild better-sqlite3 --runtime=electron --target=33.0.0 --dist-url=https://electronjs.org/headers  # Rebuild native module for Electron
```

## Critical: Native Module Rebuild
better-sqlite3 must be rebuilt for Electron's Node version. After any `npm install`, run the rebuild command above before `npm start`, or the app will crash with `NODE_MODULE_VERSION mismatch`.

## Project Structure
- `src/main.js` - Electron main process + SQLite
- `src/preload.js` - IPC bridge
- `public/index.html` - Renderer UI
