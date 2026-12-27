import Link from "next/link";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { LINE_RELEASE } from "@/lib/release";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2", weight: "400 700", display: "swap",
});

export const viewport: Viewport = { colorScheme: "light dark" };

const title = "Line | Android dialer with custom themes";
const description = "Customize your keypad, app icon and contact posters. Download Line for Android 10 and up.";
const images = [{ url: "/assets/social.png", width: 1200, height: 630, alt: "Line Android dialer with custom themes" }];

export const metadata: Metadata = {
  metadataBase: new URL(LINE_RELEASE.siteUrl),
  title: { default: title, template: "%s | Line" },
  description,
  alternates: { canonical: "/" },
  icons: { icon: "/assets/favicon.svg", apple: "/assets/apple-touch-icon.png" },
  openGraph: { type: "website", url: "/", siteName: "Line", title, description, images },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.className} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html:
          'try { if(localStorage.getItem("line-mode")==="night") document.documentElement.dataset.mode="night" } catch {}'
        }} />
      </head>
      <body>
        <a href="#main-content" className="skip">Skip to content</a>
        <SiteHeader />
        {children}
        <footer className="wrap foot">
          <Link href="/" className="wordmark">Line</Link>
          <nav aria-label="Footer">
            <Link href="/privacy">Privacy policy</Link>
            <a href={LINE_RELEASE.releasesLatestUrl}>Release notes</a>
            <a href={LINE_RELEASE.noticesUrl}>Notices</a>
            <a href={LINE_RELEASE.repoUrl}>GitHub</a>
          </nav>
        </footer>
      </body>
    </html>
  );
}
