import Link from "next/link";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { LINE_RELEASE } from "@/lib/release";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-manrope",
  display: "swap",
});

const bodoniModa = localFont({
  src: "./fonts/bodoni-moda-latin.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-serif",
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
    <html
      lang="en"
      className={`${manrope.variable} ${bodoniModa.variable}`}
      suppressHydrationWarning
    >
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
          <div className="wrap foot-inner">
            <div className="foot-brand">
              <Link href="/" className="wordmark">
                Aura Phone
              </Link>
              <span className="foot-version">v{LINE_RELEASE.version}</span>
            </div>
            <nav aria-label="Footer">
              <Link href="/privacy">Privacy policy</Link>
              <a href={LINE_RELEASE.releasesLatestUrl}>Release notes</a>
              <a href={LINE_RELEASE.noticesUrl}>Notices</a>
              <a href={LINE_RELEASE.repoUrl}>GitHub</a>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
