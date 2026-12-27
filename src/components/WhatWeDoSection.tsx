import React, { useEffect, useRef, useState } from 'react';
import {
  Bot,
  Code2,
  LayoutTemplate,
  Palette,
  Smartphone,
} from 'lucide-react';

interface ServiceItem {
  number: string;
  title: string;
  description: string;
  focus: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  spanClass: string;
}

const SERVICES: readonly ServiceItem[] = [
  {
    number: '01',
    title: 'Software Development',
    description:
      'Custom web applications, backend APIs, and scalable business tools engineered for reliability and long-term maintainability.',
    focus: 'Web Apps · APIs · Databases · Deployment',
    icon: Code2,
    spanClass: 'lg:col-span-3',
  },
  {
    number: '02',
    title: 'AI Solutions & Automation',
    description:
      'Practical automation workflows, document processing, and chat-based tools that streamline repetitive tasks and save time.',
    focus: 'OCR · Workflow Bots · AI Integrations · Pipelines',
    icon: Bot,
    spanClass: 'lg:col-span-3',
  },
  {
    number: '03',
    title: 'Mobile Application Development',
    description:
      'Cross-platform iOS and Android apps built for smooth performance, intuitive navigation, and dependable cloud sync.',
    focus: 'Flutter · Cloud Auth · Realtime Sync',
    icon: Smartphone,
    spanClass: 'lg:col-span-2',
  },
  {
    number: '04',
    title: 'UI/UX Design',
    description:
      'Clear interfaces, wireframes, and interactive prototypes designed to make products effortless to understand and use.',
    focus: 'Wireframes · Design Systems · Prototyping',
    icon: LayoutTemplate,
    spanClass: 'lg:col-span-2',
  },
  {
    number: '05',
    title: 'Brand Identity',
    description:
      'Cohesive visual systems, typography, and brand marks that give software products a consistent and recognizable look.',
    focus: 'Logos · Color Tokens · Guidelines',
    icon: Palette,
    spanClass: 'lg:col-span-2',
  },
];

export const WhatWeDoSection: React.FC = () => {
  const [revealed, setRevealed] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-nj-bg py-20 sm:py-28 border-b border-nj-border transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14 space-y-3">
          <p className="text-sm font-semibold text-nj-accent-text">
            What We Do
          </p>
          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-nj-text leading-[1.14] text-balance"
          >
            Capabilities built around real product needs.
          </h2>
          <p className="text-sm sm:text-base text-nj-secondary leading-relaxed">
            From initial interface design through engineering and automation, we
            cover the core disciplines required to ship digital products.
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-6"
        >
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            const isLastOnTablet = index === SERVICES.length - 1;
            const isActive = activeIndex === index;

            return (
              <article
                key={service.title}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                onFocus={() => setActiveIndex(index)}
                onBlur={() => setActiveIndex(null)}
                style={{
                  transitionDelay: revealed ? `${index * 50}ms` : '0ms',
                }}
                className={`group relative overflow-hidden rounded-xl border bg-nj-surface p-6 sm:p-7 flex flex-col justify-between gap-6 transition-[transform,opacity,border-color] duration-200 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                  service.spanClass
                } ${isLastOnTablet ? 'md:col-span-2 lg:col-span-2' : ''} ${
                  revealed
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-3'
                } ${
                  isActive
                    ? 'border-nj-accent-border -translate-y-0.5'
                    : 'border-nj-border hover:border-nj-accent-border hover:-translate-y-0.5'
                }`}
              >
                {/* Sparse Signature Yellow hairline accent on hover/focus */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-0 left-0 right-0 h-[2px] origin-left bg-nj-highlight transition-transform duration-200 ease-out motion-reduce:transition-none ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors duration-200 ${
                        isActive
                          ? 'bg-nj-accent border-nj-accent text-nj-accent-ink'
                          : 'bg-nj-accent-soft border-nj-accent-border/60 text-nj-accent-text'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden={true} />
                    </div>
                    <span
                      className={`text-xs font-semibold tabular-nums transition-colors duration-200 ${
                        isActive ? 'text-nj-highlight-text' : 'text-nj-muted'
                      }`}
                    >
                      {service.number}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold text-nj-text tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-nj-secondary leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <p className="pt-4 border-t border-nj-border text-xs font-medium text-nj-muted">
                  {service.focus}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
