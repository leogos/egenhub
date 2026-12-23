import {
  contactChannels,
  contactPeriods,
  contactPlatforms,
  contactServices,
  izmirDistricts,
  maxScheduleDays,
  type ContactChannel,
  type ContactPeriod,
  type ContactPlatform,
  type ContactService,
} from "./contact.data";

export const contactLimits = {
  name: { min: 5, max: 80 },
  phone: { max: 25 },
  email: { max: 254 },
  business: { max: 100 },
  sector: { max: 80 },
  address: { max: 200 },
  message: { min: 20, max: 2000 },
  minFillMs: 3000,
} as const;

export type ContactField =
  | "channel"
  | "district"
  | "address"
  | "platform"
  | "service"
  | "date"
  | "period"
  | "name"
  | "phone"
  | "email"
  | "service"
  | "business"
  | "sector"
  | "message"
  | "consent";

export type ContactFieldError =
  | "required"
  | "service"
  | "channel"
  | "district"
  | "platform"
  | "date"
  | "datePast"
  | "dateFar"
  | "period"
  | "name"
  | "phone"
  | "email"
  | "messageShort"
  | "messageLong"
  | "tooLong"
  | "consent";

export type ContactFormError =
  | "server"
  | "rateLimited"
  | "invalid"
  | "unavailable";

export type ContactValues = {
  channel: ContactChannel | "";
  district: string;
  address: string;
  platform: ContactPlatform | "";
  date: string;
  period: ContactPeriod | "";
  name: string;
  phone: string;
  email: string;
  service: ContactService | "";
  business: string;
  sector: string;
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

export const contactFieldOrder: readonly ContactField[] = [
  "channel",
  "name",
  "phone",
  "email",
  "service",
  "business",
  "sector",
  "date",
  "district",
  "platform",
  "period",
  "address",
  "message",
  "consent",
];

export const emptyContactValues: ContactValues = {
  channel: "online",
  district: "",
  address: "",
  platform: "",
  date: "",
  period: "",
  name: "",
  phone: "",
  email: "",
  service: "",
  business: "",
  sector: "",
  message: "",
  consent: false,
};

const namePattern = /^[\p{L}][\p{L}\p{M}'’.\- ]*$/u;
const emailPattern = /^[^\s@]+@(?:[^\s@.]+\.)+[^\s@.]{2,}$/;
const internationalPhonePattern = /^\+[1-9]\d{7,14}$/;
const turkishPhonePattern = /^0?[2-5]\d{9}$/;
const datePattern = /^(\d{4})-(\d{2})-(\d{2})$/;

export function normalizeSpaces(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

export function normalizePhone(value: string) {
  const compact = value.replace(/[\s().\-]/g, "");

  return compact.startsWith("00") ? `+${compact.slice(2)}` : compact;
}

export function getTodayIso() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function addDaysIso(iso: string, days: number) {
  const match = datePattern.exec(iso);

  if (!match) return iso;

  const moment = new Date(
    Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]) + days),
  );

  return moment.toISOString().slice(0, 10);
}

export function getMaxDateIso(today: string) {
  return addDaysIso(today, maxScheduleDays);
}

function isRealDate(value: string) {
  const match = datePattern.exec(value);

  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const moment = new Date(Date.UTC(year, month - 1, day));

  return (
    moment.getUTCFullYear() === year &&
    moment.getUTCMonth() === month - 1 &&
    moment.getUTCDate() === day
  );
}

const meetingOnlyFields: readonly ContactField[] = ["date", "period"];

export function appliesTo(field: ContactField, channel: ContactChannel | "") {
  if (field === "service") return channel === "quote";
  if (meetingOnlyFields.includes(field)) return channel !== "quote";

  return true;
}

export function isService(value: unknown): value is ContactService {
  return (contactServices as readonly unknown[]).includes(value);
}

export function isChannel(value: unknown): value is ContactChannel {
  return (contactChannels as readonly unknown[]).includes(value);
}

export function isPlatform(value: unknown): value is ContactPlatform {
  return (contactPlatforms as readonly unknown[]).includes(value);
}

export function isPeriod(value: unknown): value is ContactPeriod {
  return (contactPeriods as readonly unknown[]).includes(value);
}

export function isDistrict(value: unknown) {
  return (izmirDistricts as readonly unknown[]).includes(value);
}

export function validateField(
  field: ContactField,
  values: ContactValues,
  today = "",
): ContactFieldError | undefined {
  if (!appliesTo(field, values.channel)) return undefined;

  switch (field) {
    case "service":
      return isService(values.service) ? undefined : "service";
    case "channel":
      return isChannel(values.channel) ? undefined : "channel";
    case "district":
      if (values.channel !== "visit") return undefined;

      return isDistrict(values.district) ? undefined : "district";
    case "address":
      if (values.channel !== "visit") return undefined;

      return values.address.length > contactLimits.address.max
        ? "tooLong"
        : undefined;
    case "platform":
      if (values.channel !== "online") return undefined;

      return isPlatform(values.platform) ? undefined : "platform";
    case "date": {
      if (!values.date) return undefined;
      if (!isRealDate(values.date)) return "date";
      if (!today) return undefined;
      if (values.date < today) return "datePast";
      if (values.date > getMaxDateIso(today)) return "dateFar";

      return undefined;
    }
    case "period":
      if (values.period === "") return undefined;

      return isPeriod(values.period) ? undefined : "period";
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
    case "business":
    case "sector": {
      const text = normalizeSpaces(values[field]);

      if (!text) return "required";
      if (text.length > contactLimits[field].max) return "tooLong";

      return undefined;
    }
    case "message": {
      const length = values.message.trim().length;

      if (values.channel === "quote") {
        return length > contactLimits.message.max ? "messageLong" : undefined;
      }

      if (!length) return "required";
      if (length < contactLimits.message.min) return "messageShort";
      if (length > contactLimits.message.max) return "messageLong";

      return undefined;
    }
    case "consent":
      return values.consent === true ? undefined : "consent";
  }
}

export function validateContact(
  values: ContactValues,
  today = "",
): ContactErrors {
  return contactFieldOrder.reduce<ContactErrors>((errors, field) => {
    const error = validateField(field, values, today);

    if (error) errors[field] = error;

    return errors;
  }, {});
}

function readString(source: Record<string, unknown>, key: string, max: number) {
  const value = source[key];

  return typeof value === "string" ? value.slice(0, max + 1) : "";
}

export function parseSubmission(input: unknown): ContactSubmission | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;

  const source = input as Record<string, unknown>;
  const channel = readString(source, "channel", 20);
  const platform = readString(source, "platform", 20);
  const period = readString(source, "period", 20);
  const service = readString(source, "service", 20);
  const startedAt = Number(source.startedAt);

  return {
    channel: isChannel(channel) ? channel : "",
    service: isService(service) ? service : "",
    district: readString(source, "district", 40),
    address: readString(source, "address", contactLimits.address.max),
    platform: isPlatform(platform) ? platform : "",
    date: readString(source, "date", 10),
    period: isPeriod(period) ? period : "",
    name: readString(source, "name", contactLimits.name.max),
    phone: readString(source, "phone", contactLimits.phone.max),
    email: readString(source, "email", contactLimits.email.max),
    business: readString(source, "business", contactLimits.business.max),
    sector: readString(source, "sector", contactLimits.sector.max),
    message: readString(source, "message", contactLimits.message.max),
    consent: source.consent === true,
    company: readString(source, "company", 200),
    startedAt: Number.isFinite(startedAt) ? startedAt : 0,
  };
}
