const express = require("express");
const router = express.Router();
const { analyzeContent } = require("../services/geminiService");

/**
 * POST /api/analyze
 * Body: { text: string }
 * Returns Gemini analysis of the social media post text
 */
router.post("/analyze", async (req, res) => {
  const { text } = req.body;

  if (!text || typeof text !== "string") {
    return res.status(400).json({
      error: "Missing or invalid 'text' field in request body.",
    });
  }

  const trimmed = text.trim();
  if (trimmed.length < 10) {
    return res.status(400).json({
      error: "Text is too short to analyze. Please provide more content.",
    });
  }

  if (trimmed.length > 20000) {
    return res.status(400).json({
      error: "Text is too long. Please provide text under 20,000 characters.",
    });
  }

  try {
    const analysis = await analyzeContent(trimmed);
    return res.status(200).json({ success: true, analysis });
  } catch (err) {
    console.error("[/api/analyze] Error:", err.message);

    // Detect API key issues
    if (err.message.includes("API_KEY") || err.message.includes("403")) {
      return res.status(500).json({
        error: "Invalid or missing Gemini API key. Please check your .env file.",
      });
    }

    return res.status(500).json({
      error: "Analysis failed. Please try again.",
      details: err.message,
    });
  }
});

/**
 * GET /api/health
 * Simple health check endpoint
 */
router.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "Social Media Content Analyzer API",
    timestamp: new Date().toISOString(),
    geminiKeySet: !!process.env.GEMINI_API_KEY,
  });
});

module.exports = router;
