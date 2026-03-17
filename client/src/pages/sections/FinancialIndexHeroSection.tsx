import { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { translations, type Lang } from "@/lib/translations";
import { Analytics } from "@/lib/analytics";

const BASE_COUNT = 1950;
const ANIMATION_DURATION = 1800; // ms

function useCountUp(target: number) {
  const [display, setDisplay] = useState(BASE_COUNT);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (target === 0) return;
    const start = Date.now();
    const from = BASE_COUNT;

    const step = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / ANIMATION_DURATION, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(from + eased * (target - from)));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [target]);

  return display;
}

interface Props {
  lang?: Lang;
}

export const FinancialIndexHeroSection = ({ lang = "en" }: Props): JSX.Element => {
  const t = translations[lang].hero;
  const [, setLocation] = useLocation();
  const [form, setForm] = useState({ firstName: "", lastName: "", country: "", email: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const { data: countData } = useQuery<{ count: number }>({
    queryKey: ["/api/waitlist/count"],
    staleTime: 60_000,
  });

  const total = BASE_COUNT + (countData?.count ?? 0);
  const animatedCount = useCountUp(total);
  const formattedCount = animatedCount.toLocaleString(lang === "es" ? "es-ES" : "en-US");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    if (!e.target.value.trim()) return;
    const field = e.target.name as keyof typeof form;
    const eventMap: Record<keyof typeof form, () => void> = {
      firstName: () => Analytics.firstNameFilled(lang),
      lastName:  () => Analytics.lastNameFilled(lang),
      country:   () => Analytics.countryFilled(lang),
      email:     () => Analytics.emailFilled(lang),
    };
    eventMap[field]?.();
  };

  const handleSubmit = async () => {
    Analytics.submitClicked(lang);
    if (!form.firstName || !form.lastName || !form.country || !form.email) {
      setStatus("error");
      setMessage(t.errorEmpty);
      Analytics.submitError(lang, "validation_empty");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, lang }),
      });
      const data = await res.json();
      if (res.ok) {
        Analytics.submitSuccess(lang);
        setLocation(lang === "en" ? "/thank-you" : "/es/thank-you");
      } else {
        setStatus("error");
        setMessage(data.message ?? t.errorNetwork);
        Analytics.submitError(lang, data.message ?? "server_error");
      }
    } catch {
      setStatus("error");
      setMessage(t.errorNetwork);
      Analytics.submitError(lang, "network_error");
    }
  };

  return (
    <div className="flex w-full items-center bg-[#f6f8f7] pt-4 pb-20 px-4 md:px-8">
      <div className="flex flex-col md:flex-row w-full max-w-screen-xl mx-auto items-center gap-12 md:gap-16">
        {/* Left column: text + signup */}
        <div className="flex flex-col flex-1 gap-8 min-w-0 w-full">
          {/* Badge + Heading grouped with 16px gap */}
          <div className="flex flex-col gap-4">
            {/* Live counter badge */}
            <div className="inline-flex">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#1f70641a] rounded-full border border-solid border-[#1f706433]">
                <div className="flex w-2 h-2 items-center justify-center relative flex-shrink-0">
                  <div className="absolute w-full h-full top-0 left-0 bg-[#1f7064] rounded-full opacity-75" />
                  <div className="relative w-2 h-2 bg-[#1f7064] rounded-full" />
                </div>
                <div className="font-bold text-[#1f7064] text-xs tracking-[0.60px] leading-4 [font-family:'Inter',Helvetica]">
                  {t.badgePrefix}
                  <span className="tabular-nums">{formattedCount}</span>
                  {t.badgeSuffix}
                </div>
              </div>
            </div>

            {/* Heading and description */}
            <div className="flex flex-col gap-5">
              <div className="[font-family:'Inter',Helvetica] font-normal text-transparent text-4xl md:text-5xl tracking-[-0.90px] md:tracking-[-1.20px] leading-[1.1]">
                <span className="font-black text-slate-900">
                  {t.headingBlack.split("\n").map((line, i, arr) => (
                    i < arr.length - 1 ? <span key={i}>{line}<br /></span> : <span key={i}>{line}</span>
                  ))}
                </span>
                <span className="font-black text-[#1f7064]">{t.headingGreen}</span>
              </div>

              <p className="[font-family:'Inter',Helvetica] font-normal text-slate-600 text-lg md:text-xl tracking-[0] leading-[1.65] max-w-lg">
                {t.description}
              </p>
            </div>
          </div>

          {/* Signup card */}
          <Card className="w-full md:max-w-md bg-white rounded-2xl border border-solid border-[#d3e4e1] shadow-[0px_8px_10px_-6px_#0000001a,0px_20px_25px_-5px_#0000001a]">
            <CardContent className="p-3">
              {status === "success" ? (
                <div className="flex flex-col items-center gap-3 py-6 px-4 text-center">
                  <div className="w-10 h-10 rounded-full bg-[#1f70641a] flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-[#1f7064]" />
                  </div>
                  <p className="font-bold text-slate-900 text-base [font-family:'Inter',Helvetica]">
                    {message}
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-3 w-full">
                  {/* First Name + Last Name row */}
                  <div className="flex gap-2 w-full">
                    <div className="relative flex-1">
                      <div className="flex items-center w-full bg-[#e9f1f0] rounded-xl overflow-hidden">
                        <img className="absolute left-3 w-4 h-auto z-10" alt="User icon" src="/figmaAssets/container-8.svg" />
                        <Input
                          data-testid="input-first-name"
                          name="firstName"
                          value={form.firstName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className="pl-10 pr-4 pt-[13px] pb-3.5 bg-[#e9f1f0] border-none rounded-xl text-gray-500 text-sm [font-family:'Inter',Helvetica] font-normal leading-normal focus-visible:ring-0 focus-visible:ring-offset-0 h-auto placeholder:text-gray-500"
                          placeholder={t.firstName}
                        />
                      </div>
                    </div>
                    <div className="relative flex-1">
                      <div className="flex items-center w-full bg-[#e9f1f0] rounded-xl overflow-hidden">
                        <img className="absolute left-3 w-4 h-auto z-10" alt="User icon" src="/figmaAssets/container-8.svg" />
                        <Input
                          data-testid="input-last-name"
                          name="lastName"
                          value={form.lastName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className="pl-10 pr-4 pt-[13px] pb-3.5 bg-[#e9f1f0] border-none rounded-xl text-gray-500 text-sm [font-family:'Inter',Helvetica] font-normal leading-normal focus-visible:ring-0 focus-visible:ring-offset-0 h-auto placeholder:text-gray-500"
                          placeholder={t.lastName}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Country input */}
                  <div className="relative w-full">
                    <div className="flex items-center w-full bg-[#e9f1f0] rounded-xl overflow-hidden">
                      <img className="absolute left-3 w-4 h-auto z-10" alt="Country icon" src="/figmaAssets/container-3.svg" />
                      <Input
                        data-testid="input-country"
                        name="country"
                        value={form.country}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="pl-10 pr-4 pt-[13px] pb-3.5 bg-[#e9f1f0] border-none rounded-xl text-gray-500 text-sm [font-family:'Inter',Helvetica] font-normal leading-normal focus-visible:ring-0 focus-visible:ring-offset-0 h-auto placeholder:text-gray-500"
                        placeholder={t.country}
                      />
                    </div>
                  </div>

                  {/* Email input */}
                  <div className="relative w-full">
                    <div className="flex items-center w-full bg-[#e9f1f0] rounded-xl overflow-hidden">
                      <img className="absolute left-3 w-5 h-auto z-10" alt="Email icon" src="/figmaAssets/container-6.svg" />
                      <Input
                        data-testid="input-email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="pl-10 pr-4 pt-[13px] pb-3.5 bg-[#e9f1f0] border-none rounded-xl text-gray-500 text-sm [font-family:'Inter',Helvetica] font-normal leading-normal focus-visible:ring-0 focus-visible:ring-offset-0 h-auto placeholder:text-gray-500"
                        placeholder={t.email}
                        type="email"
                      />
                    </div>
                  </div>

                  {/* Error message */}
                  {status === "error" && (
                    <p className="text-red-500 text-xs [font-family:'Inter',Helvetica] px-1">{message}</p>
                  )}

                  {/* Submit button */}
                  <Button
                    data-testid="button-join-waitlist"
                    onClick={handleSubmit}
                    disabled={status === "loading"}
                    className="flex justify-center items-center gap-2 w-full bg-[#1f7064] hover:bg-[#185d52] rounded-xl py-4 h-auto disabled:opacity-70"
                  >
                    <span className="font-bold text-white text-base text-center tracking-[0] leading-6 whitespace-nowrap [font-family:'Inter',Helvetica]">
                      {status === "loading" ? t.joiningBtn : t.joinBtn}
                    </span>
                    {status !== "loading" && (
                      <img className="flex-shrink-0" alt="Arrow icon" src="/figmaAssets/container-9.svg" />
                    )}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right column: chart */}
        <div className="w-full md:flex-1 md:min-w-0">
          <img className="w-full h-auto" alt="Financial chart" src="/figmaAssets/container-10.svg" />
        </div>
      </div>
    </div>
  );
};
