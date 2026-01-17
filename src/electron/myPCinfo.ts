import osUtils from "os-utils";
import si from "systeminformation";
import { ipcWebContentsSend } from "./utils.js";

const INTERVAL = 500; // ms

export function getResource(mywindow?:Electron.BrowserWindow) {
  setInterval(async () => {
    const cpu = await getCPU();
    const ram = getRAM();
    const disk = await getDisk();
    const battery = await getBattery();
    const os = await getOS();
const gpu = await si.graphics();
const net = await si.networkStats();
const temp = await si.cpuTemperature();
ipcWebContentsSend("pcinfo", {
      cpu: `${cpu}%`,
      ram: `${ram}%`,
      gpu: {controllers:gpu.controllers , display:gpu.displays},
      net:net,
      temp:temp,

      disk,
      battery,
      os
    }, mywindow?.webContents!)

   
  }, INTERVAL);
}

export function getCPU(): Promise<number> {
  return new Promise((resolve) => {
    osUtils.cpuUsage((usage) => {
      resolve(Number((usage * 100)));
    });
  });
}

function getRAM(): number {
  return Number(((1 - osUtils.freememPercentage()) * 100));
}

async function getDisk() {
  const disks = await si.fsSize();
  const mainDisk = disks[0];

  return {
    totalGB: (mainDisk.size / 1024 ** 3),
    usedGB: (mainDisk.used / 1024 ** 3),
    usedPercent: mainDisk.use
  };
}

async function getBattery() {
  const battery = await si.battery();

  return {
    hasBattery: battery.hasBattery,
    percent: battery.percent,
    isCharging: battery.isCharging
  };
}

async function getOS() {
  const osInfo = await si.osInfo();
  const system = await si.system();

  return {
    platform: osInfo.platform,
    distro: osInfo.distro,
    arch: osInfo.arch,
    hostname: osInfo.hostname,
    manufacturer: system.manufacturer,
    model: system.model
  };
}
