import React, { useState } from 'react';
import { Copy, Check, Eye, Lock, ShieldCheck } from 'lucide-react';

interface CryptoEquationProps {
  title: string;
  equation: string;
  description: string;
  variableValues?: Record<string, string | number>;
  secretRevealed?: boolean;
  whyItMatters?: string;
  isClickable?: boolean;
  onClick?: () => void;
  className?: string;
}

export const CryptoEquation: React.FC<CryptoEquationProps> = ({
  title,
  equation,
  description,
  variableValues,
  secretRevealed = false,
  whyItMatters,
  isClickable = false,
  onClick,
  className = ''
}) => {
  const [copied, setCopied] = useState(false);
  const [showValues, setShowValues] = useState(true);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${title}: ${equation}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      onClick={onClick}
      className={`bg-surface-container-lowest border-[2px] border-on-surface rounded-2xl p-4 md:p-5 sticker-shadow hover:translate-y-[-2px] transition-all relative overflow-hidden ${
        isClickable ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-black uppercase tracking-wider text-primary bg-primary-container px-2.5 py-1 rounded-full border border-on-surface/40">
            {title}
          </span>
          {secretRevealed ? (
            <span className="text-xs font-bold text-error bg-error-container px-2 py-0.5 rounded-full border border-error flex items-center gap-1">
              <Eye className="w-3 h-3" /> Transmitted Publicly
            </span>
          ) : (
            <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300 flex items-center gap-1">
              <Lock className="w-3 h-3 text-emerald-700" /> Zero Knowledge (Private)
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          title="Copy equation"
          className="p-1.5 rounded-lg border border-outline-variant hover:bg-surface-container transition-colors text-on-surface-variant"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Monospace Math Formula Box */}
      <div className="bg-surface-container border-[1.5px] border-on-surface/30 rounded-xl p-3 mb-3 font-mono font-bold text-sm md:text-base text-primary flex items-center justify-between overflow-x-auto">
        <span className="tracking-wide select-all">{equation}</span>
      </div>

      {/* Description */}
      <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed mb-3">
        {description}
      </p>

      {/* Live Variable Values if provided */}
      {variableValues && Object.keys(variableValues).length > 0 && (
        <div className="pt-2.5 border-t border-dashed border-outline-variant">
          <div className="flex items-center justify-between text-[11px] font-bold text-on-surface uppercase tracking-wider mb-2">
            <span>Live Evaluated Values</span>
            <button
              type="button"
              onClick={e => {
                e.stopPropagation();
                setShowValues(prev => !prev);
              }}
              className="text-primary hover:underline text-[10px]"
            >
              {showValues ? 'Hide' : 'Show'}
            </button>
          </div>
          {showValues && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-xs">
              {Object.entries(variableValues).map(([key, val]) => (
                <div
                  key={key}
                  className="bg-surface border border-outline-variant/60 rounded-lg px-2.5 py-1.5 flex flex-col"
                >
                  <span className="text-[10px] text-on-surface-variant uppercase font-semibold">{key}</span>
                  <span className="text-on-surface font-bold truncate select-all">{val}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Why it Matters Note */}
      {whyItMatters && (
        <div className="mt-3 bg-secondary-fixed/40 border border-secondary/30 rounded-xl p-2.5 flex items-start gap-2 text-xs text-on-surface">
          <ShieldCheck className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
          <span>
            <strong className="font-bold text-secondary">Security guarantee:</strong> {whyItMatters}
          </span>
        </div>
      )}
    </div>
  );
};
