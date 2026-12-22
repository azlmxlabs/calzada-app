import type { Metadata } from "next";

import { landingContent } from "@/features/landing/content";
import { ClosingSection } from "@/features/landing/sections/closing-section";
import { FeaturesSection } from "@/features/landing/sections/features-section";
import { HeroSection } from "@/features/landing/sections/hero-section";
import { PageShell } from "@/features/landing/sections/page-shell";

/**
 * The public landing page.
 *
 * It is the front door of the product and the only route that does not require an
 * account. It reads no data and accepts nothing, so it is served as a static route.
 */
export const metadata: Metadata = {
  title: landingContent.meta.title,
  description: landingContent.meta.description
};

export default function LandingPage() {
  return (
    <PageShell>
      <HeroSection
        header={landingContent.header}
        clip={landingContent.clip}
        promise={landingContent.promise}
      />
      <FeaturesSection groups={landingContent.groups} promise={landingContent.promise} />
      <ClosingSection closing={landingContent.closing} />
    </PageShell>
  );
}
