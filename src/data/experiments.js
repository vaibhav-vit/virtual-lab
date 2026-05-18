export const experiments = [
  {
    id: "free-fall",
    name: "Free Fall",
    icon: "🌍",
    description: "Objects fall under standard gravity. Classic kinematic study.",
    config: {
      gravity: 1,
      bodies: [
        { type: "circle", x: 200, y: 80, r: 30, color: "#00f5d4", label: "shape-1" },
        { type: "circle", x: 400, y: 60, r: 45, color: "#f72585", label: "shape-2" },
        { type: "circle", x: 600, y: 40, r: 35, color: "#7209b7", label: "shape-3" },
        { type: "rect", x: 300, y: 70, w: 90, h: 50, color: "#4361ee", label: "shape-4" },
        { type: "rect", x: 550, y: 50, w: 70, h: 70, color: "#f77f00", label: "shape-5" },
      ],
    },
  },
  {
    id: "low-gravity",
    name: "Moon Physics",
    icon: "🌙",
    description: "Simulate lunar gravity (1/6th of Earth). Objects float slowly.",
    config: {
      gravity: 0.16,
      bodies: [
        { type: "circle", x: 150, y: 100, r: 40, color: "#4cc9f0", label: "shape-1" },
        { type: "circle", x: 350, y: 80, r: 55, color: "#f72585", label: "shape-2" },
        { type: "rect", x: 500, y: 60, w: 100, h: 60, color: "#80b918", label: "shape-3" },
        { type: "circle", x: 650, y: 90, r: 35, color: "#f77f00", label: "shape-4" },
        { type: "rect", x: 250, y: 50, w: 80, h: 80, color: "#7209b7", label: "shape-5" },
      ],
    },
  },
  {
    id: "zero-gravity",
    name: "Zero Gravity",
    icon: "🚀",
    description: "No gravity — shapes float freely and bounce off walls.",
    config: {
      gravity: 0,
      bodies: [
        { type: "circle", x: 200, y: 200, r: 35, color: "#00f5d4", label: "shape-1" },
        { type: "circle", x: 500, y: 300, r: 50, color: "#f72585", label: "shape-2" },
        { type: "rect", x: 350, y: 150, w: 80, h: 80, color: "#4361ee", label: "shape-3" },
        { type: "circle", x: 650, y: 250, r: 40, color: "#7209b7", label: "shape-4" },
        { type: "rect", x: 150, y: 350, w: 70, h: 50, color: "#f77f00", label: "shape-5" },
      ],
    },
  },
  {
    id: "high-bounce",
    name: "Rubber World",
    icon: "🏀",
    description: "Maximum restitution — everything bounces like rubber balls.",
    config: {
      gravity: 1,
      bodies: [
        { type: "circle", x: 200, y: 80, r: 30, color: "#00f5d4", label: "shape-1", restitution: 0.99 },
        { type: "circle", x: 350, y: 60, r: 45, color: "#f72585", label: "shape-2", restitution: 0.99 },
        { type: "circle", x: 500, y: 40, r: 35, color: "#80b918", label: "shape-3", restitution: 0.99 },
        { type: "rect", x: 280, y: 70, w: 80, h: 80, color: "#f77f00", label: "shape-4", restitution: 0.99 },
        { type: "circle", x: 620, y: 90, r: 40, color: "#4361ee", label: "shape-5", restitution: 0.99 },
      ],
    },
  },
  {
    id: "heavy-objects",
    name: "Dense Matter",
    icon: "⚫",
    description: "Very dense, heavy objects with low bounce — pure momentum study.",
    config: {
      gravity: 1,
      bodies: [
        { type: "circle", x: 200, y: 80, r: 50, color: "#adb5bd", label: "shape-1", density: 0.05, restitution: 0.1 },
        { type: "rect", x: 400, y: 60, w: 120, h: 80, color: "#6c757d", label: "shape-2", density: 0.05, restitution: 0.1 },
        { type: "circle", x: 600, y: 40, r: 45, color: "#495057", label: "shape-3", density: 0.05, restitution: 0.1 },
        { type: "rect", x: 300, y: 50, w: 90, h: 90, color: "#343a40", label: "shape-4", density: 0.05, restitution: 0.1 },
      ],
    },
  },
];