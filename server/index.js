const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

// --- MongoDB Connection ---
mongoose.connect("mongodb://localhost:27017/virtuallab")
  .then(() => console.log("MongoDB connected"))
  .catch(() => console.log("MongoDB not found - running without DB"));

// --- Experiment Schema ---
const experimentSchema = new mongoose.Schema({
  id: String,
  name: String,
  icon: String,
  description: String,
  config: Object,
  savedAt: { type: Date, default: Date.now },
});
const Experiment = mongoose.model("Experiment", experimentSchema);

// --- REST API ---
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    users: Object.keys(users).length,
    uptime: process.uptime().toFixed(1) + "s",
    db: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

app.get("/api/experiments", async (req, res) => {
  try {
    const experiments = await Experiment.find().sort({ savedAt: -1 });
    res.json(experiments);
  } catch {
    res.json([]);
  }
});

app.post("/api/experiments", async (req, res) => {
  try {
    const exp = new Experiment(req.body);
    await exp.save();
    res.json({ success: true, experiment: exp });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.delete("/api/experiments/:id", async (req, res) => {
  try {
    await Experiment.deleteOne({ _id: req.params.id });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

// --- Socket.io ---
const users = {};
const stateLog = [];

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
  users[socket.id] = {
    id: socket.id,
    color: `hsl(${Math.floor(Math.random() * 360)}, 90%, 60%)`,
  };
  io.emit("user-count", Object.keys(users).length);
  io.emit("user-list", Object.values(users));

  socket.on("body-update", (data) => {
    if (!stateLog.length || Date.now() - stateLog[stateLog.length - 1].time > 500) {
      stateLog.push({ time: Date.now(), userId: socket.id, bodies: data });
      if (stateLog.length > 100) stateLog.shift();
    }
    socket.broadcast.emit("body-update", data);
  });

  socket.on("experiment-change", (data) => {
    socket.broadcast.emit("experiment-change", data);
    io.emit("agent-message", {
      type: "experiment",
      text: `Lab switched to "${data.name}"`,
      time: Date.now(),
    });
  });

  socket.on("disconnect", () => {
    delete users[socket.id];
    io.emit("user-count", Object.keys(users).length);
    io.emit("user-list", Object.values(users));
  });
});

const PORT = 3001;
server.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));