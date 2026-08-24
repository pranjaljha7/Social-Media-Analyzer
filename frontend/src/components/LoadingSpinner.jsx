/**
 * LoadingSpinner.jsx
 * Reusable spinner + optional label.
 */

export default function LoadingSpinner({ size = "", label = "" }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
      <div className={`loading-spinner ${size}`} aria-label="Loading" role="status" />
      {label && <span style={{ fontSize: "0.875rem", color: "var(--text-secondary)" }}>{label}</span>}
    </div>
  );
}
