import React from 'react';
import { Github, Mail, MessageCircle } from 'lucide-react';
import {
  BRAND_NAME,
  getWhatsappUrl,
  OFFICIAL_EMAIL,
  OFFICIAL_GITHUB_URL,
  OFFICIAL_PHONE_DISPLAY,
} from '../config/contactLinks';
import { SocialLinks } from './SocialLinks';

const NAVIGATION_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Approach', href: '#approach' },
  { label: 'Contact', href: '#contact' },
];

const SERVICE_LINKS = [
  { label: 'Software Development', href: '#services' },
  { label: 'AI Solutions & Automation', href: '#services' },
  { label: 'Mobile Application Development', href: '#services' },
  { label: 'UI/UX Design', href: '#services' },
  { label: 'Brand Identity', href: '#services' },
];

export const Footer: React.FC = () => {
  const whatsappUrl = getWhatsappUrl(
    'Hi NOVJAX, I would like to discuss a project.',
  );
  const isHomePage =
    window.location.pathname === '/' ||
    window.location.pathname === '/index.html';

  const handleSectionLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    const el = document.getElementById(href.slice(1));
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-nj-footer border-t border-nj-border text-nj-secondary transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 sm:pb-14 border-b border-nj-border">
          {/* Column 1: Logo & description */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <a
              href={isHomePage ? '#home' : '/'}
              onClick={(e) => {
                if (isHomePage) handleSectionLink(e, '#home');
              }}
              aria-label="NOVJAX Home"
              className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-nj-accent"
            >
              <img
                src="/assets/novjax-icon.png"
                alt=""
                className="h-8 w-auto object-contain shrink-0"
              />
              <img
                src="/assets/novjax-wordmark.png"
                alt="NOVJAX"
                className="h-4 w-auto object-contain invert dark:invert-0 shrink-0"
              />
            </a>
            <p className="text-sm text-nj-secondary leading-relaxed max-w-xs">
              NOVJAX builds modern software, intelligent digital experiences and
              creative solutions that help businesses turn ideas into reality.
            </p>
          </div>

          {/* Column 2: Navigation links */}
          <nav
            aria-label="Footer navigation"
            className="lg:col-span-2 space-y-3.5"
          >
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-nj-text">
              Navigation
            </h2>
            <ul className="space-y-2.5">
              {NAVIGATION_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={isHomePage ? link.href : `/${link.href}`}
                    onClick={(e) => handleSectionLink(e, link.href)}
                    className="inline-block text-sm text-nj-secondary hover:text-nj-accent-text transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Services links */}
          <nav
            aria-label="Services navigation"
            className="lg:col-span-3 space-y-3.5"
          >
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-nj-text">
              Services
            </h2>
            <ul className="space-y-2.5">
              {SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={isHomePage ? link.href : `/${link.href}`}
                    onClick={(e) => handleSectionLink(e, link.href)}
                    className="inline-block text-sm text-nj-secondary hover:text-nj-accent-text transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Contact & verified social media */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-nj-text">
              Contact
            </h2>
            <ul className="space-y-2.5 text-sm text-nj-secondary">
              {OFFICIAL_EMAIL && (
                <li>
                  <a
                    href={`mailto:${OFFICIAL_EMAIL}`}
                    className="inline-flex items-center gap-2 hover:text-nj-accent-text transition-colors duration-150 break-all"
                  >
                    <Mail
                      className="w-4 h-4 text-nj-accent-text shrink-0"
                      aria-hidden="true"
                    />
                    <span>{OFFICIAL_EMAIL}</span>
                  </a>
                </li>
              )}
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-nj-accent-text transition-colors duration-150 tabular-nums"
                >
                  <MessageCircle
                    className="w-4 h-4 text-[#16A34A] dark:text-[#4ADE80] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{OFFICIAL_PHONE_DISPLAY}</span>
                </a>
              </li>
            </ul>

            <div className="pt-1 flex flex-wrap items-center gap-2">
              <SocialLinks
                hideUnconfigured
                size="sm"
                ariaLabel="Verified NOVJAX social media profiles"
              />
              {OFFICIAL_GITHUB_URL && (
                <a
                  href={OFFICIAL_GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="NOVJAX on GitHub"
                  title="GitHub"
                  className="inline-flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-nj-border bg-nj-surface text-nj-secondary hover:text-nj-accent-text hover:border-nj-accent-border hover:bg-nj-accent-soft hover:-translate-y-0.5 transition-[color,background-color,border-color,transform] duration-150 ease-out motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nj-accent shrink-0"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 pb-14 md:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-nj-muted">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
          </p>
          <nav
            aria-label="Legal"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            <a
              href="/privacy-policy"
              className="py-1 hover:text-nj-text transition-colors duration-150"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-and-conditions"
              className="py-1 hover:text-nj-text transition-colors duration-150"
            >
              Terms &amp; Conditions
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};
