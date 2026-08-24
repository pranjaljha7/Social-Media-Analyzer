# Approach Write-Up

## Social Media Content Analyzer

The core challenge was building a full-stack analyzer that handles both PDF and image inputs entirely without paid third-party services beyond a single free-tier Gemini API key.

**Text Extraction Strategy**: Rather than offloading file parsing to the server (which would require file uploads, storage, and added latency), I chose to run all extraction client-side. PDF text is extracted using Mozilla's `pdf.js` library directly in the browser, page by page with a live progress indicator. For image files and scanned documents, `Tesseract.js` runs an OCR engine (compiled to WebAssembly) fully in the browser — no server round-trips, no API keys.

**Architecture**: The backend is intentionally thin — a Node.js/Express server whose sole purpose is to securely proxy requests to the Gemini API without exposing the API key to the client. The frontend React app handles all file parsing, state management, and UI, sending only the extracted text string to the backend.

**AI Analysis**: The Gemini 1.5 Flash model receives a carefully structured prompt that enforces a strict JSON response format, returning engagement score, tone analysis, strengths, weaknesses, actionable suggestions, an AI-rewritten improved version, hashtag recommendations, and optimal posting time.

**UX**: Every async operation (PDF parsing, OCR, AI analysis) has dedicated loading states with animated progress bars, ensuring clear feedback at each step.
