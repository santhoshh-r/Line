import { HeroSection } from "@/components/hero/HeroSection";
import { WhyLineSection } from "@/components/sections/WhyLineSection";
import { EssentialsSection } from "@/components/sections/EssentialsSection";
import { ThemesSection } from "@/components/sections/ThemesSection";
import { PrivacySection } from "@/components/sections/PrivacySection";
import { DownloadFooterSection } from "@/components/sections/DownloadFooterSection";

export default function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <WhyLineSection />
      <EssentialsSection />
      <ThemesSection />
      <PrivacySection />
      <DownloadFooterSection />
    </main>
  );
}
