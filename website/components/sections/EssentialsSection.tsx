"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { closeDialogSmoothly } from "@/lib/dialog";

const items = [
  {
    id: "t9",
    title: "Instant T9 search on the keypad",
    description:
      "Tap the key for each letter once and Aura Phone filters matching contacts right above the number pad. Dial by name or digits without switching screens.",
    src: "/assets/screenshots/dialpad-t9.webp",
    alt: "Aura Phone keypad showing live T9 search match for Priya Deshmukh",
    tint: "tint-ice",
    label: "T9 keypad",
  },
  {
    id: "recents",
    title: "Grouped recents and dual-SIM control",
    description:
      "Consecutive calls fold neatly by day and contact with clear call-type markers. Switch SIM lines inline or save a preferred line per contact.",
    src: "/assets/screenshots/recent.webp",
    alt: "Aura Phone Recents screen showing grouped call history and clean navigation",
    tint: "tint-sage",
    label: "Recents",
  },
  {
    id: "posters",
    title: "Full-screen contact posters",
    description:
      "Pair any contact with a photo or gradient backdrop. Text and call controls automatically adapt contrast so Answer, Decline, and Mute stay legible.",
    src: "/assets/screenshots/poster-incoming.webp",
    alt: "Aura Phone incoming call screen with full-screen contact poster and controls",
    tint: "tint-peach",
    label: "Contact poster",
  },
] as const;

export function EssentialsSection() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<(typeof items)[number]>(items[0]);

  return (
    <section
      id="features"
      className="features-band"
      aria-label="Core features"
    >
      <div className="wrap features-stack">
        {items.map((item, idx) => (
          <article
            key={item.id}
            className={
              idx % 2 === 1 ? "feature-row feature-row-reverse" : "feature-row"
            }
          >
            <div className="feature-copy">
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>

            <button
              type="button"
              className={`feature-stage ${item.tint}`}
              aria-label={`Enlarge ${item.label} screenshot`}
              onClick={() => {
                setActive(item);
                dialogRef.current?.showModal();
              }}
            >
              <span className="feature-phone">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={540}
                  height={1200}
                />
              </span>
            </button>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={active.label}
        className="zoom"
        onCancel={(e) => {
          e.preventDefault();
          void closeDialogSmoothly(dialogRef.current);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            void closeDialogSmoothly(dialogRef.current);
          }
        }}
      >
        <Image src={active.src} width={540} height={1200} alt={active.alt} />
        <div className="zoom-bar">
          <span>{active.label}</span>
          <button
            type="button"
            onClick={() => void closeDialogSmoothly(dialogRef.current)}
          >
            Close
          </button>
        </div>
      </dialog>
    </section>
  );
}
