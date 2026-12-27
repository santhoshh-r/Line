import { ArrowDownIcon } from "@/components/icons/LineSignatureIcons";
import { LINE_RELEASE as release } from "@/lib/release";
import { DownloadLink } from "@/components/DownloadLink";
import { ScreenPreview } from "./ScreenPreview";

export function HeroSection() {
  return (
    <section id="top" className="scene" aria-labelledby="hero-title">
      <div className="wrap intro">
        <div className="pitch">
          <h1 id="hero-title">A more<br />personal dialer.</h1>
          <DownloadLink />
          <div className="spec">{release.minAndroid}+ <span /> v{release.version} <span /> {release.apkSizeLabel}</div>
        </div>
        <ScreenPreview />
        <a className="explore" href="#essentials"><ArrowDownIcon /> Explore features</a>
      </div>
    </section>
  );
}
