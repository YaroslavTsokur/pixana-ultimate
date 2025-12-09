const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const os = require('os');
const XLSX = require('xlsx');

const { parse: parseMetalInfo } = require('./src/parsers/metalInfo');
const { parse: parseMetalTrade } = require('./src/parsers/metalTrade');

function createWindow() {
  const win = new BrowserWindow({
    width: 1920,
    height: 1080,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile('index.html');
}

app.whenReady().then(createWindow);

ipcMain.handle('parse-metal-info', async () => {
  return await parseMetalInfo();
});

ipcMain.handle('parse-metal-trade', async () => {
  return await parseMetalTrade();
});

ipcMain.handle('save-excel', async (event, data) => {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Data');

  const downloadsPath = path.join(os.homedir(), 'Downloads', 'metal_data.xlsx');
  XLSX.writeFile(workbook, downloadsPath);
  return downloadsPath;
});
