"use client";

import { useState, useEffect } from "react";
import { Palette, Sun, Moon } from "lucide-react";

export default function Navbar() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [open, setOpen] = useState(false);

  // Apply theme
  useEffect(() => {
    if (theme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  }, [theme]);

  return (
    <div
      className="h-14 flex items-center justify-between px-6 shadow-sm"
      style={{
        backgroundColor: "var(--card)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      {/* LEFT */}
      <h1
        className="text-lg font-semibold"
        style={{ color: "var(--text)" }}
      >
        🚀 CodeMap Lite
      </h1>

      {/* RIGHT */}
      <div className="flex items-center gap-4 relative">

        <span style={{ color: "var(--text)" }} className="text-sm opacity-70">
          Code → Diagram Generator
        </span>

        {/* 🎨 Theme Button */}
        <button
          onClick={() => setOpen(!open)}
          className="w-9 h-9 flex items-center justify-center rounded-full transition shadow"
          style={{
            backgroundColor: "var(--bg)",
            border: "1px solid var(--border)",
          }}
        >
          <Palette size={18} style={{ color: "var(--text)" }} />
        </button>

        {/* 🪟 Popup */}
        {open && (
          <div
            className="absolute right-0 top-12 rounded-lg shadow-lg p-2 w-36 z-50"
            style={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--border)",
            }}
          >
            {/* Dark */}
            <button
              onClick={() => {
                setTheme("dark");
                setOpen(false);
              }}
              className="flex items-center gap-2 w-full px-3 py-2 rounded-md text-sm transition"
              style={{ color: "var(--text)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "var(--border)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "transparent")
              }
            >
              <Moon size={16} />
              Dark
            </button>

            {/* Light */}
            <button
              onClick={() => {
                setTheme("light");
                setOpen(false);
              }}
              className="flex items-center gap-2 w-full px-3 py-2 rounded-md text-sm transition"
              style={{ color: "var(--text)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "var(--border)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "transparent")
              }
            >
              <Sun size={16} />
              Light
            </button>
          </div>
        )}

      </div>
    </div>
  );
}