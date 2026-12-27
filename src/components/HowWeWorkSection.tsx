import React from 'react';

const APPROACH_STAGES = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Understand the problem, user needs, goals, and technical constraints before committing to a build plan.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Shape clear wireframes, user flows, and interface layouts aligned with the product and NOVJAX visual standards.',
  },
  {
    number: '03',
    title: 'Develop',
    description:
      'Write clean, maintainable code with structured testing, reliable architecture, and steady progress updates.',
  },
  {
    number: '04',
    title: 'Deliver',
    description:
      'Deploy carefully, verify responsiveness and performance, and hand over a dependable finished solution.',
  },
];

export const HowWeWorkSection: React.FC = () => (
  <section
    id="approach"
    aria-labelledby="approach-heading"
    className="bg-nj-bg py-20 sm:py-28 border-b border-nj-border transition-colors"
  >
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-14 space-y-3">
        <p className="text-sm font-semibold text-nj-accent-text">
          Our Approach
        </p>
        <h2
          id="approach-heading"
          className="text-3xl sm:text-4xl font-bold tracking-tight text-nj-text leading-[1.14] text-balance"
        >
          Four clear stages from idea to launch.
        </h2>
        <p className="text-sm sm:text-base text-nj-secondary leading-relaxed">
          A straightforward process that keeps scope, design, and engineering
          aligned from start to finish.
        </p>
      </div>

      <ol className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-5 left-10 right-10 h-px bg-nj-border-strong"
        />

        {APPROACH_STAGES.map((stage, index) => (
          <li
            key={stage.number}
            className="relative flex lg:flex-col items-start gap-4 lg:gap-5"
          >
            {index < APPROACH_STAGES.length - 1 && (
              <div
                aria-hidden="true"
                className="sm:hidden absolute top-12 bottom-[-2rem] left-5 w-px bg-nj-border-strong"
              />
            )}

            <div className="relative z-10 w-10 h-10 rounded-full bg-nj-surface border border-nj-accent-border text-nj-accent-text flex items-center justify-center text-xs font-bold tabular-nums shrink-0">
              {stage.number}
            </div>

            <div className="pt-0.5 lg:pt-0 space-y-2">
              <h3 className="text-lg font-bold text-nj-text">{stage.title}</h3>
              <p className="text-sm text-nj-secondary leading-relaxed">
                {stage.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
