/**
 * Central store contact details.
 *
 * Every phone number, tel: link and WhatsApp link on the storefront should read
 * from here so the shop only ever has one number to update.
 */
export const STORE_PHONE_E164 = "+923394015589";
export const STORE_PHONE_DIGITS = "923394015589";
export const STORE_PHONE_DISPLAY = "+92 339 4015589";

/** WhatsApp click-to-chat link, optionally with a pre-filled message. */
export function storeWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${STORE_PHONE_DIGITS}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
