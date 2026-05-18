import { useEffect, useState } from "react";

export default function AgentToast({ message }) {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    if (!message) return;
    setCurrent(message);
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  if (!current) return null;

  return (
    <div
      className={`absolute bottom-52 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div className="bg-[#0d0d1a] border border-[#00f5d4]/30 text-[#00f5d4] font-mono text-xs px-5 py-2.5 rounded-full shadow-lg shadow-[#00f5d4]/10 flex items-center gap-2">
        <span className="animate-pulse">◈</span>
        <span>{current.text}</span>
      </div>
    </div>
  );
}