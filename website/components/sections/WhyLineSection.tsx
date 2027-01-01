import Image from "next/image";
import { DownloadLink } from "@/components/DownloadLink";
import { LINE_RELEASE as release } from "@/lib/release";

export function WhyLineSection() {
  return (
    <section id="why" className="obsidian-band" aria-labelledby="why-title">
      <div className="wrap manifesto-grid">
        <div className="manifesto-left">
          <h2 id="why-title" className="manifesto-statement">
            We keep calling fast, focused, and completely on your device so you
            never deal with ads, upsells, or cloud caller-ID uploads.
          </h2>
        </div>

        <div className="manifesto-right">
          <div className="manifesto-tile" aria-hidden="true">
            <div className="tile-icons">
              <Image
                src="/assets/themes/oled-gradient-squircle.webp"
                alt=""
                width={76}
                height={76}
              />
              <Image
                src="/assets/themes/midnight-shift-rounded-square.webp"
                alt=""
                width={76}
                height={76}
              />
            </div>
          </div>

          <div className="manifesto-proof">
            <p className="manifesto-meta">
              <span className="nowrap">{release.apkSizeLabel}</span>{" "}
              {release.abi} for {release.minAndroid} and up. Built with Kotlin
              and Jetpack Compose on Android Telecom, with no account required
              and no internet permission.
            </p>
            <DownloadLink label="Download APK" variant="light" />
          </div>
        </div>
      </div>
    </section>
  );
}
