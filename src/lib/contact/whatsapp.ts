import type { ContactContent } from "@/i18n/dictionaries/types";
import { noServiceValue, type ContactValues } from "./validation";

export const whatsappNoteMax = 1200;

type WhatsAppContent = ContactContent["form"]["whatsapp"];

function capitalizeName(value: string, locale: string) {
  return value
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .map((word) =>
      word
        .split("-")
        .map((part) =>
          part
            ? part.charAt(0).toLocaleUpperCase(locale) +
              part.slice(1).toLocaleLowerCase(locale)
            : part,
        )
        .join("-"),
    )
    .join(" ");
}

function joinList(
  items: string[],
  separator: string,
  lastSeparator: string,
  lastSeparatorAlt: string,
) {
  if (items.length <= 1) return items.join("");

  const conjunction = lastSeparator.trim();
  const last = items.some((item) => item.split(" ").includes(conjunction))
    ? lastSeparatorAlt
    : lastSeparator;

  return `${items.slice(0, -1).join(separator)}${last}${items[items.length - 1]}`;
}

export function buildWhatsAppMessage(
  values: ContactValues,
  content: WhatsAppContent,
  locale: string,
) {
  const name = capitalizeName(values.name, locale);
  const sector = values.sector ? content.sectors[values.sector] : "";
  const unsure =
    !values.services.length || values.services.includes(noServiceValue);
  const services = joinList(
    values.services
      .filter((value) => value !== noServiceValue)
      .map((value) => content.services[value as keyof WhatsAppContent["services"]]),
    content.listSeparator,
    content.listLastSeparator,
    content.listLastSeparatorAlt,
  );
  const template = unsure
    ? sector
      ? content.unsure
      : content.unsureNoSector
    : sector
      ? content.request
      : content.requestNoSector;
  const request = template
    .replace("{sector}", sector)
    .replace("{services}", services);
  const note = values.message.trim();
  const trimmedNote =
    note.length > whatsappNoteMax
      ? `${note.slice(0, whatsappNoteMax).trimEnd()}…`
      : note;
  const noteLines = trimmedNote
    .split(/\r?\n/)
    .map((line) => line.replace(/[_*~`]/g, " ").replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .map((line) => `_${line}_`);
  const body = `${content.greeting.replace("{name}", name)} ${request} ${content.closing}`;

  return noteLines.length ? `${noteLines.join("\n")}\n\n${body}` : body;
}
