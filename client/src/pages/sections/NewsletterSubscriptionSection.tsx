export const NewsletterSubscriptionSection = (): JSX.Element => {
  return (
    <footer className="flex flex-col w-full items-start pt-20 pb-10 px-4 bg-white border-t border-[#d3e4e1]">
      <div className="flex flex-col items-start gap-16 w-full">
        {/* Brand / Logo section */}
        <div className="flex flex-col items-start gap-[22.75px] w-full">
          {/* Logo row */}
          <div className="flex items-center gap-2 w-full">
            <img
              className="w-4 h-[18px] object-cover"
              alt="Mythic index isotype"
              src="/figmaAssets/mythic-index-isotype-1.png"
            />
            <span className="font-bold text-slate-900 text-lg tracking-[-0.45px] leading-7 whitespace-nowrap [font-family:'Inter',Helvetica]">
              Mythic Index
            </span>
          </div>

          {/* Description */}
          <p className="font-normal text-slate-500 text-sm tracking-[0] leading-[22.8px] [font-family:'Inter',Helvetica] max-w-xs">
            The ultimate financial intelligence platform for
            <br />
            Magic: The Gathering and collectible trading
            <br />
            cards. Built by investors, for investors.
          </p>
        </div>

        {/* Bottom section with disclaimer and copyright */}
        <div className="flex flex-col items-center gap-4 pt-10 w-full border-t border-[#d3e4e1]">
          {/* Disclaimer */}
          <p className="font-normal text-slate-400 text-xs text-center tracking-[0] leading-[19.5px] [font-family:'Inter',Helvetica]">
            Disclaimer: Mythic Index is a data analytics platform. Content
            <br />
            is provided for informational purposes only and does not
            <br />
            constitute financial advice. Magic: The Gathering is a
            <br />
            registered trademark of Wizards of the Coast.
          </p>

          {/* Copyright */}
          <p className="font-normal text-slate-400 text-xs tracking-[0] leading-4 whitespace-nowrap [font-family:'Inter',Helvetica]">
            © 2024 Mythic Index. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
