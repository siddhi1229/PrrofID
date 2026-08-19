import React from 'react';

interface FlowerProps {
  variant?: 'daisy' | 'tulip' | 'star' | 'leaf-cluster' | 'blooming-sprout';
  color?: string;
  size?: number;
  className?: string;
  spin?: boolean;
}

export const FlowerDecoration: React.FC<FlowerProps> = ({
  variant = 'daisy',
  color = '#FFF1A8',
  size = 48,
  className = '',
  spin = false
}) => {
  const spinClass = spin ? 'animate-spin-slow' : '';

  switch (variant) {
    case 'tulip':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-sm select-none ${className}`}
        >
          {/* Stem and Leaf */}
          <path d="M 50 55 Q 52 85 50 95" stroke="#29251F" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M 50 75 Q 30 70 32 82 Q 45 85 50 75" fill="#7DDFB2" stroke="#29251F" strokeWidth="2.5" />
          {/* Tulip Petals */}
          <path
            d="M 30 35 C 30 60 42 68 50 68 C 58 68 70 60 70 35 C 70 25 58 35 50 25 C 42 35 30 25 30 35 Z"
            fill={color || '#FF8FA3'}
            stroke="#29251F"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'star':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-sm select-none ${spinClass} ${className}`}
        >
          <polygon
            points="50,10 62,35 88,38 68,56 74,82 50,68 26,82 32,56 12,38 38,35"
            fill={color || '#FFF1A8'}
            stroke="#29251F"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Little face */}
          <circle cx="44" cy="48" r="2.5" fill="#29251F" />
          <circle cx="56" cy="48" r="2.5" fill="#29251F" />
          <path d="M 46 54 Q 50 58 54 54" stroke="#29251F" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'leaf-cluster':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-sm select-none ${className}`}
        >
          <path
            d="M 20 80 Q 50 40 80 20 Q 70 60 20 80 Z"
            fill="#7DDFB2"
            stroke="#29251F"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M 20 80 Q 30 30 55 25 Q 40 55 20 80 Z"
            fill="#B5F2D6"
            stroke="#29251F"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="20" y1="80" x2="65" y2="35" stroke="#29251F" strokeWidth="2" />
        </svg>
      );

    case 'blooming-sprout':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-sm select-none ${className}`}
        >
          {/* Pot */}
          <path d="M 35 65 L 65 65 L 60 90 L 40 90 Z" fill="#FF7657" stroke="#29251F" strokeWidth="3" />
          {/* Sprout */}
          <path d="M 50 65 Q 48 45 50 35" stroke="#29251F" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 50 40 Q 30 30 35 48 Q 45 46 50 40" fill="#7DDFB2" stroke="#29251F" strokeWidth="2.5" />
          <path d="M 50 40 Q 70 30 65 48 Q 55 46 50 40" fill="#7DDFB2" stroke="#29251F" strokeWidth="2.5" />
          {/* Flower on top */}
          <circle cx="50" cy="30" r="10" fill="#FFF1A8" stroke="#29251F" strokeWidth="2.5" />
          <circle cx="50" cy="30" r="4" fill="#FF8FA3" />
        </svg>
      );

    case 'daisy':
    default:
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={`drop-shadow-sm select-none ${spinClass} ${className}`}
        >
          {/* Petals */}
          <g fill="#FFFFFF" stroke="#29251F" strokeWidth="3">
            <ellipse cx="50" cy="18" rx="8" ry="14" />
            <ellipse cx="73" cy="27" rx="8" ry="14" transform="rotate(45 73 27)" />
            <ellipse cx="82" cy="50" rx="14" ry="8" />
            <ellipse cx="73" cy="73" rx="8" ry="14" transform="rotate(-45 73 73)" />
            <ellipse cx="50" cy="82" rx="8" ry="14" />
            <ellipse cx="27" cy="73" rx="8" ry="14" transform="rotate(45 27 73)" />
            <ellipse cx="18" cy="50" rx="14" ry="8" />
            <ellipse cx="27" cy="27" rx="8" ry="14" transform="rotate(-45 27 27)" />
          </g>
          {/* Center */}
          <circle cx="50" cy="50" r="18" fill={color || '#FFF1A8'} stroke="#29251F" strokeWidth="3" />
          {/* Center Smile */}
          <circle cx="44" cy="48" r="2.5" fill="#29251F" />
          <circle cx="56" cy="48" r="2.5" fill="#29251F" />
          <path d="M 45 54 Q 50 58 55 54" stroke="#29251F" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );
  }
};
