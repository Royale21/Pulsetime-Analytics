"use client";

/**
 * Global error boundary — catches errors thrown in the ROOT layout itself.
 * It replaces the root layout, so it must render its own <html>/<body>
 * and must NOT rely on globals.css / Tailwind leaving the failed layout.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily: "system-ui, sans-serif",
          display: "flex",
          minHeight: "100vh",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "12px",
          padding: "24px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "18px", fontWeight: 600 }}>
          The application failed to load
        </h1>
        <p style={{ color: "#64748b", maxWidth: "420px", fontSize: "14px" }}>
          {error.message}
        </p>
        <button
          type="button"
          onClick={reset}
          style={{
            padding: "8px 16px",
            borderRadius: "6px",
            border: "1px solid #cbd5e1",
            background: "#0f172a",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
