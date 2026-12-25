"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#F5F1E8", color: "#1E1E1E", fontFamily: "Arial, sans-serif" }}>
        <main style={{ display: "grid", minHeight: "100vh", placeItems: "center", padding: "24px" }}>
          <section style={{ maxWidth: "560px", border: "1px solid #B8B8B0", borderRadius: "12px", background: "#fff", padding: "32px" }}>
            <p style={{ color: "#707064", fontSize: "12px", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase" }}>
              Inspire Me Coaching Community
            </p>
            <h1 style={{ fontFamily: "Georgia, serif", fontSize: "32px", fontWeight: 400 }}>
              Something went wrong.
            </h1>
            <p style={{ color: "#707064", lineHeight: 1.6 }}>
              Please try again. If the issue continues, contact the site administrator.
            </p>
            <button
              type="button"
              onClick={reset}
              style={{ border: 0, borderRadius: "6px", background: "#A3A380", color: "#1E1E1E", cursor: "pointer", fontWeight: 700, padding: "12px 16px" }}
            >
              Try again
            </button>
          </section>
        </main>
      </body>
    </html>
  );
}
