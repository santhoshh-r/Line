import { DownloadIcon } from "@/components/icons/LineSignatureIcons";
import { LINE_RELEASE as release } from "@/lib/release";
import { ScreenPreview } from "./ScreenPreview";

function Signal() {
  return (
    <svg className="signal" viewBox="0 0 1440 840" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="signal" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#eb85b8" stopOpacity=".6" />
          <stop offset=".22" stopColor="#eb85b8" stopOpacity=".24" />
          <stop offset=".36" stopColor="#eb85b8" stopOpacity=".33" />
          <stop offset=".54" stopColor="#ff928e" />
          <stop offset=".72" stopColor="#ffd29c" />
          <stop offset=".9" stopColor="#ff9a98" />
          <stop offset="1" stopColor="#eb85b8" />
        </linearGradient>
      </defs>
      <g stroke="url(#signal)" strokeWidth=".95">
        {Array.from({length: 60}, (_, i) => {
          const t = i / 59;
          return <path key={i} d={`M-10 ${670+160*t}
            C330 ${890-245*t} 550 ${920+60*t} 791 ${420+210*t}
            S1140 ${190+640*t} 1450 ${535-330*t}`} />;
        })}
      </g>
    </svg>
  );
}

export function HeroSection() {
  return (
    <section id="top" aria-labelledby="hero-title">
      <Signal />
      <div className="wrap intro">
        <div className="pitch">
          <h1 id="hero-title">Your contacts,<br />full screen.</h1>
          <p>Give each caller their own photo. Line pairs custom contact posters with seven themes and T9 search on Android.</p>
          <a className="download btn-tactile" href={release.apkDownloadUrl}>
            <DownloadIcon className="size-5" /> Download for Android
          </a>
          <small>v{release.version} <span>·</span> {release.apkSizeLabel} <span>·</span> {release.minAndroid}+</small>
        </div>
        <ScreenPreview />
      </div>
    </section>
  );
}
