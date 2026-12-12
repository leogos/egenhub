import type { Locale } from "../config";
import type { Dictionary } from "./types";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  tr: () => import("./tr").then((module) => module.tr),
  en: () => import("./en").then((module) => module.en),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();
