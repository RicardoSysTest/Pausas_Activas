const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  guardarPausa: (data) => ipcRenderer.invoke('guardar-pausa', data),
  obtenerEstadisticas: () => ipcRenderer.invoke('obtener-estadisticas'),
  mostrarNotificacion: () => ipcRenderer.invoke('mostrar-notificacion')
});
