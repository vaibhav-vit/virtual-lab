import { LineChart, Line, ResponsiveContainer, Tooltip } from "recharts";

const SHAPE_COLORS = {
  "shape-1": "#00f5d4",
  "shape-2": "#f72585",
  "shape-3": "#7209b7",
  "shape-4": "#4361ee",
  "shape-5": "#f77f00",
  "shape-6": "#4cc9f0",
  "shape-7": "#80b918",
};

export default function AnalyticsDashboard({ analytics, selectedShape }) {
  const entries = Object.values(analytics);

  if (!entries.length) return null;

  // If a shape is selected, show detailed view for it
  const focused = selectedShape ? analytics[selectedShape] : null;

  return (
    <div className="absolute bottom-4 left-4 right-4 z-10 pointer-events-none">
      <div className="flex gap-2 flex-wrap justify-center">
        {entries.map((data) => {
          const color = SHAPE_COLORS[data.label] || "#fff";
          const isFocused = selectedShape === data.label;

          return (
            <div
              key={data.label}
              style={{ borderColor: color + "44", background: "#0d0d1a" }}
              className={`rounded-xl border p-3 w-36 transition-all duration-300 ${
                isFocused ? "scale-110 ring-1" : "opacity-70"
              }`}
            >
              {/* Shape label */}
              <div className="flex items-center gap-1 mb-2">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: color }}
                />
                <span className="text-white font-mono text-[10px] uppercase tracking-widest">
                  {data.label}
                </span>
              </div>

              {/* Mini sparkline chart */}
              <ResponsiveContainer width="100%" height={40}>
                <LineChart data={data.history}>
                  <Line
                    type="monotone"
                    dataKey="speed"
                    stroke={color}
                    strokeWidth={1.5}
                    dot={false}
                    isAnimationActive={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#0d0d1a",
                      border: `1px solid ${color}44`,
                      borderRadius: "6px",
                      fontSize: "10px",
                      color: "#fff",
                    }}
                    formatter={(v) => [`${v} px/s`, "Speed"]}
                    labelFormatter={() => ""}
                  />
                </LineChart>
              </ResponsiveContainer>

              {/* Stats */}
              <div className="mt-2 space-y-0.5">
                <p className="font-mono text-[9px]" style={{ color }}>
                  SPD: <span className="text-white">{data.speed}</span>
                </p>
                <p className="font-mono text-[9px]" style={{ color }}>
                  KE: <span className="text-white">{data.ke}</span>
                </p>
                <p className="font-mono text-[9px]" style={{ color }}>
                  X: <span className="text-white">{data.x}</span> Y:{" "}
                  <span className="text-white">{data.y}</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}