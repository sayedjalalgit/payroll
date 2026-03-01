// electron/preload.js
const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electron', {
  // Data persistence
  store: {
    get: (key) => ipcRenderer.invoke('store-get', key),
    set: (key, value) => ipcRenderer.invoke('store-set', key, value),
    delete: (key) => ipcRenderer.invoke('store-delete', key),
    clear: () => ipcRenderer.invoke('store-clear')
  },
  
  // File dialogs
  savePdfDialog: (defaultPath) => ipcRenderer.invoke('save-pdf-dialog', defaultPath),
  openFileDialog: (options) => ipcRenderer.invoke('open-file-dialog', options),
  
  // Events
  onNewPayslip: (callback) => ipcRenderer.on('new-payslip', callback),
  
  // System info
  platform: process.platform,
  isElectron: true
});

// Prevent right-click menu in production
window.addEventListener('contextmenu', (e) => {
  if (process.env.NODE_ENV === 'production') {
    e.preventDefault();
  }
});
