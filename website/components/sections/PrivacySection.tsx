import Link from "next/link";
import { ShieldVerifiedIcon } from "@/components/icons/LineSignatureIcons";

export function PrivacySection() {
  return (
    <section id="privacy" className="wrap split block-space" aria-labelledby="privacy-title">
      <div>
        <ShieldVerifiedIcon className="shield" />
        <h2 id="privacy-title">Your call history stays on your phone.</h2>
      </div>
      <div className="prose">
        <p>Line reads your contacts and call history with your permission. It screens calls on your device using your trusted contacts, blocked numbers, and rules.</p>
        <p>When you check for updates, Line asks GitHub for the latest release. The request excludes contacts and call history.</p>
        <Link className="inline-link" href="/privacy">Privacy and permissions</Link>
      </div>
    </section>
  );
}
