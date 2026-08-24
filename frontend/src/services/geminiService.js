/**
 * geminiService.js
 * Calls the backend /api/analyze endpoint.
 * The backend holds the Gemini API key securely.
 */

import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "/api";

/**
 * Send extracted text to the backend for Gemini analysis.
 * @param {string} text - The extracted text content
 * @returns {Promise<object>} - Analysis result from Gemini
 */
export async function analyzeText(text) {
  const response = await axios.post(
    `${API_BASE}/analyze`,
    { text },
    {
      headers: { "Content-Type": "application/json" },
      timeout: 30000,
    }
  );

  if (!response.data.success) {
    throw new Error(response.data.error || "Analysis failed.");
  }

  return response.data.analysis;
}
