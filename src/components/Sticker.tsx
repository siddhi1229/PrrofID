import React from 'react';

interface StickerProps {
  children: React.ReactNode;
  variant?: 'yellow' | 'cream' | 'pink' | 'mint' | 'blue' | 'coral' | 'white';
  className?: string;
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'error';
  wobbly?: boolean;
}

export const Sticker: React.FC<StickerProps> = ({
  children,
  variant = 'yellow',
  className = '',
  shadow = 'md',
  wobbly = false
}) => {
  const bgClasses = {
    yellow: 'bg-primary-container border-on-surface text-on-surface',
    cream: 'bg-surface-container-lowest border-on-surface text-on-surface',
    pink: 'bg-secondary-container border-on-surface text-on-secondary-container',
    mint: 'bg-mint-container border-on-surface text-on-surface',
    blue: 'bg-tertiary-container border-on-surface text-on-tertiary-container',
    coral: 'bg-[#FFE2DB] border-on-surface text-on-surface',
    white: 'bg-white border-on-surface text-on-surface'
  }[variant];

  const shadowClasses = {
    none: '',
    sm: 'sticker-shadow-sm',
    md: 'sticker-shadow',
    lg: 'sticker-shadow-lg',
    error: 'sticker-shadow-error'
  }[shadow];

  const borderShape = wobbly ? 'wiggly-border' : 'rounded-2xl';

  return (
    <div
      className={`border-[2px] ${borderShape} ${bgClasses} ${shadowClasses} transition-all duration-200 ${className}`}
    >
      {children}
    </div>
  );
};
