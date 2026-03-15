import { Card, CardContent } from "@/components/ui/card";

// Feature card data
const featureCards = [
  {
    overlayImg: "/figmaAssets/overlay.svg",
    overlayAlt: "Overlay",
    badgeText: "PRO FEATURE",
    badgeWidth: "w-[90.88px]",
    title: "Card Price Index",
    titleLines: 1,
    description:
      "Our proprietary algorithm normalizes data across TCGPlayer, Cardmarket, and eBay to give you the most accurate 'True Market Value'.",
    cardHeight: "h-[322px]",
    titleTop: "top-[137px]",
    descTop: "top-[185px]",
  },
  {
    overlayImg: "/figmaAssets/overlay-1.svg",
    overlayAlt: "Overlay",
    badgeText: "NEW",
    badgeWidth: "w-[30.66px]",
    title: (
      <>
        Sealed Product
        <br />
        Analytics
      </>
    ),
    titleLines: 2,
    description:
      "Analyze ROI on booster boxes and secret lairs. Track print runs and historical scarcity patterns to predict future gains.",
    cardHeight: "h-[354px]",
    titleTop: "top-[137px]",
    descTop: "top-[217px]",
  },
];

export const CoreFeaturesSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center px-4 md:px-8 py-20 md:py-24 bg-[#f6f8f7]">
      <div className="flex flex-col max-w-screen-xl w-full items-start gap-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between w-full gap-4 md:gap-8">
          <div className="flex flex-col items-start gap-4 max-w-xl">
            <h2 className="font-black text-slate-900 text-3xl md:text-5xl tracking-[0] md:tracking-[-1px] leading-9 md:leading-[1.15] [font-family:'Inter',Helvetica]">
              Core Platform Features
            </h2>
            <p className="font-normal text-slate-600 text-base md:text-lg tracking-[0] leading-6 md:leading-7 [font-family:'Inter',Helvetica]">
              Advanced analytics modules built for high-net-worth collectors
              and market makers.
            </p>
          </div>
          <img
            className="flex-shrink-0"
            alt="Container"
            src="/figmaAssets/container-4.svg"
          />
        </div>

        {/* Feature Cards Grid – 1 col on mobile, 2 col on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-6 md:gap-8">
          {featureCards.map((feature, index) => (
            <Card
              key={index}
              className="relative w-full bg-white rounded-3xl overflow-hidden border border-solid border-[#d3e4e1] shadow-[0px_1px_2px_#0000000d]"
            >
              <CardContent className="flex flex-col gap-6 p-10">
                {/* Icon and Badge Row */}
                <div className="flex items-start justify-between">
                  <img
                    className="w-14 h-14"
                    alt={feature.overlayAlt}
                    src={feature.overlayImg}
                  />
                  <div className="inline-flex items-start px-3 py-1 bg-[#c5a0591a] rounded-full">
                    <span className="font-black text-[#c5a059] text-[10px] tracking-[2.00px] leading-[15px] whitespace-nowrap [font-family:'Inter',Helvetica]">
                      {feature.badgeText}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-bold text-slate-900 text-2xl tracking-[0] leading-8 [font-family:'Inter',Helvetica]">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="font-normal text-slate-500 text-base tracking-[0] leading-[26px] [font-family:'Inter',Helvetica]">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
