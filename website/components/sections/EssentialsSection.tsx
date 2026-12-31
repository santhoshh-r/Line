const features = [
  [
    "Search by name or number",
    "Tap the key for each letter once. Aura Phone narrows the list as you type so you can dial without leaving the keypad.",
  ],
  [
    "Choose a SIM for each contact",
    "Switch lines directly on the keypad or save a preferred SIM for contacts you call regularly.",
  ],
  [
    "Give a caller the whole screen",
    "Pick a photo or gradient poster for any contact. Call controls automatically adjust contrast to stay legible.",
  ],
  [
    "Answer safely from the lock screen",
    "Press and hold to reveal Answer and Decline so pocket bumps never pick up a call by accident. Simple Mode offers one-tap controls.",
  ],
] as const;

export function EssentialsSection() {
  return (
    <section
      className="section-block"
      id="essentials"
      aria-labelledby="features-title"
    >
      <div className="wrap split split-center">
        <div className="media-stage">
          <div className="video-device">
            <video
              controls
              playsInline
              muted
              preload="none"
              width="540"
              height="1200"
              poster="/assets/screenshots/calling.webp"
              src="/assets/media/calling-flow.mp4"
              aria-label="Screen recording of a call from the Aura Phone keypad"
            />
          </div>
        </div>
        <div>
          <span className="eyebrow">Experience</span>
          <h2 id="features-title">From keypad to call.</h2>
          <dl className="feature-list">
            {features.map(([title, description]) => (
              <div key={title} className="feature-item">
                <dt>{title}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
