import type { ServiceSlug } from "@/i18n/dictionaries/types";

export const serviceSlugs = [
  "web-design",
  "e-commerce",
  "seo-geo",
  "social-media",
  "content-production",
  "advertising",
  "photo-video",
  "brand-identity",
  "brand-strategy",
] as const satisfies readonly ServiceSlug[];

export const noServiceValue = "none";

export type ContactServiceValue = ServiceSlug | typeof noServiceValue;

export const sectorKeys = [
  "ecommerce",
  "health",
  "tourism",
  "construction",
  "education",
  "food",
  "technology",
  "manufacturing",
  "other",
] as const;

export type SectorKey = (typeof sectorKeys)[number];

export const contactLimits = {
  name: { min: 5, max: 80 },
  phone: { max: 25 },
  email: { max: 254 },
  message: { min: 20, max: 2000 },
  minFillMs: 3000,
} as const;

export type ContactField =
  | "services"
  | "name"
  | "phone"
  | "email"
  | "sector"
  | "message"
  | "consent";

export type ContactFieldError =
  | "required"
  | "name"
  | "phone"
  | "email"
  | "services"
  | "sector"
  | "messageShort"
  | "messageLong"
  | "tooLong"
  | "consent";

export type ContactFormError = "server" | "rateLimited" | "invalid";

export type ContactValues = {
  services: ContactServiceValue[];
  name: string;
  phone: string;
  email: string;
  sector: SectorKey | "";
  message: string;
  consent: boolean;
};

export type ContactSubmission = ContactValues & {
  company: string;
  startedAt: number;
};

export type ContactErrors = Partial<Record<ContactField, ContactFieldError>>;

export type ContactResult =
  | { status: "success" }
  | { status: "error"; errors?: ContactErrors; formError?: ContactFormError };

export const contactSteps: readonly (readonly ContactField[])[] = [
  ["services"],
  ["name", "phone", "email", "sector"],
  ["message", "consent"],
];

export const emptyContactValues: ContactValues = {
  services: [],
  name: "",
  phone: "",
  email: "",
  sector: "",
  message: "",
  consent: false,
};

const namePattern = /^[\p{L}][\p{L}\p{M}'’.\- ]*$/u;
const emailPattern = /^[^\s@]+@(?:[^\s@.]+\.)+[^\s@.]{2,}$/;
const internationalPhonePattern = /^\+[1-9]\d{7,14}$/;
const turkishPhonePattern = /^0?[2-5]\d{9}$/;

export function normalizeSpaces(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

export function normalizePhone(value: string) {
  const compact = value.replace(/[\s().\-]/g, "");

  return compact.startsWith("00") ? `+${compact.slice(2)}` : compact;
}

export function isServiceValue(value: unknown): value is ContactServiceValue {
  return (
    value === noServiceValue ||
    (serviceSlugs as readonly unknown[]).includes(value)
  );
}

export function isSectorKey(value: unknown): value is SectorKey {
  return (sectorKeys as readonly unknown[]).includes(value);
}

export function validateField(
  field: ContactField,
  values: ContactValues,
): ContactFieldError | undefined {
  switch (field) {
    case "services": {
      const { services } = values;

      if (!services.length) return "services";
      if (
        services.length > serviceSlugs.length ||
        services.some((value) => !isServiceValue(value)) ||
        (services.includes(noServiceValue) && services.length > 1)
      ) {
        return "services";
      }

      return undefined;
    }
    case "name": {
      const name = normalizeSpaces(values.name);

      if (!name) return "required";
      if (name.length > contactLimits.name.max) return "tooLong";

      const words = name.split(" ").filter((word) => word.length >= 2);

      if (
        name.length < contactLimits.name.min ||
        words.length < 2 ||
        !namePattern.test(name)
      ) {
        return "name";
      }

      return undefined;
    }
    case "phone": {
      const raw = values.phone.trim();

      if (!raw) return "required";
      if (raw.length > contactLimits.phone.max) return "tooLong";

      const phone = normalizePhone(raw);

      if (
        !internationalPhonePattern.test(phone) &&
        !turkishPhonePattern.test(phone)
      ) {
        return "phone";
      }

      return undefined;
    }
    case "email": {
      const email = values.email.trim();

      if (!email) return "required";
      if (email.length > contactLimits.email.max) return "tooLong";
      if (!emailPattern.test(email)) return "email";

      return undefined;
    }
    case "sector":
      return values.sector === "" || isSectorKey(values.sector)
        ? undefined
        : "sector";
    case "message": {
      const length = values.message.trim().length;

      if (!length) return "required";
      if (length < contactLimits.message.min) return "messageShort";
      if (length > contactLimits.message.max) return "messageLong";

      return undefined;
    }
    case "consent":
      return values.consent === true ? undefined : "consent";
  }
}

export function validateFields(
  fields: readonly ContactField[],
  values: ContactValues,
): ContactErrors {
  return fields.reduce<ContactErrors>((errors, field) => {
    const error = validateField(field, values);

    if (error) errors[field] = error;

    return errors;
  }, {});
}

export function validateContact(values: ContactValues): ContactErrors {
  return validateFields(contactSteps.flat(), values);
}

export function getStepOfField(field: ContactField) {
  return Math.max(
    contactSteps.findIndex((fields) => fields.includes(field)),
    0,
  );
}

function readString(source: Record<string, unknown>, key: string, max: number) {
  const value = source[key];

  return typeof value === "string" ? value.slice(0, max + 1) : "";
}

export function parseSubmission(input: unknown): ContactSubmission | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;

  const source = input as Record<string, unknown>;
  const services = Array.isArray(source.services)
    ? source.services.slice(0, serviceSlugs.length + 1)
    : [];
  const sector = readString(source, "sector", 40);
  const startedAt = Number(source.startedAt);

  return {
    services: services.filter((value): value is ContactServiceValue =>
      isServiceValue(value),
    ).length === services.length
      ? (services as ContactServiceValue[])
      : [],
    name: readString(source, "name", contactLimits.name.max),
    phone: readString(source, "phone", contactLimits.phone.max),
    email: readString(source, "email", contactLimits.email.max),
    sector: isSectorKey(sector) || sector === "" ? sector : ("invalid" as SectorKey),
    message: readString(source, "message", contactLimits.message.max),
    consent: source.consent === true,
    company: readString(source, "company", 200),
    startedAt: Number.isFinite(startedAt) ? startedAt : 0,
  };
}
