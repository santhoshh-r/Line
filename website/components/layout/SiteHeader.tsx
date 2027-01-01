"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { LineBrandMark } from "@/components/icons/LineSignatureIcons";
import { LINE_RELEASE } from "@/lib/release";

function switchMode() {
  const root = document.documentElement;
  root.dataset.mode = root.dataset.mode === "night" ? "day" : "night";
  try {
    localStorage.setItem("line-mode", root.dataset.mode);
  } catch {
    /* Session only */
  }
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const home = usePathname() === "/" ? "" : "/";

  return (
    <header
      className="mast"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          event.currentTarget.querySelector<HTMLButtonElement>(".menu")?.focus();
        }
      }}
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setOpen(false);
        }
      }}
    >
      <div className="wrap bar">
        <a
          className="wordmark"
          href={home || "#top"}
          onClick={() => setOpen(false)}
          aria-label="Aura Phone home"
        >
          <LineBrandMark className="mark" />
          <span>Aura Phone</span>
        </a>

        <button
          className="menu"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          id="navigation"
          aria-label="Main"
          data-open={open}
          onClick={() => setOpen(false)}
        >
          <a href={home + "#why"}>Why Aura Phone</a>
          <a href={home + "#essentials"}>Features</a>
          <a href={home + "#themes"}>Themes</a>
          <a href={home + "#privacy"}>Privacy</a>
          <a href={home + "#download"}>Install</a>
          <a href={LINE_RELEASE.repoUrl}>
            <span>GitHub</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6.5 17.5L17.5 6.5M8.5 6.5H17.5V15.5" />
            </svg>
          </a>
        </nav>

        <button
          className="icon-btn"
          onClick={() => {
            setOpen(false);
            switchMode();
          }}
        >
          <span className="day-only sr-only">Switch to dark mode</span>
          <span className="night-only sr-only">Switch to light mode</span>
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            aria-hidden="true"
          >
            {/* Shift crescent up-right so visual ink centroid sits at (12, 12) */}
            <path
              className="day-only"
              d="M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z"
              transform="translate(1 -0.9)"
            />
            <g className="night-only">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2.9v2.2m0 13.8v2.2M2.9 12h2.2m13.8 0h2.2M5.56 5.56l1.56 1.56m9.76 9.76 1.56 1.56M5.56 18.44l1.56-1.56m9.76-9.76 1.56-1.56" />
            </g>
          </svg>
        </button>
      </div>
    </header>
  );
}
