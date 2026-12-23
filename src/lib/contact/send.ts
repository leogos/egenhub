import type { ContactMessage } from "./message";

export type ContactDeliveryResult =
  | { ok: true }
  | { ok: false; reason: "unavailable" | "server" };

type SheetFailureKind =
  | "timeout"
  | "network"
  | "http_error"
  | "not_json"
  | "rejected";

const sheetTimeoutMs = 15000;
const sheetReasons = ["bad_json", "unauthorized", "no_sheet"];

function parseSheetBody(
  text: string,
): { ok?: unknown; error?: unknown } | null {
  try {
    const result: unknown = JSON.parse(text);

    return result && typeof result === "object"
      ? (result as { ok?: unknown; error?: unknown })
      : null;
  } catch {
    return null;
  }
}

function logSheetFailure(
  kind: SheetFailureKind,
  details: {
    status: number | null;
    contentType: string | null;
    bodyLooksLikeHtml: boolean;
    bodyIsJson: boolean;
    reason?: string;
  },
) {
  console.error("contact_send_failed", { channel: "sheet", kind, ...details });
}

async function appendToSheet(
  message: ContactMessage,
): Promise<ContactDeliveryResult> {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL?.trim();
  const secret = process.env.GOOGLE_SHEET_WEBHOOK_SECRET?.trim();

  if (!url || !secret) return { ok: false, reason: "unavailable" };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), sheetTimeoutMs);
  const empty = {
    status: null,
    contentType: null,
    bodyLooksLikeHtml: false,
    bodyIsJson: false,
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        secret,
        ref: message.ref,
        createdAt: new Date().toISOString(),
        channel: message.channel,
        name: message.name,
        phone: message.phone,
        email: message.email,
        business: message.business,
        sector: message.sector,
        service: message.service,
        district: message.district,
        address: message.address,
        platform: message.platform,
        date: message.date,
        period: message.period,
        message: message.message,
        locale: message.locale,
        sourcePath: message.sourcePath,
        consentAt: message.consentAt,
      }),
      redirect: "follow",
      cache: "no-store",
      signal: controller.signal,
    });
    const text = await response.text();
    const result = parseSheetBody(text);
    const details = {
      status: response.status,
      contentType: response.headers.get("content-type"),
      bodyLooksLikeHtml: /^\s*<(?:!doctype|html)/i.test(text),
      bodyIsJson: result !== null,
    };

    if (!response.ok) {
      logSheetFailure("http_error", details);

      return { ok: false, reason: "server" };
    }

    if (result === null) {
      logSheetFailure("not_json", details);

      return { ok: false, reason: "server" };
    }

    if (result.ok !== true) {
      logSheetFailure("rejected", {
        ...details,
        reason: sheetReasons.includes(String(result.error))
          ? String(result.error)
          : "other",
      });

      return { ok: false, reason: "server" };
    }

    return { ok: true };
  } catch (error) {
    logSheetFailure(
      error instanceof Error && error.name === "AbortError"
        ? "timeout"
        : "network",
      empty,
    );

    return { ok: false, reason: "server" };
  } finally {
    clearTimeout(timer);
  }
}

export async function sendContactMessage(
  message: ContactMessage,
): Promise<ContactDeliveryResult> {
  return appendToSheet(message);
}
