import React from 'react';

interface GGSLogoProps {
  variant?: 'gold' | 'white' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  type?: 'full' | 'symbol';
  showSubtext?: boolean;
  className?: string;
}

export default function GGSLogo({
  variant = 'gold',
  size = 'md',
  type = 'full',
  showSubtext = true,
  className = '',
}: GGSLogoProps) {
  // The official brand is always used, including compact placements.
  const fullSizes = {
    sm: 'w-16 h-[34px]',
    md: 'w-20 h-[43px] sm:w-24 sm:h-[52px]',
    lg: 'w-32 h-[69px] sm:w-36 sm:h-[77px]',
    xl: 'w-48 h-[103px] sm:w-56 sm:h-[120px]',
  };

  const compactSizes = {
    sm: 'w-12 h-[26px]',
    md: 'w-16 h-[34px]',
    lg: 'w-24 h-[52px]',
    xl: 'w-32 h-[69px]',
  };

  const filterStyle =
    variant === 'white'
      ? 'brightness(0) invert(1)'
      : variant === 'dark'
      ? 'brightness(0.2)'
      : undefined;

  if (type === 'symbol') {
    return (
      <div className={`relative inline-flex items-center select-none overflow-hidden ${compactSizes[size]} ${className}`}>
        <img
          src="/brand/logomarca-antunes-novaes.png"
          alt="Antunes Novaes Advogados"
          style={{ filter: filterStyle }}
          className="absolute w-[110.2%] max-w-none h-auto left-[-4.75%] top-[-56.5%] drop-shadow-[0_2px_12px_rgba(201,152,85,0.35)] transition-transform duration-300 hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div className={`relative inline-flex items-center select-none overflow-hidden ${fullSizes[size]} ${className}`}>
      <img
        src="/brand/logomarca-antunes-novaes.png"
        alt="Antunes Novaes Advogados"
        style={{ filter: filterStyle }}
        className="absolute w-[110.2%] max-w-none h-auto left-[-4.75%] top-[-56.5%] drop-shadow-[0_2px_16px_rgba(201,152,85,0.3)] transition-transform duration-300 hover:scale-[1.02]"
      />
    </div>
  );
}
