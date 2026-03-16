import { Card, CardContent } from "@/components/ui/card";
import { translations, type Lang } from "@/lib/translations";

interface Props {
  lang?: Lang;
}

const icons = [
  "/figmaAssets/icon-2.svg",
  "/figmaAssets/icon-3.svg",
  "/figmaAssets/icon.svg",
  "/figmaAssets/icon-1.svg",
];

export const MarketDataOverviewSection = ({ lang = "en" }: Props): JSX.Element => {
  const t = translations[lang].market;

  return (
    <section className="flex flex-col w-full items-center px-4 md:px-8 py-20 md:py-24 bg-white">
      <div className="flex flex-col max-w-screen-xl w-full items-start gap-12 md:gap-16">
        {/* Header text block */}
        <div className="flex flex-col items-center gap-4 w-full">
          <h2 className="font-black text-slate-900 text-3xl md:text-5xl text-center tracking-[0] md:tracking-[-1px] leading-9 md:leading-[1.15] [font-family:'Inter',Helvetica]">
            {t.heading}
          </h2>

          <p className="font-normal text-slate-600 text-base md:text-lg text-center tracking-[0] leading-6 md:leading-7 [font-family:'Inter',Helvetica] max-w-2xl">
            {t.subheading}
          </p>
        </div>

        {/* Feature Cards Grid: 2-col on mobile, 4-col on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 w-full gap-4 md:gap-6">
          {t.cards.map((card, index) => (
            <Card
              key={index}
              className="w-full bg-[#f6f8f7] rounded-2xl border border-solid border-[#d3e4e1] shadow-none"
            >
              <CardContent className="flex flex-col gap-5 p-7">
                <img
                  className="w-6 h-6 object-contain"
                  alt={card.title}
                  src={icons[index]}
                />
                <p className="font-bold text-slate-900 text-lg tracking-[0] leading-6 [font-family:'Inter',Helvetica]">
                  {card.title}
                </p>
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
