// Resend email integration — via Replit Connectors
import { Resend } from "resend";
import { buildWaitlistEmail } from "./emailTemplate";
import { emailContent, type Lang } from "./emailContent";

let connectionSettings: any;

async function getCredentials() {
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY
    ? "repl " + process.env.REPL_IDENTITY
    : process.env.WEB_REPL_RENEWAL
    ? "depl " + process.env.WEB_REPL_RENEWAL
    : null;

  if (!xReplitToken) {
    throw new Error("X-Replit-Token not found for repl/depl");
  }

  connectionSettings = await fetch(
    "https://" +
      hostname +
      "/api/v2/connection?include_secrets=true&connector_names=resend",
    {
      headers: {
        Accept: "application/json",
        "X-Replit-Token": xReplitToken,
      },
    }
  )
    .then((res) => res.json())
    .then((data) => data.items?.[0]);

  if (!connectionSettings || !connectionSettings.settings.api_key) {
    throw new Error("Resend not connected");
  }

  return {
    apiKey: connectionSettings.settings.api_key as string,
    fromEmail: connectionSettings.settings.from_email as string | undefined,
  };
}

// WARNING: Never cache this client — tokens expire.
export async function getUncachableResendClient() {
  const { apiKey, fromEmail } = await getCredentials();
  return {
    client: new Resend(apiKey),
    fromEmail: fromEmail ?? "onboarding@resend.dev",
  };
}

export async function sendWaitlistWelcomeEmail(opts: {
  toEmail: string;
  firstName: string;
  lang?: Lang;
  entryId?: string;
}) {
  const { toEmail, firstName, lang = "en", entryId } = opts;
  const subject = emailContent[lang]?.subject ?? emailContent.en.subject;

  // Build tracking pixel URL — works in production when APP_URL is set
  // In Replit dev the REPLIT_DEV_DOMAIN env var provides the current domain
  const baseUrl =
    process.env.APP_URL ||
    (process.env.REPLIT_DEV_DOMAIN ? `https://${process.env.REPLIT_DEV_DOMAIN}` : null);

  const pixelUrl =
    baseUrl && entryId
      ? `${baseUrl}/api/track/open?id=${encodeURIComponent(entryId)}&lang=${lang}`
      : undefined;

  const html = buildWaitlistEmail(firstName, lang, pixelUrl, baseUrl ?? undefined);

  try {
    const { client, fromEmail } = await getUncachableResendClient();
    const result = await client.emails.send({
      from: `Mythic Index <${fromEmail}>`,
      to: toEmail,
      subject,
      html,
    });
    console.log("[Resend] Welcome email sent:", result);
  } catch (err) {
    console.error("[Resend] Failed to send welcome email:", err);
  }
}
