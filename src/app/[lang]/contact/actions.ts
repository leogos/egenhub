"use server";

import { randomInt } from "node:crypto";
import { headers } from "next/headers";
import { getLocalizedPath, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { sendContactMessage } from "@/lib/contact/send";
import {
  contactLimits,
  getTodayIso,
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

const refAlphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function createRef() {
  const date = getTodayIso().replaceAll("-", "");
  const code = Array.from({ length: 4 }, () =>
    refAlphabet[randomInt(refAlphabet.length)],
  ).join("");

  return `EGH-${date}-${code}`;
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

  const errors = validateContact(submission, getTodayIso());

  if (Object.keys(errors).length || submission.channel === "") {
    return { status: "error", errors };
  }

  const requestHeaders = await headers();
  const clientKey =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(clientKey)) {
    return { status: "error", formError: "rateLimited" };
  }

  const turkish = await getDictionary("tr");
  const serviceName =
    submission.service === "other"
      ? turkish.contact.form.quote.services.other
      : (turkish.services.list.items.find(
          (item) => item.slug === submission.service,
        )?.title ?? "");

  const isVisit = submission.channel === "visit";
  const isQuote = submission.channel === "quote";

  const result = await sendContactMessage({
    ref: createRef(),
    sourcePath: getLocalizedPath(locale, "/contact"),
    channel: submission.channel,
    name: normalizeSpaces(submission.name),
    phone: normalizePhone(submission.phone),
    email: submission.email.trim().toLowerCase(),
    business: normalizeSpaces(submission.business),
    sector: normalizeSpaces(submission.sector),
    service: isQuote ? serviceName : "",
    district: isVisit ? submission.district : "",
    address: isVisit ? normalizeSpaces(submission.address) : "",
    platform: submission.channel === "online" ? submission.platform : "",
    date: isQuote ? "" : submission.date,
    period: isQuote ? "" : submission.period,
    message: submission.message.trim(),
    locale,
    consentAt: new Date().toISOString(),
  });

  if (result.ok) return { status: "success" };

  return {
    status: "error",
    formError: result.reason === "unavailable" ? "unavailable" : "server",
  };
}
