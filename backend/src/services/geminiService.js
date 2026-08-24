const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Analyzes social media post text using Gemini AI.
 * Returns engagement score, strengths, weaknesses, suggestions, and an improved version.
 *
 * @param {string} text - The extracted social media post text
 * @returns {Promise<object>} - Analysis result object
 */
async function analyzeContent(text) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not set in environment variables.");
  }

  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `You are a social media engagement expert. Analyze the following post text extracted from a document and evaluate its engagement potential.

Post Text:
"""
${text}
"""

Return ONLY a valid JSON object (no markdown, no code fences) with this exact structure:
{
  "engagement_score": <integer 0-100>,
  "tone": "<e.g. Informative, Humorous, Inspirational, Promotional, Conversational>",
  "strengths": ["<strength 1>", "<strength 2>"],
  "weaknesses": ["<weakness 1>", "<weakness 2>"],
  "suggestions": ["<actionable tip 1>", "<actionable tip 2>", "<actionable tip 3>"],
  "improved_version": "<a rewritten, more engaging version of the post>",
  "hashtag_suggestions": ["#tag1", "#tag2", "#tag3"],
  "best_posting_time": "<e.g. Weekdays 9-11am or Evenings 7-9pm>"
}`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const rawText = response.text().trim();

  // Strip any accidental markdown code fences
  const jsonText = rawText.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/i, "").trim();

  let parsed;
  try {
    parsed = JSON.parse(jsonText);
  } catch (e) {
    throw new Error(`Gemini returned invalid JSON: ${jsonText.substring(0, 200)}`);
  }

  return parsed;
}

module.exports = { analyzeContent };
