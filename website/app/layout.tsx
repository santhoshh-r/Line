import Link from "next/link";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { LINE_RELEASE } from "@/lib/release";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { LineBrandMark } from "@/components/icons/LineSignatureIcons";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = { colorScheme: "light dark" };

const title = "Aura Phone — A quieter Android dialer";
const description =
  "A clean, privacy-first Android dialer with custom themes, contact posters, dual-SIM routing, and instant T9 search. Aura Phone for Android 10 and up.";
const images = [
  {
    url: "/assets/social.png",
    width: 1200,
    height: 630,
    alt: "Aura Phone — A quieter Android dialer",
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(LINE_RELEASE.siteUrl),
  title: { default: title, template: "%s — Aura Phone" },
  description,
  alternates: { canonical: "/" },
  icons: { icon: "/assets/favicon.svg", apple: "/assets/apple-touch-icon.png" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Aura Phone",
    title,
    description,
    images,
  },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={manrope.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try { if(localStorage.getItem("line-mode")==="night") document.documentElement.dataset.mode="night" } catch {}',
          }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <footer className="site-footer">
          <div className="wrap foot-grid">
            <div className="foot-brand-col">
              <Link href="/" className="wordmark">
                <LineBrandMark className="mark" />
                <span>Aura Phone</span>
              </Link>
              <p className="foot-tagline">
                Quiet, private calling for Android. v{LINE_RELEASE.version}.
              </p>
            </div>

            <div className="foot-cols">
              <nav aria-label="Navigation">
                <h3>Navigation</h3>
                <Link href="/#features">Features</Link>
                <Link href="/#themes">Themes</Link>
                <Link href="/#faq">FAQ</Link>
                <Link href="/privacy">Privacy</Link>
              </nav>
              <nav aria-label="Project">
                <h3>Project</h3>
                <a href={LINE_RELEASE.releasesLatestUrl}>Release notes</a>
                <a href={LINE_RELEASE.noticesUrl}>Third-party notices</a>
                <a href={LINE_RELEASE.repoUrl}>GitHub</a>
              </nav>
            </div>
          </div>

          <div className="foot-watermark" aria-hidden="true">
            <span>AURA PHONE</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
