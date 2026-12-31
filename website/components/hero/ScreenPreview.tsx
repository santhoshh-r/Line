"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const screens = [
  ["dialpad", "Keypad", "Aura Phone Android dialer keypad with T9 search"],
  ["recent", "Recents", "Recent calls grouped by contact and day"],
  [
    "poster-incoming",
    "Incoming",
    "Full-screen incoming contact poster with reminder and message shortcuts",
  ],
  [
    "poster-calling",
    "Active call",
    "Full-screen contact poster with speaker, mute and keypad controls",
  ],
  [
    "contacts",
    "Contacts",
    "Favorite contacts above the alphabetical index",
  ],
] as const;

export function ScreenPreview() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [src, label, alt] = screens[index];

  return (
    <figure className="preview" aria-label="Aura Phone screen previews">
      <div className="handset">
        <button
          className="handset-btn"
          aria-label={`Enlarge ${label} screenshot`}
          onClick={() => dialog.current?.showModal()}
        >
          <Image
            key={src}
            priority
            src={`/assets/screenshots/${src}.webp`}
            width={540}
            height={1200}
            alt={alt}
          />
        </button>
      </div>

      <dialog
        ref={dialog}
        aria-label={label}
        className="zoom"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <Image
          src={`/assets/screenshots/${src}.webp`}
          width={540}
          height={1200}
          alt={alt}
        />
        <div className="zoom-bar">
          <span>{label}</span>
          <button onClick={() => dialog.current?.close()}>Close</button>
        </div>
      </dialog>

      <div className="screen-tabs" role="group" aria-label="Choose a screen">
        {screens.map(([key, name], i) => (
          <button
            key={key}
            className="screen-tab"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {name}
          </button>
        ))}
      </div>
    </figure>
  );
}
