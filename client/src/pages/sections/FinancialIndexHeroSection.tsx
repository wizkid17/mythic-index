import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export const FinancialIndexHeroSection = (): JSX.Element => {
  return (
    <div className="flex flex-1 flex-col w-full max-w-[390px] items-start pt-0 pb-20 px-4">
      <div className="flex flex-col w-full gap-12">
        {/* Hero content area */}
        <div className="relative w-full flex flex-col gap-0">
          {/* Badge / waitlist pill */}
          <div className="inline-flex flex-col items-start pt-2 pb-0 px-0">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#1f70641a] rounded-full border border-solid border-[#1f706433]">
              {/* Animated green dot */}
              <div className="flex w-2 h-2 items-center justify-center relative flex-shrink-0">
                <div className="absolute w-full h-full top-0 left-0 bg-[#1f7064] rounded-full opacity-75" />
                <div className="relative w-2 h-2 bg-[#1f7064] rounded-full" />
              </div>
              <div className="font-bold text-[#1f7064] text-xs tracking-[0.60px] leading-4 [font-family:'Inter',Helvetica]">
                JOIN 2,300+ INVESTORS ALREADY ON THE
                <br />
                WAITLIST
              </div>
            </div>
          </div>

          {/* Heading and description */}
          <div className="flex flex-col w-full items-start gap-4 mt-5">
            <div className="relative self-stretch [font-family:'Inter',Helvetica] font-normal text-transparent text-4xl tracking-[-0.90px] leading-9">
              <span className="font-black text-slate-900 tracking-[-0.32px] leading-[39.6px]">
                The Financial Index
                <br />
                for{" "}
              </span>
              <span className="tracking-[-0.32px] font-black text-[#1f7064]">
                Trading Cards
              </span>
            </div>

            <div className="flex flex-col max-w-xl items-start relative w-full">
              <p className="relative self-stretch [font-family:'Inter',Helvetica] font-normal text-slate-600 text-lg tracking-[0] leading-[29.2px]">
                Track real-time prices and analyze sealed
                <br />
                investments with investor-grade
                <br />
                precision. Professional analytics for the
                <br />
                modern Magic: The Gathering collector.
              </p>
            </div>
          </div>

          {/* Signup card */}
          <Card className="w-full mt-6 bg-white rounded-2xl border border-solid border-[#d3e4e1] shadow-[0px_8px_10px_-6px_#0000001a,0px_20px_25px_-5px_#0000001a]">
            <CardContent className="p-2">
              <div className="flex flex-col items-start gap-3 w-full">
                {/* Input fields */}
                <div className="flex flex-col items-start gap-2 w-full">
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

        {/* Chart image */}
        <img
          className="w-full h-auto self-center"
          alt="Financial chart"
          src="/figmaAssets/container-10.svg"
        />
      </div>
    </div>
  );
};
