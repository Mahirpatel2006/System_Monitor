import  { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

type ThermalsPowerProps = {
  pcInfo: PcInfo | null;
};

type TempPoint = {
  time: string;
  temp: number;
};

const ThermalsPower = ({ pcInfo }: ThermalsPowerProps) => {
    // console.log(pcInfo);
    
  if (!pcInfo) {
    return <div className="text-gray-400">Loading thermals…</div>;
  }

  /* ---------------- RAW THERMAL DATA ---------------- */
  const currentTemp =
    typeof pcInfo.temp?.main === "number"
      ? pcInfo.temp.main
      : 0;

  const maxTemp =
    typeof pcInfo.temp?.max === "number"
      ? pcInfo.temp.max
      : currentTemp;

  const thermalHealth =
    currentTemp < 60 ? "Cool" : currentTemp < 80 ? "Warm" : "Hot";

  const thermalColor =
    currentTemp < 60
      ? "bg-green-500/15 text-green-400"
      : currentTemp < 80
      ? "bg-yellow-500/15 text-yellow-400"
      : "bg-red-500/15 text-red-400";

  /* ---------------- TEMP HISTORY ---------------- */
  const [tempHistory, setTempHistory] = useState<TempPoint[]>([]);

  useEffect(() => {
    const now = new Date().toLocaleTimeString([], {
      minute: "2-digit",
      second: "2-digit",
    });

    setTempHistory((prev) => {
      const next = [...prev, { time: now, temp: currentTemp }];
      return next.slice(-30);
    });
  }, [currentTemp]);

  /* ---------------- BATTERY ---------------- */
  const battery = pcInfo.battery;
  const batteryPercent =
    typeof battery?.percent === "number"
      ? battery.percent
      : null;

  const isCharging = battery?.isCharging ?? false;
  const powerMode = isCharging ? "Plugged In" : "On Battery";

  const batteryBarColor =
    batteryPercent !== null && batteryPercent > 20
      ? "bg-green-500"
      : "bg-red-500";

  return (
    <div className="space-y-6">
      {/* ================= THERMALS ================= */}
      <div className="bg-[#0B0E14] border border-white/10 rounded-xl p-5">
        <h3 className="text-sm text-gray-300 mb-4">
          Thermals
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* CURRENT TEMP GRAPH */}
          <div className="lg:col-span-2 bg-[#0F172A] border border-white/5 rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-gray-400">
                Current Temperature
              </span>
              <span className="text-sm font-semibold text-gray-200">
                {currentTemp.toFixed(1)}°C
              </span>
            </div>

            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={tempHistory}>
                  <XAxis
                    dataKey="time"
                    stroke="#6B7280"
                    tick={{ fontSize: 10 }}
                  />
                  <YAxis
                    stroke="#6B7280"
                    tick={{ fontSize: 10 }}
                    domain={["auto", "auto"]}
                  />
                  <Tooltip
                    wrapperStyle={{ zIndex: 50 }}
                    contentStyle={{
                      background: "#111827",
                      border: "1px solid rgba(255,255,255,0.15)",
                      color: "#F9FAFB",
                      borderRadius: 8,
                    }}
                    formatter={(v: number|undefined) =>
                      v!== undefined?`${v.toFixed(1)} °C`: "N/A"
                    }
                  />
                  <Area
                    dataKey="temp"
                    stroke="#F97316"
                    fill="rgba(249,115,22,0.25)"
                    isAnimationActive={false}
                  />
                  <Line
                    dataKey="temp"
                    stroke="#F97316"
                    dot={false}
                    strokeWidth={2}
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* MAX TEMP */}
          <MetricCard
            label="Max Temperature"
            value={`${maxTemp.toFixed(1)}°C`}
          />

          {/* THERMAL HEALTH */}
          <MetricCard
            label="Thermal Health"
            value={thermalHealth}
            badgeClass={thermalColor}
          />
        </div>
      </div>

      {/* ================= BATTERY & POWER ================= */}
      <div className="bg-[#0B0E14] border border-white/10 rounded-xl p-5">
        <h3 className="text-sm text-gray-300 mb-4">
          Battery & Power
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* BATTERY LEVEL */}
          <div className="bg-[#0F172A] border border-white/5 rounded-lg p-4">
            <div className="text-xs text-gray-400 mb-1">
              Battery Level
            </div>

            {batteryPercent !== null ? (
              <>
                <div className="text-lg font-semibold text-gray-200 mb-2">
                  {batteryPercent}%
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${batteryBarColor}`}
                    style={{ width: `${batteryPercent}%` }}
                  />
                </div>
              </>
            ) : (
              <div className="text-sm text-gray-400">
                No battery detected
              </div>
            )}
          </div>

          {/* CHARGING STATE */}
          <MetricCard
            label="Charging State"
            value={isCharging ? "Charging" : "Discharging"}
            badgeClass={
              isCharging
                ? "bg-blue-500/15 text-blue-400"
                : "bg-yellow-500/15 text-yellow-400"
            }
          />

          {/* POWER MODE */}
          <MetricCard
            label="Power Mode"
            value={powerMode}
            badgeClass="bg-indigo-500/15 text-indigo-400"
          />
        </div>
      </div>
    </div>
  );
};

/* ---------------- METRIC CARD ---------------- */

function MetricCard({
  label,
  value,
  badgeClass,
}: {
  label: string;
  value: string;
  badgeClass?: string;
}) {
  return (
    <div className="bg-[#0F172A] border border-white/5 rounded-lg p-4">
      <div className="text-xs text-gray-400 mb-1">
        {label}
      </div>

      {badgeClass ? (
        <span
          className={`inline-block text-sm px-3 py-1 rounded-full ${badgeClass}`}
        >
          {value}
        </span>
      ) : (
        <div className="text-lg font-semibold text-gray-200">
          {value}
        </div>
      )}
    </div>
  );
}

export default ThermalsPower;
