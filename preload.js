const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  parseMetalInfo: () => ipcRenderer.invoke('parse-metal-info'),
  parseMetalTrade: () => ipcRenderer.invoke('parse-metal-trade'),
  saveExcel: (data) => ipcRenderer.invoke('save-excel', data)
});
