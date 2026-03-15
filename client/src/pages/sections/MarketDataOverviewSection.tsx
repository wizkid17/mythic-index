import { Card, CardContent } from "@/components/ui/card";

const featureCards = [
  {
    icon: "/figmaAssets/icon-2.svg",
    title: "Price Tracking",
    description: "Real-time market data across all major platforms.",
  },
  {
    icon: "/figmaAssets/icon-3.svg",
    title: "Portfolio Tracking",
    description: "Manage your collection's value in one professional suite.",
  },
  {
    icon: "/figmaAssets/icon.svg",
    title: "Marketplace",
    description: "Aggregated listings for finding the best entry prices.",
  },
  {
    icon: "/figmaAssets/icon-1.svg",
    title: "Sealed Analytics",
    description: "Deep dive into long-term sealed investment performance.",
  },
];

export const MarketDataOverviewSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center px-4 md:px-8 py-20 md:py-24 bg-white">
      <div className="flex flex-col max-w-screen-xl w-full items-start gap-12 md:gap-16">
        {/* Header text block */}
        <div className="flex flex-col items-center gap-4 w-full">
          <h2 className="font-black text-slate-900 text-3xl md:text-5xl text-center tracking-[0] md:tracking-[-1px] leading-9 md:leading-[1.15] [font-family:'Inter',Helvetica]">
            Where Collectibles
            <br className="md:hidden" />
            {" "}Meet Market Data
          </h2>

          <p className="font-normal text-slate-600 text-base md:text-lg text-center tracking-[0] leading-6 md:leading-7 [font-family:'Inter',Helvetica] max-w-2xl">
            Comprehensive tools designed for the modern Magic: The Gathering
            investor, institutional-grade data for personal collections.
          </p>
        </div>

        {/* Feature Cards Grid: 2-col on mobile, 4-col on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 w-full gap-4 md:gap-6">
          {featureCards.map((card, index) => (
            <Card
              key={index}
              className="w-full bg-[#f6f8f7] rounded-2xl border border-solid border-[#d3e4e1] shadow-none"
            >
              <CardContent className="flex flex-col gap-5 p-7">
                {/* Icon */}
                <img
                  className="w-6 h-6 object-contain"
                  alt={card.title}
                  src={card.icon}
                />

                {/* Title */}
                <p className="font-bold text-slate-900 text-lg tracking-[0] leading-6 [font-family:'Inter',Helvetica]">
                  {card.title}
                </p>

                {/* Description */}
                <p className="font-normal text-slate-500 text-sm tracking-[0] leading-5 [font-family:'Inter',Helvetica]">
                  {card.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
