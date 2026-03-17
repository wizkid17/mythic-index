// GA4 analytics utility — all funnel events go through here

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
  }
}

function gtag(command: string, ...args: any[]) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag(command, ...args);
  }
}

// Low-level event helper
export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  gtag("event", eventName, params ?? {});
}

// ─── Waitlist Funnel Events ───────────────────────────────────────────────────

export const Analytics = {
  /** User typed into and left the First Name field with a value */
  firstNameFilled(lang: string) {
    trackEvent("waitlist_first_name_filled", { lang });
  },

  /** User typed into and left the Last Name field with a value */
  lastNameFilled(lang: string) {
    trackEvent("waitlist_last_name_filled", { lang });
  },

  /** User typed into and left the Country field with a value */
  countryFilled(lang: string) {
    trackEvent("waitlist_country_filled", { lang });
  },

  /** User typed into and left the Email field with a value */
  emailFilled(lang: string) {
    trackEvent("waitlist_email_filled", { lang });
  },

  /** User clicked the submit / Join Early Access button */
  submitClicked(lang: string) {
    trackEvent("waitlist_submit_clicked", { lang });
  },

  /** Signup completed successfully */
  submitSuccess(lang: string) {
    trackEvent("waitlist_submit_success", { lang });
    // Also fire GA4 recommended "generate_lead" conversion event
    trackEvent("generate_lead", { currency: "USD", value: 0, lang });
  },

  /** Signup failed (validation or server error) */
  submitError(lang: string, reason: string) {
    trackEvent("waitlist_submit_error", { lang, reason });
  },

  /** Language toggle clicked */
  languageSwitched(from: string, to: string) {
    trackEvent("language_switched", { from, to });
  },
};
