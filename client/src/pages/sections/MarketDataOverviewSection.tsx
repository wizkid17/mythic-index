import { Card, CardContent } from "@/components/ui/card";

const featureCards = [
  {
    icon: "/figmaAssets/icon-2.svg",
    iconWidth: "w-[22px]",
    iconHeight: "h-[22px]",
    title: "Price Tracking",
    titleLines: ["Price Tracking"],
    description: "Real-time market\ndata across all\nmajor platforms.",
    cardHeight: "h-[258px]",
    row: "row-[1_/_2]",
    col: "col-[1_/_2]",
  },
  {
    icon: "/figmaAssets/icon-3.svg",
    iconWidth: "w-6",
    iconHeight: "h-[22px]",
    title: "Portfolio Tracking",
    titleLines: ["Portfolio", "Tracking"],
    description:
      "Manage your\ncollection's value\nin one\nprofessional\nsuite.",
    cardHeight: "h-[258px]",
    row: "row-[1_/_2]",
    col: "col-[2_/_3]",
  },
  {
    icon: "/figmaAssets/icon.svg",
    iconWidth: "w-[25px]",
    iconHeight: "h-[22px]",
    title: "Marketplace",
    titleLines: ["Marketplace"],
    description: "Aggregated\nlistings for\nfinding the best\nentry prices.",
    cardHeight: "h-[238px]",
    row: "row-[2_/_3]",
    col: "col-[1_/_2]",
  },
  {
    icon: "/figmaAssets/icon-1.svg",
    iconWidth: "w-[25px]",
    iconHeight: "h-[25px]",
    title: "Sealed Analytics",
    titleLines: ["Sealed", "Analytics"],
    description: "Deep dive into\nlong-term sealed\ninvestment\nperformance.",
    cardHeight: "h-[238px]",
    row: "row-[2_/_3]",
    col: "col-[2_/_3]",
  },
];

export const MarketDataOverviewSection = (): JSX.Element => {
  return (
    <section className="flex flex-1 flex-col w-full items-start px-4 py-20 bg-white">
      <div className="flex flex-col max-w-screen-xl items-start gap-16 relative w-full">
        {/* Header text block */}
        <div className="flex flex-col items-start gap-4 self-stretch w-full">
          <div className="flex flex-col items-center self-stretch w-full">
            <h2 className="font-black text-slate-900 text-3xl text-center tracking-[0] leading-9 [font-family:'Inter',Helvetica]">
              Where Collectibles
              <br />
              Meet Market Data
            </h2>
          </div>

          <div className="flex flex-col items-center w-full">
            <p className="font-normal text-slate-600 text-base text-center tracking-[0] leading-6 [font-family:'Inter',Helvetica]">
              Comprehensive tools designed for the modern
              <br />
              Magic: The Gathering investor, institutional-
              <br />
              grade data for personal collections.
            </p>
          </div>
        </div>

        {/* 2x2 Feature Cards Grid */}
        <div className="grid grid-cols-2 grid-rows-[258px_238px] w-full gap-6">
          {featureCards.map((card, index) => (
            <Card
              key={index}
              className={`relative ${card.row} ${card.col} w-full ${card.cardHeight} bg-[#f6f8f7] rounded-2xl border border-solid border-[#d3e4e1] shadow-none`}
            >
              <CardContent className="p-0 h-full relative">
                {/* Icon */}
                <img
                  className={`absolute top-8 left-[27px] ${card.iconWidth} ${card.iconHeight}`}
                  alt={card.title}
                  src={card.icon}
                />

                {/* Title */}
                <div className="absolute top-[77px] left-[25px] w-[calc(100%_-_50px)]">
                  <p className="font-bold text-slate-900 text-base tracking-[0] leading-6 [font-family:'Inter',Helvetica]">
                    {card.titleLines.map((line, i) => (
                      <span key={i}>
                        {line}
                        {i < card.titleLines.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                </div>

                {/* Description */}
                <div className="absolute top-[109px] left-[25px] w-[calc(100%_-_50px)]">
                  <p className="font-normal text-slate-500 text-sm tracking-[0] leading-5 [font-family:'Inter',Helvetica]">
                    {card.description.split("\n").map((line, i, arr) => (
                      <span key={i}>
                        {line}
                        {i < arr.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
