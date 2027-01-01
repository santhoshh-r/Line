import type { SVGProps } from "react";

import direct from "@/lib/direct.json";

export function LineBrandMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" className={className} aria-hidden="true" focusable="false">
      <path d={direct.handset} fill={direct.colors[0]} />
      <path d={direct.dot} fill={direct.colors[1]} />
    </svg>
  );
}

type IconProps = SVGProps<SVGSVGElement>;

function SignatureSvg({ children, className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Matches `ic_line_download.xml` (tall optical box: ~16.5×18 inside 24px) */
export function DownloadIcon(props: IconProps) {
  return (
    <SignatureSvg {...props}>
      <path d="M12 3.9V15.2" />
      <path d="M7.2 10.6L12 15.4L16.8 10.6" />
      <path d="M4.6 20.1H19.4" />
    </SignatureSvg>
  );
}

/** Matches `ic_line_shield_verified.xml` (tall optical box: ~16×20 inside 24px) */
export function ShieldVerifiedIcon(props: IconProps) {
  return (
    <SignatureSvg {...props}>
      <path d="M12 2.9L19.1 5.6V11.3C19.1 16.1 15.9 19.3 12 21.1C8.1 19.3 4.9 16.1 4.9 11.3V5.6Z" />
      <path d="M8.8 12.1L11 14.3L15.4 9.9" />
    </SignatureSvg>
  );
}

/** Matches `ic_line_call.xml` (square optical box: ~18×18 inside 24px) */
export function CallIcon(props: IconProps) {
  return (
    <SignatureSvg {...props}>
      <path d="M6.1 3.6H8.3L9.9 7.8L7.6 9.9C8.9 12.5 11.5 15.1 14.1 16.4L16.2 14.1L20.4 15.7V17.9A2.2 2.2 0 0 1 18.1 20.1C10.5 19.7 4.3 13.5 3.9 5.9A2.2 2.2 0 0 1 6.1 3.6Z" />
    </SignatureSvg>
  );
}

/** Matches `ic_line_sim.xml` (tall optical box: ~16×20 inside 24px) */
export function SimIcon(props: IconProps) {
  return (
    <SignatureSvg {...props}>
      <path d="M7 2.9H14.2L19.1 7.8V19.1A2 2 0 0 1 17.1 21.1H7A2 2 0 0 1 5 19.1V4.9A2 2 0 0 1 7 2.9Z" />
      <path d="M9.7 11.3H14.3A1.1 1.1 0 0 1 15.4 12.4V15.8A1.1 1.1 0 0 1 14.3 16.9H9.7A1.1 1.1 0 0 1 8.6 15.8V12.4A1.1 1.1 0 0 1 9.7 11.3Z" />
    </SignatureSvg>
  );
}

/** Matches `ic_line_contact_poster.xml` (tall optical box: ~16×20 inside 24px) */
export function PosterIcon(props: IconProps) {
  return (
    <SignatureSvg {...props}>
      <path d="M7.3 2.9H16.7A2.4 2.4 0 0 1 19.1 5.3V18.7A2.4 2.4 0 0 1 16.7 21.1H7.3A2.4 2.4 0 0 1 4.9 18.7V5.3A2.4 2.4 0 0 1 7.3 2.9Z" />
      <circle cx="11.3" cy="8.6" r="2.2" />
      <path d="M7.4 17A4.2 3.8 0 0 1 15.2 17" />
      <circle cx="16.1" cy="6" r="1" fill="currentColor" stroke="none" />
    </SignatureSvg>
  );
}

/** Matches `ic_line_keypad.xml` (tall optical box: ~16×20 inside 24px) */
export function KeypadIcon(props: IconProps) {
  const dots: Array<[number, number]> = [
    [6.5, 4.2],
    [12, 4.2],
    [17.5, 4.2],
    [6.5, 9.4],
    [12, 9.4],
    [17.5, 9.4],
    [6.5, 14.6],
    [12, 14.6],
    [17.5, 14.6],
    [12, 19.8],
  ];
  return (
    <SignatureSvg {...props}>
      {dots.map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="1.35" fill="currentColor" stroke="none" />
      ))}
    </SignatureSvg>
  );
}

/** Matches `ic_line_copy.xml` (square optical box: ~18×18 inside 24px) */
export function CopyIcon(props: IconProps) {
  return (
    <SignatureSvg {...props}>
      <path d="M10.6 3.5H17.9A2.2 2.2 0 0 1 20.1 5.7V14.4A2.2 2.2 0 0 1 17.9 16.6H10.6A2.2 2.2 0 0 1 8.4 14.4V5.7A2.2 2.2 0 0 1 10.6 3.5Z" />
      <path d="M6.3 7.5H5.7A1.8 1.8 0 0 0 3.9 9.3V18.7A1.8 1.8 0 0 0 5.7 20.5H13.7A1.8 1.8 0 0 0 15.5 18.7V18.1" />
    </SignatureSvg>
  );
}

/** Matches `ic_line_check.xml` (wide optical box: ~20×14 inside 24px to balance CopyIcon) */
export function CheckIcon(props: IconProps) {
  return (
    <SignatureSvg {...props}>
      <path d="M3 12.1L8.8 17.9L21 5.7" />
    </SignatureSvg>
  );
}

/** Matches `ic_line_close.xml` (square optical box: ~17×17 outer stroke) */
export function CloseIcon(props: IconProps) {
  return (
    <SignatureSvg {...props}>
      <path d="M5 5L19 19" />
      <path d="M19 5L5 19" />
    </SignatureSvg>
  );
}

/** Matches `ic_line_resume.xml` — shifted right ~1/6 of width so triangle ink centroid hits x=12 */
export function PlayIcon(props: IconProps) {
  return (
    <SignatureSvg {...props}>
      <path d="M7.9 4.7A1.2 1.2 0 0 1 9.8 3.7L19.4 10.9A1.35 1.35 0 0 1 19.4 13.1L9.8 20.3A1.2 1.2 0 0 1 7.9 19.3Z" />
    </SignatureSvg>
  );
}

/** Matches `ic_line_hold.xml` (balanced against PlayIcon optical weight) */
export function PauseIcon(props: IconProps) {
  return (
    <SignatureSvg {...props}>
      <path d="M7.5 4.2H8.1A1.6 1.6 0 0 1 9.7 5.8V18.2A1.6 1.6 0 0 1 8.1 19.8H7.5A1.6 1.6 0 0 1 5.9 18.2V5.8A1.6 1.6 0 0 1 7.5 4.2Z" />
      <path d="M15.9 4.2H16.5A1.6 1.6 0 0 1 18.1 5.8V18.2A1.6 1.6 0 0 1 16.5 19.8H15.9A1.6 1.6 0 0 1 14.3 18.2V5.8A1.6 1.6 0 0 1 15.9 4.2Z" />
    </SignatureSvg>
  );
}

/** Line Signature scroll cue icon (24x24, tall optical box) */
export function ArrowDownIcon(props: IconProps) {
  return (
    <SignatureSvg {...props}>
      <path d="M12 3.5V19.6" />
      <path d="M7.2 14.9L12 19.8L16.8 14.9" />
    </SignatureSvg>
  );
}
