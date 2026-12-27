import { createFileRoute } from "@tanstack/react-router";
import { contactSchema } from "@/lib/contact";
import { CONTACT } from "@/lib/site-content";

/*
 * Emails an enquiry to the team through Resend. Set in the DigitalOcean app:
 *   RESEND_API_KEY  required; without it this returns 503 and the form offers email instead
 *   CONTACT_FROM    optional sender, on a domain verified in Resend
 *   CONTACT_TO      optional recipient, defaults to CONTACT.email
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const reply = (status: number, body: object) => Response.json(body, { status });

async function handle(request: Request) {
  const raw = await request.json().catch(() => null);
  // Honeypot: people never see this field, so only bots fill it in.
  if (raw?.website) return reply(200, { ok: true });

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) return reply(400, { ok: false, error: "invalid" });

  const ip =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown";
  if (rateLimited(ip)) return reply(429, { ok: false, error: "rate_limited" });

  const key = process.env.RESEND_API_KEY;
  if (!key) return reply(503, { ok: false, error: "not_configured" });

  const d = parsed.data;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM ?? "SIXSHEET Tech website <website@sxtech.me>",
        to: [process.env.CONTACT_TO ?? CONTACT.email],
        reply_to: d.email,
        subject: `[sxtech.me] ${d.topic}: ${d.name}${d.company ? ` (${d.company})` : ""}`.replace(
          /[\r\n]+/g,
          " ",
        ),
        text: [
          `Topic: ${d.topic}`,
          `Name: ${d.name}`,
          `Email: ${d.email}`,
          `Phone / LINE: ${d.phone || "-"}`,
          `Company: ${d.company || "-"}`,
          `Language: ${d.lang}`,
          "",
          d.message,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return reply(200, { ok: true });
    console.error("contact: email provider returned", res.status);
  } catch (err) {
    console.error("contact: email provider unreachable", err instanceof Error ? err.name : "");
  }
  return reply(502, { ok: false, error: "send_failed" });
}

export const Route = createFileRoute("/api/contact")({
  server: { handlers: { POST: ({ request }) => handle(request) } },
});
