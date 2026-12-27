import { HeroSection } from "@/components/hero/HeroSection";
import { ThemesSection } from "@/components/sections/ThemesSection";
import { EssentialsSection } from "@/components/sections/EssentialsSection";
import { PrivacySection } from "@/components/sections/PrivacySection";
import { DownloadFooterSection } from "@/components/sections/DownloadFooterSection";

export default function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <EssentialsSection />
      <ThemesSection />
      <PrivacySection />
      <DownloadFooterSection />
    </main>
  );
}
