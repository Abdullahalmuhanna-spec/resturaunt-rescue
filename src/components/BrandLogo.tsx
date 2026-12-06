import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showTagline = false,
  className = '',
}) => {
  const isLight = variant === 'light';

  const markSize =
    size === 'sm'
      ? 'w-8 h-8'
      : size === 'lg'
      ? 'w-11 h-11'
      : 'w-9 h-9';

  const titleSize =
    size === 'sm'
      ? 'text-sm'
      : size === 'lg'
      ? 'text-xl sm:text-2xl'
      : 'text-base sm:text-lg';

  const taglineSize =
    size === 'sm'
      ? 'text-[9px]'
      : size === 'lg'
      ? 'text-[11px]'
      : 'text-[10px]';

  return (
    <div className={`flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      {/* Clean Architectural Monogram Mark (No excessive gradients) */}
      <div
        className={`${markSize} rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200 ${
          isLight
            ? 'bg-white text-[#123C2D]'
            : 'bg-[#123C2D] text-white'
        }`}
      >
        <svg
          viewBox="0 0 36 36"
          className="w-5 h-5"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Architectural Cloche Arch */}
          <path
            d="M10 11C10 7.7 13.6 5.5 18 5.5C22.4 5.5 26 7.7 26 11"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            opacity="0.7"
          />
          <circle cx="18" cy="4" r="1.2" fill="currentColor" opacity="0.8" />

          {/* Dual R Monogram */}
          <path
            d="M9.5 15.5V28.5M9.5 15.5H14.5C16.2 15.5 17.5 16.6 17.5 18.2C17.5 19.8 16.2 21 14.5 21H9.5M14 21L17.5 28.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20.5 15.5V28.5M20.5 15.5H25C26.7 15.5 28 16.6 28 18.2C28 19.8 26.7 21 25 21H20.5M24.5 21L28 28.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.8"
          />
        </svg>
      </div>

      {/* Brand Wordmark */}
      <div className="flex flex-col text-left">
        <span
          className={`font-extrabold tracking-tight ${titleSize} leading-none ${
            isLight ? 'text-white' : 'text-[#123C2D]'
          }`}
        >
          Restaurant Rescue
        </span>
        {showTagline && (
          <span
            className={`font-medium tracking-wide ${taglineSize} mt-1 ${
              isLight ? 'text-white/75' : 'text-[#475750]'
            }`}
          >
            Websites · Digital Menus · Menu Boards
          </span>
        )}
      </div>
    </div>
  );
};
