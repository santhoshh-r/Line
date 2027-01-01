"use client";

import Image from "next/image";
import { useRef } from "react";
import { DownloadLink } from "@/components/DownloadLink";
import { closeDialogSmoothly } from "@/lib/dialog";

export function HeroSection() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-head hero-enter">
        <h1 id="hero-title">
          Calling,
          <br />
          without the noise.
        </h1>
        <p className="hero-lead">
          A fast, private Android dialer built for dual-SIM calls, live T9
          search, and full-screen contact posters.
        </p>
        <div className="hero-actions">
          <DownloadLink />
          <a className="action-subtle" href="#themes">
            Preview themes
          </a>
        </div>
      </div>

      <div className="wrap hero-stage-wrap hero-enter hero-enter-stage">
        <div className="hero-stage">
          <div className="hero-artifacts hero-artifacts-left" aria-hidden="true">
            <div className="hero-icon hero-icon-lg">
              <Image
                src="/assets/themes/vice-city-squircle.webp"
                alt=""
                width={116}
                height={116}
                priority
              />
            </div>
            <div className="hero-icon hero-icon-sm">
              <Image
                src="/assets/themes/sunset-core-hexagon.webp"
                alt=""
                width={84}
                height={84}
                priority
              />
            </div>
          </div>

          <button
            type="button"
            className="hero-phone"
            aria-label="Enlarge Aura Phone keypad screenshot"
            onClick={() => dialogRef.current?.showModal()}
          >
            <span className="phone-shell">
              <Image
                src="/assets/screenshots/dialpad.webp"
                alt="Aura Phone Android dialer keypad"
                width={540}
                height={1200}
                priority
              />
            </span>
          </button>

          <div className="hero-artifacts hero-artifacts-right" aria-hidden="true">
            <div className="hero-icon hero-icon-md">
              <Image
                src="/assets/themes/arctic-glow-circle.webp"
                alt=""
                width={96}
                height={96}
                priority
              />
            </div>
            <div className="hero-icon hero-icon-md-alt">
              <Image
                src="/assets/themes/cherry-mist-teardrop.webp"
                alt=""
                width={88}
                height={88}
                priority
              />
            </div>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Keypad preview"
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
        <Image
          src="/assets/screenshots/dialpad.webp"
          width={540}
          height={1200}
          alt="Aura Phone Android dialer keypad"
        />
        <div className="zoom-bar">
          <span>Keypad</span>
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
