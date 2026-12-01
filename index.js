const { app, BrowserWindow } = require('electron')
const path = require('path')
const server = require('./server/src/server.js')

// Keep a global reference of the window object, or it will be closed automatically
// when the JavaScript object is garbage collected.
let mainWindow

function createWindow () {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 810,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true
    }
  })

  const file = path.join(__dirname, 'client', 'build', 'index.html')
  console.log('Opening', file)
  mainWindow.loadFile(file)

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

app.whenReady().then(() => {
  createWindow()
  server()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})