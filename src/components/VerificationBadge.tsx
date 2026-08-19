import React from 'react';
import { CheckCircle2, ShieldCheck, EyeOff, Sparkles } from 'lucide-react';
import { FlowerDecoration } from './FlowerDecoration';

interface VerificationBadgeProps {
  isValid: boolean;
  username: string;
  secretTransmitted?: boolean;
  timeMs?: number;
  onReset?: () => void;
  className?: string;
}

export const VerificationBadge: React.FC<VerificationBadgeProps> = ({
  isValid,
  username,
  secretTransmitted = false,
  timeMs = 3.2,
  onReset,
  className = ''
}) => {
  if (!isValid) {
    return (
      <div
        className={`bg-error-container border-2 border-error rounded-3xl p-6 md:p-8 text-center sticker-shadow-error relative overflow-hidden animate-bounce-subtle ${className}`}
      >
        <div className="absolute top-2 right-2 text-2xl">⚠️</div>
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-full bg-error text-white flex items-center justify-center shadow-md">
            <span className="text-2xl font-bold">✗</span>
          </div>
          <h3 className="font-extrabold text-2xl text-on-error-container">
            PROOF REJECTED
          </h3>
        </div>
        <p className="text-sm md:text-base text-on-error-container/90 max-w-md mx-auto mb-4 font-medium">
          The server could not verify mathematical knowledge of the secret key. The equation <code className="font-mono font-bold">g^s ≢ t · y^c</code> did not hold.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="bg-error text-white font-bold px-6 py-2.5 rounded-full border border-on-surface sticker-btn text-sm"
            >
              Try Valid Authentication
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-primary-container border-2 border-primary border-dashed rounded-3xl p-6 md:p-8 text-center sticker-shadow relative overflow-hidden animate-bloom ${className}`}
    >
      {/* Decorative corner stars and flowers */}
      <div className="absolute top-3 left-4">
        <FlowerDecoration variant="star" size={32} color="#FFF1A8" spin />
      </div>
      <div className="absolute top-3 right-4">
        <FlowerDecoration variant="daisy" size={36} color="#FFF1A8" spin />
      </div>
      <div className="absolute bottom-3 left-4">
        <FlowerDecoration variant="tulip" size={32} color="#FF8FA3" />
      </div>
      <div className="absolute bottom-3 right-4">
        <FlowerDecoration variant="star" size={32} color="#6EC6FF" spin />
      </div>

      {/* Main Verification Banner */}
      <div className="flex flex-col items-center justify-center gap-2 mb-4 relative z-10">
        <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md border-2 border-on-surface animate-bounce-subtle">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="font-extrabold text-2xl md:text-3xl text-on-surface flex items-center gap-2 mt-1">
          YOU'RE VERIFIED! 🌼
        </h3>
        <p className="text-sm font-semibold text-primary">
          Identity confirmed for <span className="underline font-bold">{username}</span>
        </p>
      </div>

      {/* Security Proof Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto relative z-10 mb-6">
        <div className="bg-white px-4 py-3 rounded-2xl border-2 border-on-surface shadow-sm flex items-center gap-3 text-left">
          <div className="p-2 rounded-xl bg-red-100 text-red-700">
            <EyeOff className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-on-surface-variant uppercase">Secret Transmitted</div>
            <div className="text-sm font-black text-error">NO (0 bits leaked)</div>
          </div>
        </div>

        <div className="bg-white px-4 py-3 rounded-2xl border-2 border-on-surface shadow-sm flex items-center gap-3 text-left">
          <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-on-surface-variant uppercase">Zero-Knowledge Proof</div>
            <div className="text-sm font-black text-emerald-700">VERIFIED (gˢ = t·yᶜ)</div>
          </div>
        </div>
      </div>

      {/* Speed metadata */}
      <div className="flex items-center justify-center gap-4 text-xs font-mono text-on-surface-variant relative z-10">
        <span className="flex items-center gap-1 bg-surface px-3 py-1 rounded-full border border-outline-variant">
          <Sparkles className="w-3.5 h-3.5 text-primary" /> Computation: {timeMs}ms
        </span>
        <span className="bg-surface px-3 py-1 rounded-full border border-outline-variant">
          Protocol: Schnorr ZK
        </span>
      </div>

      {onReset && (
        <div className="mt-6 relative z-10">
          <button
            type="button"
            onClick={onReset}
            className="bg-primary text-on-primary font-bold px-6 py-2.5 rounded-full border-[1.5px] border-on-surface sticker-btn text-sm inline-flex items-center gap-2"
          >
            Authenticate Again
          </button>
        </div>
      )}
    </div>
  );
};
