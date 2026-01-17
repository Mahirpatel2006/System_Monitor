
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

type StorageProps = {
  pcInfo: PcInfo | null;
};

export default function Storage({ pcInfo }: StorageProps) {
  if (!pcInfo) return <div className="text-gray-400">Loading storage…</div>;
// console.log(pcInfo.ram);

  const { totalGB, usedGB, usedPercent } = pcInfo.disk;
  const freeGB = totalGB - usedGB;

  const data = [
    { name: "Used", value: usedGB },
    { name: "Free", value: freeGB },
  ];

  const COLORS = ["#F87171", "#22C55E"]; // red / green (not flashy)

  return (
    <div className="w-full max-w-3xl bg-[#0B0E14] rounded-xl border border-white/10 p-6">
      {/* Header */}
      <h2 className="text-lg font-semibold text-gray-200 mb-6">
        Storage
      </h2>

      <div className="flex flex-col md:flex-row items-center gap-8">
        {/* Donut Chart */}
        <div className="w-56 h-64 ab">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={70}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
                 isAnimationActive={false} 
              >
                {data.map((_, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index]}
                  />
                ))}
              </Pie>

              <Tooltip
  wrapperStyle={{ zIndex: 50 }}  
                contentStyle={{
               background: "#ffffff",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 8,
                  color: "#E5E7EB",
                  
                }}
                formatter={(value: number | undefined) =>
                  value !== undefined ? `${value.toFixed(1)} GB` : "N/A"
                }
              
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Center Label */}
          <div className=" flex flex-col items-center justify-center pointer-events-none  relative -mt-36">
            <span className="text-2xl font-semibold text-gray-100">
              {usedPercent.toFixed(1)}%
            </span>
            <span className="text-xs text-gray-400">
              Used
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex-1 space-y-4 text-sm text-gray-300">
              <div className="flex justify-between border-b border-white/5 pb-2">
 <span className="text-gray-400">Total Storage</span>
      <span className="text-gray-200 font-medium">{`${totalGB.toFixed(1)} GB`}</span>
         
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
 <span className="text-gray-400">Used Storage</span>
      <span className="text-gray-200 font-medium">{`${usedGB.toFixed(1)} GB`}</span>
         
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
 <span className="text-gray-400">Free Storage</span>
      <span className="text-gray-200 font-medium">{`${freeGB.toFixed(1)} GB`}</span>
         
              </div>
 


          <div className="mt-4">
            <div className="text-xs text-gray-400 mb-1">
              Usage Health
            </div>
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  usedPercent < 60
                    ? "bg-green-500"
                    : usedPercent < 80
                    ? "bg-yellow-400"
                    : "bg-red-500"
                }`}
                style={{ width: `${usedPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


