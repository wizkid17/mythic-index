import { Card, CardContent } from "@/components/ui/card";

// Feature bullet points data
const features = [
  { label: "Real-time alerts for market swings" },
  { label: "Multi-currency support for global trading" },
];

export const ProductFeaturesSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-center px-4 md:px-8 py-20 md:py-24 bg-[#f6f8f7] w-full">
      <div className="w-full max-w-screen-xl">
        {/* Outer dark rounded card container */}
        <div className="relative flex flex-col md:flex-row items-center p-8 md:p-12 w-full rounded-[40px] overflow-hidden gap-10 md:gap-16">
          {/* Green glow background effect */}
          <div className="absolute w-1/2 h-full top-0 right-0 bg-[#1f70641a] blur-[80px] pointer-events-none" />

          {/* Dark background layer */}
          <div className="absolute inset-0 bg-slate-900 rounded-[40px] shadow-[0px_25px_50px_-12px_#00000040] pointer-events-none" />

          {/* Left: Text content */}
          <div className="relative z-10 flex flex-col items-start gap-8 flex-1 min-w-0">
            {/* Heading */}
            <h2 className="[font-family:'Inter',Helvetica] font-normal text-transparent text-3xl md:text-5xl tracking-[0] md:tracking-[-1px] leading-[1.2] w-full">
              <span className="font-black text-white">
                Master the MTG
                <br />
              </span>
              <span className="font-black text-[#1f7064]">
                Financial Landscape
              </span>
            </h2>

            {/* Description */}
            <p className="[font-family:'Inter',Helvetica] font-normal text-slate-400 text-base md:text-lg tracking-[0] leading-[1.65] max-w-md">
              Gain access to the same data sets used by professional vendors and
              high-end collectors. Our dashboard is designed for clarity and
              speed.
            </p>

            {/* Feature bullet points */}
            <div className="flex flex-col items-start gap-4 w-full">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3 w-full">
                  <div className="flex-shrink-0 flex w-6 h-6 items-center justify-center bg-[#1f706433] rounded-full">
                    <div className="w-2 h-2 bg-[#1f7064] rounded-full" />
                  </div>
                  <span className="[font-family:'Inter',Helvetica] font-medium text-white text-base tracking-[0] leading-6">
                    {feature.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Dashboard image card */}
          <div className="relative z-10 flex-1 min-w-0">
            <Card className="w-full bg-[#ffffff01] rounded-2xl overflow-hidden border border-solid border-[#ffffff1a] shadow-[0px_25px_50px_-12px_#00000040]">
              <CardContent className="p-0">
                <div
                  className="w-full h-[420px] bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url(/figmaAssets/ab6axucfx2kamnm2kacyg-izhzafju6hhgqktf7nb7ufwmpl96jkp38thxkdz9be.png)",
                  }}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
