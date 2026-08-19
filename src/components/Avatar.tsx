import React from 'react';
import { AvatarConfig, AvatarExpression } from '../types';

interface AvatarProps {
  config: AvatarConfig;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  expressionOverride?: AvatarExpression;
  isFloating?: boolean;
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  config,
  size = 'md',
  expressionOverride,
  isFloating = false,
  className = ''
}) => {
  const currentExpression = expressionOverride || config.expression || 'smiling';

  const sizeClasses = {
    xs: 'w-8 h-8',
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-32 h-32',
    xl: 'w-44 h-44',
    '2xl': 'w-56 h-56'
  }[size];

  // SVG Face Expressions
  const renderEyes = () => {
    switch (currentExpression) {
      case 'thinking':
        return (
          <g>
            <circle cx="38" cy="45" r="4.5" fill="#29251F" />
            <circle cx="62" cy="45" r="4.5" fill="#29251F" />
            <path d="M 33 37 Q 38 33 43 37" stroke="#29251F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M 57 39 Q 62 43 67 39" stroke="#29251F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </g>
        );
      case 'surprised':
        return (
          <g>
            <circle cx="38" cy="44" r="6" fill="#29251F" />
            <circle cx="62" cy="44" r="6" fill="#29251F" />
            <circle cx="40" cy="42" r="2" fill="#FFFFFF" />
            <circle cx="64" cy="42" r="2" fill="#FFFFFF" />
            <path d="M 32 35 Q 38 30 44 35" stroke="#29251F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M 56 35 Q 62 30 68 35" stroke="#29251F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </g>
        );
      case 'happy':
        return (
          <g>
            <path d="M 33 46 Q 38 40 43 46" stroke="#29251F" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <path d="M 57 46 Q 62 40 67 46" stroke="#29251F" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            {/* Rosy cheeks */}
            <ellipse cx="30" cy="53" rx="5" ry="3" fill="#FF8FA3" opacity="0.8" />
            <ellipse cx="70" cy="53" rx="5" ry="3" fill="#FF8FA3" opacity="0.8" />
          </g>
        );
      case 'concerned':
        return (
          <g>
            <circle cx="38" cy="46" r="4.5" fill="#29251F" />
            <circle cx="62" cy="46" r="4.5" fill="#29251F" />
            <path d="M 33 39 Q 38 43 43 39" stroke="#29251F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M 57 39 Q 62 43 67 39" stroke="#29251F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Tiny sweat drop */}
            <path d="M 74 38 Q 78 44 74 48 Q 70 44 74 38 Z" fill="#6EC6FF" />
          </g>
        );
      case 'alert':
        return (
          <g>
            <circle cx="37" cy="44" r="5.5" fill="#BA1A1A" />
            <circle cx="63" cy="44" r="5.5" fill="#BA1A1A" />
            <circle cx="39" cy="42" r="1.5" fill="#FFFFFF" />
            <circle cx="65" cy="42" r="1.5" fill="#FFFFFF" />
            <path d="M 30 36 L 43 40" stroke="#BA1A1A" strokeWidth="3" strokeLinecap="round" />
            <path d="M 70 36 L 57 40" stroke="#BA1A1A" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'smiling':
      default:
        return (
          <g>
            <circle cx="38" cy="45" r="4" fill="#29251F" />
            <circle cx="62" cy="45" r="4" fill="#29251F" />
            <circle cx="39.5" cy="43.5" r="1.5" fill="#FFFFFF" />
            <circle cx="63.5" cy="43.5" r="1.5" fill="#FFFFFF" />
            {/* Cheeks */}
            <circle cx="28" cy="52" r="4" fill="#FF8FA3" opacity="0.6" />
            <circle cx="72" cy="52" r="4" fill="#FF8FA3" opacity="0.6" />
          </g>
        );
    }
  };

  const renderMouth = () => {
    switch (currentExpression) {
      case 'thinking':
        return <path d="M 45 60 Q 52 59 55 60" stroke="#29251F" strokeWidth="3" strokeLinecap="round" fill="none" />;
      case 'surprised':
        return <ellipse cx="50" cy="62" rx="6" ry="7" fill="#29251F" />;
      case 'happy':
        return (
          <path
            d="M 38 56 Q 50 72 62 56 Z"
            fill="#29251F"
            stroke="#29251F"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        );
      case 'concerned':
        return <path d="M 42 63 Q 50 58 58 63" stroke="#29251F" strokeWidth="3" strokeLinecap="round" fill="none" />;
      case 'alert':
        return <path d="M 40 62 Q 50 56 60 62" stroke="#BA1A1A" strokeWidth="3" strokeLinecap="round" fill="none" />;
      case 'smiling':
      default:
        return <path d="M 40 58 Q 50 68 60 58" stroke="#29251F" strokeWidth="3.5" strokeLinecap="round" fill="none" />;
    }
  };

  const renderAccessory = () => {
    switch (config.accessory) {
      case 'glasses':
        return (
          <g stroke="#29251F" strokeWidth="2.5" fill="none">
            <circle cx="38" cy="45" r="10" />
            <circle cx="62" cy="45" r="10" />
            <line x1="48" y1="45" x2="52" y2="45" />
            <line x1="28" y1="45" x2="20" y2="42" />
            <line x1="72" y1="45" x2="80" y2="42" />
          </g>
        );
      case 'flower-crown':
        return (
          <g>
            <circle cx="32" cy="20" r="6" fill="#FF8FA3" stroke="#29251F" strokeWidth="1.5" />
            <circle cx="50" cy="15" r="7" fill="#FFF1A8" stroke="#29251F" strokeWidth="1.5" />
            <circle cx="68" cy="20" r="6" fill="#6EC6FF" stroke="#29251F" strokeWidth="1.5" />
            <circle cx="32" cy="20" r="2" fill="#FFF1A8" />
            <circle cx="50" cy="15" r="2.5" fill="#FF7657" />
            <circle cx="68" cy="20" r="2" fill="#FFF1A8" />
          </g>
        );
      case 'bow':
        return (
          <g transform="translate(62, 16)">
            <path d="M 0 0 L 12 -6 L 12 6 Z" fill="#FF8FA3" stroke="#29251F" strokeWidth="1.5" />
            <path d="M 0 0 L -12 -6 L -12 6 Z" fill="#FF8FA3" stroke="#29251F" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="3" fill="#FFF1A8" stroke="#29251F" strokeWidth="1.5" />
          </g>
        );
      case 'tiny-key':
        return (
          <g transform="translate(68, 65) rotate(25)">
            <circle cx="0" cy="0" r="6" fill="#FFF1A8" stroke="#29251F" strokeWidth="2" />
            <rect x="5" y="-2" width="14" height="4" fill="#FFF1A8" stroke="#29251F" strokeWidth="2" />
            <rect x="15" y="2" width="3" height="4" fill="#29251F" />
          </g>
        );
      case 'shield':
        return (
          <g transform="translate(68, 60)">
            <path
              d="M 0 0 L 16 0 C 16 14 0 20 0 20 C 0 20 -16 14 -16 0 Z"
              fill="#7DDFB2"
              stroke="#29251F"
              strokeWidth="2"
            />
            <path d="M -5 8 L -1 12 L 6 4" stroke="#29251F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
        );
      default:
        return null;
    }
  };

  const renderHair = () => {
    const hairColor = config.hairColor || '#685F25';
    switch (config.hairStyle) {
      case 'short':
        return (
          <path
            d="M 22 40 C 20 20, 40 16, 50 16 C 60 16, 80 20, 78 40 C 74 25, 62 23, 50 23 C 38 23, 26 25, 22 40 Z"
            fill={hairColor}
            stroke="#29251F"
            strokeWidth="2"
          />
        );
      case 'curly':
        return (
          <g fill={hairColor} stroke="#29251F" strokeWidth="2">
            <circle cx="26" cy="30" r="10" />
            <circle cx="38" cy="20" r="11" />
            <circle cx="50" cy="17" r="11" />
            <circle cx="62" cy="20" r="11" />
            <circle cx="74" cy="30" r="10" />
          </g>
        );
      case 'pigtails':
        return (
          <g fill={hairColor} stroke="#29251F" strokeWidth="2">
            <circle cx="16" cy="35" r="9" />
            <circle cx="84" cy="35" r="9" />
            <path d="M 26 30 Q 50 15 74 30 Q 50 24 26 30" fill={hairColor} />
          </g>
        );
      case 'spiky':
        return (
          <path
            d="M 22 36 L 28 15 L 38 24 L 50 10 L 62 24 L 72 15 L 78 36 Z"
            fill={hairColor}
            stroke="#29251F"
            strokeWidth="2"
          />
        );
      case 'wavy':
        return (
          <path
            d="M 20 42 C 16 18, 40 14, 50 14 C 60 14, 84 18, 80 42 C 84 65, 80 75, 76 80 C 72 65, 76 40, 72 32 C 60 22, 40 22, 28 32 C 24 40, 28 65, 24 80 C 20 75, 16 65, 20 42 Z"
            fill={hairColor}
            stroke="#29251F"
            strokeWidth="2"
          />
        );
      case 'none':
      default:
        return null;
    }
  };

  const renderBodyAndShape = () => {
    const skin = config.skinTone || '#FFF1A8';

    switch (config.baseStyle) {
      case 'daisy':
        return (
          <g>
            {/* Flower Petals */}
            <g fill="#FFFFFF" stroke="#29251F" strokeWidth="2.5">
              <ellipse cx="50" cy="14" rx="10" ry="14" />
              <ellipse cx="76" cy="24" rx="10" ry="14" transform="rotate(45 76 24)" />
              <ellipse cx="86" cy="50" rx="14" ry="10" />
              <ellipse cx="76" cy="76" rx="10" ry="14" transform="rotate(-45 76 76)" />
              <ellipse cx="50" cy="86" rx="10" ry="14" />
              <ellipse cx="24" cy="76" rx="10" ry="14" transform="rotate(45 24 76)" />
              <ellipse cx="14" cy="50" rx="14" ry="10" />
              <ellipse cx="24" cy="24" rx="10" ry="14" transform="rotate(-45 24 24)" />
            </g>
            {/* Center Face */}
            <circle cx="50" cy="50" r="28" fill="#FFF1A8" stroke="#29251F" strokeWidth="3" />
          </g>
        );

      case 'cloud':
        return (
          <g fill="#E4F2FF" stroke="#29251F" strokeWidth="3">
            <path d="M 28 65 C 16 65 14 48 25 42 C 22 28 40 20 50 28 C 60 18 80 25 78 40 C 88 44 88 65 74 65 Z" />
          </g>
        );

      case 'cactus':
        return (
          <g>
            {/* Pot */}
            <path d="M 32 72 L 68 72 L 64 92 L 36 92 Z" fill="#FF7657" stroke="#29251F" strokeWidth="2.5" />
            <rect x="30" y="68" width="40" height="6" rx="2" fill="#FF8FA3" stroke="#29251F" strokeWidth="2.5" />
            {/* Cactus Main */}
            <rect x="38" y="24" width="24" height="48" rx="12" fill="#7DDFB2" stroke="#29251F" strokeWidth="3" />
            {/* Arms */}
            <path d="M 38 46 L 24 46 L 24 34" fill="none" stroke="#29251F" strokeWidth="7" strokeLinecap="round" />
            <path d="M 38 46 L 24 46 L 24 34" fill="none" stroke="#7DDFB2" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 62 50 L 76 50 L 76 38" fill="none" stroke="#29251F" strokeWidth="7" strokeLinecap="round" />
            <path d="M 62 50 L 76 50 L 76 38" fill="none" stroke="#7DDFB2" strokeWidth="3.5" strokeLinecap="round" />
            {/* Little flower on top */}
            <circle cx="50" cy="22" r="5" fill="#FF8FA3" stroke="#29251F" strokeWidth="1.5" />
          </g>
        );

      case 'star':
        return (
          <g>
            <polygon
              points="50,10 62,35 88,38 68,56 74,82 50,68 26,82 32,56 12,38 38,35"
              fill="#FFF1A8"
              stroke="#29251F"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </g>
        );

      case 'pebble':
        return (
          <g>
            <path
              d="M 50 18 C 78 16 88 34 86 60 C 84 82 72 88 50 88 C 28 88 16 82 14 60 C 12 34 22 20 50 18 Z"
              fill="#E1D9CF"
              stroke="#29251F"
              strokeWidth="3"
            />
          </g>
        );

      case 'custom':
      default:
        return (
          <g>
            {/* Body Shirt */}
            <path
              d="M 28 82 C 28 68 72 68 72 82 L 80 98 L 20 98 Z"
              fill={config.clothingColor || '#FF8FA3'}
              stroke="#29251F"
              strokeWidth="2.5"
            />
            {/* Neck */}
            <rect x="44" y="62" width="12" height="12" fill={skin} stroke="#29251F" strokeWidth="2" />
            {/* Head */}
            <circle cx="50" cy="46" r="24" fill={skin} stroke="#29251F" strokeWidth="3" />
          </g>
        );
    }
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${sizeClasses} ${
        isFloating ? 'animate-float' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-sm transition-transform duration-300"
      >
        {/* Render base shape/body */}
        {renderBodyAndShape()}

        {/* Render hair if applicable */}
        {renderHair()}

        {/* Render facial eyes */}
        {renderEyes()}

        {/* Render facial mouth */}
        {renderMouth()}

        {/* Render accessory overlay */}
        {renderAccessory()}
      </svg>
    </div>
  );
};
