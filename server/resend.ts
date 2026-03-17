// Resend email integration — via Replit Connectors
import { Resend } from "resend";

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
// Call this function fresh on every use.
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
  lang?: "en" | "es";
}) {
  const { toEmail, firstName, lang = "en" } = opts;

  const isES = lang === "es";

  const subject = isES
    ? "¡Bienvenido a Mythic Index!"
    : "Welcome to Mythic Index!";

  const html = isES
    ? `
    <div style="font-family: Inter, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a;">
      <div style="background: #1f7064; padding: 32px 40px; border-radius: 16px 16px 0 0;">
        <h1 style="color: white; margin: 0; font-size: 24px; font-weight: 900;">Mythic Index</h1>
      </div>
      <div style="background: #f6f8f7; padding: 40px; border-radius: 0 0 16px 16px; border: 1px solid #d3e4e1; border-top: none;">
        <h2 style="font-size: 20px; font-weight: 800; margin: 0 0 16px;">Hola, ${firstName} 👋</h2>
        <p style="color: #475569; line-height: 1.65; margin: 0 0 16px;">
          ¡Estás oficialmente en la lista de espera de <strong>Mythic Index</strong>! Te notificaremos en cuanto tengamos acceso disponible para ti.
        </p>
        <p style="color: #475569; line-height: 1.65; margin: 0 0 24px;">
          Mythic Index es la plataforma definitiva de inteligencia financiera para Magic: The Gathering — precios en tiempo real, analítica de sellados y gestión de cartera, todo en un solo lugar.
        </p>
        <div style="background: #1f7064; border-radius: 12px; padding: 24px; margin: 0 0 24px;">
          <p style="color: rgba(255,255,255,0.85); font-size: 14px; margin: 0 0 8px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase;">Lo que te espera</p>
          <ul style="color: white; margin: 0; padding-left: 20px; line-height: 1.9;">
            <li>Índice de precios global en tiempo real</li>
            <li>Analítica avanzada de productos sellados</li>
            <li>Alertas de mercado personalizadas</li>
          </ul>
        </div>
        <p style="color: #94a3b8; font-size: 13px; margin: 0;">
          © 2024 Mythic Index. Todos los derechos reservados.
        </p>
      </div>
    </div>
    `
    : `
    <div style="font-family: Inter, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a;">
      <div style="background: #1f7064; padding: 32px 40px; border-radius: 16px 16px 0 0;">
        <h1 style="color: white; margin: 0; font-size: 24px; font-weight: 900;">Mythic Index</h1>
      </div>
      <div style="background: #f6f8f7; padding: 40px; border-radius: 0 0 16px 16px; border: 1px solid #d3e4e1; border-top: none;">
        <h2 style="font-size: 20px; font-weight: 800; margin: 0 0 16px;">Hey ${firstName} 👋</h2>
        <p style="color: #475569; line-height: 1.65; margin: 0 0 16px;">
          You're officially on the <strong>Mythic Index</strong> waitlist! We'll notify you as soon as access opens up for you.
        </p>
        <p style="color: #475569; line-height: 1.65; margin: 0 0 24px;">
          Mythic Index is the ultimate financial intelligence platform for Magic: The Gathering — real-time prices, sealed analytics, and portfolio management all in one place.
        </p>
        <div style="background: #1f7064; border-radius: 12px; padding: 24px; margin: 0 0 24px;">
          <p style="color: rgba(255,255,255,0.85); font-size: 14px; margin: 0 0 8px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase;">What's coming for you</p>
          <ul style="color: white; margin: 0; padding-left: 20px; line-height: 1.9;">
            <li>Unified real-time global price index</li>
            <li>Advanced sealed product analytics</li>
            <li>Personalized market alerts</li>
          </ul>
        </div>
        <p style="color: #94a3b8; font-size: 13px; margin: 0;">
          © 2024 Mythic Index. All rights reserved.
        </p>
      </div>
    </div>
    `;

  try {
    const { client, fromEmail } = await getUncachableResendClient();
    await client.emails.send({
      from: `Mythic Index <${fromEmail}>`,
      to: toEmail,
      subject,
      html,
    });
  } catch (err) {
    console.error("[Resend] Failed to send welcome email:", err);
  }
}
