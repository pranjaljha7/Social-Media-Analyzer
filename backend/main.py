"""
main.py — Social Media Content Analyzer Backend
FastAPI + Uvicorn server (Groq AI)

Run with:
    uvicorn main:app --reload --port 3001
"""

import os
import json
import re
from datetime import datetime, timezone

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from groq import Groq

# ── Load environment variables ─────────────────────────────────────────────
load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
GROQ_MODEL   = os.getenv("GROQ_MODEL", "openai/gpt-oss-20b")
client = Groq(api_key=GROQ_API_KEY) if GROQ_API_KEY else None

# ── App setup ──────────────────────────────────────────────────────────────
app = FastAPI(
    title="Social Media Content Analyzer API",
    description="Analyzes social media post text using Groq AI.",
    version="1.0.0",
)

# ── CORS ───────────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:3000",
        # Add Vercel domain here after deploy
    ],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

# ── Request / Response models ──────────────────────────────────────────────
class AnalyzeRequest(BaseModel):
    text: str

class AnalysisResult(BaseModel):
    engagement_score: int
    tone: str
    strengths: list[str]
    weaknesses: list[str]
    suggestions: list[str]
    improved_version: str
    hashtag_suggestions: list[str]
    best_posting_time: str

class AnalyzeResponse(BaseModel):
    success: bool
    analysis: AnalysisResult

# ── Gemini prompt ──────────────────────────────────────────────────────────
PROMPT_TEMPLATE = """You are a social media engagement expert. Analyze the following post text extracted from a document and evaluate its engagement potential.

Post Text:
\"\"\"
{text}
\"\"\"

Return ONLY a valid JSON object (no markdown, no code fences) with this exact structure:
{{
  "engagement_score": <integer 0-100>,
  "tone": "<e.g. Informative, Humorous, Inspirational, Promotional, Conversational>",
  "strengths": ["<strength 1>", "<strength 2>"],
  "weaknesses": ["<weakness 1>", "<weakness 2>"],
  "suggestions": ["<actionable tip 1>", "<actionable tip 2>", "<actionable tip 3>"],
  "improved_version": "<a rewritten, more engaging version of the post>",
  "hashtag_suggestions": ["#tag1", "#tag2", "#tag3"],
  "best_posting_time": "<e.g. Weekdays 9-11am or Evenings 7-9pm>"
}}"""


def analyze_with_groq(text: str) -> dict:
    """Call Groq API and return parsed JSON analysis."""
    if not client:
        raise ValueError("GROQ_API_KEY is not set in the .env file.")

    prompt = PROMPT_TEMPLATE.format(text=text)
    response = client.chat.completions.create(
        model=GROQ_MODEL,
        messages=[{"role": "user", "content": prompt}],
        temperature=0.7,
        max_tokens=1024,
    )
    raw = response.choices[0].message.content.strip()

    # Strip accidental markdown code fences
    raw = re.sub(r"^```json\s*", "", raw, flags=re.IGNORECASE)
    raw = re.sub(r"^```\s*",     "", raw, flags=re.IGNORECASE)
    raw = re.sub(r"\s*```$",     "", raw)

    try:
        return json.loads(raw)
    except json.JSONDecodeError as e:
        raise ValueError(f"Gemini returned invalid JSON: {raw[:200]}") from e


# ── Routes ─────────────────────────────────────────────────────────────────

@app.get("/api/health")
def health_check():
    """Health check endpoint."""
    return {
        "status": "ok",
        "service": "Social Media Content Analyzer API (Groq/FastAPI)",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "groq_key_set": bool(GROQ_API_KEY),
        "model": GROQ_MODEL,
    }


@app.post("/api/analyze", response_model=AnalyzeResponse)
def analyze(request: AnalyzeRequest):
    """
    Analyze social media post text with Gemini AI.
    Body: { "text": "<extracted post content>" }
    """
    text = request.text.strip()

    if len(text) < 10:
        raise HTTPException(
            status_code=400,
            detail="Text is too short to analyze. Please provide more content.",
        )

    if len(text) > 20_000:
        raise HTTPException(
            status_code=400,
            detail="Text is too long. Please provide text under 20,000 characters.",
        )

    try:
        result = analyze_with_groq(text)
        return {"success": True, "analysis": result}

    except ValueError as e:
        raise HTTPException(status_code=500, detail=str(e))
    except Exception as e:
        err_msg = str(e)
        if "API_KEY" in err_msg or "401" in err_msg or "403" in err_msg:
            raise HTTPException(
                status_code=500,
                detail="Invalid or missing Groq API key. Check your .env file.",
            )
        raise HTTPException(
            status_code=500,
            detail=f"Analysis failed: {err_msg}",
        )
