import { useEffect, useRef } from "react";
import { io } from "socket.io-client";

const SERVER_URL = import.meta.env.VITE_SERVER_URL || "http://localhost:3001";

let socketInstance = null;

export function useSocket() {
  const socketRef = useRef(null);

  useEffect(() => {
    if (!socketInstance) {
      socketInstance = io(SERVER_URL);
    }
    socketRef.current = socketInstance;
    return () => {};
  }, []);

  return socketRef;
}

export function emitExperimentChange(socketRef, experiment) {
  if (socketRef.current) {
    socketRef.current.emit("experiment-change", {
      id: experiment.id,
      name: experiment.name,
    });
  }
}