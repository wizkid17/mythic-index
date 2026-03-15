import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export const FinancialIndexHeroSection = (): JSX.Element => {
  const [form, setForm] = useState({ firstName: "", lastName: "", country: "", email: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (!form.firstName || !form.lastName || !form.country || !form.email) {
      setStatus("error");
      setMessage("Please fill in all fields.");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMessage("You're on the list! We'll be in touch.");
        setForm({ firstName: "", lastName: "", country: "", email: "" });
      } else {
        setStatus("error");
        setMessage(data.message ?? "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  return (
    <div className="flex w-full items-center bg-[#f6f8f7] pt-4 pb-20 px-4 md:px-8">
      <div className="flex flex-col md:flex-row w-full max-w-screen-xl mx-auto items-center gap-12 md:gap-16">
        {/* Left column: text + signup */}
        <div className="flex flex-col flex-1 gap-8 min-w-0 w-full">
          {/* Badge + Heading grouped with 16px gap */}
          <div className="flex flex-col gap-4">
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
              <div className="[font-family:'Inter',Helvetica] font-normal text-transparent text-4xl md:text-5xl tracking-[-0.90px] md:tracking-[-1.20px] leading-[1.1]">
                <span className="font-black text-slate-900">
                  The Financial Index
                  <br />
                  for{" "}
                </span>
                <span className="font-black text-[#1f7064]">Trading Cards</span>
              </div>

              <p className="[font-family:'Inter',Helvetica] font-normal text-slate-600 text-lg md:text-xl tracking-[0] leading-[1.65] max-w-lg">
                Track real-time prices and analyze sealed investments with
                investor-grade precision. Professional analytics for the modern
                Magic: The Gathering collector.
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
                        <img
                          className="absolute left-3 w-4 h-auto z-10"
                          alt="User icon"
                          src="/figmaAssets/container-8.svg"
                        />
                        <Input
                          name="firstName"
                          value={form.firstName}
                          onChange={handleChange}
                          className="pl-10 pr-4 pt-[13px] pb-3.5 bg-[#e9f1f0] border-none rounded-xl text-gray-500 text-sm [font-family:'Inter',Helvetica] font-normal leading-normal focus-visible:ring-0 focus-visible:ring-offset-0 h-auto placeholder:text-gray-500"
                          placeholder="First name"
                        />
                      </div>
                    </div>
                    <div className="relative flex-1">
                      <div className="flex items-center w-full bg-[#e9f1f0] rounded-xl overflow-hidden">
                        <img
                          className="absolute left-3 w-4 h-auto z-10"
                          alt="User icon"
                          src="/figmaAssets/container-8.svg"
                        />
                        <Input
                          name="lastName"
                          value={form.lastName}
                          onChange={handleChange}
                          className="pl-10 pr-4 pt-[13px] pb-3.5 bg-[#e9f1f0] border-none rounded-xl text-gray-500 text-sm [font-family:'Inter',Helvetica] font-normal leading-normal focus-visible:ring-0 focus-visible:ring-offset-0 h-auto placeholder:text-gray-500"
                          placeholder="Last name"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Country input */}
                  <div className="relative w-full">
                    <div className="flex items-center w-full bg-[#e9f1f0] rounded-xl overflow-hidden">
                      <img
                        className="absolute left-3 w-4 h-auto z-10"
                        alt="Country icon"
                        src="/figmaAssets/container-3.svg"
                      />
                      <Input
                        name="country"
                        value={form.country}
                        onChange={handleChange}
                        className="pl-10 pr-4 pt-[13px] pb-3.5 bg-[#e9f1f0] border-none rounded-xl text-gray-500 text-sm [font-family:'Inter',Helvetica] font-normal leading-normal focus-visible:ring-0 focus-visible:ring-offset-0 h-auto placeholder:text-gray-500"
                        placeholder="Country"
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
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="pl-10 pr-4 pt-[13px] pb-3.5 bg-[#e9f1f0] border-none rounded-xl text-gray-500 text-sm [font-family:'Inter',Helvetica] font-normal leading-normal focus-visible:ring-0 focus-visible:ring-offset-0 h-auto placeholder:text-gray-500"
                        placeholder="Enter your email"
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
                    onClick={handleSubmit}
                    disabled={status === "loading"}
                    className="flex justify-center items-center gap-2 w-full bg-[#1f7064] hover:bg-[#185d52] rounded-xl py-4 h-auto disabled:opacity-70"
                  >
                    <span className="font-bold text-white text-base text-center tracking-[0] leading-6 whitespace-nowrap [font-family:'Inter',Helvetica]">
                      {status === "loading" ? "Joining..." : "Join Early Access"}
                    </span>
                    {status !== "loading" && (
                      <img
                        className="flex-shrink-0"
                        alt="Arrow icon"
                        src="/figmaAssets/container-9.svg"
                      />
                    )}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right column: chart (full width on mobile, side-by-side on desktop) */}
        <div className="w-full md:flex-1 md:min-w-0">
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
