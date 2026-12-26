"use client";

import Link from "next/link";
import { useState } from "react";
import { LineBrandMark } from "@/components/icons/LineSignatureIcons";
import { LINE_RELEASE } from "@/lib/release";

export function SiteHeader({ isSubpage = false }: { isSubpage?: boolean }) {
  const [open, setOpen] = useState(false);
  const home = isSubpage ? "/" : "";
  return (
    <header className="mast" onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        event.currentTarget.querySelector("button")?.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="wrap">
        <Link className="brand" href={home || "#top"} aria-label="Line home">
          <LineBrandMark className="size-12" />Line
        </Link>
        <button className="menu" aria-expanded={open} aria-controls="navigation"
          onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path d={open ? "M4 4L16 16M16 4L4 16" : "M2 7H18M2 13H18"} stroke="currentColor" strokeWidth="1.6"/>
          </svg>
        </button>
        <nav id="navigation" aria-label="Main" data-open={open} onClick={() => setOpen(false)}>
          <a href={home + "#essentials"}>Features</a>
          <a href={home + "#themes"}>Themes</a>
          <a href={home + "#privacy"}>Privacy</a>
          <a href={home + "#download"}>Installation</a>
        </nav>
        <a className="source" href={LINE_RELEASE.repoUrl}>
          GitHub
          <svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 16L16 4M5 4H16V15" fill="none" stroke="currentColor" strokeWidth="1.7"/>
          </svg>
        </a>
      </div>
    </header>
  );
}
