"use client";

import Image from "next/image";
import { useState } from "react";

const themes = [
  { id: "vice-city", name: "GTA VI", kind: "Default", color: "#eb85b8" },
  {
    id: "oled-gradient",
    name: "OLED – Gradient",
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

  return (
    <section
      id="themes"
      className="surface-band section-block"
      aria-labelledby="themes-title"
    >
      <div className="wrap split split-center">
        <div>
          <span className="eyebrow">Themes</span>
          <h2 id="themes-title">Seven color themes.</h2>
          <p style={{ marginTop: "1.15rem", maxWidth: "42ch" }}>
            Pick a palette for the dialer and splash screen in Settings. GTA VI
            is the default; the other six pair true-black OLED backgrounds with
            restrained accents.
          </p>

          <div
            className="theme-list"
            role="group"
            aria-label="Preview a dialer theme"
          >
            {themes.map((theme) => (
              <button
                key={theme.id}
                type="button"
                className="theme-row"
                aria-pressed={selected.id === theme.id}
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
            ))}
          </div>
        </div>

        <figure className="theme-stage">
          <div className="theme-device">
            <Image
              key={selected.id}
              width={540}
              height={1200}
              src={`/assets/themes/${selected.id}.webp`}
              alt={`Recent calls screen in the ${selected.name} theme`}
            />
          </div>
          <figcaption className="theme-caption" aria-live="polite">
            {selected.name} — {selected.kind}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
