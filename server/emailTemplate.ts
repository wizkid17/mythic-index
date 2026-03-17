import { emailContent, type Lang } from "./emailContent";

export function buildWaitlistEmail(
  firstName: string,
  lang: Lang = "en",
  trackingPixelUrl?: string
): string {
  const t = emailContent[lang] ?? emailContent.en;

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${t.subject}</title>
</head>
<body style="margin:0;padding:0;background-color:#f0f4f3;font-family:Inter,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#f0f4f3">
    <tr>
      <td align="center" style="padding:24px 0;">

        <!-- OUTER CARD -->
        <table role="presentation" width="390" cellspacing="0" cellpadding="0" border="0"
          style="max-width:390px;width:100%;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.10);">

          <!-- ── LOGO HEADER ── -->
          <tr>
            <td style="background:#ffffff;padding:28px 28px 20px 28px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td>
                    <!-- Hexagonal logo icon -->
                    <div style="display:inline-block;width:48px;height:48px;background:linear-gradient(135deg,#1f7064 60%,#c5a059 100%);border-radius:12px;text-align:center;line-height:48px;font-size:24px;vertical-align:middle;">
                      &#x1F4C8;
                    </div>
                  </td>
                  <td style="padding-left:12px;vertical-align:middle;">
                    <span style="font-weight:900;font-size:17px;letter-spacing:2.5px;color:#0f172a;font-family:Inter,Helvetica,Arial,sans-serif;">MYTHIC INDEX</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ── HERO SECTION ── -->
          <tr>
            <td style="background:#ffffff;padding:8px 28px 32px 28px;text-align:center;">
              <h1 style="margin:0 0 20px 0;font-size:32px;font-weight:900;color:#0f172a;line-height:1.15;letter-spacing:-0.5px;font-family:Inter,Helvetica,Arial,sans-serif;">
                ${t.heading}
              </h1>
              <p style="margin:0;font-size:15px;font-weight:400;color:#64748b;line-height:1.7;font-family:Inter,Helvetica,Arial,sans-serif;">
                Welcome, <strong style="color:#0f172a;">${firstName}</strong>. ${t.body}
              </p>
            </td>
          </tr>

          <!-- ── DIVIDER ── -->
          <tr>
            <td style="background:#ffffff;padding:0 28px;">
              <div style="border-top:1px solid #e2ece9;"></div>
            </td>
          </tr>

          <!-- ── REFERRAL CARD ── -->
          <tr>
            <td style="background:#ffffff;padding:24px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
                style="background:#f0f4f3;border-radius:16px;overflow:hidden;">
                <tr>
                  <td style="padding:28px 24px;text-align:center;">
                    <!-- Rocket icon -->
                    <div style="font-size:32px;margin-bottom:14px;">&#x1F680;</div>
                    <h2 style="margin:0 0 8px 0;font-size:17px;font-weight:800;color:#0f172a;font-family:Inter,Helvetica,Arial,sans-serif;">
                      ${t.referralHeading}
                    </h2>
                    <p style="margin:0 0 20px 0;font-size:14px;color:#64748b;line-height:1.6;font-family:Inter,Helvetica,Arial,sans-serif;">
                      ${t.referralBody}
                    </p>
                    <!-- Green CTA button -->
                    <a href="#" style="display:inline-block;background:#1f7064;color:#ffffff;font-size:14px;font-weight:700;font-family:Inter,Helvetica,Arial,sans-serif;padding:12px 24px;border-radius:8px;text-decoration:none;letter-spacing:0.3px;">
                      ${t.referralBtn}
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ── FEATURES: DARK SECTION ── -->
          <tr>
            <td style="background:#111827;padding:36px 28px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">

                <!-- Market Data -->
                <tr>
                  <td style="text-align:center;padding-bottom:28px;">
                    <div style="font-size:28px;margin-bottom:8px;">&#x1F4C9;</div>
                    <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:2px;color:#94a3b8;font-family:Inter,Helvetica,Arial,sans-serif;">
                      ${t.featureMarket}
                    </p>
                  </td>
                </tr>

                <!-- Divider -->
                <tr>
                  <td style="padding:0 40px 28px;">
                    <div style="border-top:1px solid #1f2937;"></div>
                  </td>
                </tr>

                <!-- Portfolio -->
                <tr>
                  <td style="text-align:center;padding-bottom:28px;">
                    <div style="font-size:28px;margin-bottom:8px;">&#x1F4BC;</div>
                    <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:2px;color:#94a3b8;font-family:Inter,Helvetica,Arial,sans-serif;">
                      ${t.featurePortfolio}
                    </p>
                  </td>
                </tr>

                <!-- Divider -->
                <tr>
                  <td style="padding:0 40px 28px;">
                    <div style="border-top:1px solid #1f2937;"></div>
                  </td>
                </tr>

                <!-- Marketplace -->
                <tr>
                  <td style="text-align:center;padding-bottom:12px;">
                    <div style="font-size:28px;margin-bottom:8px;">&#x1F3EA;</div>
                    <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:2px;color:#94a3b8;font-family:Inter,Helvetica,Arial,sans-serif;">
                      ${t.featureMarketplace}
                    </p>
                  </td>
                </tr>

              </table>
            </td>
          </tr>

          <!-- ── FOOTER ── -->
          <tr>
            <td style="background:#111827;padding:0 28px 36px;border-top:1px solid #1f2937;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="text-align:center;padding-bottom:16px;">
                    <!-- Instagram icon placeholder -->
                    <div style="font-size:22px;color:#475569;">&#x1F4F7;</div>
                  </td>
                </tr>
                <tr>
                  <td style="text-align:center;">
                    <p style="margin:0 0 12px 0;font-size:9px;font-weight:600;letter-spacing:1px;color:#475569;line-height:1.7;font-family:Inter,Helvetica,Arial,sans-serif;text-transform:uppercase;">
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
        <!-- /OUTER CARD -->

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
