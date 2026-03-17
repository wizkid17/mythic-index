import { useLocation } from "wouter";
import { translations, type Lang } from "@/lib/translations";
import { CheckCircle, Mail, Bell, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  lang?: Lang;
}

export const ThankYou = ({ lang = "en" }: Props): JSX.Element => {
  const t = translations[lang].thankYou;
  const [, setLocation] = useLocation();
  const homePath = lang === "en" ? "/" : "/es";
  const otherLang = lang === "en" ? "es" : "en";
  const otherPath = lang === "en" ? "/es/thank-you" : "/thank-you";

  const steps = [
    { icon: Mail,      title: t.step1Title, desc: t.step1Desc },
    { icon: Bell,      title: t.step2Title, desc: t.step2Desc },
    { icon: Share2,    title: t.step3Title, desc: t.step3Desc },
  ];

  return (
    <div className="min-h-screen bg-[#f6f8f7] flex flex-col">
      {/* Header */}
      <header className="flex w-full flex-col items-start bg-[#ffffffcc] border-b border-[#d3e4e1] backdrop-blur-[6px] sticky top-0 z-50">
        <div className="flex w-full max-w-screen-xl mx-auto h-16 items-center justify-between px-4 md:px-8">
          <button onClick={() => setLocation(homePath)} className="inline-flex items-center gap-2">
            <img
              className="w-[114px] md:w-[140px] h-auto object-cover"
              alt="Mythic Index logo"
              src="/figmaAssets/mythic-index-logo-1.png"
            />
          </button>
          <button
            onClick={() => setLocation(otherPath)}
            className="inline-flex gap-1.5 px-3 py-2 bg-[#e9f1f0] rounded-lg border border-solid border-[#d3e4e1] items-center hover:bg-[#d3e4e1] transition-colors"
          >
            <span className="font-bold text-slate-900 text-xs [font-family:'Inter',Helvetica]">
              {lang.toUpperCase()}
            </span>
            <img alt="Language" src="/figmaAssets/container-3.svg" />
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16 md:py-24">
        <div className="flex flex-col items-center max-w-xl w-full text-center gap-8">

          {/* Success icon */}
          <div className="flex items-center justify-center w-20 h-20 rounded-full bg-[#e6f4f1] border-2 border-[#1f7064]">
            <CheckCircle className="w-10 h-10 text-[#1f7064]" strokeWidth={2} />
          </div>

          {/* Heading */}
          <div className="flex flex-col gap-3">
            <h1
              className="[font-family:'Inter',Helvetica] font-bold text-slate-900 text-4xl md:text-5xl tracking-tight leading-tight"
              data-testid="text-thank-you-title"
            >
              {t.title}
            </h1>
            <p
              className="[font-family:'Inter',Helvetica] font-normal text-slate-500 text-lg leading-relaxed"
              data-testid="text-thank-you-subtitle"
            >
              {t.subtitle}
            </p>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mt-2">
            {steps.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-3 p-5 bg-white rounded-2xl border border-[#d3e4e1] shadow-sm"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#e6f4f1]">
                  <Icon className="w-5 h-5 text-[#1f7064]" strokeWidth={1.8} />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="[font-family:'Inter',Helvetica] font-semibold text-slate-800 text-sm leading-snug">
                    {title}
                  </p>
                  <p className="[font-family:'Inter',Helvetica] font-normal text-slate-400 text-xs leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Back CTA */}
          <Button
            onClick={() => setLocation(homePath)}
            data-testid="button-back-home"
            className="inline-flex justify-center px-8 py-3 bg-[#1f7064] rounded-lg shadow-sm items-center h-auto hover:bg-[#1a5f55] border-none mt-2"
          >
            <span className="font-bold text-white text-sm [font-family:'Inter',Helvetica]">
              {t.backHome}
            </span>
          </Button>
        </div>
      </main>

      {/* Minimal footer */}
      <footer className="py-6 border-t border-[#d3e4e1] text-center">
        <p className="[font-family:'Inter',Helvetica] font-normal text-slate-400 text-xs">
          {translations[lang].footer.copyright}
        </p>
      </footer>
    </div>
  );
};
