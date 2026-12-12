"use server";

import { headers } from "next/headers";
import { hasLocale } from "@/i18n/config";
import { sendContactMessage } from "@/lib/contact/send";
import {
  contactLimits,
  normalizePhone,
  normalizeSpaces,
  parseSubmission,
  validateContact,
  type ContactResult,
} from "@/lib/contact/validation";

const rateWindowMs = 10 * 60 * 1000;
const rateLimit = 5;
const attempts = new Map<string, number[]>();

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter(
    (time) => now - time < rateWindowMs,
  );

  recent.push(now);
  attempts.set(key, recent);

  if (attempts.size > 5000) {
    attempts.forEach((times, entry) => {
      if (!times.some((time) => now - time < rateWindowMs)) {
        attempts.delete(entry);
      }
    });
  }

  return recent.length > rateLimit;
}

export async function submitContact(
  input: unknown,
  locale: string,
): Promise<ContactResult> {
  const submission = parseSubmission(input);

  if (!submission || !hasLocale(locale)) {
    return { status: "error", formError: "invalid" };
  }

  const elapsed = Date.now() - submission.startedAt;

  if (submission.company.trim() || elapsed < contactLimits.minFillMs) {
    return { status: "success" };
  }

  const errors = validateContact(submission);

  if (Object.keys(errors).length) return { status: "error", errors };

  const requestHeaders = await headers();
  const clientKey =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(clientKey)) {
    return { status: "error", formError: "rateLimited" };
  }

  const result = await sendContactMessage({
    name: normalizeSpaces(submission.name),
    phone: normalizePhone(submission.phone),
    email: submission.email.trim().toLowerCase(),
    sector: submission.sector,
    services: submission.services,
    message: submission.message.trim(),
    locale,
    consentAt: new Date().toISOString(),
  });

  return result.ok
    ? { status: "success" }
    : { status: "error", formError: "server" };
}
