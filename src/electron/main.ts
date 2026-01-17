import { app, BrowserWindow } from "electron"
import path from "path"
import { ipcMainHandle, isDev } from "./utils.js"
import { getCPU, getResource } from "./myPCinfo.js"
import { resolvePath } from "./pathResolv.js"
import { createTray } from "./Trray.js"
import { createMenu } from "./menu.js"


// Menu.setApplicationMenu(null);     // remove default menu
app.on("ready", () => {
    const mywindow = new BrowserWindow({
        width: 1200,
        height: 800,
        minWidth: 1000,
        minHeight: 600,
        // frame:false,     remobe outer frame
        webPreferences: {
            preload: resolvePath()
        }
    })

    if (isDev()) {
        mywindow.loadURL("http://localhost:1426")

    }
    else {

        mywindow.loadFile(path.join(app.getAppPath(), "/dist-react/index.html"))
    }
    

    getResource(mywindow)

    ipcMainHandle("getCPU", async () => {
        return getCPU();
    });

    createTray(mywindow)
    handleWindowAllClosed(mywindow);    
    createMenu()
})


function handleWindowAllClosed(mywindow: BrowserWindow) {
    let windowclose = false;
    mywindow.on("close", (e) => {
        if (windowclose) {
            return;
        }


        if (!windowclose) {
            e.preventDefault();
            if (app.dock) {
                app.dock.hide();
            }
            else {

                mywindow.hide();
            }
        }
    });
    app.on("before-quit", () => {
        windowclose = true;
    });

    mywindow.on("show", () => {
        windowclose = false;
    });
}
