export const contactDetails = {
  name: "eGenHub",
  addressLines: ["Basın Sitesi Mh. 174. Sk. No:58", "Karabağlar/İzmir"],
  address: {
    streetAddress: "Basın Sitesi Mh. 174. Sk. No:58",
    addressLocality: "Karabağlar",
    addressRegion: "İzmir",
    addressCountry: "TR",
  },
  phone: "+905405252536",
  phoneDisplay: "+90 540 525 25 36",
  email: "egenhub@gmail.com",
  whatsapp: "905405252536",
} as const;

export const socialProfiles = [
  { id: "facebook", label: "Facebook", url: "https://www.facebook.com/egenhub" },
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/egenhub" },
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/egenhub" },
] as const;

export const contactAddressText = contactDetails.addressLines.join(", ");

export function getWhatsAppUrl(message?: string) {
  const base = `https://wa.me/${contactDetails.whatsapp}`;

  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function fillContactPlaceholders(text: string) {
  return text
    .replaceAll("{phone}", contactDetails.phoneDisplay)
    .replaceAll("{email}", contactDetails.email)
    .replaceAll("{address}", contactAddressText);
}
