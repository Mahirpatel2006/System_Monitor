import  { useEffect, useMemo, useState } from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

type NetworkProps = {
  pcInfo: PcInfo | null;
};

type SpeedPoint = {
  time: string;
  download: number;
  upload: number;
};

export default function Network({ pcInfo }: NetworkProps) {
  if (!pcInfo) {
    return <div className="text-gray-400">Loading network…</div>;
  }

  const net = pcInfo.net[0]; // primary interface

  /* ---------------- SPEED HISTORY ---------------- */
  const [speedHistory, setSpeedHistory] = useState<SpeedPoint[]>([]);

  useEffect(() => {
    const now = new Date().toLocaleTimeString([], {
      minute: "2-digit",
      second: "2-digit",
    });

    setSpeedHistory((prev) => {
      const next = [
        ...prev,
        {
          time: now,
          download: net.rx_sec,
          upload: net.tx_sec,
        },
      ];

      // keep last 25 points
      return next.slice(-25);
    });
  }, [net.rx_sec, net.tx_sec]);

  /* ---------------- TOTAL DATA ---------------- */
  const totalData = useMemo(
    () => [
      { name: "Downloaded", value: net.rx_bytes },
      { name: "Uploaded", value: net.tx_bytes },
    ],
    [net.rx_bytes, net.tx_bytes]
  );

  const COLORS = ["#38BDF8", "#A78BFA"]; // blue / violet

  return (
    <div className="w-full max-w-5xl bg-[#0B0E14] rounded-xl border border-white/10 p-6 space-y-10">
      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-200">
          Network
        </h2>

        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400">
            Interface
          </span>
          <span
            className={`text-xs px-3 py-1 rounded-full ${
              net.operstate === "up"
                ? "bg-green-500/15 text-green-400"
                : "bg-red-500/15 text-red-400"
            }`}
          >
            {net.iface.toUpperCase()} • {net.operstate.toUpperCase()}
          </span>
        </div>
      </div>

      {/* ================= SPEED CHART ================= */}
      <div>
        <h3 className="text-sm text-gray-400 mb-3">
          Live Network Speed (KB/s)
        </h3>

        <div className="h-56 rounded-lg bg-[#0F172A] border border-white/5 p-3">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={speedHistory}>
              <CartesianGrid
                stroke="rgba(255,255,255,0.05)"
                vertical={false}
              />

              <XAxis
                dataKey="time"
                stroke="#6B7280"
                tick={{ fontSize: 10 }}
              />
              <YAxis
                stroke="#6B7280"
                tick={{ fontSize: 10 }}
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
                    v!== undefined? `${v.toFixed(1)} KB/s`: "N/A"
                }
              />

              {/* DOWNLOAD */}
              <Area
                type="monotone"
                dataKey="download"
                stroke="#38BDF8"
                fill="rgba(56,189,248,0.25)"
                isAnimationActive={false}
              />
              <Line
                type="monotone"
                dataKey="download"
                stroke="#38BDF8"
                dot={false}
                strokeWidth={2}
                isAnimationActive={false}
              />

              {/* UPLOAD */}
              <Area
                type="monotone"
                dataKey="upload"
                stroke="#A78BFA"
                fill="rgba(167,139,250,0.25)"
                isAnimationActive={false}
              />
              <Line
                type="monotone"
                dataKey="upload"
                stroke="#A78BFA"
                dot={false}
                strokeWidth={2}
                isAnimationActive={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Speed legend */}
        <div className="flex gap-6 mt-3 text-xs text-gray-400">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
            Download
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#A78BFA]" />
            Upload
          </span>
        </div>
      </div>

      {/* ================= TOTAL USAGE ================= */}
      <div className="flex flex-col md:flex-row gap-8">
        {/* Donut */}
        <div className="w-52 h-52 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={totalData}
                dataKey="value"
                innerRadius={65}
                outerRadius={85}
                isAnimationActive={false}
              >
                {totalData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>

              <Tooltip
                wrapperStyle={{ zIndex: 50 }}
                contentStyle={{
                  background: "#ffffff",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "#F9FAFB",
                  borderRadius: 8,
                }}
                formatter={(v: number|undefined) =>
                  v!== undefined?`${(v / 1024 / 1024).toFixed(2)} MB`:"N/A"
                }
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Center label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-sm text-gray-400">
              Total Usage
            </span>
            <span className="text-base font-semibold text-gray-200">
              {(
                (net.rx_bytes + net.tx_bytes) /
                1024 /
                1024
              ).toFixed(1)}{" "}
              MB
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex-1 space-y-3 text-sm text-gray-300">
          <Stat
            label="Downloaded"
            value={`${(net.rx_bytes / 1024 / 1024).toFixed(2)} MB`}
          />
          <Stat
            label="Uploaded"
            value={`${(net.tx_bytes / 1024 / 1024).toFixed(2)} MB`}
          />
          <Stat label="Latency" value={`${net.ms} ms`} />
          <Stat
            label="RX Errors"
            value={net.rx_errors.toString()}
          />
          <Stat
            label="TX Errors"
            value={net.tx_errors.toString()}
          />
        </div>
      </div>
    </div>
  );
}

/* ---------------- SMALL STAT ROW ---------------- */
function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-white/5 pb-1">
      <span className="text-gray-400">{label}</span>
      <span className="text-gray-200 font-medium">{value}</span>
    </div>
  );
}
