const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('gaymerSocial', {
  open: (destination) => ipcRenderer.invoke('social:open', destination)
});

contextBridge.exposeInMainWorld('electronAPI', {
  getStartAudio: () => ipcRenderer.invoke('get-start-audio'),
  getExtraAudios: () => ipcRenderer.invoke('get-extra-audios'),
  startChaos: () => ipcRenderer.invoke('start-chaos'),
  quit: () => ipcRenderer.send('quit-app'),
  minimize: () => ipcRenderer.send('window-controls:minimize'),
  toggleMaximize: () => ipcRenderer.send('window-controls:toggle-maximize'),
  close: () => ipcRenderer.send('window-controls:close'),
  onMaximizedChange: (callback) => {
    ipcRenderer.on('window-controls:maximized', (_event, isMaximized) => callback(isMaximized));
  }
});
