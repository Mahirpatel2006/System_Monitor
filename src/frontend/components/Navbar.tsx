
import { useState } from "react";
import {
  LayoutDashboard,
  Activity,
  Wifi,
  HardDrive,
} from "lucide-react";
import Dashboard from "./dashboard/Dashboard";
import Performance from "./Performance/Performance";
import Network from "./Network/Network";
import Storage from "./Srorage/Storage";

export default function Navbar({ pcInfo }: any) 
{  
    const [active, setActive] = useState<"Dashboard" | "Performance" | "Network" | "Storage">("Dashboard");

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Performance", icon: Activity },
    { name: "Network", icon: Wifi },
    { name: "Storage", icon: HardDrive },
  ] as const;

  return (
    <div className="flex h-screen bg-[#0B0E14] text-gray-200">
      <nav className="w-64 border-r border-white/10 flex flex-col">


        <div className="h-16 flex items-center px-6 text-lg font-semibold tracking-wide">
          <span className="ml-2">My system</span>
        </div>



        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.name;

            return (
              <button
                key={item.name}
                onClick={() => setActive(item.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all
                  ${
                    isActive
                      ? "bg-[#4F8CFF]/15 text-[#4F8CFF]"
                      : "text-gray-400 hover:bg-white/5"
                  }
                `}
              >
                <Icon size={18} />
                {item.name}
              </button>
            );
          })}
        </nav>

      
      </nav>

      <div className="flex-1 p-6 overflow-auto">
        {active === "Dashboard" && <Dashboard  pcInfo = {pcInfo}/>}
        {active === "Performance" && <Performance pcInfo = {pcInfo}/>}
        {active === "Network" && <Network pcInfo = {pcInfo}/>}
        {active === "Storage" && <Storage pcInfo = {pcInfo}/>}
      </div>
    </div>
  );
}
