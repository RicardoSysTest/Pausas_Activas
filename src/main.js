const { app, BrowserWindow, ipcMain, Notification } = require('electron');
const path = require('path');
const Database = require('better-sqlite3');

let db;
let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 400,
    height: 500,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  mainWindow.loadFile(path.join(__dirname, '..', 'public', 'index.html'));
}

function initDb() {
  db = new Database(path.join(app.getPath('userData'), 'pausas.db'));
  db.exec(`
    CREATE TABLE IF NOT EXISTS pausas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      fecha TEXT NOT NULL,
      actividad TEXT NOT NULL,
      duracion INTEGER DEFAULT 90,
      notas TEXT DEFAULT ''
    )
  `);
}

app.whenReady().then(() => {
  initDb();
  createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

ipcMain.handle('guardar-pausa', (event, data) => {
  const stmt = db.prepare('INSERT INTO pausas (fecha, actividad, duracion, notas) VALUES (?, ?, ?, ?)');
  return stmt.run(new Date().toISOString(), data.actividad, data.duracion, data.notas || '');
});

ipcMain.handle('obtener-estadisticas', () => {
  const stmt = db.prepare('SELECT COUNT(*) as total FROM pausas');
  return stmt.get();
});

ipcMain.handle('mostrar-notificacion', () => {
  const notification = new Notification({
    title: 'Pausa Activa',
    body: 'Es hora de tomar una pausa. Recuerda: ¡Beber agua! 💧'
  });
  notification.show();
});
