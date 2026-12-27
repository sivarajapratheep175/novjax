import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onGetInTouch: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProjects,
  onGetInTouch,
}) => (
  <section
    id="home"
    className="relative overflow-hidden bg-nj-bg border-b border-nj-border transition-colors"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 novjax-hero-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
    />

    <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-20 sm:pt-28 sm:pb-28 lg:pt-32 lg:pb-32">
      <div className="max-w-3xl space-y-6 sm:space-y-8 novjax-reveal">
        <p className="text-sm font-semibold text-nj-accent-text tracking-wide">
          NOVJAX
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-nj-text leading-[1.06] text-balance">
          Turning Ideas Into{' '}
          <span className="novjax-gradient-text">Digital Solutions.</span>
        </h1>

        <p className="text-base sm:text-lg text-nj-secondary leading-relaxed max-w-2xl">
          NOVJAX builds modern software, intelligent digital experiences and
          creative solutions that help businesses turn ideas into reality.
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2">
          <button
            type="button"
            onClick={onExploreProjects}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-lg bg-nj-accent hover:bg-nj-accent-hover text-nj-accent-ink text-sm sm:text-base font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Explore Our Projects
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onGetInTouch}
            className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-lg border border-nj-border-strong bg-nj-surface hover:border-nj-accent-border text-nj-text text-sm sm:text-base font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get in Touch
          </button>
        </div>
      </div>
    </div>
  </section>
);
