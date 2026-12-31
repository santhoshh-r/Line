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
          Aura Phone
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
            GitHub
            <svg width="13" height="13" viewBox="0 0 20 20" aria-hidden="true">
              <path
                d="M4 16L16 4M5 4H16V15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              />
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
            width="17"
            height="17"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            fill="none"
            aria-hidden="true"
          >
            <path
              className="day-only"
              d="M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z"
            />
            <g className="night-only">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
            </g>
          </svg>
        </button>
      </div>
    </header>
  );
}
