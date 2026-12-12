import type { ContactServiceValue, SectorKey } from "./validation";

export type ContactMessage = {
  name: string;
  phone: string;
  email: string;
  sector: SectorKey | "";
  services: ContactServiceValue[];
  message: string;
  locale: string;
  consentAt: string;
};

export type ContactDeliveryMode = "live" | "demo";

export type ContactDeliveryResult =
  | { ok: true; mode: ContactDeliveryMode }
  | { ok: false };

export function getContactDeliveryMode(): ContactDeliveryMode {
  return process.env.CONTACT_WEBHOOK_URL ? "live" : "demo";
}

export async function sendContactMessage(
  message: ContactMessage,
): Promise<ContactDeliveryResult> {
  const endpoint = process.env.CONTACT_WEBHOOK_URL;

  if (!endpoint) return { ok: true, mode: "demo" };

  const token = process.env.CONTACT_WEBHOOK_TOKEN;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(message),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    return response.ok ? { ok: true, mode: "live" } : { ok: false };
  } catch {
    return { ok: false };
  }
}
