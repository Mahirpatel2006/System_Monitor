import { useEffect, useMemo, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";


type CpuPoint = {
  time: string;
  usage: number;
};


const Cpu = ( {pcInfo}:any ) => {
 
  if (!pcInfo) {
    return <div className="text-gray-400">Loading CPU…</div>;
  }
// console.log(pcInfo);

  /* ---------------- RAW VALUES ---------------- */
 const cpuUsage = Number(
  pcInfo.cpu?.replace("%", "") ?? 0
);

const ramUsage = Number(
  pcInfo.ram?.replace("%", "") ?? 0
);

const cpuTemp =
  typeof pcInfo.temp?.main === "number"
    ? pcInfo.temp.main
    : 0;

// console.log(cpuUsage,cpuTemp,ramUsage);

  /* ---------------- CPU HISTORY ---------------- */
  const [cpuHistory, setCpuHistory] = useState<CpuPoint[]>([]);

  useEffect(() => {
    const now = new Date().toLocaleTimeString([], {
      minute: "2-digit",
      second: "2-digit",
    });

    setCpuHistory((prev) => {
      const next = [...prev, { time: now, usage: cpuUsage }];
      return next.slice(-25);
    });
  }, [cpuUsage]);

  /* ---------------- THERMAL STATE ---------------- */
  const thermalState =
    cpuTemp < 60 ? "Cool" : cpuTemp < 80 ? "Warm" : "Hot";

  const thermalColor =
    cpuTemp < 60
      ? "text-green-400 bg-green-500/15"
      : cpuTemp < 80
      ? "text-yellow-400 bg-yellow-500/15"
      : "text-red-400 bg-red-500/15";

  /* ---------------- TEMP GAUGE ---------------- */
  const tempData = useMemo(
    () => [
      { name: "Temp", value: cpuTemp },
      { name: "Rest", value: 100 - cpuTemp },
    ],
    [cpuTemp]
  );

  return (
    <div className="space-y-6">
      {/* ================= CPU USAGE ================= */}
      <div className="bg-[#0B0E14] border border-white/10 rounded-xl p-5">
        <h3 className="text-sm text-gray-300 mb-4">
          CPU Usage
        </h3>

        <div className="h-48 bg-[#0F172A] border border-white/5 rounded-lg p-3">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={cpuHistory}>
              <XAxis
                dataKey="time"
                stroke="#6B7280"
                tick={{ fontSize: 10 }}
              />
              <YAxis
                stroke="#6B7280"
                tick={{ fontSize: 10 }}
                domain={[0, 100]}
              />
              <Tooltip
                wrapperStyle={{ zIndex: 50 }}
                contentStyle={{
                  background: "#111827",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "#F9FAFB",
                  borderRadius: 8,
                }}
                formatter={(v: number | undefined) => v !== undefined ? `${v.toFixed(1)} %` : "0%"}
              />
              <Area
                dataKey="usage"
                stroke="#4F8CFF"
                fill="rgba(79,140,255,0.25)"
                isAnimationActive={false}
              />
              <Line
                dataKey="usage"
                stroke="#4F8CFF"
                dot={false}
                strokeWidth={2}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ================= CPU TEMP & RAM ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* CPU TEMPERATURE */}
        <div className="bg-[#0B0E14] border border-white/10 rounded-xl p-5">
          <h3 className="text-sm text-gray-300 mb-4">
            CPU Temperature
          </h3>

          <div className="flex items-center gap-6">
            <div className="w-32 h-32 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={tempData}
                    dataKey="value"
                    innerRadius={45}
                    outerRadius={60}
                    startAngle={180}
                    endAngle={0}
                    isAnimationActive={false}
                  >
                    <Cell fill="#EF4444" />
                    <Cell fill="rgba(255,255,255,0.08)" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-semibold text-gray-200">
                  {cpuTemp.toFixed(1)}°
                </span>
                <span className="text-xs text-gray-400">
                  Celsius
                </span>
              </div>
            </div>

            <span
              className={`text-sm px-3 py-1 rounded-full ${thermalColor}`}
            >
              {thermalState}
            </span>
          </div>
        </div>

        {/* MEMORY */}
        <div className="bg-[#0B0E14] border border-white/10 rounded-xl p-5">
          <h3 className="text-sm text-gray-300 mb-4">
            Memory
          </h3>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>RAM Usage</span>
                <span>{ramUsage.toFixed(1)}%</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`h-full ${
                    ramUsage < 60
                      ? "bg-green-500"
                      : ramUsage < 80
                      ? "bg-yellow-400"
                      : "bg-red-500"
                  }`}
                  style={{ width: `${ramUsage}%` }}
                />
              </div>
            </div>

            <span
              className={`inline-block text-xs px-3 py-1 rounded-full ${
                ramUsage < 60
                  ? "bg-green-500/15 text-green-400"
                  : ramUsage < 80
                  ? "bg-yellow-500/15 text-yellow-400"
                  : "bg-red-500/15 text-red-400"
              }`}
            >
              Memory Pressure:{" "}
              {ramUsage < 60
                ? "Low"
                : ramUsage < 80
                ? "Medium"
                : "High"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Cpu;