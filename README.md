# NOVJAX

**NOVJAX** is a global, remote-first software and creative studio helping ambitious startups and businesses worldwide build digital products, AI workflows, and distinctive brand identities.

- **Website:** https://novjax.com
- **WhatsApp:** +94 70 489 6719
- **Email:** Configure `[ADD_YOUR_EMAIL_HERE]` in `src/config/contactInfo.ts`
- **Discovery Call Link:** Configure `[ADD_CALENDLY_LINK_HERE]` in `src/config/contactInfo.ts`

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons
- **Backend / API:** Express (`server.ts`) for local/Node hosting and Vercel Serverless Functions (`/api/contact.ts`, `/api/health.ts`)
- **Email Relay:** Resend (via server-side environment variables)

## Local Development

```bash
npm install
npm run dev
```

The development server runs on `http://localhost:3000`.

### Production Build & Type Check

```bash
npm run build
npm run lint
```

## Environment Variables

Copy `.env.example` to `.env` and configure only server-side secrets (never commit real keys):

- `RESEND_API_KEY` — API key for forwarding contact form inquiries via Resend
- `CONTACT_FROM_EMAIL` — Verified sender address (e.g. `NOVJAX Website <noreply@yourdomain.com>`)
- `CONTACT_TO_EMAIL` — Recipient inbox for project inquiries
- `VITE_WHATSAPP_NUMBER` — Optional override for the WhatsApp link number
- `VITE_LINKEDIN_URL` — Optional override for the company LinkedIn URL

## Deployment (Vercel)

`vercel.json` is preconfigured for SPA routing, `/api/*` functions, security headers, and static asset caching. Configure `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in your Vercel project settings before deploying.

## Key Content Locations

- Contact email, booking link (`BOOKING_URL`), and domain: `src/config/contactInfo.ts`
- Capabilities ("What We Can Build"): `src/data/projectData.ts`
- USD starter pricing packages: `src/data/pricingData.ts`
- FAQs: `src/data/faqData.ts`
- Static crawlable SEO HTML & schema: `index.html`, `public/robots.txt`, `public/sitemap.xml`
