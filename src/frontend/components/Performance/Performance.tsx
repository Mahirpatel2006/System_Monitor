import { useState } from "react";
import Cpu from "./components/Cpu";
import GpuDisplay from "./components/Gpu";
import ThermalsPower from "./components/thermal";

type Tab = "CPU" | "GPU" | "THERMALS";

export default function Performance({pcInfo}: any) {

  
  // console.log(pcInfo);
  
  const [activeTab, setActiveTab] = useState<Tab>("CPU");

  return (
    <div className="w-full max-w-6xl space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-semibold text-gray-200">
          Performance
        </h1>
        <p className="text-sm text-gray-400">
          System performance overview
        </p>
      </div>

      {/* Internal Navbar */}
      <div className="flex gap-2 bg-[#0B0E14] border border-white/10 rounded-lg p-1 w-fit">
        <TabButton
          label="CPU & Memory"
          active={activeTab === "CPU"}
          onClick={() => setActiveTab("CPU")}
        />
        <TabButton
          label="GPU & Display"
          active={activeTab === "GPU"}
          onClick={() => setActiveTab("GPU")}
        />
        <TabButton
          label="Thermals & Power"
          active={activeTab === "THERMALS"}
          onClick={() => setActiveTab("THERMALS")}
        />
      </div>

      {/* Content Area */}
      {activeTab === "CPU" && <Cpu pcInfo={pcInfo}/>}
      {activeTab === "GPU" && <GpuDisplay pcInfo={pcInfo}/>}
      {activeTab === "THERMALS" && <ThermalsPower pcInfo={pcInfo}/>}
    </div>
  );
}

/* ---------------- TAB BUTTON ---------------- */

function TabButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm rounded-md transition
        ${
          active
            ? "bg-[#4F8CFF]/15 text-[#4F8CFF]"
            : "text-gray-400 hover:bg-white/5"
        }
      `}
    >
      {label}
    </button>
  );
}


