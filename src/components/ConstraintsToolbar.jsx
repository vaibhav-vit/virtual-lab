export default function ConstraintsToolbar({ onAddConstraint, onClearConstraints }) {
  return (
    <div className="absolute top-1/2 -translate-y-1/2 right-4 z-20 flex flex-col gap-2">
      <div
        className="rounded-xl p-3 flex flex-col gap-2"
        style={{
          background: "rgba(13,13,26,0.95)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <p className="text-gray-500 font-mono text-[9px] uppercase tracking-widest mb-1 text-center">
          Constraints
        </p>

        <button
          onClick={() => onAddConstraint("spring")}
          className="flex items-center gap-2 bg-white/5 hover:bg-[#00f5d4]/10 border border-white/10 hover:border-[#00f5d4]/30 text-white hover:text-[#00f5d4] font-mono text-[10px] px-3 py-2 rounded-lg transition-all duration-200 text-left"
        >
          〰 Spring
        </button>

        <button
          onClick={() => onAddConstraint("rope")}
          className="flex items-center gap-2 bg-white/5 hover:bg-[#f72585]/10 border border-white/10 hover:border-[#f72585]/30 text-white hover:text-[#f72585] font-mono text-[10px] px-3 py-2 rounded-lg transition-all duration-200 text-left"
        >
          🪢 Rope
        </button>

        <button
          onClick={() => onAddConstraint("pivot")}
          className="flex items-center gap-2 bg-white/5 hover:bg-[#f77f00]/10 border border-white/10 hover:border-[#f77f00]/30 text-white hover:text-[#f77f00] font-mono text-[10px] px-3 py-2 rounded-lg transition-all duration-200 text-left"
        >
          📌 Pivot
        </button>

        <button
          onClick={() => onAddConstraint("motor")}
          className="flex items-center gap-2 bg-white/5 hover:bg-[#7209b7]/10 border border-white/10 hover:border-[#7209b7]/30 text-white hover:text-[#7209b7] font-mono text-[10px] px-3 py-2 rounded-lg transition-all duration-200 text-left"
        >
          ⚙ Motor
        </button>

        <div className="border-t border-white/5 mt-1 pt-1">
          <button
            onClick={onClearConstraints}
            className="w-full bg-white/3 hover:bg-red-500/10 border border-white/5 hover:border-red-500/30 text-gray-500 hover:text-red-400 font-mono text-[9px] px-3 py-1.5 rounded-lg transition-all duration-200"
          >
            ✕ Clear All
          </button>
        </div>
      </div>
    </div>
  );
}