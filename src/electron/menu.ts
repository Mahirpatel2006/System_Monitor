import { app, Menu, BrowserWindow } from "electron";
import { isDev } from "./utils.js";

export function createMenu() {


    Menu.setApplicationMenu(Menu.buildFromTemplate([
{
    label:"File",
    submenu:[
        {
            label:"quit",
            click:()=>{
                app.quit();
            }
        },
    
   
    {
        label:"dev tool",
        click:()=> {
            const win = BrowserWindow.getFocusedWindow();
            if (win) win.webContents.openDevTools();
        },
        visible: isDev()
    }
    ]

}


    ]))
}
