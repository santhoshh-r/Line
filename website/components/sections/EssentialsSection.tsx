import { CallIcon, PosterIcon, SimIcon, KeypadIcon } from "@/components/icons/LineSignatureIcons";

const features = [
  [KeypadIcon, "Search by name or number", "Tap the key for each letter once. Line narrows the list as you type, so you can call without switching to Contacts."],
  [SimIcon, "Choose a SIM for each contact", "Pick a line on the keypad or save a preferred SIM for a contact you call often."],
  [PosterIcon, "Give a caller the whole screen", "Choose a photo or gradient for each contact. Line adjusts the contrast of the call controls over it."],
  [CallIcon, "Answer from the lock screen", "Hold and slide to answer or decline. For one-tap controls, turn on Simple Mode."],
] as const;

export function EssentialsSection() {
  return (
    <section className="wrap split block-space" id="essentials" aria-labelledby="features-title">
      <div className="stage">
        <video controls playsInline muted preload="none" width="540" height="1200"
          poster="/assets/screenshots/calling.webp" src="/assets/media/calling-flow.mp4"
          aria-label="Screen recording of a call from the Line keypad" />
      </div>
      <div>
        <h2 id="features-title">From keypad to call</h2>
        <dl className="features">
          {features.map(([Icon, title, description]) => (
            <div key={title}>
              <dt><Icon />{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
