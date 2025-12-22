"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const saved = localStorage.getItem("theme") as
      | "dark"
      | "light"
      | null;

    const initialTheme = saved ?? "dark";
    setTheme(initialTheme);
    document.documentElement.setAttribute(
      "data-theme",
      initialTheme
    );
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
    document.documentElement.setAttribute(
      "data-theme",
      nextTheme
    );
  };

  return (
    <button
      onClick={toggleTheme}
      style={{
        border: "1px solid var(--border-subtle)",
        background: "var(--bg-card)",
        color: "var(--text-primary)",
        padding: "8px 14px",
        borderRadius: "10px",
        fontSize: "0.85rem",
        cursor: "pointer",
      }}
    >
      {theme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}
