import { emailContent, type Lang } from "./emailContent";

export function buildWaitlistEmail(
  firstName: string,
  lang: Lang = "en",
  trackingPixelUrl?: string,
  baseUrl?: string
): string {
  const t = emailContent[lang] ?? emailContent.en;

  // Real logo hosted on the app domain — falls back to styled text if no baseUrl
  const logoUrl = baseUrl ? `${baseUrl}/figmaAssets/mythic-index-logo-1.png` : null;

  const logoHtml = logoUrl
    ? `<img src="${logoUrl}" alt="Mythic Index" width="200" height="40"
         style="display:block;width:200px;height:auto;max-width:200px;border:0;" />`
    : `<table role="presentation" cellspacing="0" cellpadding="0" border="0">
        <tr>
          <td style="background:#1f7064;border-radius:10px;padding:10px 12px;vertical-align:middle;">
            <span style="font-size:20px;">&#x1F4C8;</span>
          </td>
          <td style="padding-left:12px;vertical-align:middle;">
            <span style="font-weight:900;font-size:17px;letter-spacing:2.5px;color:#0f172a;font-family:Inter,Helvetica,Arial,sans-serif;">MYTHIC INDEX</span>
          </td>
        </tr>
      </table>`;

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${t.subject}</title>
  <style>
    @media only screen and (max-width: 620px) {
      .email-outer { width: 100% !important; }
      .name-row td { display: block !important; width: 100% !important; box-sizing: border-box !important; }
      .name-row td:first-child { padding-bottom: 8px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#f0f4f3;font-family:Inter,Helvetica,Arial,sans-serif;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#f0f4f3">
  <tr>
    <td align="center" style="padding:32px 16px;">

      <!-- MAIN CARD: 600px for desktop, 100% on mobile -->
      <table class="email-outer" role="presentation" width="600" cellspacing="0" cellpadding="0" border="0"
        style="max-width:600px;width:100%;border-radius:20px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,0.12);">

        <!-- ── LOGO HEADER ── -->
        <tr>
          <td style="background:#ffffff;padding:32px 40px 24px 40px;">
            ${logoHtml}
          </td>
        </tr>

        <!-- ── HERO SECTION ── -->
        <tr>
          <td style="background:#ffffff;padding:8px 40px 40px 40px;text-align:center;">
            <h1 style="margin:0 0 20px 0;font-size:38px;font-weight:900;color:#0f172a;line-height:1.1;letter-spacing:-0.5px;font-family:Inter,Helvetica,Arial,sans-serif;">
              ${t.heading}
            </h1>
            <p style="margin:0;font-size:16px;font-weight:400;color:#64748b;line-height:1.75;font-family:Inter,Helvetica,Arial,sans-serif;max-width:460px;display:inline-block;">
              Welcome, <strong style="color:#0f172a;">${firstName}</strong>. ${t.body}
            </p>
          </td>
        </tr>

        <!-- ── DIVIDER ── -->
        <tr>
          <td style="background:#ffffff;padding:0 40px;">
            <div style="border-top:1px solid #e2ece9;"></div>
          </td>
        </tr>

        <!-- ── REFERRAL CARD ── -->
        <tr>
          <td style="background:#ffffff;padding:28px 40px;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
              style="background:#f0f4f3;border-radius:16px;">
              <tr>
                <td style="padding:36px 40px;text-align:center;">
                  <div style="font-size:36px;margin-bottom:16px;line-height:1;">&#x1F680;</div>
                  <h2 style="margin:0 0 10px 0;font-size:20px;font-weight:800;color:#0f172a;font-family:Inter,Helvetica,Arial,sans-serif;">
                    ${t.referralHeading}
                  </h2>
                  <p style="margin:0 0 24px 0;font-size:15px;color:#64748b;line-height:1.6;font-family:Inter,Helvetica,Arial,sans-serif;">
                    ${t.referralBody}
                  </p>
                  <a href="#" style="display:inline-block;background:#1f7064;color:#ffffff;font-size:15px;font-weight:700;font-family:Inter,Helvetica,Arial,sans-serif;padding:14px 32px;border-radius:10px;text-decoration:none;letter-spacing:0.3px;">
                    ${t.referralBtn}
                  </a>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- ── FEATURES: DARK SECTION — 3 columns on desktop ── -->
        <tr>
          <td style="background:#111827;padding:44px 40px 36px;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
              <tr>
                <!-- Market Data -->
                <td width="33%" style="text-align:center;padding:0 12px 0 0;vertical-align:top;">
                  <div style="font-size:32px;margin-bottom:10px;line-height:1;">&#x1F4C9;</div>
                  <p style="margin:0;font-size:10px;font-weight:700;letter-spacing:2px;color:#94a3b8;font-family:Inter,Helvetica,Arial,sans-serif;text-transform:uppercase;">
                    ${t.featureMarket}
                  </p>
                </td>
                <!-- Divider -->
                <td width="1" style="background:#1f2937;padding:0;"></td>
                <!-- Portfolio -->
                <td width="33%" style="text-align:center;padding:0 12px;vertical-align:top;">
                  <div style="font-size:32px;margin-bottom:10px;line-height:1;">&#x1F4BC;</div>
                  <p style="margin:0;font-size:10px;font-weight:700;letter-spacing:2px;color:#94a3b8;font-family:Inter,Helvetica,Arial,sans-serif;text-transform:uppercase;">
                    ${t.featurePortfolio}
                  </p>
                </td>
                <!-- Divider -->
                <td width="1" style="background:#1f2937;padding:0;"></td>
                <!-- Marketplace -->
                <td width="33%" style="text-align:center;padding:0 0 0 12px;vertical-align:top;">
                  <div style="font-size:32px;margin-bottom:10px;line-height:1;">&#x1F3EA;</div>
                  <p style="margin:0;font-size:10px;font-weight:700;letter-spacing:2px;color:#94a3b8;font-family:Inter,Helvetica,Arial,sans-serif;text-transform:uppercase;">
                    ${t.featureMarketplace}
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- ── FOOTER ── -->
        <tr>
          <td style="background:#111827;padding:0 40px 40px;border-top:1px solid #1f2937;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
              <tr>
                <td style="text-align:center;padding-bottom:14px;padding-top:28px;">
                  <span style="font-size:22px;color:#475569;">&#x1F4F7;</span>
                </td>
              </tr>
              <tr>
                <td style="text-align:center;">
                  <p style="margin:0 0 12px 0;font-size:9px;font-weight:600;letter-spacing:1px;color:#475569;line-height:1.8;font-family:Inter,Helvetica,Arial,sans-serif;text-transform:uppercase;">
                    ${t.disclaimer}
                  </p>
                  <p style="margin:0;font-size:11px;color:#475569;font-family:Inter,Helvetica,Arial,sans-serif;">
                    ${t.copyright}
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>

      </table>
      <!-- /MAIN CARD -->

    </td>
  </tr>
</table>
${trackingPixelUrl
  ? `<!-- Email open tracking pixel -->
<img src="${trackingPixelUrl}" width="1" height="1" border="0" alt="" style="display:block;width:1px;height:1px;border:0;" />`
  : ""}
</body>
</html>`;
}
