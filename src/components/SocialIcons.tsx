import type { ReactNode } from 'react';

interface IconFrameProps {
  children: ReactNode;
  tone?: 'neutral' | 'accent' | 'subtle';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function IconFrame({
  children,
  tone = 'accent',
  size = 'md',
  className = '',
}: IconFrameProps) {
  const sizeClass =
    size === 'sm'
      ? 'h-8 w-8 rounded-[8px]'
      : size === 'lg'
      ? 'h-12 w-12 rounded-[14px]'
      : 'h-10 w-10 rounded-[12px]';

  const toneClass =
    tone === 'accent'
      ? 'bg-[#EFF6FF] text-[#0071E3]'
      : tone === 'subtle'
      ? 'bg-[#F5F5F7] text-[#1D1D1F]'
      : 'bg-white text-[#1D1D1F] ring-1 ring-black/[0.06]';

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${sizeClass} ${toneClass} ${className}`}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

interface SocialIconProps {
  id: 'instagram' | 'telegram' | 'youtube' | 'facebook';
  className?: string;
}

export function SocialIcon({ id, className = 'h-4 w-4' }: SocialIconProps) {
  switch (id) {
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.25" cy="6.75" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'telegram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M21 4L3 11.2l6.2 2.4L18.2 7.4l-6.4 8.2 5.4 4L21 4z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
          <path d="M10.2 9.4l5 2.6-5 2.6V9.4z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'facebook':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M17.5 3h-2.7A4.5 4.5 0 0 0 10.3 7.5V10H7.5v3.5h2.8V21h3.7v-7.5h3l.5-3.5H14V7.8c0-.8.5-1.3 1.3-1.3h2.2V3z" />
        </svg>
      );
  }
}
