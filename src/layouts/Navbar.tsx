"use client";

import { profile } from "../data/profile";
import ThemeToggle from "../components/ui/ThemeToggle";

export default function Navbar() {
  const linkStyle = {
    color: "var(--foreground)",
  };

  return (
    <header
      className="
        sticky
        top-0
        z-50
        border-b
        border-[var(--card-border)]
        bg-[var(--background)]/95
        backdrop-blur-lg
        transition-all
        duration-300
      "
    >

      {/* =====================================================
          NAVBAR CONTENT
          4% LEFT + 92% CONTENT + 4% RIGHT
      ===================================================== */}

      <div
        style={{
          width: "92vw",
          marginLeft: "4vw",
        }}
        className="
          flex
          items-center
          justify-between
          py-5
        "
      >

        {/* =====================================================
            LEFT — NAME
        ===================================================== */}

        <h2
          className="
            text-base
            font-bold
            tracking-wide
            text-[var(--foreground)]
            transition-colors
            duration-300
          "
        >
          {profile.name}
        </h2>


        {/* =====================================================
            RIGHT — NAVIGATION + THEME
        ===================================================== */}

        <div
          className="
            flex
            items-center
            gap-8
          "
        >

          {/* =================================================
              NAVIGATION
          ================================================= */}

          <nav
            className="
              hidden
              items-center
              gap-8
              md:flex
            "
          >

            <a
              href="#about"
              style={linkStyle}
              className="
                text-sm
                font-medium
                transition-colors
                duration-300
                hover:text-[var(--primary)]
              "
            >
              About
            </a>

            <a
              href="#projects"
              style={linkStyle}
              className="
                text-sm
                font-medium
                transition-colors
                duration-300
                hover:text-[var(--primary)]
              "
            >
              Projects
            </a>

            <a
              href="#skills"
              style={linkStyle}
              className="
                text-sm
                font-medium
                transition-colors
                duration-300
                hover:text-[var(--primary)]
              "
            >
              Skills
            </a>

            <a
              href="#contact"
              style={linkStyle}
              className="
                text-sm
                font-medium
                transition-colors
                duration-300
                hover:text-[var(--primary)]
              "
            >
              Contact
            </a>

          </nav>


          {/* =================================================
              THEME SWITCH
          ================================================= */}

          <ThemeToggle />

        </div>

      </div>

    </header>
  );
}