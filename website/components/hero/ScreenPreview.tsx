"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const screens = [
  ["poster-calling", "Active call", "Aarav Sharma’s contact poster with speaker, mute and keypad controls"],
  ["poster-incoming", "Incoming call", "Aarav Sharma’s incoming call with reminder and message shortcuts"],
  ["incoming", "No poster", "Ananya Iyer’s initials appear when no contact poster is set"],
  ["dialpad-t9", "Keypad", "Typing 774 matches Priya Deshmukh"],
  ["recent", "Recents", "Recent calls grouped by contact and day"],
  ["contacts", "Contacts", "Favorite contacts above the alphabetical index"],
];

export function ScreenPreview() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [src, label, alt] = screens[index];
  function arrow(step: number) {
    return (
      <button aria-label={step < 0 ? "Previous screen" : "Next screen"}
        onClick={() => setIndex(i => (i + step + screens.length) % screens.length)}>
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
          <path transform={step < 0 ? "rotate(180 12 12)" : undefined}
            d="M3 12H21M14 5L21 12L14 19" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
    );
  }
  return (
    <figure className="preview" aria-label="Line screen previews">
      <div className="handset">
        <button aria-label={`Enlarge ${label} screenshot`} onClick={() => dialog.current?.showModal()}>
          <Image key={src} priority src={`/assets/screenshots/${src}.webp`} width={540} height={1200} alt={alt} />
        </button>
      </div>
      <dialog ref={dialog} aria-label={label} className="zoom" onClick={e => {
        if (e.target === e.currentTarget) dialog.current?.close();
      }}>
        <Image src={`/assets/screenshots/${src}.webp`} width={540} height={1200} alt={alt} />
        <button onClick={() => dialog.current?.close()}>Close</button>
      </dialog>
      <figcaption>
        {arrow(-1)}
        <span aria-live="polite">{label}</span>
        {arrow(1)}
      </figcaption>
    </figure>
  );
}
