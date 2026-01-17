



const GpuDisplay = ({ pcInfo }: any) => {
  if (!pcInfo) {
    return <div className="text-gray-400">Loading GPU…</div>;
  }

  const gpus = pcInfo.gpu?.controllers ?? [];
  const display = pcInfo.gpu?.display?.[0]; // primary display

  return (
    <div className="space-y-6">
      {/* ================= GPU SECTION ================= */}
      <div className="bg-[#0B0E14] border border-white/10 rounded-xl p-5">
        <h3 className="text-sm text-gray-300 mb-4">
          Graphics Processing Units
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {gpus.map((gpu: any, index: number) => {
            const isIntegrated =
              gpu.vendor?.toLowerCase().includes("intel") ||
              gpu.vendor?.toLowerCase().includes("amd");

            return (
              <div
                key={index}
                className="bg-[#0F172A] border border-white/5 rounded-lg p-4 space-y-2"
              >
                {/* GPU Header */}
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-200">
                    GPU {index + 1}
                  </span>

                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      isIntegrated
                        ? "bg-blue-500/15 text-blue-400"
                        : "bg-purple-500/15 text-purple-400"
                    }`}
                  >
                    {isIntegrated ? "Integrated" : "Dedicated"}
                  </span>
                </div>

                {/* GPU Details */}
                <GpuRow label="Vendor" value={gpu.vendor || "Unknown"} />
                <GpuRow label="Model" value={gpu.model || "Unknown"} />
                <GpuRow
                  label="VRAM"
                  value={
                    gpu.vram
                      ? `${gpu.vram} MB`
                      : "Not available"
                  }
                />
              </div>
            );
          })}

          {gpus.length === 0 && (
            <div className="text-sm text-gray-400">
              No GPU data available
            </div>
          )}
        </div>
      </div>

      {/* ================= DISPLAY SECTION ================= */}
      <div className="bg-[#0B0E14] border border-white/10 rounded-xl p-5">
        <h3 className="text-sm text-gray-300 mb-4">
          Display
        </h3>

        {display ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <DisplayCard
              label="Resolution"
              value={`${display.currentResX} × ${display.currentResY}`}
            />
            <DisplayCard
              label="Refresh Rate"
              value={`${display.currentRefreshRate} Hz`}
              highlight
            />
            <DisplayCard
              label="Primary Display"
              value={display.main ? "Yes" : "No"}
            />
            <DisplayCard
              label="Connection"
              value={display.connection || "Unknown"}
            />
          </div>
        ) : (
          <div className="text-sm text-gray-400">
            No display information available
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------- SMALL UI COMPONENTS ---------------- */

function GpuRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex justify-between text-xs text-gray-400">
      <span>{label}</span>
      <span className="text-gray-200">{value}</span>
    </div>
  );
}

function DisplayCard({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`bg-[#0F172A] border border-white/5 rounded-lg p-4 ${
        highlight ? "ring-1 ring-blue-500/30" : ""
      }`}
    >
      <div className="text-xs text-gray-400 mb-1">
        {label}
      </div>
      <div className="text-lg font-semibold text-gray-200">
        {value}
      </div>
    </div>
  );
}

export default GpuDisplay;
