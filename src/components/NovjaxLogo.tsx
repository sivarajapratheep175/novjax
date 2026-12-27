import React from 'react';

interface NovjaxMarkProps {
  className?: string;
  'aria-hidden'?: boolean;
}

export const NovjaxMark: React.FC<NovjaxMarkProps> = ({
  className = 'w-8 h-8',
  'aria-hidden': ariaHidden = true,
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="14 10 72 80"
    fill="currentColor"
    className={className}
    aria-hidden={ariaHidden}
    role={ariaHidden ? undefined : 'img'}
    aria-label={ariaHidden ? undefined : 'NOVJAX'}
  >
    <polygon points="16,12 34,12 56.03,43.67 41.44,52.69 34,42 34,57.28 16,68.4" />
    <polygon points="16,73.6 34,62.48 34,88 16,88" />
    <polygon points="66,12 84,12 84,26.4 66,37.52" />
    <polygon points="43.97,56.33 58.56,47.31 66,58 66,42.72 84,31.6 84,88 66,88" />
  </svg>
);

interface NovjaxLogoProps {
  variant?: 'light' | 'dark';
  layout?: 'horizontal' | 'stacked';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const NovjaxLogo: React.FC<NovjaxLogoProps> = ({
  variant = 'light',
  layout = 'horizontal',
  size = 'md',
  className = '',
}) => {
  const colorClass = variant === 'light' ? 'text-white' : 'text-[#080F1C]';

  const markSize =
    size === 'lg'
      ? 'w-16 h-16 sm:w-20 sm:h-20'
      : size === 'sm'
        ? 'w-6 h-6'
        : 'w-7 h-7';

  const textSize =
    size === 'lg'
      ? 'text-3xl sm:text-4xl tracking-[0.22em] pl-[0.22em]'
      : size === 'sm'
        ? 'text-base tracking-[0.18em]'
        : 'text-lg tracking-[0.2em]';

  const gapClass =
    layout === 'stacked'
      ? 'flex-col gap-5'
      : size === 'lg'
        ? 'flex-row gap-5'
        : 'flex-row gap-2.5';

  return (
    <span
      className={`inline-flex items-center justify-center select-none ${gapClass} ${colorClass} ${className}`}
    >
      <NovjaxMark className={`${markSize} shrink-0`} aria-hidden={true} />
      <span
        className={`font-display font-extrabold uppercase leading-none ${textSize}`}
      >
        NOVJAX
      </span>
    </span>
  );
};
