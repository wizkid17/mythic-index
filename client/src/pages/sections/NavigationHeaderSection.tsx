import { Button } from "@/components/ui/button";

export const NavigationHeaderSection = (): JSX.Element => {
  return (
    <header className="flex w-full max-h-[65px] flex-col items-start bg-[#ffffffcc] border-b border-[#d3e4e1] backdrop-blur-[6px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(6px)_brightness(100%)]">
      <div className="flex w-full h-16 items-center justify-between px-4 py-0">
        {/* Logo */}
        <div className="inline-flex items-center gap-2 flex-[0_0_auto]">
          <img
            className="w-[114px] h-[35px] object-cover"
            alt="Mythic index logo"
            src="/figmaAssets/mythic-index-logo-1.png"
          />
        </div>

        {/* Right side actions */}
        <div className="inline-flex items-center gap-3 flex-[0_0_auto]">
          {/* Language selector */}
          <div className="inline-flex flex-col items-start flex-[0_0_auto]">
            <div className="inline-flex gap-1.5 px-3 py-2 bg-[#e9f1f0] rounded-lg border border-solid border-[#d3e4e1] items-center flex-[0_0_auto]">
              <div className="inline-flex flex-col items-center flex-[0_0_auto]">
                <span className="flex items-center justify-center w-[16.44px] h-4 font-bold text-slate-900 text-xs text-center tracking-[0] leading-4 whitespace-nowrap mt-[-1.00px] [font-family:'Inter',Helvetica]">
                  EN
                </span>
              </div>
              <img
                className="flex-[0_0_auto]"
                alt="Container"
                src="/figmaAssets/container-3.svg"
              />
            </div>
          </div>

          {/* Join Waitlist button */}
          <Button className="inline-flex flex-col justify-center px-5 py-2.5 bg-[#1f7064] rounded-lg shadow-[0px_1px_2px_#0000000d] items-center flex-[0_0_auto] h-auto hover:bg-[#1a5f55] border-none">
            <span className="flex items-center justify-center w-[83.97px] h-5 font-bold text-white text-sm text-center tracking-[0] leading-5 whitespace-nowrap mt-[-1.00px] [font-family:'Inter',Helvetica]">
              Join Waitlist
            </span>
          </Button>
        </div>
      </div>
    </header>
  );
};
