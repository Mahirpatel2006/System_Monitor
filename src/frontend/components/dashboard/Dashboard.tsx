import  { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
type NetPoint = {
  time: string;
  rx: number;
  tx: number;
};
type DashboardProps = {
  pcInfo: PcInfo | null;
};

type Point = {
  time: string;
  value: number;
};

const Dashboard = ({ pcInfo }: DashboardProps) => {
  if (!pcInfo) return <div className="text-gray-400">Loading…</div>;

  const cpu = Number(pcInfo.cpu?.replace("%", "") ?? 0);
  const ram = Number(pcInfo.ram?.replace("%", "") ?? 0);
  const temp = pcInfo.temp?.main ?? 0;
  const battery = pcInfo.battery?.percent ?? null;
  const storage = pcInfo.disk?.usedPercent ?? 0;
  const net = pcInfo.net?.[0];

  /* ---------------- HEALTH ---------------- */
  const health =
    temp > 85 || cpu > 90 || ram > 90 || (battery !== null && battery < 15)
      ? "Critical"
      : temp > 70 || cpu > 75 || ram > 75 || (battery !== null && battery < 30)
        ? "Warning"
        : "Good";

  /* ---------------- HISTORY ---------------- */
  const [cpuHist, setCpuHist] = useState<Point[]>([]);
  const [tempHist, setTempHist] = useState<Point[]>([]);
  
  const [netHist, setNetHist] = useState<NetPoint[]>([]);
  useEffect(() => {
    const t = new Date().toLocaleTimeString([], { second: "2-digit" });
    const time = new Date().toLocaleTimeString([], { second: "2-digit" });
    setCpuHist(p => [...p, { time: t, value: cpu }].slice(-30));
    setTempHist(p => [...p, { time: t, value: temp }].slice(-30));
   
    setNetHist((prev) =>
      [...prev, {
        time,
        rx: net?.rx_sec ?? 0,
        tx: net?.tx_sec ?? 0,
      }].slice(-30)
    );
  }, [cpu, temp, net?.rx_sec, net?.tx_sec]);
// console.log(netHist);

  return (
    <div className="space-y-4">
      {/* ================= HERO METRICS GRID ================= */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* CPU */}
        <div className="relative bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-500/20 rounded-2xl p-5 overflow-hidden group hover:border-blue-400/40 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all" />
          <div className="relative">
            <div className="text-xs font-medium text-blue-400 mb-1">CPU</div>
            <div className="text-3xl font-bold text-white mb-1">{cpu.toFixed(0)}<span className="text-lg text-gray-400">%</span></div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full transition-all" style={{ width: `${cpu}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* RAM */}
        <div className="relative bg-gradient-to-br from-purple-500/10 to-purple-600/5 border border-purple-500/20 rounded-2xl p-5 overflow-hidden group hover:border-purple-400/40 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all" />
          <div className="relative">
            <div className="text-xs font-medium text-purple-400 mb-1">RAM</div>
            <div className="text-3xl font-bold text-white mb-1">{ram.toFixed(0)}<span className="text-lg text-gray-400">%</span></div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all ${ram < 60 ? 'bg-gradient-to-r from-green-400 to-green-600' : ram < 80 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' : 'bg-gradient-to-r from-red-400 to-red-600'}`} style={{ width: `${ram}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* TEMP */}
        <div className="relative bg-gradient-to-br from-orange-500/10 to-orange-600/5 border border-orange-500/20 rounded-2xl p-5 overflow-hidden group hover:border-orange-400/40 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/10 rounded-full blur-2xl group-hover:bg-orange-500/20 transition-all" />
          <div className="relative">
            <div className="text-xs font-medium text-orange-400 mb-1">TEMP</div>
            <div className="text-3xl font-bold text-white mb-1">{temp.toFixed(0)}<span className="text-lg text-gray-400">°C</span></div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-orange-400 to-red-600 rounded-full transition-all" style={{ width: `${Math.min((temp / 100) * 100, 100)}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* BATTERY */}
        <div className="relative bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 border border-emerald-500/20 rounded-2xl p-5 overflow-hidden group hover:border-emerald-400/40 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all" />
          <div className="relative">
            <div className="text-xs font-medium text-emerald-400 mb-1">BATTERY</div>
            {battery !== null ? (
              <>
                <div className="text-3xl font-bold text-white mb-1">{battery}<span className="text-lg text-gray-400">%</span></div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all ${battery > 30 ? 'bg-gradient-to-r from-emerald-400 to-emerald-600' : 'bg-gradient-to-r from-red-400 to-red-600'}`} style={{ width: `${battery}%` }} />
                  </div>
                  <div className="text-[10px] text-gray-400">{pcInfo.battery?.isCharging ? '⚡' : '🔋'}</div>
                </div>
              </>
            ) : (
              <div className="text-sm text-gray-400">N/A</div>
            )}
          </div>
        </div>
      </div>

      {/* ================= SYSTEM STATUS BANNER ================= */}
      <div className={`relative rounded-2xl p-4 overflow-hidden ${health === "Good" ? "bg-gradient-to-r from-green-500/20 to-emerald-500/10 border border-green-500/30" :
          health === "Warning" ? "bg-gradient-to-r from-yellow-500/20 to-orange-500/10 border border-yellow-500/30" :
            "bg-gradient-to-r from-red-500/20 to-rose-500/10 border border-red-500/30"
        }`}>
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${health === "Good" ? "bg-green-400 animate-pulse" : health === "Warning" ? "bg-yellow-400 animate-pulse" : "bg-red-400 animate-pulse"}`} />
            <div>
              <div className="text-xs text-gray-400">System Health</div>
              <div className={`text-lg font-bold ${health === "Good" ? "text-green-400" : health === "Warning" ? "text-yellow-400" : "text-red-400"}`}>
                {health}
              </div>
            </div>
          </div>
          <div className="flex flex-col md:items-end gap-1">
            <div className="text-sm font-medium text-gray-300">
              {pcInfo.os?.hostname || 'Unknown Host'}
            </div>
            <div className="text-xs text-gray-400">
              {pcInfo.os?.distro} {pcInfo.os?.platform} • {pcInfo.os?.arch} • {pcInfo.os?.manufacturer} {pcInfo.os?.model}
            </div>
          </div>
        </div>
      </div>

      {/* ================= PERFORMANCE CHARTS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* CPU History */}
        <div className="bg-[#0B0E14]/50 backdrop-blur border border-white/10 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-200">CPU Usage</h3>
            <div className="text-xs text-blue-400">{cpu.toFixed(1)}%</div>
          </div>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={cpuHist}>
                <defs>
                  <linearGradient id="cpuGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4F8CFF" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#4F8CFF" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" hide />
                <YAxis hide domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ background: '#0B0E14', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  labelStyle={{ color: '#9CA3AF' }}
                />
                <Area dataKey="value" stroke="#4F8CFF" strokeWidth={2} fill="url(#cpuGradient)" isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Temperature History */}
        <div className="bg-[#0B0E14]/50 backdrop-blur border border-white/10 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-200">Temperature</h3>
            <div className="text-xs text-orange-400">{temp.toFixed(1)}°C</div>
          </div>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={tempHist}>
                <defs>
                  <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F97316" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#F97316" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" hide />
                <YAxis hide domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ background: '#0B0E14', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  labelStyle={{ color: '#9CA3AF' }}
                />
                <Area dataKey="value" stroke="#F97316" strokeWidth={2} fill="url(#tempGradient)" isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ================= NETWORK & STORAGE ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Network */}
        <div className="bg-[#0B0E14]/50 backdrop-blur border border-white/10 rounded-2xl p-5">
        <div className="flex justify-between">

          <h3 className="text-sm font-semibold text-gray-200">Networks</h3>
                      <div className="text-xs text-[#A78BFA]">{netHist[netHist.length - 1]?.rx.toFixed(1)} KB/s</div>

        </div>

          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={netHist}
              margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="rxGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="txGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#A78BFA" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#A78BFA" stopOpacity={0.05} />
                </linearGradient>
              </defs>

              <XAxis dataKey="time" hide />
              <YAxis hide />

              <Tooltip
                contentStyle={{
                  background: "#0B0E14",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "#9CA3AF" }}
                formatter={(v: number | undefined) => v !== undefined ? `${v.toFixed(1)} KB/s` : "N/A"}
              />

              <Area
                type="monotone"
                dataKey="rx"
                stroke="#38BDF8"
                strokeWidth={2}
                fill="url(#rxGradient)"
                isAnimationActive={false}
              />

              <Area
                type="monotone"
                dataKey="tx"
                stroke="#A78BFA"
                strokeWidth={2}
                fill="url(#txGradient)"
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>


        {/* Storage */}
        <div className="bg-[#0B0E14]/50 backdrop-blur border border-white/10 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-200">Storage</h3>
            <div className="text-xs text-indigo-400">{storage.toFixed(1)}%</div>
          </div>
          <div className="flex items-center gap-6">
            {/* Circular Progress */}
            <div className="relative w-32 h-32 flex-shrink-0">
              <svg className="transform -rotate-90 w-32 h-32">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-white/10"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="url(#storageGradient)"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 56}`}
                  strokeDashoffset={`${2 * Math.PI * 56 * (1 - storage / 100)}`}
                  className="transition-all duration-500"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="storageGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#A855F7" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-2xl font-bold text-white">{storage.toFixed(0)}<span className="text-sm text-gray-400">%</span></div>
                <div className="text-xs text-gray-400">Used</div>
              </div>
            </div>

            {/* Storage Details */}
            <div className="flex-1 space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-gray-400">Used Space</span>
                <span className="text-gray-300 font-medium">{pcInfo.disk?.usedGB?.toFixed(1) || 0} GB</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-400">Total Capacity</span>
                <span className="text-gray-300 font-medium">{pcInfo.disk?.totalGB?.toFixed(1) || 0} GB</span>
              </div>
              <div className="pt-2 border-t border-white/5">
                <div className="text-xs text-gray-400">Available</div>
                <div className="text-lg font-semibold text-emerald-400 mt-1">
                  {((pcInfo.disk?.totalGB || 0) - (pcInfo.disk?.usedGB || 0)).toFixed(1)} GB
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= GPU INFO ================= */}
      {pcInfo.gpu?.controllers && pcInfo.gpu.controllers.length > 0 && (
        <div className="bg-[#0B0E14]/50 backdrop-blur border border-white/10 rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-gray-200 mb-4">Graphics</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pcInfo.gpu.controllers.map((gpu, idx) => (
              <div key={idx} className="bg-white/5 rounded-xl p-4 border border-white/5">
                <div className="text-xs text-gray-400 mb-1">GPU {idx + 1}</div>
                <div className="text-sm font-medium text-gray-200 mb-2">{gpu.model}</div>
                <div className="text-xs text-gray-400">{gpu.vendor}</div>
                {gpu.vram && <div className="text-xs text-indigo-400 mt-1">VRAM: {gpu.vram} MB</div>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
