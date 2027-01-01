import { DownloadIcon } from "@/components/icons/LineSignatureIcons";
import { LINE_RELEASE } from "@/lib/release";

export function DownloadLink() {
  return <a className="action" href={LINE_RELEASE.apkDownloadUrl}>
    <DownloadIcon /><span>Download for Android</span>
  </a>;
}
