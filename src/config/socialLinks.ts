import {
  OFFICIAL_FOUNDER_LINKEDIN_URL,
  OFFICIAL_LINKEDIN_URL,
} from './contactInfo';

/**
 * Centralized NOVJAX social media configuration.
 *
 * Replace each empty string with the official verified `https://` profile URL.
 * Unconfigured or invalid entries are automatically rendered as disabled
 * (non-link) items with no broken href — or pass `hideUnconfigured` to
 * <SocialLinks /> to hide them entirely.
 */
export type SocialPlatformId =
  | 'x'
  | 'instagram'
  | 'bluesky'
  | 'tiktok'
  | 'facebook'
  | 'threads'
  | 'linkedin';

export interface SocialLinkItem {
  id: SocialPlatformId;
  name: string;
  url: string;
}

export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: OFFICIAL_LINKEDIN_URL || OFFICIAL_FOUNDER_LINKEDIN_URL,
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    url: '', // [ADD_NOVJAX_X_URL_HERE] e.g. "https://x.com/yourhandle"
  },
  {
    id: 'instagram',
    name: 'Instagram',
    url: '', // [ADD_NOVJAX_INSTAGRAM_URL_HERE] e.g. "https://instagram.com/yourhandle"
  },
  {
    id: 'bluesky',
    name: 'Bluesky',
    url: '', // [ADD_NOVJAX_BLUESKY_URL_HERE] e.g. "https://bsky.app/profile/yourhandle"
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    url: '', // [ADD_NOVJAX_TIKTOK_URL_HERE] e.g. "https://www.tiktok.com/@yourhandle"
  },
  {
    id: 'facebook',
    name: 'Facebook',
    url: '', // [ADD_NOVJAX_FACEBOOK_URL_HERE] e.g. "https://www.facebook.com/yourpage"
  },
  {
    id: 'threads',
    name: 'Threads',
    url: '', // [ADD_NOVJAX_THREADS_URL_HERE] e.g. "https://www.threads.net/@yourhandle"
  },
];

export function isConfiguredSocialUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
