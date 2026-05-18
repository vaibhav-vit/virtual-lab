import { useState } from "react";
import { experiments } from "../data/experiments";

export default function ExperimentLibrary({ onLoad, activeId }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        className="absolute top-16 left-6 z-20 mt-2 flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-xs px-4 py-2 rounded-full transition-all duration-200"
      >
        🧪 {open ? "Close Library" : "Experiment Library"}
      </button>

      <div
        className={`absolute top-0 left-0 h-full z-30 transition-all duration-300 ease-in-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ width: "300px" }}
      >
        <div
          className="h-full flex flex-col p-5 overflow-y-auto"
          style={{
            background: "rgba(10,10,20,0.97)",
            borderRight: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-white font-mono text-lg font-bold tracking-widest uppercase">
                🧪 Lab Templates
              </h2>
              <p className="text-gray-500 font-mono text-[10px] mt-1">
                Select an experiment to load
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-gray-500 hover:text-white font-mono text-lg leading-none transition-colors"
            >
              ✕
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {experiments.map((exp) => {
              const isActive = activeId === exp.id;
              return (
                <button
                  key={exp.id}
                  onClick={() => {
                    onLoad(exp);
                    setOpen(false);
                  }}
                  className={`text-left rounded-xl p-4 border transition-all duration-200 ${
                    isActive
                      ? "border-[#00f5d4]/60 bg-[#00f5d4]/10"
                      : "border-white/8 bg-white/3 hover:border-white/20 hover:bg-white/6"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl">{exp.icon}</span>
                    <span className="text-white font-mono text-sm font-bold">
                      {exp.name}
                    </span>
                    {isActive && (
                      <span className="ml-auto text-[#00f5d4] font-mono text-[9px] border border-[#00f5d4]/40 px-2 py-0.5 rounded-full">
                        ACTIVE
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 font-mono text-[10px] leading-relaxed">
                    {exp.description}
                  </p>
                  <div className="mt-2 flex items-center gap-1">
                    <span className="text-gray-600 font-mono text-[9px]">
                      gravity: {exp.config.gravity}g
                    </span>
                    <span className="text-gray-700 mx-1">·</span>
                    <span className="text-gray-600 font-mono text-[9px]">
                      {exp.config.bodies.length} bodies
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-auto pt-6 border-t border-white/5">
            <p className="text-gray-600 font-mono text-[9px] text-center leading-relaxed">
              VIRTUAL-LAB · Phase 4<br />Experiment Library
            </p>
          </div>
        </div>
      </div>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="absolute inset-0 z-20 bg-black/40"
        />
      )}
    </>
  );
}