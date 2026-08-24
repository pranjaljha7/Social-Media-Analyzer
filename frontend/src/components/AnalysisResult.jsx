import React from "react";

function AnalysisResult({ analysis, onReset }) {
  if (!analysis) return null;

  const score = Number(analysis.engagement_score ?? 0);
  const scoreLabel = score >= 80 ? "Excellent" : score >= 60 ? "Strong" : score >= 40 ? "Promising" : "Needs work";

  return (
    <div className="results-container">
      <div className="results-header">
        <div>
          <span className="eyebrow">Analysis complete</span>
          <h2>Content performance report</h2>
        </div>
        <button type="button" className="secondary-button" onClick={onReset}>
          Analyze another
        </button>
      </div>

      <div className="score-card">
        <div className="score-ring" style={{ "--score": `${score}%` }}>
          <div className="score-ring-inner">
            <span>{score}</span>
            <small>/100</small>
          </div>
        </div>

        <div className="score-copy">
          <span className="tone-badge">{scoreLabel}</span>
          <h3>Engagement score</h3>
          <p>
            <strong>Tone:</strong> {analysis.tone}
          </p>
          <p>
            <strong>Best time to post:</strong> {analysis.best_posting_time}
          </p>
        </div>
      </div>

      <div className="details-grid">
        <div className="card">
          <h4>Strengths</h4>
          <ul>
            {analysis.strengths?.map((str, i) => <li key={i}>{str}</li>)}
          </ul>
        </div>

        <div className="card">
          <h4>Weaknesses</h4>
          <ul>
            {analysis.weaknesses?.map((weak, i) => <li key={i}>{weak}</li>)}
          </ul>
        </div>

        <div className="card">
          <h4>Suggestions</h4>
          <ul>
            {analysis.suggestions?.map((sugg, i) => <li key={i}>{sugg}</li>)}
          </ul>
        </div>

        <div className="card">
          <h4>Hashtags</h4>
          <div className="tag-list">
            {analysis.hashtag_suggestions?.map((tag, i) => (
              <span key={i} className="tag-pill">{tag}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="improved-version">
        <div className="improved-header">
          <h4>Improved version</h4>
          <span className="mini-label">AI rewrite</span>
        </div>
        <blockquote>{analysis.improved_version}</blockquote>
      </div>
    </div>
  );
}

export default AnalysisResult;
