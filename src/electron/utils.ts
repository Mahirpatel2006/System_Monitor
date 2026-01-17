import { ipcMain } from "electron"

export function isDev():boolean{
    return process.env.NODE_ENV === "development"
}
export function ipcMainHandle<K extends keyof IpcChannelMap>(
  key: K,
  handler: () => Promise<IpcChannelMap[K]> | IpcChannelMap[K]
) {
  ipcMain.handle(key, async () => {return handler()});
}


export function ipcWebContentsSend<K extends keyof IpcChannelMap>(
    key: K,
    payload: IpcChannelMap[K],
    webContents: Electron.WebContents
  ) {
    webContents.send(key, payload);
  } 
