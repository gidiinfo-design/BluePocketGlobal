import React from 'react';

interface PocketIconProps {
  className?: string;
  variant?: 'blue' | 'white' | 'navy';
}

/**
 * Standalone BluePocket Global shield-pocket emblem with dashed stitching.
 */
export const PocketIcon: React.FC<PocketIconProps> = ({
  className = 'w-10 h-10',
  variant = 'blue',
}) => {
  const fillColor =
    variant === 'white' ? '#FFFFFF' : variant === 'navy' ? '#12243D' : '#175DC8';
  const stitchColor = variant === 'white' ? '#175DC8' : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M10 11C10 8.79086 11.7909 7 14 7H50C52.2091 7 54 8.79086 54 11V33.5C54 41.8 48.8 49.4 40.8 53.6L34.2 57.1C32.8 57.8 31.2 57.8 29.8 57.1L23.2 53.6C15.2 49.4 10 41.8 10 33.5V11Z"
        fill={fillColor}
      />
      <path
        d="M16.5 14H47.5V33C47.5 39 43.7 44.5 38 47.6L32 50.8L26 47.6C20.3 44.5 16.5 39 16.5 33V14Z"
        stroke={stitchColor}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="5 4"
      />
    </svg>
  );
};

interface BrandLogoProps {
  layout?: 'horizontal' | 'stacked';
  theme?: 'light' | 'dark';
  showTagline?: boolean;
  className?: string;
}

/**
 * Official BluePocket Global horizontal and stacked logo lockups.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  layout = 'horizontal',
  theme = 'light',
  showTagline = false,
  className = '',
}) => {
  const wordmarkColor = theme === 'dark' ? 'text-white' : 'text-[#175DC8]';
  const subColor = theme === 'dark' ? 'text-[#EDF4FF]' : 'text-[#12243D]';
  const iconVariant = theme === 'dark' ? 'white' : 'blue';

  if (layout === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center text-center select-none ${className}`}>
        <PocketIcon className="w-12 h-12 mb-2" variant={iconVariant} />
        <span className={`font-display font-bold text-2xl tracking-tight leading-none ${wordmarkColor}`}>
          BluePocket
        </span>
        <span className={`font-display font-semibold text-[11px] tracking-[0.42em] mt-1.5 ${subColor}`}>
          GLOBAL
        </span>
        {showTagline && (
          <span className={`font-display font-medium text-xs mt-2 ${subColor} opacity-90`}>
            Everyday. Made Better.
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <PocketIcon className="w-10 h-10 shrink-0" variant={iconVariant} />
      <div className="flex flex-col">
        <span className={`font-display font-bold text-xl sm:text-[22px] tracking-tight leading-none ${wordmarkColor}`}>
          BluePocket
        </span>
        <span className={`font-display font-semibold text-[9px] sm:text-[10px] tracking-[0.44em] mt-1 ${subColor}`}>
          GLOBAL
        </span>
        {showTagline && (
          <>
            <span className="h-[2.5px] w-10 rounded-full bg-[#2B9DF4] my-1.5" />
            <span className={`font-display font-medium text-xs ${subColor}`}>
              Everyday. Made Better.
            </span>
          </>
        )}
      </div>
    </div>
  );
};
