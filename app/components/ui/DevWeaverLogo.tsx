import { classNames } from '~/utils/classNames';

interface DevWeaverLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

const ICON_SIZES = {
  sm: 'h-6 w-6',
  md: 'h-7 w-7',
  lg: 'h-11 w-11',
} as const;

const TEXT_SIZES = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-2xl',
} as const;

/** Brand mark representing interwoven code threads and connected AI nodes for DevWeaver AI. */
export function DevWeaverIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={classNames('shrink-0', className)}
    >
      <defs>
        <linearGradient id="devweaver-mark-grad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="55%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#devweaver-mark-grad)" />
      <rect x="2.75" y="2.75" width="34.5" height="34.5" rx="9.25" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1" />
      <path
        d="M10 13.5L15.5 26.5L20 17L24.5 26.5L30 13.5"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M10.5 20C13.8 16.8 16.8 16.8 20 20C23.2 23.2 26.2 23.2 29.5 20" stroke="#A5F3FC" strokeWidth="2" strokeLinecap="round" />
      <circle cx="10" cy="13.5" r="2.2" fill="#FFFFFF" />
      <circle cx="20" cy="17" r="2.2" fill="#A5F3FC" />
      <circle cx="30" cy="13.5" r="2.2" fill="#FFFFFF" />
      <circle cx="15.5" cy="26.5" r="2" fill="#FFFFFF" />
      <circle cx="24.5" cy="26.5" r="2" fill="#FFFFFF" />
    </svg>
  );
}

/** Combined DevWeaver AI icon mark and styled wordmark. */
export function DevWeaverLogo({ size = 'md', showText = true, className }: DevWeaverLogoProps) {
  return (
    <span className={classNames('inline-flex items-center gap-2 select-none', className)}>
      <DevWeaverIcon className={ICON_SIZES[size]} />
      {showText && (
        <span
          className={classNames(
            'font-bold tracking-tight text-bolt-elements-textPrimary leading-none',
            TEXT_SIZES[size],
          )}
        >
          DevWeaver{' '}
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
            AI
          </span>
        </span>
      )}
    </span>
  );
}
