const express = require("express");
const cors = require("cors");

const app = express();

// Allow frontend to call APIs during dev
app.use(cors({
  origin: "*",
  methods: ["GET","POST","PUT","PATCH","DELETE","OPTIONS"],
  allowedHeaders: ["Content-Type","Authorization"],
}));

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "node-backend" });
});

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    service: "node-backend",
    time: new Date().toISOString(),
  });
});

app.get("/api/echo", (req, res) => {
  res.json({ you_sent: req.query });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Node API running on http://localhost:${PORT}`);
});