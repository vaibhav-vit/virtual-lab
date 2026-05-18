import { useEffect, useRef } from "react";

const SHAPE_COLORS = {
  "shape-1": "#00f5d4",
  "shape-2": "#f72585",
  "shape-3": "#7209b7",
  "shape-4": "#4361ee",
  "shape-5": "#f77f00",
  "shape-6": "#4cc9f0",
  "shape-7": "#80b918",
};

export default function ForceVectors({ analytics, enabled }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!enabled) return;

    const bodies = Object.values(analytics);

    bodies.forEach((body) => {
      const color = SHAPE_COLORS[body.label] || "#ffffff";
      const { x, y, vx, vy, speed } = body;

      if (speed < 0.3) return; // Don't draw arrows for nearly-still objects

      const scale = 6;
      const endX = x + vx * scale;
      const endY = y + vy * scale;

      // Draw velocity arrow
      drawArrow(ctx, x, y, endX, endY, color, speed);

      // Speed label
      ctx.fillStyle = color;
      ctx.font = "bold 9px monospace";
      ctx.fillText(`${speed.toFixed(1)}`, endX + 5, endY - 5);
    });
  }, [analytics, enabled]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-10"
      style={{ width: "100%", height: "100%" }}
    />
  );
}

function drawArrow(ctx, x1, y1, x2, y2, color, speed) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const headLen = Math.min(12 + speed * 0.5, 20);
  const lineWidth = Math.min(1 + speed * 0.08, 3);

  ctx.save();

  // Glow effect
  ctx.shadowColor = color;
  ctx.shadowBlur = 8;
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.globalAlpha = 0.85;

  // Line
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  // Arrowhead
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(
    x2 - headLen * Math.cos(angle - Math.PI / 6),
    y2 - headLen * Math.sin(angle - Math.PI / 6)
  );
  ctx.moveTo(x2, y2);
  ctx.lineTo(
    x2 - headLen * Math.cos(angle + Math.PI / 6),
    y2 - headLen * Math.sin(angle + Math.PI / 6)
  );
  ctx.stroke();

  // Origin dot
  ctx.beginPath();
  ctx.arc(x1, y1, 3, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();

  ctx.restore();
}