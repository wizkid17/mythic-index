import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export const EarlyAccessCtaSection = (): JSX.Element => {
  const [email, setEmail] = useState("");

  return (
    <section className="flex w-full flex-col items-center px-4 py-20 bg-[#e9f1f0]">
      <div className="flex flex-col items-center gap-10 w-full max-w-screen-md">
        {/* Heading block */}
        <div className="flex flex-col items-center gap-4 w-full">
          <h1 className="[font-family:'Inter',Helvetica] font-black text-slate-900 text-4xl text-center tracking-[0] leading-10">
            Be first to access
            <br />
            Mythic Index
          </h1>

          <p className="[font-family:'Inter',Helvetica] font-normal text-slate-600 text-lg text-center tracking-[0] leading-7">
            Join the elite collectors waiting for the
            <br />
            future of collectible finance.
          </p>
        </div>

        {/* Form card */}
        <Card className="relative w-full bg-white rounded-2xl border border-solid border-[#d3e4e1] shadow-[0px_8px_10px_-6px_#0000001a,0px_20px_25px_-5px_#0000001a]">
          <CardContent className="flex flex-col items-start gap-4 p-6">
            {/* Input and button group */}
            <div className="flex flex-col items-start gap-3 w-full">
              {/* Email input styled as the original */}
              <div className="w-full bg-[#e9f1f0] rounded-xl overflow-hidden px-6 py-[18px]">
                <Input
                  className="border-0 bg-transparent p-0 h-auto shadow-none focus-visible:ring-0 [font-family:'Inter',Helvetica] font-normal text-gray-500 text-base tracking-[0] leading-normal placeholder:text-gray-500"
                  placeholder="Your best email address"
                  type="email"
                  defaultValue={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* CTA Button */}
              <Button
                className="w-full h-auto bg-[#1f7064] hover:bg-[#185d53] rounded-xl py-4 [font-family:'Inter',Helvetica] font-bold text-white text-base text-center leading-6"
                onClick={() => {}}
              >
                Secure My Spot
              </Button>
            </div>

            {/* Disclaimer text */}
            <div className="flex items-center justify-center w-full">
              <p className="[font-family:'Inter',Helvetica] font-normal text-slate-400 text-xs text-center tracking-[0] leading-4">
                Join 2,300+ others. No spam, just market alpha.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
