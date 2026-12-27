import { randomUUID } from 'node:crypto';
import { OFFICIAL_EMAIL } from '../src/config/contactInfo';

interface ApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
  socket?: { remoteAddress?: string };
}

interface ApiResponse {
  setHeader(name: string, value: string): void;
  status(code: number): ApiResponse;
  json(data: unknown): void;
}

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, RateLimitEntry>();

const ALLOWED_BUDGETS = new Set([
  'Under $2,500',
  '$2,500 – $5,000',
  '$5,000 – $10,000',
  '$10,000 – $25,000',
  '$25,000+',
  'Not sure yet',
]);

function getClientIp(req: ApiRequest): string {
  const cloudflareIp = req.headers['cf-connecting-ip'];
  if (typeof cloudflareIp === 'string' && cloudflareIp.length > 0) {
    return cloudflareIp.trim();
  }
  if (Array.isArray(cloudflareIp) && cloudflareIp.length > 0) {
    return cloudflareIp[0].trim();
  }

  const vercelIp = req.headers['x-vercel-forwarded-for'];
  if (typeof vercelIp === 'string' && vercelIp.length > 0) {
    return vercelIp.split(',')[0].trim();
  }

  return req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore) {
    if (entry.resetAt <= now) {
      rateLimitStore.delete(key);
    }
  }
  const existing = rateLimitStore.get(ip);

  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  existing.count += 1;
  return true;
}

function sanitizeSingleLine(value: string): string {
  return value.replace(/[\r\n\u2028\u2029]+/g, ' ').trim();
}

function isValidEmail(email: string): boolean {
  if (email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidWhatsapp(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 15;
}

function parseBody(rawBody: unknown): Record<string, unknown> {
  if (rawBody && typeof rawBody === 'object' && !Array.isArray(rawBody)) {
    return rawBody as Record<string, unknown>;
  }
  if (typeof rawBody === 'string') {
    try {
      const parsed = JSON.parse(rawBody);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      return {};
    }
  }
  return {};
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({
      ok: false,
      message: 'Method not allowed. Use POST to submit an inquiry.',
    });
    return;
  }

  const ip = getClientIp(req);
  if (!checkRateLimit(ip)) {
    res.status(429).json({
      ok: false,
      message:
        'Too many inquiries sent recently. Please wait 15 minutes or reach us directly via email or WhatsApp.',
    });
    return;
  }

  const body = parseBody(req.body);

  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    res.status(400).json({
      ok: false,
      message: 'Inquiry could not be verified.',
    });
    return;
  }

  const fullName =
    typeof body.fullName === 'string' ? sanitizeSingleLine(body.fullName) : '';
  const email =
    typeof body.email === 'string'
      ? sanitizeSingleLine(body.email).toLowerCase()
      : '';
  const company =
    typeof body.company === 'string' ? sanitizeSingleLine(body.company) : '';
  const service =
    typeof body.service === 'string' ? sanitizeSingleLine(body.service) : '';
  const country =
    typeof body.country === 'string' ? sanitizeSingleLine(body.country) : '';
  const budget =
    typeof body.budget === 'string' ? sanitizeSingleLine(body.budget) : '';
  const whatsapp =
    typeof body.whatsapp === 'string' ? sanitizeSingleLine(body.whatsapp) : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  const errors: Record<string, string> = {};

  if (fullName.length < 2 || fullName.length > 100) {
    errors.fullName = 'Please enter your name (2 to 100 characters).';
  }
  if (email) {
    if (!isValidEmail(email)) {
      errors.email = 'Please enter a valid email address.';
    }
  } else if (!whatsapp) {
    errors.email = 'Please enter a valid email address.';
  }
  if (whatsapp && !isValidWhatsapp(whatsapp)) {
    errors.whatsapp = 'Please enter a valid WhatsApp number.';
  }
  if (company.length > 120) {
    errors.company = 'Company name must be 120 characters or fewer.';
  }
  if (service.length > 120) {
    errors.service = 'Please select a valid service.';
  }
  if (country && (country.length < 2 || country.length > 100)) {
    errors.country = 'Please enter a valid country name.';
  }
  if (budget && !ALLOWED_BUDGETS.has(budget)) {
    errors.budget = 'Please select a valid budget range in USD.';
  }
  if (message.length < 10 || message.length > 4000) {
    errors.message =
      'Please share a short message about your project (at least 10 characters).';
  }

  if (Object.keys(errors).length > 0) {
    res.status(400).json({
      ok: false,
      message: 'Please correct the highlighted fields and try again.',
      errors,
    });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || OFFICIAL_EMAIL.trim();
  if (!apiKey || !toEmail) {
    res.status(503).json({
      ok: false,
      emailNotConfigured: true,
      message:
        'Automated email delivery is not configured yet. Please tap WhatsApp below (+94 70 489 6719) to send your brief directly.',
    });
    return;
  }

  const inquiryId = randomUUID();
  const createdAt = new Date().toISOString();
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    'NOVJAX Website <onboarding@resend.dev>';

  const textBody = [
    'New project inquiry via NOVJAX website',
    '',
    `Inquiry ID: ${inquiryId}`,
    `Name: ${fullName}`,
    email ? `Email: ${email}` : null,
    company ? `Company: ${company}` : null,
    service ? `Service: ${service}` : null,
    country ? `Country: ${country}` : null,
    budget ? `Budget Range (USD): ${budget}` : null,
    whatsapp ? `WhatsApp: ${whatsapp}` : null,
    `Submitted: ${createdAt}`,
    '',
    'Project Details:',
    message,
  ]
    .filter((line) => line !== null)
    .join('\n');

  const subjectSuffix = [service, budget].filter(Boolean).join(' · ');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        ...(email ? { reply_to: email } : {}),
        subject: `[NOVJAX Lead] ${fullName}${subjectSuffix ? ` — ${subjectSuffix}` : ''}`,
        text: textBody,
      }),
    });

    if (!response.ok) {
      const errText = await response
        .text()
        .catch(() => 'Unknown email provider error');
      console.error('Resend relay error:', errText);
      res.status(502).json({
        ok: false,
        inquiryId,
        message:
          'Email forwarding encountered a temporary error. Please send your brief via WhatsApp (+94 70 489 6719).',
      });
      return;
    }

    res.status(201).json({
      ok: true,
      inquiryId,
      deliveryMode: 'email',
      message:
        'Thank you! Your message has been received and we will get back to you soon.',
    });
  } catch (err) {
    console.error('Resend relay exception:', err);
    res.status(502).json({
      ok: false,
      inquiryId,
      message:
        'Network error while forwarding your inquiry. Please message us on WhatsApp (+94 70 489 6719).',
    });
  }
}
