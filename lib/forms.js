/** A field people never see. Bots fill every field; an unusual name keeps autofill away from it. */
export const HONEYPOT = 'company_website';

export function isSpam(data) {
  return Boolean(data[HONEYPOT]?.trim());
}
