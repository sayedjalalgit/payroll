// electron/main.js
const { app, BrowserWindow, ipcMain, dialog, Menu, protocol } = require('electron');
const path = require('path');
const url = require('url');
const fs = require('fs');
const Store = require('electron-store');

const store = new Store();
let mainWindow;

// Register file protocol before app is ready
if (!app.isPackaged) {
  // Development mode
} else {
  // Production mode - register protocol to serve files
  app.whenReady().then(() => {
    protocol.registerFileProtocol('file', (request, callback) => {
      const pathname = decodeURI(request.url.replace('file:///', ''));
      callback(pathname);
    });
  });
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1200,
    minHeight: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'preload.js'),
      webSecurity: false  // Allow loading local CSS/JS files
    },
    title: 'Payroll Generator - COSMOAI',
    backgroundColor: '#f8fafc',
    show: false,
  });

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    mainWindow.focus();
  });

  const isDev = !app.isPackaged;

  if (isDev) {
    mainWindow.loadURL('http://localhost:3000');
    mainWindow.webContents.openDevTools();
  } else {
    // Production - use file protocol
    const indexPath = path.join(__dirname, '../out/index.html');
    mainWindow.loadURL(url.format({
      pathname: indexPath,
      protocol: 'file:',
      slashes: true
    }));
    
    // Open DevTools to debug (remove this later)
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  createMenu();
}

function createMenu() {
  const template = [
    {
      label: 'File',
      submenu: [
        {
          label: 'New Payslip',
          accelerator: 'CmdOrCtrl+N',
          click: () => mainWindow?.webContents.send('new-payslip')
        },
        { type: 'separator' },
        { label: 'Exit', accelerator: 'CmdOrCtrl+Q', click: () => app.quit() }
      ]
    },
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' }
      ]
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
        { role: 'toggleDevTools' }
      ]
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'About',
          click: () => {
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'About Payroll Generator',
              message: 'Payroll Generator v2.0.0',
              detail: 'Professional payroll management system\n\n© 2026 COSMOAI Technologies',
              buttons: ['OK']
            });
          }
        }
      ]
    }
  ];

  if (!app.isPackaged) {
    template.push({
      label: 'Developer',
      submenu: [
        { role: 'toggleDevTools' },
        { type: 'separator' },
        {
          label: 'Clear Data',
          click: () => {
            store.clear();
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              message: 'Data cleared. Please restart.',
              buttons: ['OK']
            });
          }
        }
      ]
    });
  }

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

ipcMain.handle('store-get', (event, key) => store.get(key));
ipcMain.handle('store-set', (event, key, value) => { store.set(key, value); return true; });
ipcMain.handle('store-delete', (event, key) => { store.delete(key); return true; });
ipcMain.handle('store-clear', () => { store.clear(); return true; });

ipcMain.handle('save-pdf-dialog', async (event, defaultPath) => {
  return await dialog.showSaveDialog(mainWindow, {
    title: 'Save Payslip PDF',
    defaultPath: defaultPath,
    filters: [{ name: 'PDF Files', extensions: ['pdf'] }]
  });
});

ipcMain.handle('open-file-dialog', async (event, options) => {
  return await dialog.showOpenDialog(mainWindow, options);
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
