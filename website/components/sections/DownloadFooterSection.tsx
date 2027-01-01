"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LINE_RELEASE as release } from "@/lib/release";
import { DownloadLink } from "@/components/DownloadLink";
import { CheckIcon, CopyIcon } from "@/components/icons/LineSignatureIcons";

export function DownloadFooterSection() {
  const [status, setStatus] = useState<"ready" | "copied" | "failed">("ready");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function copy() {
    if (timerRef.current) clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(release.apkSha256);
      setStatus("copied");
      timerRef.current = setTimeout(() => setStatus("ready"), 2500);
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section id="download" className="closing-band" aria-labelledby="download-title">
      <div className="wrap">
        <div className="cta-card">
          <div className="cta-card-copy">
            <h2 id="download-title">Ready for a quieter phone app?</h2>
            <p>
              Version {release.version} for {release.minAndroid} and up.{" "}
              {release.abi},{" "}
              <span className="nowrap">{release.apkSizeLabel}</span> from GitHub
              Releases.
            </p>
            <div className="cta-card-actions">
              <DownloadLink />
              <a href={release.releasesLatestUrl} className="quiet-link">
                Release notes
              </a>
            </div>
          </div>

          <div className="cta-peek" aria-hidden="true">
            <span className="cta-peek-phone">
              <Image
                src="/assets/screenshots/poster-calling.webp"
                alt=""
                width={540}
                height={1200}
              />
            </span>
          </div>
        </div>
      </div>

      <div id="faq" className="wrap faq-wrap">
        <h2 className="faq-title">Frequently asked questions</h2>
        <div className="faq-list">
          <details>
            <summary>How do I install the APK?</summary>
            <p>
              Download {release.apkName} on your phone (or transfer it from a
              computer), open it from Downloads, allow installs from that source
              if prompted, and set Aura Phone as your default Phone app.
            </p>
          </details>

          <details>
            <summary>Is my call history or contact list uploaded?</summary>
            <p>
              No. Aura Phone requires no account, contains no analytics or ad
              SDKs, and checks trusted contacts and blocked numbers on your
              device. There is no <code>INTERNET</code> permission in the app.
            </p>
          </details>

          <details>
            <summary>How do I verify the APK checksum?</summary>
            <p>
              Compare the SHA-256 hash of your downloaded file against build{" "}
              {release.versionCode} below. If it differs, download the file
              again before installing.
            </p>
            <code className="checksum">{release.apkSha256}</code>
            <button
              type="button"
              className="copy-btn"
              data-copied={status === "copied"}
              onClick={copy}
              aria-live="polite"
            >
              <span className="copy-icon-stack" aria-hidden="true">
                <CopyIcon className="copy-icon copy-icon-idle" />
                <CheckIcon className="copy-icon copy-icon-done" />
              </span>
              <span key={status === "copied" ? "copied" : "copy"} className="copy-label">
                {status === "copied" ? "Copied" : "Copy checksum"}
              </span>
            </button>
            {status === "failed" && (
              <p className="copy-alert" role="alert">
                Copy failed. Select the checksum and copy it manually.
              </p>
            )}
          </details>

          <details>
            <summary>Does it handle dual SIM and local number formats?</summary>
            <p>
              Yes. You can switch SIM lines directly on the keypad or assign a
              default SIM per contact. Local Indian numbers match across formats
              so 98765 43210 and +91 98765 43210 resolve to the same contact.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
