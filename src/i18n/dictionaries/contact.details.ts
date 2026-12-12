export const contactDetails = {
  name: "eGenHub",
  addressLines: [
    "Folkart Towers Daire:2809",
    "Adalet, Manas Blv. No:47",
    "35530 Bayraklı/İzmir",
  ],
  address: {
    streetAddress: "Folkart Towers Daire:2809, Adalet, Manas Blv. No:47",
    postalCode: "35530",
    addressLocality: "Bayraklı",
    addressRegion: "İzmir",
    addressCountry: "TR",
  },
  phone: "+905405252536",
  phoneDisplay: "+90 540 525 25 36",
  email: "olsenaleo@gmail.com",
  whatsapp: "905405252536",
  geo: {
    latitude: 38.449352,
    longitude: 27.180125,
  },
} as const;

export const contactAddressText = contactDetails.addressLines.join(", ");

export function getWhatsAppUrl(message?: string) {
  const base = `https://wa.me/${contactDetails.whatsapp}`;

  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function getDirectionsUrl() {
  const { latitude, longitude } = contactDetails.geo;

  return `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
}

export function getMapEmbedUrl() {
  const { latitude, longitude } = contactDetails.geo;
  const bbox = [
    longitude - 0.006,
    latitude - 0.0035,
    longitude + 0.006,
    latitude + 0.0035,
  ]
    .map((value) => value.toFixed(6))
    .join(",");

  return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(
    bbox,
  )}&layer=mapnik&marker=${latitude},${longitude}`;
}

export function fillContactPlaceholders(text: string) {
  return text
    .replaceAll("{phone}", contactDetails.phoneDisplay)
    .replaceAll("{email}", contactDetails.email)
    .replaceAll("{address}", contactAddressText);
}
