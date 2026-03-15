import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export const FinancialIndexHeroSection = (): JSX.Element => {
  return (
    <div className="flex w-full items-center bg-[#f6f8f7] py-20 px-8">
      <div className="flex w-full max-w-screen-xl mx-auto items-center gap-16">
        {/* Left column: text + signup */}
        <div className="flex flex-col flex-1 gap-8 min-w-0">
          {/* Badge / waitlist pill */}
          <div className="inline-flex">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#1f70641a] rounded-full border border-solid border-[#1f706433]">
              <div className="flex w-2 h-2 items-center justify-center relative flex-shrink-0">
                <div className="absolute w-full h-full top-0 left-0 bg-[#1f7064] rounded-full opacity-75" />
                <div className="relative w-2 h-2 bg-[#1f7064] rounded-full" />
              </div>
              <div className="font-bold text-[#1f7064] text-xs tracking-[0.60px] leading-4 [font-family:'Inter',Helvetica]">
                JOIN 2,300+ INVESTORS ALREADY ON THE WAITLIST
              </div>
            </div>
          </div>

          {/* Heading and description */}
          <div className="flex flex-col gap-5">
            <div className="[font-family:'Inter',Helvetica] font-normal text-transparent text-5xl tracking-[-1.20px] leading-[1.1]">
              <span className="font-black text-slate-900">
                The Financial Index
                <br />
                for{" "}
              </span>
              <span className="font-black text-[#1f7064]">Trading Cards</span>
            </div>

            <p className="[font-family:'Inter',Helvetica] font-normal text-slate-600 text-xl tracking-[0] leading-[1.65] max-w-lg">
              Track real-time prices and analyze sealed investments with
              investor-grade precision. Professional analytics for the modern
              Magic: The Gathering collector.
            </p>
          </div>

          {/* Signup card */}
          <Card className="w-full max-w-md bg-white rounded-2xl border border-solid border-[#d3e4e1] shadow-[0px_8px_10px_-6px_#0000001a,0px_20px_25px_-5px_#0000001a]">
            <CardContent className="p-3">
              <div className="flex flex-col gap-3 w-full">
                {/* Username input */}
                <div className="relative w-full">
                  <div className="flex items-center w-full bg-[#e9f1f0] rounded-xl overflow-hidden">
                    <img
                      className="absolute left-3 w-4 h-auto z-10"
                      alt="User icon"
                      src="/figmaAssets/container-8.svg"
                    />
                    <Input
                      className="pl-10 pr-4 pt-[13px] pb-3.5 bg-[#e9f1f0] border-none rounded-xl text-gray-500 text-sm [font-family:'Inter',Helvetica] font-normal leading-normal focus-visible:ring-0 focus-visible:ring-offset-0 h-auto placeholder:text-gray-500"
                      placeholder="Username"
                    />
                  </div>
                </div>

                {/* Email input */}
                <div className="relative w-full">
                  <div className="flex items-center w-full bg-[#e9f1f0] rounded-xl overflow-hidden">
                    <img
                      className="absolute left-3 w-5 h-auto z-10"
                      alt="Email icon"
                      src="/figmaAssets/container-6.svg"
                    />
                    <Input
                      className="pl-10 pr-4 pt-[13px] pb-3.5 bg-[#e9f1f0] border-none rounded-xl text-gray-500 text-sm [font-family:'Inter',Helvetica] font-normal leading-normal focus-visible:ring-0 focus-visible:ring-offset-0 h-auto placeholder:text-gray-500"
                      placeholder="Enter your email"
                      type="email"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <Button className="flex justify-center items-center gap-2 w-full bg-[#1f7064] hover:bg-[#185d52] rounded-xl py-4 h-auto">
                  <span className="font-bold text-white text-base text-center tracking-[0] leading-6 whitespace-nowrap [font-family:'Inter',Helvetica]">
                    Join Early Access
                  </span>
                  <img
                    className="flex-shrink-0"
                    alt="Arrow icon"
                    src="/figmaAssets/container-9.svg"
                  />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column: chart */}
        <div className="flex-1 min-w-0">
          <img
            className="w-full h-auto"
            alt="Financial chart"
            src="/figmaAssets/container-10.svg"
          />
        </div>
      </div>
    </div>
  );
};
