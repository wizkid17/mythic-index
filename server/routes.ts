import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWaitlistSchema } from "@shared/schema";
import { ZodError } from "zod";
import { z } from "zod";
import { sendWaitlistWelcomeEmail } from "./resend";
import type { Lang } from "./emailContent";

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
