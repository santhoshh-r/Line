import Link from "next/link";
import { ShieldVerifiedIcon } from "@/components/icons/LineSignatureIcons";

export function PrivacySection() {
  return (
    <section id="privacy" aria-labelledby="privacy-heading" className="wrap py-16 sm:py-24">
      <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div>
          <p className="mb-5 flex items-center gap-2 text-sm font-semibold text-(--line-sunset)">
            <ShieldVerifiedIcon className="size-5" />
            Privacy
          </p>
          <h2 id="privacy-heading">Your call history stays on your phone.</h2>
        </div>
        <div className="max-w-[58ch] space-y-5 text-(--line-muted)">
          <p>
            With your permission, Line reads your contacts and call history to
            show names and recent calls. It screens calls on your phone using
            your trusted contacts, blocked numbers, and rules.
          </p>
          <p>
            When you check for updates in Settings, Line contacts GitHub to
            find the latest release. It sends neither your contacts nor your
            call history with that request.
          </p>
          <Link href="/privacy" className="link-quiet inline-flex min-h-11 items-center font-semibold text-(--line-sunset)">
            Full privacy policy
          </Link>
        </div>
      </div>
    </section>
  );
}
