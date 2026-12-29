import Link from "next/link";
import type { Metadata } from "next";
import { LINE_RELEASE } from "@/lib/release";

const title = "Privacy and permissions";
const description =
  "How Line uses Android permissions, screens calls on your phone and checks GitHub for updates.";
const images = ["/assets/social.png"];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { type: "website", title, description, url: "/privacy", images },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function PrivacyPage() {
  return (
    <main id="main-content">
      <div className="page-header">
        <div className="wrap">
          <span className="eyebrow">Privacy</span>
          <h1>Privacy and permissions</h1>
          <p>
            How Line handles your contacts, call history, local screening rules,
            and update checks.
          </p>
        </div>
      </div>

      <article className="wrap policy">
        <section className="split">
          <h2>On your phone</h2>
          <div className="prose">
            <p>
              You can use Line without creating an account. Line has no
              third-party analytics.
            </p>
            <p>
              <strong>Contacts and call history.</strong> Once you grant
              permission, Line reads names and recent calls from Android’s
              contacts and call log. These records stay on your device.
            </p>
            <p>
              <strong>Personal settings.</strong> Line stores contact posters,
              preferences, reminders, and blocklists locally. Where supported,
              blocked numbers sync with Android’s system blocklist.
            </p>
            <p>
              <strong>Call screening.</strong> Line checks trusted contacts,
              blocked numbers, and your rules on the device. By default, it does
              not send numbers to external spam services.
            </p>
          </div>
        </section>

        <section className="split">
          <h2>Update checks</h2>
          <div className="prose">
            <p>
              When you check for updates in Settings, Line asks GitHub for the
              latest release over HTTPS. This request excludes contacts and call
              logs.
            </p>
            <p>
              Before installing an update, Line verifies the APK’s SHA-256
              checksum and package signature.
            </p>
            <a
              className="quiet-link"
              href="https://api.github.com/repos/santjsx/Line/releases/latest"
            >
              View the GitHub request URL
            </a>
          </div>
        </section>

        <section className="split">
          <h2>Licenses</h2>
          <div className="prose">
            <p>
              Line lists its open-source dependencies and font licenses in the
              project repository.
            </p>
            <a className="quiet-link" href={LINE_RELEASE.noticesUrl}>
              Read third-party notices
            </a>
          </div>
        </section>

        <Link className="quiet-link" href="/#privacy">
          Return to Line
        </Link>
      </article>
    </main>
  );
}
