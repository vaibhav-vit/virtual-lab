import { useEffect, useRef } from "react";
import { io } from "socket.io-client";

let socketInstance = null;

export function useSocket() {
  const socketRef = useRef(null);

  useEffect(() => {
    if (!socketInstance) {
      socketInstance = io("http://localhost:3001");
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