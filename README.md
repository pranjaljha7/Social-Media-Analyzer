# Social Media Content Analyzer

An AI-powered web application that analyzes social media post content from uploaded PDFs or images and provides actionable engagement improvement suggestions using Google Gemini AI.

## 🚀 Live Demo

> **App URL**: _(deploy to Vercel + Render and add link here)_
> **GitHub**: `https://github.com/YOUR_USERNAME/social-media-content-analyzer`

---

## ✨ Features

- **📄 PDF Upload** — Upload any PDF containing social media content; text is extracted client-side using Mozilla's pdf.js
- **🖼️ Image/OCR Upload** — Upload scanned images; text is extracted in-browser using Tesseract.js (no server needed)
- **🤖 Gemini AI Analysis** — Engagement score (0–100), strengths, weaknesses, actionable suggestions, and a rewritten improved version
- **#️⃣ Hashtag Recommendations** — AI-curated hashtags for the post
- **🕐 Best Posting Time** — Suggested optimal time to publish
- **⚡ Loading States** — Progress bars for PDF parsing, OCR, and AI analysis
- **🎨 Modern Dark UI** — Glassmorphism design, animated score ring, micro-animations

---

## 🗂️ Project Structure

```
social-media-content-analyzer/
├── backend/                    # Node.js + Express API
│   ├── src/
│   │   ├── index.js            # Server entry point
│   │   ├── routes/analyze.js   # POST /api/analyze, GET /api/health
│   │   └── services/
│   │       └── geminiService.js # Gemini AI integration
│   ├── .env.example
│   └── package.json
│
├── frontend/                   # React + Vite SPA
│   ├── src/
│   │   ├── App.jsx             # Main app shell + state machine
│   │   ├── index.css           # Full design system
│   │   ├── main.jsx
│   │   ├── components/
│   │   │   ├── FileUploader.jsx    # Drag-drop + file picker
│   │   │   ├── TextExtractor.jsx   # PDF.js + Tesseract.js
│   │   │   ├── AnalysisResult.jsx  # Score ring + results cards
│   │   │   └── LoadingSpinner.jsx
│   │   └── services/
│   │       ├── pdfService.js       # pdf.js wrapper
│   │       ├── ocrService.js       # Tesseract.js wrapper
│   │       └── geminiService.js    # API call to backend
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── README.md
└── write-up.md
```

---

## ⚙️ Setup & Running Locally

### Prerequisites
- Node.js ≥ 18
- A free [Google Gemini API key](https://aistudio.google.com/app/apikey)

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY
npm run dev
# → API running at http://localhost:3001
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
# → App running at http://localhost:5173
```

---

## 🔑 API Keys

| Service | Required | Where to get |
|---------|----------|-------------|
| Google Gemini | ✅ Yes | [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey) |
| Tesseract.js | ❌ No | Client-side, no key |
| pdf.js | ❌ No | Client-side, no key |

Add `GEMINI_API_KEY=your_key_here` to `backend/.env` (never commit this file).

---

## 🌐 Deploying

### Frontend → Vercel
```bash
cd frontend && npm run build
# Push to GitHub → import on vercel.com → auto-deploy
```

### Backend → Render.com
- Create new Web Service on [render.com](https://render.com)
- Connect your GitHub repo, set root to `backend/`
- Add `GEMINI_API_KEY` as an environment variable
- Update `frontend/src/services/geminiService.js` `API_BASE` or set `VITE_API_URL` on Vercel

---

## 📦 Dependencies

### Backend
- `express` — HTTP server
- `@google/generative-ai` — Gemini AI SDK
- `cors` — Cross-origin requests
- `dotenv` — Environment variables

### Frontend
- `react` + `vite` — UI framework
- `pdfjs-dist` — Client-side PDF parsing
- `tesseract.js` — Client-side OCR
- `axios` — HTTP client

---

## 📝 Write-up

See [write-up.md](./write-up.md) for the 200-word approach summary.
