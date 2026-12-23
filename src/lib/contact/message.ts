import type {
  ContactChannel,
  ContactPeriod,
  ContactPlatform,
} from "./contact.data";

export type ContactMessage = {
  ref: string;
  sourcePath: string;
  channel: ContactChannel;
  name: string;
  phone: string;
  email: string;
  business: string;
  sector: string;
  service: string;
  district: string;
  address: string;
  platform: ContactPlatform | "";
  date: string;
  period: ContactPeriod | "";
  message: string;
  locale: string;
  consentAt: string;
};
