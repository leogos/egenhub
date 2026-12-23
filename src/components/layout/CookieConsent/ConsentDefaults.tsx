import { consentDefaultScript, gaMeasurementId } from "@/lib/consent/consent";

export function ConsentDefaults() {
  if (!gaMeasurementId) return null;

  return (
    <script
      id="consent-default"
      dangerouslySetInnerHTML={{ __html: consentDefaultScript }}
    />
  );
}
