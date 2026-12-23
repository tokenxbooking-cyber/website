import { useState } from 'react';
import { BRAND_LOGO_URL } from '../utils/site';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandMarkProps['size']>, string> = {
  sm: 'h-8 w-8 rounded-lg',
  md: 'h-9 w-9 rounded-xl',
  lg: 'h-12 w-12 rounded-xl',
  xl: 'h-16 w-16 rounded-2xl',
};

export function BrandMark({ size = 'md', className = '' }: BrandMarkProps) {
  const [failed, setFailed] = useState(false);

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-[#001F5C] to-[#0052CC] ${SIZE_CLASSES[size]} ${className}`}
      aria-hidden="true"
    >
      {failed ? (
        <svg
          viewBox="0 0 32 32"
          className="h-[68%] w-[68%] text-white"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="4"
            y="8"
            width="24"
            height="16"
            rx="3"
            stroke="currentColor"
            strokeWidth="2.4"
          />
          <path
            d="M12.5 12.5L19.5 19.5M19.5 12.5L12.5 19.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="25.5" cy="10.5" r="2.2" fill="#059669" />
        </svg>
      ) : (
        <img
          src={BRAND_LOGO_URL}
          alt="TokenX logo"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover scale-[1.82]"
        />
      )}
    </span>
  );
}
