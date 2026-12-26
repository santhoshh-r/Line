import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LINE_RELEASE } from "@/lib/release";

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
  variable: "--font-display-serif",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#100e12",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(LINE_RELEASE.siteUrl),
  title: {
    default: "Line: Native Android Dialer",
    template: "%s | Line",
  },
  description:
    "Line is a native Android dialer with custom contact posters, lock-screen safe call controls, dual-SIM routing, and on-device call screening.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/assets/logo.png", type: "image/png" }],
    apple: [{ url: "/assets/logo.png", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    url: LINE_RELEASE.siteUrl,
    siteName: "Line",
    title: "Line | Android dialer with full-screen contact posters",
    description:
      "A native Android dialer with custom contact posters, fast T9 search, dual-SIM routing, and private on-device screening.",
    images: [
      {
        url: "/assets/social.png",
        width: 1200,
        height: 630,
        alt: "Line active call interface on Android",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Line | Android dialer with full-screen contact posters",
    description:
      "A native Android dialer with custom contact posters and thoughtful calling controls.",
    images: ["/assets/social.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${bodoniModa.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-[100svh] antialiased">
        {children}
      </body>
    </html>
  );
}
