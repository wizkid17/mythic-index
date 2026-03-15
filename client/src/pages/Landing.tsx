import { CoreFeaturesSection } from "./sections/CoreFeaturesSection";
import { EarlyAccessCtaSection } from "./sections/EarlyAccessCtaSection";
import { FinancialIndexHeroSection } from "./sections/FinancialIndexHeroSection";
import { MarketDataOverviewSection } from "./sections/MarketDataOverviewSection";
import { MythicIndexBenefitsSection } from "./sections/MythicIndexBenefitsSection";
import { NavigationHeaderSection } from "./sections/NavigationHeaderSection";
import { NewsletterSubscriptionSection } from "./sections/NewsletterSubscriptionSection";
import { ProductFeaturesSection } from "./sections/ProductFeaturesSection";

export const Landing = (): JSX.Element => {
  return (
    <div className="bg-[#f6f8f7] w-full min-w-[390px] flex flex-col">
      <NavigationHeaderSection />
      <FinancialIndexHeroSection />
      <MarketDataOverviewSection />
      <CoreFeaturesSection />
      <MythicIndexBenefitsSection />
      <ProductFeaturesSection />
      <EarlyAccessCtaSection />
      <NewsletterSubscriptionSection />
    </div>
  );
};
