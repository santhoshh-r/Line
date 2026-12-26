import {
  KeypadIcon,
  PosterIcon,
  ShieldVerifiedIcon,
  SimIcon,
} from "@/components/icons/LineSignatureIcons";

const ESSENTIALS = [
  {
    icon: PosterIcon,
    tint: "text-[#EB85B8]",
    title: "Custom contact posters",
    detail:
      "Pick a photo or gradient for each caller. Line adjusts the controls to stay readable over the poster.",
  },
  {
    icon: SimIcon,
    tint: "text-[#FFD29C]",
    title: "Two SIMs, one keypad",
    detail:
      "Choose a SIM before you dial or save a preferred SIM for each contact.",
  },
  {
    icon: KeypadIcon,
    tint: "text-[#FFD29C]",
    title: "Search by name on the keypad",
    detail:
      "Type 774 to find Priya. T9 matches the letters on each key as you type.",
  },
  {
    icon: ShieldVerifiedIcon,
    tint: "text-[#79CBB4]",
    title: "On-device call screening",
    detail:
      "Filter calls on your phone using trusted contacts, your own rules, and Android’s blocklist.",
  },
];

export function EssentialsSection() {
  return (
    <section
      id="essentials"
      aria-labelledby="essentials-heading"
      className="border-b border-white/[0.08] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16 lg:items-center">
          <div>
            <h2
              id="essentials-heading"
              className="text-balance text-[clamp(1.875rem,3.2vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-(--line-ivory)"
            >
              From the first tap to hello.
            </h2>
            <p className="mt-4 max-w-[38ch] text-pretty text-base text-(--line-muted)">
              Use Line as your default phone app. No account or third-party analytics.
            </p>
            <video className="device-frame mx-auto lg:mx-0 mt-8 w-56 max-w-full" controls muted playsInline
              preload="none" poster="/assets/screenshots/dialpad-t9.webp"
              aria-label="Demo of dialing a contact and placing a call" src="/assets/media/calling-flow.mp4" />
          </div>

          <ul className="divide-y divide-white/[0.09] border-y border-white/[0.09]">
            {ESSENTIALS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  className="grid grid-cols-[2.25rem_1fr] gap-3 py-6 sm:items-start sm:gap-5"
                >
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#1C1622] ring-1 ring-white/10 ${item.tint}`}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold tracking-[-0.01em] text-(--line-ivory)">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 max-w-[54ch] text-sm leading-relaxed text-(--line-muted)">
                      {item.detail}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
