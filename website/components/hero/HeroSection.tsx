import { LINE_RELEASE as release } from "@/lib/release";
import { DownloadLink } from "@/components/DownloadLink";
import { ScreenPreview } from "./ScreenPreview";

export function HeroSection() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title">
            Calling,
            <br />
            without the noise.
          </h1>
          <p className="hero-lead">
            A calm, native Android dialer built for speed and privacy. No ads,
            no accounts, no cloud caller-ID uploads.
          </p>
          <div className="hero-actions">
            <DownloadLink />
            <a className="quiet-link" href="#why">
              Why Aura Phone?
            </a>
          </div>
          <div className="hero-meta" aria-label="Release details">
            <span>v{release.version}</span>
            <span className="dot" aria-hidden="true" />
            <span>{release.minAndroid}+</span>
            <span className="dot" aria-hidden="true" />
            <span>{release.apkSizeLabel}</span>
            <span className="dot" aria-hidden="true" />
            <span>{release.abi}</span>
          </div>
        </div>
        <ScreenPreview />
      </div>
    </section>
  );
}
