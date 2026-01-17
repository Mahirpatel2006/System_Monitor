import path from "path";
import { app } from "electron";
import { isDev } from "./utils.js";

export function resolvePath (){
   return path.join(app.getAppPath(),isDev()? "." :"..","dist-electron/preload.cjs" )
}
export function resolveIconPath (){
    return path.join(app.getAppPath(),isDev()? "." :"..","src/image/icon2.png" )
 }