import { CoreFeaturesSection } from "./sections/CoreFeaturesSection";
import { EarlyAccessCtaSection } from "./sections/EarlyAccessCtaSection";
import { FinancialIndexHeroSection } from "./sections/FinancialIndexHeroSection";
import { MarketDataOverviewSection } from "./sections/MarketDataOverviewSection";
import { MythicIndexBenefitsSection } from "./sections/MythicIndexBenefitsSection";
import { NavigationHeaderSection } from "./sections/NavigationHeaderSection";
import { NewsletterSubscriptionSection } from "./sections/NewsletterSubscriptionSection";
import { ProductFeaturesSection } from "./sections/ProductFeaturesSection";

export const LandingES = (): JSX.Element => {
  return (
    <div className="bg-[#f6f8f7] w-full flex flex-col">
      <NavigationHeaderSection lang="es" />
      <FinancialIndexHeroSection lang="es" />
      <MarketDataOverviewSection lang="es" />
      <CoreFeaturesSection lang="es" />
      <MythicIndexBenefitsSection lang="es" />
      <ProductFeaturesSection lang="es" />
      <EarlyAccessCtaSection lang="es" />
      <NewsletterSubscriptionSection lang="es" />
    </div>
  );
};
