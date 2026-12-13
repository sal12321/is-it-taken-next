import Link from "next/link";

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1rem",
        background: "#f8fafc",
        color: "#0f172a",
        fontFamily: "system-ui, sans-serif",
        textAlign: "center",
        padding: "1.5rem",
      }}
    >
      <h1 style={{ fontSize: "2rem", margin: 0, textDecoration : "underline" }}>  is-it-taken? </h1>
      <p style={{ color: "#475569", margin: 0 }}>
        Fast username availability checker powered by Redis Bloom Filter.
      </p>
      <Link
        href="/register"
        style={{
          marginTop: "0.5rem",
          padding: "0.65rem 1.25rem",
          background: "#0f172a",
          color: "#ffffff",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: 500,
        }}
      >
        Check &amp; Register →
      </Link>
    </main>
  );
}