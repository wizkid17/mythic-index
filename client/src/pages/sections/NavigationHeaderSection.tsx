import { Button } from "@/components/ui/button";

export const NavigationHeaderSection = (): JSX.Element => {
  return (
    <header className="flex w-full flex-col items-start bg-[#ffffffcc] border-b border-[#d3e4e1] backdrop-blur-[6px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(6px)_brightness(100%)] sticky top-0 z-50">
      <div className="flex w-full max-w-screen-xl mx-auto h-16 items-center justify-between px-8">
        {/* Logo */}
        <div className="inline-flex items-center gap-2 flex-shrink-0">
          <img
            className="w-[140px] h-[43px] object-cover"
            alt="Mythic index logo"
            src="/figmaAssets/mythic-index-logo-1.png"
          />
        </div>

        {/* Center nav links */}
        <nav className="flex items-center gap-8">
          {["Features", "Analytics", "Pricing", "About"].map((link) => (
            <a
              key={link}
              href="#"
              className="[font-family:'Inter',Helvetica] font-medium text-slate-600 text-sm tracking-[0] leading-5 hover:text-slate-900 transition-colors"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Right side actions */}
        <div className="inline-flex items-center gap-3 flex-shrink-0">
          {/* Language selector */}
          <div className="inline-flex gap-1.5 px-3 py-2 bg-[#e9f1f0] rounded-lg border border-solid border-[#d3e4e1] items-center">
            <span className="font-bold text-slate-900 text-xs text-center tracking-[0] leading-4 whitespace-nowrap [font-family:'Inter',Helvetica]">
              EN
            </span>
            <img
              className="flex-shrink-0"
              alt="Container"
              src="/figmaAssets/container-3.svg"
            />
          </div>

          {/* Join Waitlist button */}
          <Button className="inline-flex justify-center px-6 py-2.5 bg-[#1f7064] rounded-lg shadow-[0px_1px_2px_#0000000d] items-center h-auto hover:bg-[#1a5f55] border-none">
            <span className="font-bold text-white text-sm text-center tracking-[0] leading-5 whitespace-nowrap [font-family:'Inter',Helvetica]">
              Join Waitlist
            </span>
          </Button>
        </div>
      </div>
    </header>
  );
};
