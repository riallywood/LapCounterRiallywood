const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // Configurazione
  loadConfig: () => ipcRenderer.invoke('config:load'),
  saveConfig: (config) => ipcRenderer.invoke('config:save', config),

  // Dati locali
  saveData: (filename, data) => ipcRenderer.invoke('data:save', { filename, data }),
  loadData: (filename) => ipcRenderer.invoke('data:load', filename),
  listData: () => ipcRenderer.invoke('data:list'),
  saveArchivio: (filename, data) => ipcRenderer.invoke('archive:save', { filename, data }),
  eliminaGara: (id) => ipcRenderer.invoke('gara:delete', id),

  // Shell
  openExternal: (url) => ipcRenderer.invoke('shell:openExternal', url),

  // PDF
  savePdf: (html, filename, json, subdir) => ipcRenderer.invoke('pdf:save', { html, filename, json, subdir }),
  prepareResultsDir: () => ipcRenderer.invoke('results:prepare'),
  trashData: (filename) => ipcRenderer.invoke('data:trash', filename),
  saveFile: (filename, base64, subdir) => ipcRenderer.invoke('file:save', { filename, base64, subdir }),
  openPath: (p) => ipcRenderer.invoke('shell:openPath', p),
  resultsDir: () => ipcRenderer.invoke('results:dir'),
  chooseResultsDir: () => ipcRenderer.invoke('results:choose'),
  openResultsDir: () => ipcRenderer.invoke('results:open'),

  // Foto delle auto (Airtable -> disco)
  fotoMappa: () => ipcRenderer.invoke('foto:map'),
  fotoSync: (opts) => ipcRenderer.invoke('foto:sync', opts),
  fotoDir: () => ipcRenderer.invoke('foto:dir'),
  fotoApri: () => ipcRenderer.invoke('foto:open'),
  onFotoProgress: (cb) => ipcRenderer.on('foto:progress', (_, d) => cb(d)),

  // Seriale (diagnostica DS-300)
  serialList:    () => ipcRenderer.invoke('serial:list'),
  serialOpen:    (opts) => ipcRenderer.invoke('serial:open', opts),
  serialClose:   () => ipcRenderer.invoke('serial:close'),
  serialWrite:   (bytes) => ipcRenderer.invoke('serial:write', bytes),
  serialSaveLog: (text, filename) => ipcRenderer.invoke('serial:saveLog', { text, filename }),
  onSerialData:   (cb) => ipcRenderer.on('serial:data',   (_, d) => cb(d)),
  onSerialStatus: (cb) => ipcRenderer.on('serial:status', (_, d) => cb(d)),

  // Aggiornamenti automatici (ramo «aggiornamenti» su GitHub)
  updateInfo:     () => ipcRenderer.invoke('update:info'),
  updateCheck:    () => ipcRenderer.invoke('update:check'),
  updateDownload: () => ipcRenderer.invoke('update:download'),
  updateInstall:  () => ipcRenderer.invoke('update:install'),
  updateRollback: () => ipcRenderer.invoke('update:rollback'),

  // Versione app
  version: '1.2.1'
});
