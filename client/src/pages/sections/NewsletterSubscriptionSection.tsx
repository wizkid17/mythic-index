export const NewsletterSubscriptionSection = (): JSX.Element => {
  return (
    <footer className="flex flex-col w-full items-center pt-20 pb-10 px-4 md:px-8 bg-white border-t border-[#d3e4e1]">
      <div className="flex flex-col items-start gap-16 w-full max-w-screen-xl">
        {/* Top section: logo + nav columns */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between w-full gap-10 md:gap-12">
          {/* Brand column */}
          <div className="flex flex-col items-start gap-5 max-w-xs">
            <div className="flex items-center gap-2">
              <img
                className="w-4 h-[18px] object-cover"
                alt="Mythic index isotype"
                src="/figmaAssets/mythic-index-isotype-1.png"
              />
              <span className="font-bold text-slate-900 text-lg tracking-[-0.45px] leading-7 whitespace-nowrap [font-family:'Inter',Helvetica]">
                Mythic Index
              </span>
            </div>
            <p className="font-normal text-slate-500 text-sm tracking-[0] leading-[22.8px] [font-family:'Inter',Helvetica]">
              The ultimate financial intelligence platform for Magic: The
              Gathering and collectible trading cards. Built by investors, for
              investors.
            </p>
          </div>

          {/* Navigation columns */}
          <div className="flex flex-wrap gap-10 md:gap-16">
            {[
              { title: "Product", links: ["Features", "Analytics", "Pricing", "Roadmap"] },
              { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
              { title: "Legal", links: ["Privacy", "Terms", "Disclaimer"] },
            ].map((col) => (
              <div key={col.title} className="flex flex-col gap-4">
                <span className="font-bold text-slate-900 text-sm tracking-[0] leading-5 [font-family:'Inter',Helvetica]">
                  {col.title}
                </span>
                {col.links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="font-normal text-slate-500 text-sm tracking-[0] leading-5 [font-family:'Inter',Helvetica] hover:text-slate-900 transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom section with disclaimer and copyright */}
        <div className="flex flex-col items-center gap-4 pt-10 w-full border-t border-[#d3e4e1]">
          <p className="font-normal text-slate-400 text-xs text-center tracking-[0] leading-[19.5px] [font-family:'Inter',Helvetica] max-w-2xl">
            Disclaimer: Mythic Index is a data analytics platform. Content is
            provided for informational purposes only and does not constitute
            financial advice. Magic: The Gathering is a registered trademark of
            Wizards of the Coast.
          </p>
          <p className="font-normal text-slate-400 text-xs tracking-[0] leading-4 whitespace-nowrap [font-family:'Inter',Helvetica]">
            © 2024 Mythic Index. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
