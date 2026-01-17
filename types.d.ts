export {};

declare global {
  type PcInfo = {
    cpu: string;
    ram: string;
    disk: DiskInfo;
    battery: BatteryInfo;
    os: OSInfo;
    gpu: GpuInfo;
    net: NetworkInfo;
    temp: CpuTempInfo;
  };

  type IpcChannelMap = {
    getCPU: number;
    pcinfo: PcInfo;
  };

  interface Window {
    electron: {
      onPcInfo: (cb: (data: PcInfo) => void) => () => void;
      getCPU: () => Promise<number>;
      getData?: () => string;
    };
  }
}
