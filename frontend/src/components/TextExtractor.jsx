import React, { useEffect, useState } from "react";
import { extractTextFromPDF } from "../services/pdfService";
import { extractTextFromImage } from "../services/ocrService";

function TextExtractor({ file, onExtracted, phase }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (phase !== "EXTRACTING") return;
    if (!file) return;

    let isMounted = true;

    async function processFile() {
      try {
        let extracted = "";

        if (file.type === "application/pdf") {
          extracted = await extractTextFromPDF(file, (p) => {
            if (isMounted) setProgress(Math.floor(p * 100));
          });
        } else if (file.type.startsWith("image/")) {
          extracted = await extractTextFromImage(file, (m) => {
            if (isMounted && m.status === "recognizing text") {
              setProgress(Math.floor(m.progress * 100));
            }
          });
        }

        if (isMounted) {
          setProgress(100);
          onExtracted(extracted);
        }
      } catch (err) {
        if (isMounted) {
          console.error("Extraction error:", err);
          alert(`Failed to extract text: ${err.message || err}`);
        }
      }
    }

    processFile();

    return () => {
      isMounted = false;
    };
  }, [file, phase, onExtracted]);

  const isExtracting = phase === "EXTRACTING";
  const statusTitle = isExtracting ? "Extracting text..." : "Analyzing content with AI...";
  const statusCopy = isExtracting
    ? "We are converting your uploaded file into readable post content."
    : "Our AI is scoring your content and generating recommendations.";

  return (
    <div className="processor-container">
      <div className="processing-card">
        <div className="processing-header">
          <div className="pulse-dot" />
          <div>
            <span className="mini-label">Processing</span>
            <h3>{statusTitle}</h3>
          </div>
        </div>

        <p>{statusCopy}</p>

        <div className="progress-shell" aria-label="Upload progress">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="progress-meta">
          <span>{progress}% complete</span>
          <span>{isExtracting ? "OCR / PDF scan" : "AI analysis"}</span>
        </div>
      </div>
    </div>
  );
}

export default TextExtractor;
