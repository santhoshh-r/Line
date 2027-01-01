"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const themes = [
  { id: "vice-city", name: "Twilight", kind: "Default", color: "#eb85b8" },
  {
    id: "oled-gradient",
    name: "OLED Gradient",
    kind: "True black",
    color: "#ff71b6",
  },
  {
    id: "arctic-glow",
    name: "Arctic Glow",
    kind: "True black",
    color: "#65cfff",
  },
  {
    id: "cherry-mist",
    name: "Cherry Mist",
    kind: "True black",
    color: "#ff719b",
  },
  {
    id: "sunset-core",
    name: "Sunset Core",
    kind: "True black",
    color: "#ff8744",
  },
  {
    id: "violet-haze",
    name: "Violet Haze",
    kind: "True black",
    color: "#b794ff",
  },
  {
    id: "midnight-shift",
    name: "Midnight Shift",
    kind: "True black",
    color: "#798eff",
  },
] as const;

export function ThemesSection() {
  const [selected, setSelected] = useState<(typeof themes)[number]>(themes[0]);
  const listRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const syncRing = () => {
      const idx = themes.findIndex((t) => t.id === selected.id);
      const list = listRef.current;
      const dot = btnRefs.current[idx]?.querySelector<HTMLElement>(".theme-swatch");
      const ring = ringRef.current;
      if (!list || !dot || !ring) return;
      const y =
        dot.getBoundingClientRect().top -
        list.getBoundingClientRect().top +
        (dot.offsetHeight - 19) / 2;
      ring.style.transform = `translate3d(0, ${y}px, 0)`;
    };
    syncRing();
    window.addEventListener("resize", syncRing);
    return () => window.removeEventListener("resize", syncRing);
  }, [selected.id]);

  return (
    <section id="themes" className="themes-band" aria-labelledby="themes-title">
      <div className="wrap themes-grid">
        <div className="themes-copy">
          <h2 id="themes-title">Seven themes, one dialer.</h2>
          <p className="themes-lead">
            Choose a palette in Settings for the dialer, splash screen, and
            launcher icon. Twilight is default; the other six pair true-black
            OLED backgrounds with restrained accents.
          </p>

          <div
            ref={listRef}
            className="theme-list"
            role="radiogroup"
            aria-label="Preview a dialer theme"
          >
            <span
              ref={ringRef}
              className="theme-active-ring"
              style={{ transform: "translate3d(0, 14.5px, 0)" }}
              aria-hidden="true"
            />
            {themes.map((theme, idx) => {
              const active = selected.id === theme.id;
              return (
                <button
                  key={theme.id}
                  ref={(el) => {
                    btnRefs.current[idx] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  className="theme-row"
                  onClick={() => setSelected(theme)}
                >
                  <span
                    className="theme-swatch"
                    style={{ background: theme.color }}
                    aria-hidden="true"
                  />
                  <span className="theme-name">{theme.name}</span>
                  <span className="theme-kind">{theme.kind}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="theme-stage">
          <div className="theme-phone">
            {themes.map((theme) => {
              const active = selected.id === theme.id;
              return (
                <Image
                  key={theme.id}
                  width={540}
                  height={1200}
                  src={`/assets/themes/${theme.id}.webp`}
                  alt={`Recent calls screen in the ${theme.name} theme`}
                  aria-hidden={!active}
                  className={
                    active ? "theme-img theme-img-active" : "theme-img"
                  }
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
