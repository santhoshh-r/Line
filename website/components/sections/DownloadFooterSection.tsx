"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  LineBrandMark,
} from "@/components/icons/LineSignatureIcons";
import { LINE_RELEASE } from "@/lib/release";

const INSTALL_STEPS = [
  {
    num: "1",
    title: "Download the signed APK",
    detail: `Save ${LINE_RELEASE.apkName} from GitHub Releases and verify its SHA-256 checksum if desired.`,
  },
  {
    num: "2",
    title: "Approve Android installation",
    detail:
      "Open the file from your browser or file manager and allow installs from that source when prompted.",
  },
  {
    num: "3",
    title: "Set Line as default Phone app",
    detail:
      "Confirm Android's Phone role prompt and grant Contacts, Call Log, and Phone permissions.",
  },
];

export function DownloadFooterSection() {
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [nonAndroidHint, setNonAndroidHint] = useState(false);

  useEffect(() => {
    if (typeof navigator !== "undefined") {
      setNonAndroidHint(!/android/i.test(navigator.userAgent));
    }
  }, []);

  const copyChecksum = async () => {
    setFailed(false);
    try {
      await navigator.clipboard.writeText(LINE_RELEASE.apkSha256);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
      setFailed(true);
    }
  };

  return (
    <footer className="border-t border-white/10">
      <section
        id="download"
        aria-labelledby="download-heading"
        className="mx-auto max-w-6xl px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-28"
      >
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2
              id="download-heading"
              className="tabular-nums text-balance text-[clamp(1.875rem,3.2vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-(--line-ivory)"
            >
              Download Line v{LINE_RELEASE.version}
            </h2>
            <p className="mt-4 max-w-[44ch] text-pretty text-base text-(--line-muted)">
              Signed universal APK for {LINE_RELEASE.minAndroid} (API {LINE_RELEASE.minApi}) and newer, distributed via GitHub Releases.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={LINE_RELEASE.apkDownloadUrl}
                className="btn-tactile inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#FFD29C] px-7 text-base font-semibold text-[#141019] hover:bg-[#FFD29C]"
              >
                <DownloadIcon className="h-[18px] w-[18px]" />
                <span>Download for Android</span>
              </a>

              <a
                href={LINE_RELEASE.releasesLatestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet inline-flex min-h-11 items-center text-sm font-medium text-(--line-muted) underline decoration-white/25 underline-offset-4 hover:text-(--line-ivory) hover:decoration-[#FFD29C]"
              >
                Release notes
              </a>
            </div>

            {nonAndroidHint && (
              <p className="mt-4 max-w-[48ch] text-sm text-(--line-muted)">
                On a computer? Transfer the APK to your Android phone to install it.
              </p>
            )}

            <dl className="tabular-nums mt-9 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/[0.09] pt-6 text-sm">
              <div>
                <dt className="text-(--line-muted)">Build</dt>
                <dd className="mt-0.5 font-medium text-(--line-ivory)">
                  {LINE_RELEASE.version} ({LINE_RELEASE.versionCode})
                </dd>
              </div>
              <div>
                <dt className="text-(--line-muted)">Size</dt>
                <dd className="mt-0.5 font-medium text-(--line-ivory)">
                  {LINE_RELEASE.apkSizeLabel}
                </dd>
              </div>
              <div>
                <dt className="text-(--line-muted)">Package</dt>
                <dd className="mt-0.5 font-medium text-(--line-ivory)">
                  {LINE_RELEASE.abi}
                </dd>
              </div>
            </dl>

            <div className="mt-6 max-w-xl border-t border-white/[0.09] pt-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-(--line-muted)">
                  SHA-256 checksum
                </span>
                <button
                  type="button"
                  onClick={copyChecksum}
                  className="btn-tactile inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#1C1622] px-3.5 text-sm font-medium text-(--line-ivory) ring-1 ring-white/12 hover:ring-[#FFD29C]/45"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="h-3.5 w-3.5 text-[#79CBB4]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-3.5 w-3.5 text-(--line-muted)" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="checksum mt-2 break-all text-sm text-(--line-muted) select-all">
                {LINE_RELEASE.apkSha256}
              </p>
              {failed && <p role="alert" className="flex items-center gap-2 text-sm">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="10" cy="10" r="9"/><path d="M10 4v7m0 2v2"/></svg>
                Copy failed. Select the checksum and copy it manually.
              </p>}
              <span className="sr-only" aria-live="polite">
                {copied ? "SHA-256 checksum copied to clipboard." : ""}
              </span>
            </div>
          </div>

          <ol className="divide-y divide-white/[0.09] border-t border-white/[0.09] lg:border-t-0">
            {INSTALL_STEPS.map((step) => (
              <li
                key={step.num}
                className="grid grid-cols-[1.5rem_1fr] gap-4 py-6 first:pt-6 lg:first:pt-1"
              >
                <span className="tabular-nums text-base font-semibold text-[#FFD29C]">
                  {step.num}.
                </span>
                <div>
                  <h3 className="text-base font-semibold text-(--line-ivory)">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-(--line-muted)">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="mx-auto max-w-6xl border-t border-white/[0.09] px-5 py-8 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <LineBrandMark className="h-6 w-6 rounded-md" />
            <span className="text-sm font-semibold text-(--line-ivory)">Line</span>
            <span className="text-sm text-(--line-muted)">Native Android Dialer</span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-(--line-muted)"
          >
            <Link
              href="/privacy"
              className="link-quiet inline-flex min-h-11 items-center hover:text-(--line-ivory)"
            >
              Privacy
            </Link>
            <a
              href={LINE_RELEASE.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-quiet inline-flex min-h-11 items-center hover:text-(--line-ivory)"
            >
              GitHub
            </a>
            <a
              href={LINE_RELEASE.releasesLatestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-quiet inline-flex min-h-11 items-center hover:text-(--line-ivory)"
            >
              Release notes
            </a>
            <a
              href={LINE_RELEASE.noticesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-quiet inline-flex min-h-11 items-center hover:text-(--line-ivory)"
            >
              Notices
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
