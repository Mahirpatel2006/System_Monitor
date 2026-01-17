import { app, Menu, Tray } from "electron";
import { resolveIconPath } from "./pathResolv.js";

export function createTray(mywindow: Electron.BrowserWindow) {

    const tray = new Tray(resolveIconPath())
    tray.setContextMenu(Menu.buildFromTemplate([
        {
            label: "Show App",
            click: () => {
                if (mywindow.isMinimized()) {
                    mywindow.restore();
                }

                mywindow.show();

            }
        },

        {
            label: "Quit",
            click: () => {
                app.quit();
            }
        }
    ]))
} 
