import { Card, CardContent } from "@/components/ui/card";

// Feature bullet points data
const features = [
  { label: "Real-time alerts for market swings" },
  { label: "Multi-currency support for global trading" },
];

export const ProductFeaturesSection = (): JSX.Element => {
  return (
    <section className="flex flex-1 flex-col items-start px-4 py-24 bg-white w-full">
      {/* Outer dark rounded card container */}
      <div className="relative flex flex-col items-start p-4 self-stretch w-full rounded-[40px] overflow-hidden">
        {/* Green glow background effect */}
        <div className="absolute w-1/2 h-full top-0 left-1/2 bg-[#1f70641a] blur-[50px] pointer-events-none" />

        {/* Dark background layer */}
        <div className="absolute inset-0 bg-slate-900 rounded-[40px] shadow-[0px_25px_50px_-12px_#00000040] pointer-events-none" />

        {/* Content grid */}
        <div className="relative z-10 flex flex-col gap-12 w-full">
          {/* Text content section */}
          <div className="flex flex-col items-start gap-6 w-full">
            {/* Heading */}
            <div className="flex flex-col items-start w-full">
              <h2 className="[font-family:'Inter',Helvetica] font-normal text-transparent text-3xl tracking-[0] leading-[30px] w-full">
                <span className="font-black text-white leading-[37.5px]">
                  Master the MTG
                  <br />
                </span>
                <span className="font-black text-[#1f7064]">
                  Financial Landscape
                </span>
              </h2>
            </div>

            {/* Description */}
            <div className="flex flex-col items-start w-full">
              <p className="[font-family:'Inter',Helvetica] font-normal text-slate-400 text-base tracking-[0] leading-[26px] w-full">
                Gain access to the same data sets used by
                <br />
                professional vendors and high-end
                <br />
                collectors. Our dashboard is designed for
                <br />
                clarity and speed.
              </p>
            </div>

            {/* Feature bullet points */}
            <div className="flex flex-col items-start gap-4 w-full">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3 w-full">
                  {/* Bullet indicator */}
                  <div className="flex-shrink-0 flex w-6 h-6 items-center justify-center bg-[#1f706433] rounded-full">
                    <div className="w-2 h-2 bg-[#1f7064] rounded-full" />
                  </div>
                  {/* Feature label */}
                  <span className="[font-family:'Inter',Helvetica] font-medium text-white text-base tracking-[0] leading-6">
                    {feature.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Dashboard image card */}
          <Card className="w-full bg-[#ffffff01] rounded-2xl overflow-hidden border border-solid border-[#ffffff1a] shadow-[0px_25px_50px_-12px_#00000040]">
            <CardContent className="p-0">
              <div
                className="w-full h-[324px] bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url(/figmaAssets/ab6axucfx2kamnm2kacyg-izhzafju6hhgqktf7nb7ufwmpl96jkp38thxkdz9be.png)",
                }}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
