require("dotenv").config();
const express = require("express");
const cors = require("cors");
const routes = require("./routes/analyze");

const app = express();
const PORT = process.env.PORT || 3001;

// ─── Middleware ─────────────────────────────────────────────────────────────
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:3000",
      // Add your Vercel domain here after deploy:
      // "https://your-app.vercel.app"
    ],
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(express.json({ limit: "2mb" }));

// ─── Routes ─────────────────────────────────────────────────────────────────
app.use("/api", routes);

// ─── 404 Handler ────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.path} not found.` });
});

// ─── Global Error Handler ────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error("[Global Error]", err);
  res.status(500).json({ error: "Internal server error." });
});

// ─── Start Server ────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Social Media Analyzer API running at http://localhost:${PORT}`);
  console.log(`   Health check: http://localhost:${PORT}/api/health`);
  console.log(`   Gemini key:   ${process.env.GEMINI_API_KEY ? "✅ Set" : "❌ NOT SET (add to .env)"}\n`);
});
