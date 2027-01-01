import Link from "next/link";
import type { Metadata } from "next";
import { LINE_RELEASE } from "@/lib/release";

const title = "Privacy and permissions";
const description =
  "How Aura Phone uses Android permissions and screens calls on your device.";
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
          <h1>Privacy and permissions</h1>
          <p>
            How Aura Phone handles your contacts, call history, and local
            screening rules.
          </p>
        </div>
      </div>

      <article className="wrap policy">
        <section className="policy-row">
          <h2>On your phone</h2>
          <div className="prose">
            <p>
              You can use Aura Phone without creating an account. Aura Phone has
              no third-party analytics, ads, or crash reporting SDKs.
            </p>
            <p>
              <strong>Contacts and call history.</strong> Once you grant
              permission, Aura Phone reads names and recent calls from Android’s
              contacts and call log. These records stay on your device.
            </p>
            <p>
              <strong>Personal settings.</strong> Aura Phone stores contact
              posters, preferences, reminders, and blocklists locally. Where
              supported, blocked numbers sync with Android’s system blocklist.
            </p>
            <p>
              <strong>Call screening.</strong> Aura Phone checks trusted
              contacts, blocked numbers, and your rules on the device. It does
              not send numbers to external spam services.
            </p>
          </div>
        </section>

        <section className="policy-row">
          <h2>Updates and network access</h2>
          <div className="prose">
            <p>
              Aura Phone is updated exclusively through Google Play. The app has
              no in-app updater, no <code>INTERNET</code> permission, and does
              not send contacts, call logs, or usage data to any server.
            </p>
          </div>
        </section>

        <section className="policy-row">
          <h2>Data retention and deletion</h2>
          <div className="prose">
            <p>
              Aura Phone does not require an account and does not store your
              contacts or call history on developer servers. Uninstalling Aura
              Phone or clearing its app storage deletes all local app
              preferences, contact posters, reminders, and local screening
              history. Your device contacts and call log remain managed by
              Android.
            </p>
            <p>
              Questions or privacy requests:{" "}
              <a className="quiet-link" href="mailto:heysanthoshreddy@gmail.com">
                heysanthoshreddy@gmail.com
              </a>
            </p>
            <p>Last updated: December 31, 2026.</p>
          </div>
        </section>

        <section className="policy-row">
          <h2>Licenses</h2>
          <div className="prose">
            <p>
              Aura Phone lists its open-source dependencies and font licenses in
              the project repository.
            </p>
            <a className="quiet-link" href={LINE_RELEASE.noticesUrl}>
              Read third-party notices
            </a>
          </div>
        </section>

        <div className="policy-back">
          <Link className="action-subtle" href="/">
            Return home
          </Link>
        </div>
      </article>
    </main>
  );
}
