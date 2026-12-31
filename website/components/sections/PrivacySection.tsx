import Link from "next/link";

const pillars = [
  { label: "No account", detail: "Open and call immediately" },
  { label: "On-device screening", detail: "Trusted contacts and local rules" },
  { label: "Zero analytics", detail: "No tracking or third-party SDKs" },
] as const;

export function PrivacySection() {
  return (
    <section
      id="privacy"
      className="section-block"
      aria-labelledby="privacy-title"
    >
      <div className="wrap">
        <div className="split">
          <div>
            <span className="eyebrow">Privacy</span>
            <h2 id="privacy-title">Your call history stays on your phone.</h2>
          </div>
          <div className="prose">
            <p>
              Aura Phone reads your contacts and call history only after you
              grant permission. Screening runs locally on your device using your
              trusted contacts, blocked numbers, and rules.
            </p>
            <p>
              Updates are delivered exclusively through Google Play. Aura Phone
              has no in-app updater and no <code>INTERNET</code> permission.
            </p>
            <Link className="quiet-link" href="/privacy">
              Privacy and permissions
            </Link>
          </div>
        </div>

        <div className="privacy-pillars">
          {pillars.map(({ label, detail }) => (
            <div key={label} className="privacy-pillar">
              <strong>{label}</strong>
              <span>{detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
