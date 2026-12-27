import { z } from "zod";

/** Enquiry topics: the three service keys (see services.ts) plus "other". */
export const TOPICS = ["create", "build", "transform", "other"] as const;
export type Topic = (typeof TOPICS)[number];

/** `?topic=` on /contact preselects a service; anything unknown is ignored. */
export function validateContactSearch(search: Record<string, unknown>): { topic?: Topic } {
  const topic = TOPICS.find((x) => x === search.topic);
  return topic ? { topic } : {};
}

/** Shared by the form and POST /api/contact. */
export const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(80).default(""),
  company: z.string().trim().max(160).default(""),
  topic: z.enum(TOPICS).default("other"),
  message: z.string().trim().min(1).max(5000),
  lang: z.enum(["en", "th"]).default("en"),
});
