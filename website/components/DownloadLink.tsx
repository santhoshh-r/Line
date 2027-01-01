import { DownloadIcon } from "@/components/icons/LineSignatureIcons";
import { LINE_RELEASE } from "@/lib/release";

export function DownloadLink({
  label = "Download for Android",
  variant = "dark",
}: {
  label?: string;
  variant?: "dark" | "light";
}) {
  return (
    <a
      className={variant === "light" ? "action action-light" : "action"}
      href={LINE_RELEASE.apkDownloadUrl}
    >
      <span className="action-label">{label}</span>
      <span className="action-chip" aria-hidden="true">
        <DownloadIcon />
      </span>
    </a>
  );
}
