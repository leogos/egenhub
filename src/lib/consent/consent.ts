export type ConsentChoice = "granted" | "denied";

export const consentStorageKey = "egenhub-cookie-consent";

export const consentChangeEvent = "egenhub:consent-change";

export const consentOpenEvent = "egenhub:consent-open";

export const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export const consentDefaultScript = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",wait_for_update:500});try{if(localStorage.getItem("${consentStorageKey}")==="granted"){gtag("consent","update",{analytics_storage:"granted"})}}catch(error){}`;

export function readConsent(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(consentStorageKey);

    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(consentStorageKey, choice);
  } catch {}

  window.dispatchEvent(new Event(consentChangeEvent));
}

export function openCookiePreferences() {
  window.dispatchEvent(new Event(consentOpenEvent));
}
