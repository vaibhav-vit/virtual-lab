import { useState, useRef, useCallback } from "react";

export function useAnalytics() {
  const [analytics, setAnalytics] = useState({});
  const historyRef = useRef({});

  const updateAnalytics = useCallback((bodies) => {
    const now = Date.now();
    const updated = {};

    bodies.forEach((body) => {
      const vx = body.velocity.x;
      const vy = body.velocity.y;
      const speed = Math.sqrt(vx * vx + vy * vy);
      const mass = body.mass || 1;
      const ke = 0.5 * mass * speed * speed;

      if (!historyRef.current[body.label]) {
        historyRef.current[body.label] = [];
      }

      const history = historyRef.current[body.label];
      history.push({ time: now, speed: parseFloat(speed.toFixed(2)), ke: parseFloat(ke.toFixed(2)) });

      if (history.length > 30) history.shift();

      updated[body.label] = {
        label: body.label,
        speed: parseFloat(speed.toFixed(2)),
        ke: parseFloat(ke.toFixed(2)),
        vx: parseFloat(vx.toFixed(2)),
        vy: parseFloat(vy.toFixed(2)),
        x: parseFloat(body.position.x.toFixed(0)),
        y: parseFloat(body.position.y.toFixed(0)),
        history: [...history],
      };
    });

    setAnalytics(updated);
  }, []);

  return { analytics, updateAnalytics };
}