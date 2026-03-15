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
    <section className="flex mx-4 flex-1 mt-20 flex-col max-w-screen-xl w-full items-start gap-12">
      {/* Header */}
      <div className="flex flex-col items-start gap-4 w-full">
        <div className="flex flex-col items-start w-full">
          <h2 className="font-black text-slate-900 text-3xl tracking-[-0.75px] leading-9 [font-family:'Inter',Helvetica]">
            Core Platform Features
          </h2>
        </div>

        <div className="flex flex-col items-start w-full">
          <p className="font-normal text-slate-600 text-base tracking-[0] leading-6 [font-family:'Inter',Helvetica]">
            Advanced analytics modules built for high-net-
            <br />
            worth collectors and market makers.
          </p>
        </div>

        <img
          className="flex-[0_0_auto]"
          alt="Container"
          src="/figmaAssets/container-4.svg"
        />
      </div>

      {/* Feature Cards Grid */}
      <div className="flex flex-col w-full gap-8">
        {featureCards.map((feature, index) => (
          <Card
            key={index}
            className={`relative w-full ${feature.cardHeight} bg-white rounded-3xl overflow-hidden border border-solid border-[#d3e4e1] shadow-[0px_1px_2px_#0000000d]`}
          >
            <CardContent className="p-0 h-full">
              {/* Icon and Badge Row */}
              <div className="flex w-[calc(100%_-_66px)] items-start justify-between absolute top-[33px] left-[33px]">
                <img
                  className="w-14 h-14"
                  alt={feature.overlayAlt}
                  src={feature.overlayImg}
                />
                <div className="inline-flex flex-col items-start px-3 py-1 bg-[#c5a0591a] rounded-full">
                  <span
                    className={`flex items-center ${feature.badgeWidth} h-[15px] font-black text-[#c5a059] text-[10px] tracking-[2.00px] leading-[15px] whitespace-nowrap [font-family:'Inter',Helvetica]`}
                  >
                    {feature.badgeText}
                  </span>
                </div>
              </div>

              {/* Title */}
              <div
                className={`w-[calc(100%_-_66px)] absolute ${feature.titleTop} left-[33px] flex flex-col items-start`}
              >
                <h3
                  className={`font-bold text-slate-900 text-2xl tracking-[0] leading-8 [font-family:'Inter',Helvetica] ${
                    feature.titleLines === 1 ? "whitespace-nowrap" : ""
                  }`}
                >
                  {feature.title}
                </h3>
              </div>

              {/* Description */}
              <div
                className={`flex flex-col w-[calc(100%_-_66px)] items-start absolute ${feature.descTop} left-[33px]`}
              >
                <p className="font-normal text-slate-500 text-base tracking-[0] leading-[26px] [font-family:'Inter',Helvetica]">
                  {feature.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
