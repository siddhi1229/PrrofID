import React from 'react';
import { AvatarConfig, AvatarBaseStyle, AvatarExpression, AvatarAccessory } from '../types';
import { Avatar } from './Avatar';
import { Sparkles, Palette, Smile, Scissors, Shield } from 'lucide-react';

interface AvatarCreatorProps {
  config: AvatarConfig;
  onChange: (updated: AvatarConfig) => void;
}

const BASE_STYLES: { id: AvatarBaseStyle; label: string; icon: string }[] = [
  { id: 'daisy', label: 'Daisy Flower', icon: '🌼' },
  { id: 'cloud', label: 'Happy Cloud', icon: '☁️' },
  { id: 'cactus', label: 'Safe Cactus', icon: '🌵' },
  { id: 'star', label: 'Proof Star', icon: '⭐' },
  { id: 'pebble', label: 'Zen Pebble', icon: '🪨' },
  { id: 'custom', label: 'Prover Person', icon: '🧑‍💻' }
];

const EXPRESSIONS: { id: AvatarExpression; label: string; icon: string }[] = [
  { id: 'smiling', label: 'Smiling (Idle)', icon: '😊' },
  { id: 'thinking', label: 'Thinking (Proving)', icon: '🤔' },
  { id: 'surprised', label: 'Surprised (Challenge)', icon: '😮' },
  { id: 'happy', label: 'Happy (Verified)', icon: '🥳' },
  { id: 'concerned', label: 'Concerned (Failed)', icon: '😟' },
  { id: 'alert', label: 'Alert (Attack Blocked)', icon: '🛡️' }
];

const ACCESSORIES: { id: AvatarAccessory; label: string; icon: string }[] = [
  { id: 'none', label: 'None', icon: '🚫' },
  { id: 'flower-crown', label: 'Flower Crown', icon: '👑' },
  { id: 'glasses', label: 'Smart Glasses', icon: '👓' },
  { id: 'tiny-key', label: 'Secret Key', icon: '🔑' },
  { id: 'shield', label: 'Security Shield', icon: '🛡️' },
  { id: 'bow', label: 'Pink Ribbon', icon: '🎀' }
];

const HAIR_STYLES: { id: AvatarConfig['hairStyle']; label: string }[] = [
  { id: 'curly', label: 'Curly' },
  { id: 'short', label: 'Short' },
  { id: 'pigtails', label: 'Pigtails' },
  { id: 'wavy', label: 'Wavy' },
  { id: 'spiky', label: 'Spiky' },
  { id: 'none', label: 'None' }
];

const COLOR_SWATCHES = [
  { label: 'Butter Yellow', hex: '#FFF1A8' },
  { label: 'Warm Cream', hex: '#FFF8D6' },
  { label: 'Pink Bloom', hex: '#FF8FA3' },
  { label: 'Coral', hex: '#FF7657' },
  { label: 'Sky Blue', hex: '#6EC6FF' },
  { label: 'Mint Garden', hex: '#7DDFB2' },
  { label: 'Purple Lab', hex: '#A78BFA' },
  { label: 'Deep Ink', hex: '#29251F' }
];

export const AvatarCreator: React.FC<AvatarCreatorProps> = ({ config, onChange }) => {
  const update = (partial: Partial<AvatarConfig>) => {
    onChange({ ...config, ...partial });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* 1. Base Character Selection */}
      <div>
        <label className="text-sm font-extrabold text-on-surface uppercase tracking-wider mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary" />
          1. Character Archetype
        </label>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
          {BASE_STYLES.map(style => {
            const isSelected = config.baseStyle === style.id;
            return (
              <button
                key={style.id}
                type="button"
                onClick={() => update({ baseStyle: style.id })}
                className={`p-3 rounded-2xl border-2 flex flex-col items-center gap-1.5 transition-all text-center ${
                  isSelected
                    ? 'border-primary bg-primary-container shadow-sticker scale-105'
                    : 'border-outline-variant bg-surface hover:bg-surface-container hover:scale-102'
                }`}
              >
                <span className="text-2xl">{style.icon}</span>
                <span className="text-xs font-bold text-on-surface">{style.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Facial Expression */}
      <div>
        <label className="text-sm font-extrabold text-on-surface uppercase tracking-wider mb-3 flex items-center gap-2">
          <Smile className="w-4 h-4 text-secondary" />
          2. Emotion & Reaction Mood
        </label>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {EXPRESSIONS.map(exp => {
            const isSelected = config.expression === exp.id;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => update({ expression: exp.id })}
                className={`p-2.5 rounded-xl border-2 flex flex-col items-center gap-1 transition-all ${
                  isSelected
                    ? 'border-secondary bg-secondary-container text-on-secondary-container shadow-sticker-sm scale-105'
                    : 'border-outline-variant bg-surface hover:bg-surface-container'
                }`}
              >
                <span className="text-xl">{exp.icon}</span>
                <span className="text-[11px] font-semibold text-on-surface truncate max-w-full">
                  {exp.label.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Accessories & Hair */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Accessories */}
        <div>
          <label className="text-sm font-extrabold text-on-surface uppercase tracking-wider mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-tertiary" />
            3. Accessory
          </label>
          <div className="grid grid-cols-3 gap-2">
            {ACCESSORIES.map(acc => {
              const isSelected = config.accessory === acc.id;
              return (
                <button
                  key={acc.id}
                  type="button"
                  onClick={() => update({ accessory: acc.id })}
                  className={`p-2 rounded-xl border-2 flex items-center justify-center gap-1.5 transition-all text-xs font-bold ${
                    isSelected
                      ? 'border-tertiary bg-tertiary-container text-on-tertiary-container shadow-sticker-sm'
                      : 'border-outline-variant bg-surface hover:bg-surface-container'
                  }`}
                >
                  <span>{acc.icon}</span>
                  <span className="truncate">{acc.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Hair Styles */}
        {config.baseStyle === 'custom' && (
          <div>
            <label className="text-sm font-extrabold text-on-surface uppercase tracking-wider mb-3 flex items-center gap-2">
              <Scissors className="w-4 h-4 text-primary" />
              Hair Style
            </label>
            <div className="grid grid-cols-3 gap-2">
              {HAIR_STYLES.map(hair => {
                const isSelected = config.hairStyle === hair.id;
                return (
                  <button
                    key={hair.id}
                    type="button"
                    onClick={() => update({ hairStyle: hair.id })}
                    className={`p-2 rounded-xl border-2 text-xs font-bold transition-all ${
                      isSelected
                        ? 'border-primary bg-primary-container shadow-sticker-sm'
                        : 'border-outline-variant bg-surface hover:bg-surface-container'
                    }`}
                  >
                    {hair.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 4. Color Palettes */}
      <div>
        <label className="text-sm font-extrabold text-on-surface uppercase tracking-wider mb-3 flex items-center gap-2">
          <Palette className="w-4 h-4 text-primary" />
          4. Color Highlights
        </label>
        <div className="flex flex-wrap items-center gap-3">
          {COLOR_SWATCHES.map(color => (
            <button
              key={color.hex}
              type="button"
              onClick={() => {
                if (config.baseStyle === 'custom') {
                  update({ clothingColor: color.hex });
                } else {
                  update({ skinTone: color.hex });
                }
              }}
              title={color.label}
              style={{ backgroundColor: color.hex }}
              className="w-8 h-8 rounded-full border-2 border-on-surface shadow-sm hover:scale-110 active:scale-95 transition-transform relative"
            >
              {(config.skinTone === color.hex || config.clothingColor === color.hex) && (
                <span className="absolute inset-0 flex items-center justify-center text-xs font-black">
                  ✓
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
