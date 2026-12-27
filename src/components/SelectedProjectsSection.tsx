import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FolderGit2,
  Layers,
} from 'lucide-react';
import { SELECTED_PROJECTS, type ProjectItem } from '../data/projectData';

/**
 * Computes evenly spaced orbital node coordinates (in percentage of the square stage)
 * for any number of real projects:
 * - 1 project  -> single spotlight node centered at the top (12 o'clock)
 * - 2+ projects -> evenly distributed clockwise starting at 12 o'clock
 */
function getOrbitalPosition(index: number, total: number) {
  const angleDeg = total <= 1 ? -90 : -90 + (360 / total) * index;
  const angleRad = (angleDeg * Math.PI) / 180;
  const radiusPercent = total <= 1 ? 38 : 40;
  return {
    angleDeg,
    left: `${50 + Math.cos(angleRad) * radiusPercent}%`,
    top: `${50 + Math.sin(angleRad) * radiusPercent}%`,
  };
}

interface OrbitalNodeProps {
  project: ProjectItem;
  index: number;
  total: number;
  isActive: boolean;
  onSelect: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => void;
}

const OrbitalNode: React.FC<OrbitalNodeProps> = ({
  project,
  index,
  total,
  isActive,
  onSelect,
  onKeyDown,
}) => {
  const [imgError, setImgError] = useState(false);
  const { left, top } = getOrbitalPosition(index, total);

  return (
    <button
      id={`orbit-node-${project.id}`}
      type="button"
      onClick={onSelect}
      onKeyDown={onKeyDown}
      aria-pressed={isActive}
      aria-label={`Select project ${index + 1} of ${total}: ${project.name}`}
      style={{ left, top }}
      className={`group absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-1 transition-[transform,border-color,box-shadow] duration-200 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-nj-accent motion-reduce:transition-none ${
        isActive
          ? 'z-20 w-[68px] h-[68px] sm:w-[76px] sm:h-[76px] border-2 border-nj-highlight bg-nj-surface scale-110 shadow-[0_0_0_5px_var(--nj-highlight-soft)]'
          : 'z-10 w-[56px] h-[56px] sm:w-[62px] sm:h-[62px] border border-nj-border-strong bg-nj-surface hover:border-nj-accent hover:scale-105'
      }`}
    >
      <span className="relative block w-full h-full rounded-full overflow-hidden bg-nj-surface-soft">
        {imgError ? (
          <span className="w-full h-full flex items-center justify-center text-nj-accent-text text-xs font-bold tabular-nums">
            {String(index + 1).padStart(2, '0')}
          </span>
        ) : (
          <img
            src={project.image}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        )}
      </span>
      <span
        aria-hidden="true"
        className={`absolute -bottom-1.5 -right-1.5 min-w-[22px] h-[22px] px-1 rounded-full text-[10px] font-bold tabular-nums flex items-center justify-center border transition-colors duration-200 ${
          isActive
            ? 'bg-nj-highlight text-[#0A0F1D] border-nj-highlight'
            : 'bg-nj-surface text-nj-secondary border-nj-border-strong group-hover:border-nj-accent group-hover:text-nj-accent-text'
        }`}
      >
        {String(index + 1).padStart(2, '0')}
      </span>
    </button>
  );
};

const ProjectDetailPanel: React.FC<{
  project: ProjectItem;
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}> = ({ project, index, total, onPrev, onNext }) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project.id]);

  const hasLiveUrl = Boolean(
    project.liveUrl?.trim() && /^https?:\/\//i.test(project.liveUrl),
  );
  const hasRepoUrl = Boolean(
    project.repoUrl?.trim() && /^https?:\/\//i.test(project.repoUrl),
  );

  return (
    <article
      key={project.id}
      aria-live="polite"
      className="novjax-stage-fade rounded-xl border border-nj-border bg-nj-surface overflow-hidden flex flex-col transition-colors"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-nj-surface-soft border-b border-nj-border">
        {imageError ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-nj-muted px-6 text-center">
            <Layers className="w-7 h-7" aria-hidden="true" />
            <span className="text-sm font-medium text-nj-text">
              {project.name}
            </span>
          </div>
        ) : (
          <img
            src={project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <div className="p-6 sm:p-7 flex flex-col gap-5">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-semibold text-nj-accent-text">
              {project.category}
            </p>
            <p className="text-xs font-semibold tabular-nums text-nj-highlight-text">
              {String(index + 1).padStart(2, '0')} /{' '}
              {String(total).padStart(2, '0')}
            </p>
          </div>
          <h3 className="text-2xl font-bold text-nj-text tracking-tight">
            {project.name}
          </h3>
          <p className="text-sm sm:text-[15px] text-nj-secondary leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="pt-4 border-t border-nj-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs font-medium text-nj-muted">
            {project.technologies.join(' · ')}
          </p>

          {(hasLiveUrl || hasRepoUrl || total > 1) && (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {hasLiveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 px-4 rounded-lg bg-nj-accent hover:bg-nj-accent-hover text-nj-accent-ink text-xs font-semibold transition-colors duration-150 whitespace-nowrap"
                >
                  Live Demo
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              {hasRepoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 px-3.5 rounded-lg border border-nj-border-strong bg-nj-bg hover:border-nj-accent-border text-nj-text text-xs font-semibold transition-colors duration-150 whitespace-nowrap"
                >
                  <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
                  GitHub
                </a>
              )}
              {total > 1 && (
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous project"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-nj-border-strong bg-nj-bg text-nj-secondary hover:text-nj-accent-text hover:border-nj-accent-border transition-colors duration-150 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next project"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-nj-border-strong bg-nj-bg text-nj-secondary hover:text-nj-accent-text hover:border-nj-accent-border transition-colors duration-150 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export const SelectedProjectsSection: React.FC = () => {
  const projects = SELECTED_PROJECTS;
  const total = projects.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const interactTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (interactTimerRef.current !== null) {
        window.clearTimeout(interactTimerRef.current);
      }
    };
  }, []);

  if (total === 0) return null;

  const safeIndex = Math.min(activeIndex, total - 1);
  const activeProject = projects[safeIndex];
  const isSingleProject = total === 1;

  // Rotation angle for the Electric Blue pointer arc (starts at 12 o'clock / -90 deg)
  const pointerRotationDeg = isSingleProject ? 0 : (360 / total) * safeIndex;

  const handleSelect = (nextIndex: number) => {
    setActiveIndex(nextIndex);
    setIsInteracting(true);
    if (interactTimerRef.current !== null) {
      window.clearTimeout(interactTimerRef.current);
    }
    interactTimerRef.current = window.setTimeout(() => {
      setIsInteracting(false);
    }, 3000);
  };

  const handlePrev = () => handleSelect((safeIndex - 1 + total) % total);
  const handleNext = () => handleSelect((safeIndex + 1) % total);

  const handleNodeKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (total <= 1) return;
    let next: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      next = (index + 1) % total;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      next = (index - 1 + total) % total;
    } else if (e.key === 'Home') {
      next = 0;
    } else if (e.key === 'End') {
      next = total - 1;
    }

    if (next !== null) {
      e.preventDefault();
      handleSelect(next);
      window.requestAnimationFrame(() => {
        document.getElementById(`orbit-node-${projects[next].id}`)?.focus();
      });
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-nj-surface-soft py-20 sm:py-28 border-b border-nj-border transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-nj-accent-text">
              Selected Projects
            </p>
            <h2
              id="projects-heading"
              className="text-3xl sm:text-4xl font-bold tracking-tight text-nj-text leading-[1.14] text-balance"
            >
              Real projects built across mobile, web, IoT &amp; automation.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-nj-secondary leading-relaxed max-w-sm">
            {isSingleProject
              ? 'Focused orbital spotlight showcasing our verified project.'
              : 'Select any node around the orbit to inspect project details and technologies.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Expandable Orbital Navigator */}
          <div
            onMouseEnter={() => setIsInteracting(true)}
            onMouseLeave={() => setIsInteracting(false)}
            onFocus={() => setIsInteracting(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setIsInteracting(false);
              }
            }}
            className={`lg:col-span-5 flex flex-col items-center gap-6 ${
              isInteracting ? 'novjax-orbit-paused' : ''
            }`}
          >
            <div
              className="relative w-full max-w-[300px] sm:max-w-[360px] aspect-square mx-auto select-none"
              role="group"
              aria-label="Project orbital selector"
            >
              {/* Static hairline orbital tracks + rotating active Electric Blue indicator arc */}
              <svg
                viewBox="0 0 360 360"
                className="w-full h-full overflow-visible pointer-events-none"
                aria-hidden="true"
              >
                {(() => {
                  const trackR = isSingleProject ? 136 : 144;
                  const halfSpan = 38;
                  const arcY = (180 - Math.sqrt(trackR * trackR - halfSpan * halfSpan)).toFixed(1);
                  return (
                    <>
                      <circle
                        cx="180"
                        cy="180"
                        r={trackR}
                        fill="none"
                        stroke="var(--nj-orbit-ring)"
                        strokeWidth="1.25"
                      />
                      <circle
                        cx="180"
                        cy="180"
                        r="86"
                        fill="none"
                        stroke="var(--nj-orbit-ring-inner)"
                        strokeWidth="1"
                        strokeDasharray="4 6"
                      />
                      <g
                        className="motion-reduce:transition-none"
                        style={{
                          transform: `rotate(${pointerRotationDeg}deg)`,
                          transformOrigin: '180px 180px',
                          transition:
                            'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                      >
                        <path
                          d={`M ${180 - halfSpan} ${arcY} A ${trackR} ${trackR} 0 0 1 ${180 + halfSpan} ${arcY}`}
                          fill="none"
                          stroke="var(--nj-accent)"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <line
                          x1="180"
                          y1="94"
                          x2="180"
                          y2={180 - trackR + 40}
                          stroke="var(--nj-highlight)"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          opacity="0.85"
                        />
                      </g>
                    </>
                  );
                })()}
              </svg>

              {/* Center NOVJAX emblem core */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="novjax-core-breathe absolute w-[124px] h-[124px] sm:w-[144px] sm:h-[144px] rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, var(--nj-glow) 0%, transparent 72%)',
                  }}
                />
                <div className="relative w-[96px] h-[96px] sm:w-[112px] sm:h-[112px] rounded-full border border-nj-border-strong bg-nj-surface flex flex-col items-center justify-center gap-1.5 shadow-sm">
                  <img
                    src="/assets/novjax-icon.png"
                    alt="NOVJAX"
                    className="h-7 sm:h-8 w-auto object-contain"
                  />
                  <span className="text-[11px] font-semibold tabular-nums text-nj-muted">
                    {String(safeIndex + 1).padStart(2, '0')} /{' '}
                    {String(total).padStart(2, '0')}
                  </span>
                </div>
              </div>

              {/* Project nodes evenly positioned around the orbit */}
              {projects.map((project, index) => (
                <OrbitalNode
                  key={project.id}
                  project={project}
                  index={index}
                  total={total}
                  isActive={index === safeIndex}
                  onSelect={() => handleSelect(index)}
                  onKeyDown={(e) => handleNodeKeyDown(e, index)}
                />
              ))}
            </div>

            {/* Clean typographic selector list for quick tapping & scanning */}
            {!isSingleProject && (
              <div
                className="w-full max-w-[380px] flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 pt-1"
                aria-label="Quick project switcher"
              >
                {projects.map((project, index) => {
                  const isActive = index === safeIndex;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => handleSelect(index)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`inline-flex items-center gap-1.5 min-h-[36px] py-1 text-xs font-medium border-b-2 transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'border-nj-highlight text-nj-text font-semibold'
                          : 'border-transparent text-nj-muted hover:text-nj-text'
                      }`}
                    >
                      <span
                        className={`tabular-nums ${
                          isActive ? 'text-nj-highlight-text' : 'text-nj-muted'
                        }`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{project.name}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Active Project Detail Stage */}
          <div className="lg:col-span-7">
            <ProjectDetailPanel
              project={activeProject}
              index={safeIndex}
              total={total}
              onPrev={handlePrev}
              onNext={handleNext}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
