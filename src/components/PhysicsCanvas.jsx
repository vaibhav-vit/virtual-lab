import { useEffect, useRef } from "react";
import Matter from "matter-js";
import { useSocket } from "../hooks/useSocket";

function createBodies(config) {
  return config.bodies.map((b) => {
    const opts = {
      label: b.label,
      restitution: b.restitution ?? 0.6,
      density: b.density ?? 0.001,
      render: { fillStyle: b.color },
    };
    return b.type === "circle"
      ? Matter.Bodies.circle(b.x, b.y, b.r, opts)
      : Matter.Bodies.rectangle(b.x, b.y, b.w, b.h, opts);
  });
}

export default function PhysicsCanvas({
  setUserCount,
  updateAnalytics,
  setSelectedShape,
  experiment,
  constraintType,
  clearConstraints,
  onConstraintsCleared,
}) {
  const canvasRef = useRef(null);
  const socketRef = useSocket();
  const engineRef = useRef(null);
  const shapesRef = useRef([]);
  const constraintsRef = useRef([]);
  const worldRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const width = window.innerWidth;
    const height = window.innerHeight;

    const engine = Matter.Engine.create();
    engineRef.current = engine;
    const world = engine.world;
    worldRef.current = world;

    const render = Matter.Render.create({
      canvas,
      engine,
      options: { width, height, wireframes: false, background: "#0a0a0f" },
    });

    const runner = Matter.Runner.create();
    const thickness = 60;

    const walls = [
      Matter.Bodies.rectangle(width / 2, height + thickness / 2, width, thickness, { isStatic: true, render: { fillStyle: "#1a1a2e" } }),
      Matter.Bodies.rectangle(-thickness / 2, height / 2, thickness, height, { isStatic: true, render: { fillStyle: "#1a1a2e" } }),
      Matter.Bodies.rectangle(width + thickness / 2, height / 2, thickness, height, { isStatic: true, render: { fillStyle: "#1a1a2e" } }),
      Matter.Bodies.rectangle(width / 2, -thickness / 2, width, thickness, { isStatic: true, render: { fillStyle: "#1a1a2e" } }),
    ];

    const defaultConfig = {
      gravity: 1,
      bodies: [
        { type: "circle", x: 200, y: 100, r: 40, color: "#00f5d4", label: "shape-1" },
        { type: "circle", x: 400, y: 50, r: 55, color: "#f72585", label: "shape-2" },
        { type: "circle", x: 650, y: 80, r: 35, color: "#7209b7", label: "shape-3" },
        { type: "rect", x: 300, y: 60, w: 100, h: 60, color: "#4361ee", label: "shape-4" },
        { type: "rect", x: 550, y: 40, w: 80, h: 80, color: "#f77f00", label: "shape-5" },
        { type: "circle", x: 750, y: 120, r: 45, color: "#4cc9f0", label: "shape-6" },
        { type: "rect", x: 150, y: 30, w: 70, h: 50, color: "#80b918", label: "shape-7" },
      ],
    };

    const shapes = createBodies(defaultConfig);
    shapesRef.current = shapes;

    const mouse = Matter.Mouse.create(canvas);
    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.2, render: { visible: false } },
    });
    render.mouse = mouse;

    Matter.Events.on(mouseConstraint, "startdrag", (e) => setSelectedShape(e.body?.label || null));
    Matter.Events.on(mouseConstraint, "enddrag", () => setSelectedShape(null));

    Matter.Composite.add(world, [...walls, ...shapes, mouseConstraint]);
    Matter.Render.run(render);
    Matter.Runner.run(runner, engine);

    // Motor: rotate shape-3 continuously
    Matter.Events.on(engine, "beforeUpdate", () => {
      const motor = shapesRef.current.find((s) => s.label === "motor-body");
      if (motor) {
        Matter.Body.setAngularVelocity(motor, 0.05);
      }
    });

    let frameCount = 0;
    Matter.Events.on(engine, "afterUpdate", () => {
      frameCount++;
      if (frameCount % 3 !== 0) return;
      updateAnalytics(shapesRef.current);
      const socket = socketRef.current;
      if (!socket) return;
      socket.emit("body-update", shapesRef.current.map((body) => ({
        label: body.label,
        x: body.position.x,
        y: body.position.y,
        angle: body.angle,
        velocityX: body.velocity.x,
        velocityY: body.velocity.y,
      })));
    });

    const socket = socketRef.current;
    if (socket) {
      socket.on("body-update", (data) => {
        data.forEach((d) => {
          const body = shapesRef.current.find((s) => s.label === d.label);
          if (body) {
            Matter.Body.setPosition(body, { x: d.x, y: d.y });
            Matter.Body.setAngle(body, d.angle);
            Matter.Body.setVelocity(body, { x: d.velocityX, y: d.velocityY });
          }
        });
      });
      socket.on("user-count", (count) => setUserCount(count));
    }

    const handleResize = () => {
      render.canvas.width = window.innerWidth;
      render.canvas.height = window.innerHeight;
      render.options.width = window.innerWidth;
      render.options.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      Matter.Render.stop(render);
      Matter.Runner.stop(runner);
      Matter.Engine.clear(engine);
      window.removeEventListener("resize", handleResize);
      if (socketRef.current) {
        socketRef.current.off("body-update");
        socketRef.current.off("user-count");
      }
    };
  }, []);

  // Add constraint when toolbar button clicked
  useEffect(() => {
    if (!constraintType || !engineRef.current) return;
    const world = worldRef.current;
    const shapes = shapesRef.current;
    if (shapes.length < 2) return;

    const bodyA = shapes[0];
    const bodyB = shapes[1];
    let constraint;

    if (constraintType === "spring") {
      constraint = Matter.Constraint.create({
        bodyA,
        bodyB,
        length: 150,
        stiffness: 0.02,
        damping: 0.1,
        render: { strokeStyle: "#00f5d4", lineWidth: 2 },
      });
    } else if (constraintType === "rope") {
      constraint = Matter.Constraint.create({
        bodyA,
        bodyB,
        length: 200,
        stiffness: 0.9,
        render: { strokeStyle: "#f72585", lineWidth: 2 },
      });
    } else if (constraintType === "pivot") {
      constraint = Matter.Constraint.create({
        pointA: { x: bodyA.position.x, y: 100 },
        bodyB: bodyA,
        length: 0,
        stiffness: 1,
        render: { strokeStyle: "#f77f00", lineWidth: 2 },
      });
    } else if (constraintType === "motor") {
      const motorBody = Matter.Bodies.circle(400, 200, 30, {
        label: "motor-body",
        frictionAir: 0,
        render: { fillStyle: "#7209b7" },
      });
      const motorConstraint = Matter.Constraint.create({
        pointA: { x: 400, y: 200 },
        bodyB: motorBody,
        length: 0,
        stiffness: 1,
        render: { visible: false },
      });
      const armConstraint = Matter.Constraint.create({
        bodyA: motorBody,
        bodyB: shapes[2] || bodyB,
        length: 120,
        stiffness: 0.01,
        render: { strokeStyle: "#7209b7", lineWidth: 2 },
      });
      Matter.Composite.add(world, [motorBody, motorConstraint, armConstraint]);
      shapesRef.current = [...shapesRef.current, motorBody];
      constraintsRef.current.push(motorConstraint, armConstraint);
      return;
    }

    if (constraint) {
      Matter.Composite.add(world, constraint);
      constraintsRef.current.push(constraint);
    }
  }, [constraintType]);

  // Clear all constraints
  useEffect(() => {
    if (!clearConstraints || !worldRef.current) return;
    constraintsRef.current.forEach((c) => Matter.Composite.remove(worldRef.current, c));
    constraintsRef.current = [];
    onConstraintsCleared();
  }, [clearConstraints]);

  // Hot-swap experiment
  useEffect(() => {
    if (!experiment || !engineRef.current) return;
    const world = worldRef.current;
    shapesRef.current.forEach((b) => Matter.Composite.remove(world, b));
    constraintsRef.current.forEach((c) => Matter.Composite.remove(world, c));
    constraintsRef.current = [];
    engineRef.current.gravity.y = experiment.config.gravity;
    const newShapes = createBodies(experiment.config);
    shapesRef.current = newShapes;
    Matter.Composite.add(world, newShapes);
  }, [experiment]);

  return <canvas ref={canvasRef} className="block" />;
}