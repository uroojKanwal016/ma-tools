"use client";

import { useTheme } from "@/app/context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      style={{
        padding: "10px 14px",
        borderRadius: "999px",
        border: "1px solid rgba(255,255,255,.15)",
        background: "transparent",
        color: "inherit",
        cursor: "pointer",
        fontWeight: "600",
      }}
    >
      {theme === "light" ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}