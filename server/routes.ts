import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWaitlistSchema } from "@shared/schema";
import { ZodError } from "zod";
import { z } from "zod";
import { sendWaitlistWelcomeEmail } from "./resend";
import type { Lang } from "./emailContent";

// Minimal 1×1 transparent GIF (35 bytes)
const TRACKING_PIXEL = Buffer.from(
  "47494638396101000100800000ffffff00000021f90400000000002c00000000010001000002024401003b",
  "hex"
);

const SUPPORTED_LANGS: Lang[] = ["en", "es"];

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // POST /api/waitlist – submit a new waitlist entry
  app.post("/api/waitlist", async (req, res) => {
    try {
      const data = insertWaitlistSchema.parse(req.body);

      // Extract optional lang — defaults to "en", validated against known langs
      const rawLang = req.body?.lang;
      const lang: Lang = SUPPORTED_LANGS.includes(rawLang) ? rawLang : "en";

      const entry = await storage.createWaitlistEntry(data);

      // Fire-and-forget welcome email — don't block the response
      sendWaitlistWelcomeEmail({
        toEmail: data.email,
        firstName: data.firstName,
        lang,
        entryId: entry.id,
      }).catch((err) => console.error("[email] welcome send failed:", err));

      res.status(201).json({ success: true, entry });
    } catch (err) {
      if (err instanceof ZodError) {
        return res.status(400).json({ success: false, message: err.errors[0].message });
      }
      const message = (err as any)?.message ?? "Server error";
      if (message.includes("unique")) {
        return res.status(409).json({ success: false, message: "This email is already on the waitlist." });
      }
      console.error(err);
      res.status(500).json({ success: false, message: "Server error" });
    }
  });

  // GET /api/waitlist/count – returns real signup count (used for live badge counter)
  app.get("/api/waitlist/count", async (_req, res) => {
    const count = await storage.getWaitlistCount();
    res.json({ count });
  });

  // GET /api/track/open – email open tracking pixel
  // Returns a 1×1 transparent GIF and sends a GA4 Measurement Protocol hit
  app.get("/api/track/open", async (req, res) => {
    // Return the pixel immediately — never block on downstream tracking
    res.setHeader("Content-Type", "image/gif");
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, private");
    res.setHeader("Pragma", "no-cache");
    res.setHeader("Expires", "0");
    res.end(TRACKING_PIXEL);

    // GA4 Measurement Protocol — fires if GA_API_SECRET is configured
    const apiSecret = process.env.GA_API_SECRET;
    const measurementId = "G-WCH6823SJE";
    const entryId = (req.query.id as string) ?? "unknown";
    const lang = (req.query.lang as string) ?? "en";

    if (apiSecret) {
      try {
        await fetch(
          `https://www.google-analytics.com/mp/collect?measurement_id=${measurementId}&api_secret=${apiSecret}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              client_id: entryId, // use waitlist ID as stable pseudonymous client ID
              events: [
                {
                  name: "email_open",
                  params: {
                    entry_id: entryId,
                    lang,
                    engagement_time_msec: "1",
                  },
                },
              ],
            }),
          }
        );
        console.log(`[GA4 MP] email_open tracked for entry ${entryId} (${lang})`);
      } catch (err) {
        console.error("[GA4 MP] email_open tracking failed:", err);
      }
    } else {
      console.log(`[track] email_open: entry=${entryId} lang=${lang} (GA_API_SECRET not set — set it to forward to GA4)`);
    }
  });

  // GET /api/waitlist/download – download all entries as CSV
  app.get("/api/waitlist/download", async (req, res) => {
    const secret = process.env.DOWNLOAD_SECRET;
    if (secret && req.query.secret !== secret) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const entries = await storage.getAllWaitlistEntries();
    const header = "id,first_name,last_name,country,email,created_at\n";
    const rows = entries
      .map((e) =>
        [e.id, e.firstName, e.lastName, e.country, e.email, e.createdAt.toISOString()]
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", "attachment; filename=waitlist.csv");
    res.send(header + rows);
  });

  return httpServer;
}
