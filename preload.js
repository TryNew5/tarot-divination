const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('tarot', {
  platform: process.platform
});
