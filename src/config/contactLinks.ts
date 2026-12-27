import {
  BOOKING_URL,
  OFFICIAL_LINKEDIN_URL,
  OFFICIAL_PHONE_NUMBER,
} from './contactInfo';

export {
  BOOKING_URL,
  BRAND_NAME,
  OFFICIAL_DOMAIN_DISPLAY,
  OFFICIAL_EMAIL,
  OFFICIAL_FOUNDER_LINKEDIN_URL,
  OFFICIAL_GITHUB_URL,
  OFFICIAL_INSTAGRAM_URL,
  OFFICIAL_LINKEDIN_URL,
  OFFICIAL_PHONE_DISPLAY,
  OFFICIAL_PHONE_NUMBER,
  OFFICIAL_WEBSITE,
  OFFICIAL_X_URL,
} from './contactInfo';

export function getBookingTarget(): { href: string; external: boolean } {
  const url = BOOKING_URL.trim();
  if (url && /^https?:\/\//i.test(url)) {
    return { href: url, external: true };
  }
  return { href: '#contact', external: false };
}

export function getWhatsappUrl(customMessage?: string): string {
  const raw =
    (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() ||
    OFFICIAL_PHONE_NUMBER;
  const digits = raw.replace(/\D/g, '') || OFFICIAL_PHONE_NUMBER;
  const base = `https://wa.me/${digits}`;
  if (!customMessage) return base;
  return `${base}?text=${encodeURIComponent(customMessage)}`;
}

export function getLinkedinUrl(): string | null {
  const raw =
    (import.meta.env.VITE_LINKEDIN_URL as string | undefined)?.trim() ||
    OFFICIAL_LINKEDIN_URL;
  if (!raw || !/^https:\/\/(www\.)?linkedin\.com\//i.test(raw)) return null;
  return raw;
}
