import { useState, useEffect } from "react";
import PhysicsCanvas from "./components/PhysicsCanvas";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import ExperimentLibrary from "./components/ExperimentLibrary";
import ForceVectors from "./components/ForceVectors";
import AgentToast from "./components/AgentToast";
import UsersPanel from "./components/UsersPanel";
import ConstraintsToolbar from "./components/ConstraintsToolbar";
import { useAnalytics } from "./hooks/useAnalytics";
import { useSocket, emitExperimentChange } from "./hooks/useSocket";

export default function App() {
  const [userCount, setUserCount] = useState(0);
  const [users, setUsers] = useState([]);
  const [selectedShape, setSelectedShape] = useState(null);
  const [experiment, setExperiment] = useState(null);
  const [activeExpId, setActiveExpId] = useState(null);
  const [showVectors, setShowVectors] = useState(true);
  const [agentMessage, setAgentMessage] = useState(null);
  const [constraintType, setConstraintType] = useState(null);
  const [clearConstraints, setClearConstraints] = useState(false);
  const { analytics, updateAnalytics } = useAnalytics();
  const socketRef = useSocket();

  useEffect(() => {
    const socket = socketRef.current;
    if (!socket) return;
    socket.on("user-list", (list) => setUsers(list));
    socket.on("agent-message", (msg) => setAgentMessage({ ...msg, id: Date.now() }));
    socket.on("experiment-change", (data) => {
      setAgentMessage({ text: 'Another user switched to "' + data.name + '"', id: Date.now() });
    });
    return () => {
      socket.off("user-list");
      socket.off("agent-message");
      socket.off("experiment-change");
    };
  }, []);

  function handleLoadExperiment(exp) {
    setExperiment(exp);
    setActiveExpId(exp.id);
    emitExperimentChange(socketRef, exp);
    setAgentMessage({ text: 'Loaded "' + exp.name + '"', id: Date.now() });

    // Save to MongoDB
    fetch(`${import.meta.env.VITE_SERVER_URL || "http://localhost:3001"}/api/experiments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(exp),
    }).catch(() => {});
  }

  function handleAddConstraint(type) {
    setConstraintType(null);
    setTimeout(() => setConstraintType(type), 10);
    setAgentMessage({ text: type + " constraint added", id: Date.now() });
  }

  function handleClearConstraints() {
    setClearConstraints(true);
  }

  return (
    <div className="w-screen h-screen bg-[#0a0a0f] relative overflow-hidden">

      <div className="absolute top-4 left-6 z-10 pointer-events-none">
        <h1 className="text-white font-mono text-2xl font-bold tracking-widest uppercase">
          ⚛ Virtual-Lab
        </h1>
        <p className="text-gray-400 font-mono text-xs mt-1 tracking-wide">
          {activeExpId ? "Experiment: " + experiment.name : "Click & drag · Open library to switch experiments"}
        </p>
      </div>

      <div className="absolute top-4 right-6 z-10 flex flex-col items-end gap-2">
        <span className="bg-[#00f5d4]/10 border border-[#00f5d4]/30 text-[#00f5d4] font-mono text-xs px-3 py-1 rounded-full pointer-events-none">
          Virtual-Lab v1.0
        </span>
        <span className="bg-white/5 border border-white/10 text-white font-mono text-xs px-3 py-1 rounded-full pointer-events-none">
          🟢 {userCount} {userCount !== 1 ? "users" : "user"} online
        </span>
        <button
          onClick={function() { setShowVectors(function(v) { return !v; }); }}
          className={
            "font-mono text-xs px-3 py-1 rounded-full border transition-all duration-200 cursor-pointer " +
            (showVectors
              ? "bg-[#f72585]/10 border-[#f72585]/40 text-[#f72585]"
              : "bg-white/5 border-white/10 text-gray-400")
          }
        >
          {showVectors ? "⟶ Vectors ON" : "⟶ Vectors OFF"}
        </button>
      </div>

      <UsersPanel users={users} userCount={userCount} />
      <ExperimentLibrary onLoad={handleLoadExperiment} activeId={activeExpId} />
      <ConstraintsToolbar
        onAddConstraint={handleAddConstraint}
        onClearConstraints={handleClearConstraints}
      />

      <PhysicsCanvas
        setUserCount={setUserCount}
        updateAnalytics={updateAnalytics}
        setSelectedShape={setSelectedShape}
        experiment={experiment}
        constraintType={constraintType}
        clearConstraints={clearConstraints}
        onConstraintsCleared={() => setClearConstraints(false)}
      />

      <ForceVectors analytics={analytics} enabled={showVectors} />
      <AgentToast message={agentMessage} />
      <AnalyticsDashboard analytics={analytics} selectedShape={selectedShape} />
    </div>
  );
}