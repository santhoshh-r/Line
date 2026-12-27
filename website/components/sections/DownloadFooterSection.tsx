"use client";

import { useState } from "react";
import { LINE_RELEASE as release } from "@/lib/release";
import { DownloadLink } from "@/components/DownloadLink";
import { CheckIcon, CopyIcon } from "@/components/icons/LineSignatureIcons";

export function DownloadFooterSection() {
  const [status, setStatus] = useState<"ready" | "copied" | "failed">("ready");
  async function copy() {
    try {
      await navigator.clipboard.writeText(release.apkSha256);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }
  return (
    <section id="download" className="band" aria-labelledby="download-title">
      <div className="wrap split block-space">
        <div>
          <h2 id="download-title">Install Line</h2>
          <p>Version {release.version} for {release.minAndroid} and up.<br />{release.abi}, {release.apkSizeLabel} from GitHub.</p>
          <DownloadLink />
          <a href={release.releasesLatestUrl} className="inline-link">Release notes</a>
        </div>
        <div className="steps">
          <details open>
            <summary>1. Download the APK</summary>
            <p>Save {release.apkName} on your phone. On a computer? Transfer the file to your phone before opening it.</p>
          </details>
          <details>
            <summary>2. Open the file</summary>
            <p>Open the APK in Downloads. If Android asks, allow your browser or file manager to install apps from this source, then tap Install.</p>
          </details>
          <details>
            <summary>3. Set Line as your phone app</summary>
            <p>Open Line, choose it as your default Phone app and grant Phone, Contacts and Call Log permissions when prompted.</p>
          </details>
          <details>
            <summary>Verify the APK checksum</summary>
            <p>Compare the file’s SHA-256 checksum with the one below for build {release.versionCode}. If they differ, skip installation and download the file again.</p>
            <code>{release.apkSha256}</code>
            <button onClick={copy} aria-live="polite">
              {status === "copied" ? <><CheckIcon /> Copied</> : <><CopyIcon /> Copy checksum</>}
            </button>
            {status === "failed" && <p role="alert">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="10" cy="10" r="9"/><path d="M10 4v7m0 2v2"/></svg>
              Copy failed. Select the checksum and copy it manually.
            </p>}
          </details>
        </div>
      </div>
    </section>
  );
}
