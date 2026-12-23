import "server-only";
import type { z } from "zod";
import { business } from "@/data/business";
import { MailNotConfiguredError } from "./mailer";

const MAX_BODY = 20_000;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 2_500;

// Per-instance memory: basic protection only. Limits reset when a serverless instance recycles.
const hits = new Map<string, number[]>();

function isRateLimited(key: string) {
  const now = Date.now();
  if (hits.size > 5_000) {
    for (const [k, times] of hits) if (now - times[times.length - 1] > WINDOW_MS) hits.delete(k);
  }
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  hits.set(key, [...recent, now]);
  return false;
}

const reply = (status: number, body: Record<string, unknown>) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

const fail = (status: number, message: string, fieldErrors?: Partial<Record<string, string>>) =>
  reply(status, { ok: false, message, fieldErrors });

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

type SpamChecked = { referenceCode: string; elapsedMs: number };

/** Shared pipeline: origin, size, validation, spam checks, rate limit, then deliver. */
export async function handleForm<S extends z.ZodType<SpamChecked>>(
  request: Request,
  scope: string,
  schema: S,
  deliver: (data: z.output<S>) => Promise<Partial<Record<string, string>> | void>,
) {
  if (!isSameOrigin(request)) return fail(403, "This request could not be accepted.");

  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY) return fail(413, "Your message is too long.");
    body = JSON.parse(raw);
  } catch {
    return fail(400, "The form could not be read. Please try again.");
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0] ?? "form")] ??= issue.message;
    return fail(422, "Please review the highlighted fields.", fieldErrors);
  }

  // Hidden field filled in: almost certainly a bot, so accept quietly and send nothing.
  if (parsed.data.referenceCode) return reply(200, { ok: true });
  if (parsed.data.elapsedMs < MIN_FILL_MS) return fail(400, "That was very quick. Please wait a moment and submit again.");

  const ip =
    request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (isRateLimited(`${scope}:${ip}`)) {
    return fail(429, `Too many requests. Please try again shortly or call ${business.phoneDisplay}.`);
  }

  try {
    const fieldErrors = await deliver(parsed.data);
    if (fieldErrors) return fail(422, "Please review the highlighted fields.", fieldErrors);
    return reply(200, { ok: true });
  } catch (error) {
    console.error(`[${scope}] delivery failed:`, error instanceof Error ? error.message : "unknown error");
    return fail(
      error instanceof MailNotConfiguredError ? 503 : 502,
      `We could not send your request online. Please call ${business.phoneDisplay} or email ${business.email}.`,
    );
  }
}
