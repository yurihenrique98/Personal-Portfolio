"use client";

import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  const isLight = theme === "light";

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="
        relative
        flex
        h-12
        w-27
        items-center
        rounded-full
        bg-slate-200
        p-1
        shadow-sm
        transition-all
        duration-300
        hover:shadow-lg
      "
    >

      {/* =====================================================
          SLIDING BACKGROUND
      ===================================================== */}

      <div
        className={`
          absolute
          left-1
          h-11
          w-11
          rounded-full
          bg-blue-600
          shadow-md
          transition-transform
          duration-300
          ease-in-out

          ${
            isLight
              ? "translate-x-0"
              : "translate-x-14"
          }
        `}
      />


      {/* =====================================================
          SUN
      ===================================================== */}

      <div
        className="
          relative
          z-10
          flex
          h-full
          w-1/2
          items-center
          justify-center
        "
      >

        <Sun
          size={25}
          strokeWidth={2}
          className={`
            transition-colors
            duration-300

            ${
              isLight
                ? "text-white"
                : "text-slate-500"
            }
          `}
        />

      </div>


      {/* =====================================================
          MOON
      ===================================================== */}

      <div
        className="
          relative
          z-10
          flex
          h-full
          w-1/2
          items-center
          justify-center
        "
      >

        <Moon
          size={25}
          strokeWidth={2}
          className={`
            transition-colors
            duration-300

            ${
              isLight
                ? "text-slate-500"
                : "text-white"
            }
          `}
        />

      </div>

    </button>
  );
}