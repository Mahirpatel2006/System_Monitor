const { ipcRenderer } = require("electron");
const electron = require("electron");

electron.contextBridge.exposeInMainWorld("electron",{
    getData:()=>{
        return "data from preload"
        
    },

    // with callback
     onPcInfo: (callback) => {
    const handler = (_: Electron.IpcRendererEvent, data:any) => {
      callback(data);
    };

    ipcRenderer.on("pcinfo", handler);
    return () => {
      ipcRenderer.removeListener("pcinfo", handler);
    };
  },

    getCPU: async () => {
        return 0;
    },
 } satisfies Window["electron"]);
 