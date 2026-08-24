import React, { useState } from "react";
import FileUploader from "./components/FileUploader";
import TextExtractor from "./components/TextExtractor";
import AnalysisResult from "./components/AnalysisResult";

function App() {
  const [phase, setPhase] = useState("UPLOAD");
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);

  const handleFileUpload = (selectedFile) => {
    setFile(selectedFile);
    setPhase("EXTRACTING");
  };

  const handleTextExtracted = async (text) => {
    setPhase("ANALYZING");
    try {
      const response = await fetch("http://localhost:3001/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error("Failed to analyze text");
      }

      const result = await response.json();
      setAnalysis(result);
      setPhase("RESULTS");
    } catch (err) {
      console.error(err);
      alert("Error analyzing text");
      setPhase("UPLOAD");
    }
  };

  const handleReset = () => {
    setFile(null);
    setAnalysis(null);
    setPhase("UPLOAD");
  };

  const phaseSummary = {
    UPLOAD: "Upload a post",
    EXTRACTING: "Reading content",
    ANALYZING: "Finding insights",
    RESULTS: "Results ready",
  };

  return (
    <div className="page-shell">
      <div className="background-orb orb-one" />
      <div className="background-orb orb-two" />

      <div className="app-shell">
        <header className="topbar">
          <div className="brand">
            <div className="brand-mark">S</div>
            <div>
              <span className="brand-name">SocialPulse</span>
              <small>Content intelligence</small>
            </div>
          </div>

          <div className="status-pill">{phaseSummary[phase]}</div>
        </header>

        <section className="hero-section">
          <div className="hero-copy">
            <span className="eyebrow">AI-powered social optimization</span>
            <h1>Turn vague content into sharper, higher-converting posts.</h1>
            <p>
              Upload a PDF or image to extract post text, assess engagement quality,
              and get recommendations that help your next post perform better.
            </p>

            <div className="hero-stats">
              <div className="stat-box">
                <strong>0–100</strong>
                <span>Engagement score</span>
              </div>
              <div className="stat-box">
                <strong>AI</strong>
                <span>Optimized rewrite</span>
              </div>
              <div className="stat-box">
                <strong>Smart</strong>
                <span>Hashtags & timing</span>
              </div>
            </div>
          </div>

          <div className="hero-panel">
            <div className="mini-card">
              <span className="mini-label">Current focus</span>
              <h3>{phaseSummary[phase]}</h3>
              <ul>
                <li>Extract text automatically</li>
                <li>Review engagement cues</li>
                <li>Generate action-ready ideas</li>
              </ul>
            </div>
          </div>
        </section>

        <main className="workspace">
          {phase === "UPLOAD" && (
            <FileUploader onFileSelected={handleFileUpload} />
          )}

          {(phase === "EXTRACTING" || phase === "ANALYZING") && (
            <TextExtractor file={file} onExtracted={handleTextExtracted} phase={phase} />
          )}

          {phase === "RESULTS" && analysis && (
            <AnalysisResult analysis={analysis} onReset={handleReset} />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
