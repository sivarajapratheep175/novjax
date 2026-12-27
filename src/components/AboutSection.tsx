import React from 'react';
import { Linkedin } from 'lucide-react';
import { OFFICIAL_FOUNDER_LINKEDIN_URL } from '../config/contactLinks';

const PILLARS = [
  {
    number: '01',
    title: 'Purpose',
    statement:
      'Build practical software and digital experiences that solve real problems clearly and reliably.',
  },
  {
    number: '02',
    title: 'Focus',
    statement:
      'Combine clean engineering, thoughtful interface design, and useful automation under one roof.',
  },
  {
    number: '03',
    title: 'Vision',
    statement:
      'Grow NOVJAX into a trusted technology studio recognized for clarity, quality, and honest craft.',
  },
];

export const AboutSection: React.FC = () => (
  <section
    id="about"
    aria-labelledby="about-heading"
    className="bg-nj-surface-soft py-20 sm:py-28 border-b border-nj-border transition-colors"
  >
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-sm font-semibold text-nj-accent-text">
            About NOVJAX
          </p>
          <h2
            id="about-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-nj-text leading-[1.14] text-balance"
          >
            Focused on practical software and clear design.
          </h2>
          <p className="text-base text-nj-secondary leading-relaxed max-w-2xl">
            NOVJAX is a software development and digital solutions brand started
            with a straightforward goal: turn real-world ideas into dependable
            products. From web and mobile applications to automated workflows
            and brand systems, every project prioritizes usability, maintainable
            code, and clear communication.
          </p>
        </div>

        <div className="lg:col-span-5 lg:justify-self-end w-full lg:max-w-sm">
          <div className="rounded-xl border border-nj-border bg-nj-surface p-5 sm:p-6 flex items-center gap-4 transition-colors">
            <div className="w-14 h-14 rounded-lg overflow-hidden border border-nj-border bg-nj-surface-soft shrink-0">
              <img
                src="/assets/aistudio/ProfilePic_615d4b7a.jpg"
                alt="Sivaraja Pratheep, Founder of NOVJAX"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-bold text-nj-text truncate">
                Sivaraja Pratheep
              </h3>
              <p className="text-sm text-nj-muted truncate">
                Co-Founder, NOVJAX
              </p>
            </div>
            <a
              href={OFFICIAL_FOUNDER_LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sivaraja Pratheep on LinkedIn"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-nj-border bg-nj-bg text-nj-secondary hover:text-nj-accent-text hover:border-nj-accent-border transition-colors duration-150"
            >
              <Linkedin aria-hidden="true" className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-nj-border pt-10 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
        {PILLARS.map((pillar) => (
          <div key={pillar.title} className="space-y-2.5">
            <p className="text-xs font-semibold text-nj-accent-text tabular-nums">
              {pillar.number} · {pillar.title}
            </p>
            <p className="text-sm sm:text-base text-nj-secondary leading-relaxed">
              {pillar.statement}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
