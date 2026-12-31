const reasons = [
  {
    index: "01",
    title: "Nothing extra in the way",
    body: "Most default dialers bury calling under promotional banners, spam-blocker upsells, and tabs you never open. Aura Phone stays focused on one job: placing and receiving calls cleanly.",
  },
  {
    index: "02",
    title: "Private on your device",
    body: "No account required, no third-party analytics, and no uploading your numbers to a cloud caller-ID service. Call screening runs locally against your trusted contacts, blocklist, and rules.",
  },
  {
    index: "03",
    title: "Native Android, built small",
    body: "Built directly on Android Telecom with Kotlin and Jetpack Compose. You get dual-SIM routing, instant Unicode T9 search, and lock-screen hold-to-answer inside a 5.43 MB universal APK.",
  },
  {
    index: "04",
    title: "Thoughtful everyday details",
    body: "Full-screen contact posters automatically adapt text contrast. Indian numbers match cleanly—98765 43210 and +91 98765 43210 are treated as the same contact—so you stop saving duplicates.",
  },
] as const;

const comparisons = [
  {
    aspect: "Sign-in & accounts",
    typical: "Optional or nudged sign-in",
    line: "No account, ever",
  },
  {
    aspect: "Call screening",
    typical: "Often routed to remote servers",
    line: "On-device rules & system blocklist",
  },
  {
    aspect: "Ads & upsells",
    typical: "Banners or premium spam prompts",
    line: "None",
  },
  {
    aspect: "App footprint",
    typical: "30–100+ MB with background services",
    line: "5.43 MB universal APK",
  },
  {
    aspect: "Contact posters",
    typical: "Static small avatars",
    line: "Full-screen with adaptive contrast",
  },
] as const;

export function WhyLineSection() {
  return (
    <section
      id="why"
      className="section-block"
      aria-labelledby="why-title"
    >
      <div className="wrap">
        <div className="split">
          <div className="sticky-col">
            <span className="eyebrow">Why Aura Phone</span>
            <h2 id="why-title">
              A phone app should respect your attention.
            </h2>
            <p className="section-lead">
              You open your dialer every single day. It shouldn’t feel like an
              ad surface or a tracking utility. Aura Phone is a quiet alternative for
              Android that does the basics properly.
            </p>
          </div>

          <div className="reasons">
            {reasons.map(({ index, title, body }) => (
              <article key={index} className="reason-row">
                <span className="reason-index">{index}</span>
                <div className="reason-body">
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="compare-wrap">
          <div className="compare-head">
            <span>At a glance</span>
          </div>
          <table className="compare-table" aria-label="Comparison between typical dialers and Aura Phone">
            <thead>
              <tr>
                <th scope="col">Detail</th>
                <th scope="col">Typical dialer</th>
                <th scope="col">Aura Phone</th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map(({ aspect, typical, line }) => (
                <tr key={aspect}>
                  <th scope="row">{aspect}</th>
                  <td className="typical">{typical}</td>
                  <td className="line-col">{line}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
