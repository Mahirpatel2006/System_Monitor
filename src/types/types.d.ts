export { };

declare global {
  /** CPU & RAM */
  type CpuRamInfo = {
    cpu: string; // "45%"
    ram: string; // "63%"
  };

  /** Disk info */
  type DiskInfo = {
    totalGB: number;
    usedGB: number;
    usedPercent: number;
  };

  /** Battery info */
  type BatteryInfo = {
    hasBattery: boolean;
    percent: number | null;
    isCharging: boolean;
  };

  /** OS & system info */
  type OSInfo = {
    platform: string;
    distro: string;
    arch: string;
    hostname: string;
    manufacturer: string;
    model: string;
  };

  /** GPU info */
  type GpuInfo = {
    controllers: any[];
    display: any[];
  };

  /** Network info */
  type NetworkInfo = any[];

  /** CPU temperature */
  type CpuTempInfo = {
    main: number | null;
    cores: number[];
    max: number | null;
  };

  /** FINAL PC INFO OBJECT */
  type PcInfo = {
    cpu: string;
    ram: string;
    gpu: GpuInfo;
    net: NetworkInfo;
    temp: CpuTempInfo;
    disk: DiskInfo;
    battery: BatteryInfo;
    os: OSInfo;
  };
  type eventplayload = {
    PcInfo: PcInfo;
    CpuTempInfo: CpuTempInfo;
    NetworkInfo: NetworkInfo;
    GpuInfo: GpuInfo;
    OSInfo: OSInfo;
    BatteryInfo: BatteryInfo;
    DiskInfo: DiskInfo;
    CpuRamInfo: CpuRamInfo;

  }
  type Pcinfo = any
  /** Electron preload API */
  interface Window {
    electron: {
      onPcInfo: (callback: (data: PcInfo) => void) => () => void;
      getCPU: () => Promise<number>;

      getData?: () => string;
    };
  }
}
