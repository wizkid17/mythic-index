import { Card, CardContent } from "@/components/ui/card";

// Data for the fragmented market (negative) items
const fragmentedMarketItems = [
  {
    text: (
      <>
        Manual spreadsheet entry for
        <br />
        every trade
      </>
    ),
  },
  {
    text: (
      <>
        Checking 5+ websites for
        <br />
        single prices
      </>
    ),
  },
  {
    text: (
      <>
        No historical data for sealed
        <br />
        products
      </>
    ),
  },
];

// Data for the Mythic Index (positive) items
const mythicIndexItems = [
  {
    text: (
      <>
        Automatic sync with inventory
        <br />
        scanners
      </>
    ),
  },
  {
    text: (
      <>
        Unified real-time global price
        <br />
        index
      </>
    ),
  },
  {
    text: (
      <>
        Advanced ROI and volatility
        <br />
        predictions
      </>
    ),
  },
];

export const MythicIndexBenefitsSection = (): JSX.Element => {
  return (
    <section className="flex w-full flex-col items-center px-4 md:px-8 py-20 md:py-24 bg-white border-t border-b border-[#d3e4e1]">
      <div className="flex flex-col items-center gap-12 md:gap-16 w-full max-w-screen-xl">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 w-full">
          <h2 className="[font-family:'Inter',Helvetica] font-black text-slate-900 text-3xl md:text-5xl text-center tracking-[0] md:tracking-[-1px] leading-9 md:leading-[1.15]">
            Why Mythic Index?
          </h2>
          <p className="[font-family:'Inter',Helvetica] font-normal text-slate-500 text-base md:text-lg text-center tracking-[0] leading-6 md:leading-7">
            Experience the difference between guessing and knowing.
          </p>
        </div>

        {/* Comparison Card – stacked on mobile, side by side on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 w-full rounded-3xl overflow-hidden border border-solid border-[#d3e4e1] shadow-[0px_4px_6px_-4px_#0000001a,0px_10px_15px_-3px_#0000001a] gap-px bg-[#d3e4e1]">
          {/* Fragmented Market Panel */}
          <Card className="rounded-none border-0 shadow-none bg-white">
            <CardContent className="flex flex-col items-start gap-8 md:gap-10 p-10 md:p-12">
              <span className="[font-family:'Inter',Helvetica] font-bold text-slate-400 text-xl tracking-[2.00px] leading-7">
                FRAGMENTED MARKET
              </span>
              <div className="flex flex-col items-start gap-6 w-full">
                {fragmentedMarketItems.map((item, index) => (
                  <div
                    key={`fragmented-${index}`}
                    className="flex items-center gap-4 w-full"
                  >
                    <img
                      className="flex-shrink-0"
                      alt="Container"
                      src="/figmaAssets/container-1.svg"
                    />
                    <span className="[font-family:'Inter',Helvetica] font-normal text-slate-500 text-base tracking-[0] leading-6">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Mythic Index Panel */}
          <Card className="rounded-none border-0 shadow-none bg-[#1f7064]">
            <CardContent className="flex flex-col items-start gap-8 md:gap-10 p-10 md:p-12">
              <span className="[font-family:'Inter',Helvetica] font-bold text-white text-xl tracking-[2.00px] leading-7 opacity-80">
                MYTHIC INDEX
              </span>
              <div className="flex flex-col items-start gap-6 w-full">
                {mythicIndexItems.map((item, index) => (
                  <div
                    key={`mythic-${index}`}
                    className="flex items-center gap-4 w-full"
                  >
                    <img
                      className="flex-shrink-0"
                      alt="Container"
                      src="/figmaAssets/container.svg"
                    />
                    <span className="[font-family:'Inter',Helvetica] font-medium text-white text-base tracking-[0] leading-6">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
