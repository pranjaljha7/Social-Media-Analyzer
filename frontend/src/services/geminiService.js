

import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "/api";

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
