"use client";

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
    <section
      id="download"
      className="surface-band section-block"
      aria-labelledby="download-title"
    >
      <div className="wrap split">
        <div>
          <span className="eyebrow">Download</span>
          <h2 id="download-title">Install Aura Phone.</h2>
          <p className="section-lead">
            Version {release.version} for {release.minAndroid} and up.{" "}
            {release.abi}, {release.apkSizeLabel} from GitHub Releases.
          </p>
          <div className="install-actions">
            <DownloadLink />
            <a href={release.releasesLatestUrl} className="quiet-link">
              Release notes
            </a>
          </div>
        </div>

        <div className="steps">
          <details open>
            <summary>1. Download the APK</summary>
            <p>
              Save {release.apkName} on your phone. If you are on a computer,
              transfer the file to your phone before opening it.
            </p>
          </details>
          <details>
            <summary>2. Open the file</summary>
            <p>
              Open the APK from Downloads. If Android asks, allow your browser
              or file manager to install apps from this source, then tap
              Install.
            </p>
          </details>
          <details>
            <summary>3. Set Aura Phone as your phone app</summary>
            <p>
              Open Aura Phone, set it as your default Phone app, and grant
              Phone, Contacts, and Call Log permissions when prompted.
            </p>
          </details>
          <details>
            <summary>Verify the APK checksum</summary>
            <p>
              Compare the file’s SHA-256 checksum with the value below for build{" "}
              {release.versionCode}. If they differ, skip installation and
              download the file again.
            </p>
            <code className="checksum">{release.apkSha256}</code>
            <button
              type="button"
              className="copy-btn"
              onClick={copy}
              aria-live="polite"
            >
              {status === "copied" ? (
                <>
                  <CheckIcon />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <CopyIcon />
                  <span>Copy checksum</span>
                </>
              )}
            </button>
            {status === "failed" && (
              <p className="copy-alert" role="alert">
                Copy failed. Select the checksum and copy it manually.
              </p>
            )}
          </details>
        </div>
      </div>
    </section>
  );
}
