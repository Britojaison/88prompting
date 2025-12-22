"use client";

import ThemeToggle from "../ui/ThemeToggle";

export default function Header() {
  return (
    <header
      style={{
        width: "100%",
        marginBottom: "24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          fontSize: "1.1rem",
          fontWeight: 700,
          letterSpacing: "0.5px",
          background:
            "linear-gradient(135deg, #7c7cff, #38bdf8)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Prompt Enhancer
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          fontSize: "0.85rem",
          opacity: 0.9,
        }}
      >
        <span>AI Prompt Refinement Tool</span>
        <ThemeToggle />
      </div>
    </header>
  );
}
