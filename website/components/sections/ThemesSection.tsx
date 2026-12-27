"use client";

import Image from "next/image";
import { useState } from "react";

const themes = [
  ["vice-city", "GTA VI", "#eb85b8"],
  ["oled-gradient", "OLED – Gradient", "#ff71b6"],
  ["arctic-glow", "Arctic Glow", "#65cfff"],
  ["cherry-mist", "Cherry Mist", "#ff719b"],
  ["sunset-core", "Sunset Core", "#ff8744"],
  ["violet-haze", "Violet Haze", "#b794ff"],
  ["midnight-shift", "Midnight Shift", "#798eff"],
];

const shapes = [
  ["system-default", "System default"],
  ["circle", "Circle"],
  ["rounded-square", "Rounded square"],
  ["squircle", "Squircle"],
  ["teardrop", "Teardrop"],
  ["hexagon", "Hexagon"],
  ["rounded-hexagon", "Rounded hexagon"],
];

export function ThemesSection() {
  const [theme, setTheme] = useState(themes[0]);
  const [shape, setShape] = useState(shapes[0]);
  const [id, name] = theme;
  const icon = (key: string) => `/assets/themes/${id}-${key}.webp`;

  return (
    <section id="themes" className="band" aria-labelledby="themes-title">
      <div className="wrap split block-space">
        <div>
          <h2 id="themes-title">Seven themes.<br />Seven icon shapes.</h2>
          <p>Try a color on your recent calls, then pick a shape for your home screen. You can change either one in Settings.</p>
          {[
            { label: "Theme", options: themes, value: theme, select: setTheme },
            { label: "Icon shape", options: shapes, value: shape, select: setShape },
          ].map(({ label, options, value, select }) => (
            <fieldset key={label}>
              <legend>{label}<strong>{value[1]}</strong></legend>
              <div className="choices">
                {options.map(option => {
                  const [key, title, color] = option;
                  return (
                    <label key={key} title={title}>
                      <input type="radio" name={label} value={key} aria-label={title}
                        checked={value === option} onChange={() => select(option)} />
                      <span>
                        {color ? <i style={{ background: color }} /> :
                          <Image loading="eager" src={icon(key)} alt="" width={192} height={192} />}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
        <figure className="sample">
          <Image width={540} height={1200} src={`/assets/themes/${id}.webp`}
            alt={`Recent calls in the ${name} theme`} />
          <Image loading="eager" width={192} height={192} src={icon(shape[0])}
            alt={`${name} app icon, ${shape[1]}`} />
        </figure>
      </div>
    </section>
  );
}
