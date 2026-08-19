import React, { useState } from 'react';
import { useProof } from '../context/ProofContext';
import { FlowerDecoration } from '../components/FlowerDecoration';
import { Sticker } from '../components/Sticker';
import { CryptoEquation } from '../components/CryptoEquation';
import { CRYPTO_PRESETS, modPow } from '../crypto/schnorr';
import { 
  FlaskConical, 
  Sparkles, 
  Settings2, 
  BookOpen, 
  CheckCircle2, 
  Lock, 
  EyeOff, 
  ArrowRight,
  Code2,
  HelpCircle,
  Calculator
} from 'lucide-react';

export const CryptoLabPage: React.FC = () => {
  const { activeParams, setActiveParams } = useProof();

  // Sandbox inputs
  const [customX, setCustomX] = useState<string>('6');
  const [customR, setCustomR] = useState<string>('7');
  const [customC, setCustomC] = useState<string>('4');

  const p = BigInt(activeParams.p);
  const q = BigInt(activeParams.q);
  const g = BigInt(activeParams.g);

  // Compute live step values
  const safeX = BigInt(customX || '1');
  const safeR = BigInt(customR || '1');
  const safeC = BigInt(customC || '1');

  const computedY = modPow(g, safeX, p);
  const computedT = modPow(g, safeR, p);
  const computedS = (safeR + (safeC * safeX) % q) % q;
  const leftSide = modPow(g, computedS, p);
  const yPowC = modPow(computedY, safeC, p);
  const rightSide = (computedT * yPowC) % p;
  const isMatch = leftSide === rightSide;

  const LAB_STEPS = [
    {
      num: 1,
      title: '1. Private Secret (x)',
      equation: 'x ∈ {1, ..., q-1}',
      val: safeX.toString(),
      simple: 'Your personal secret key. Known only to you, generated locally and never shared.',
      security: 'Discrete Logarithm Hardness: Finding x from y = g^x is computationally infeasible in large subgroups.',
      isSecret: true
    },
    {
      num: 2,
      title: '2. Public Key (y)',
      equation: 'y = g^x mod p',
      val: computedY.toString(),
      simple: 'Your public identity published in the ProofID directory.',
      security: 'One-way function: Anyone can verify with y, but no one can deduce x.',
      isSecret: false
    },
    {
      num: 3,
      title: '3. Ephemeral Nonce (r)',
      equation: 'r ∈_R {1, ..., q-1}',
      val: safeR.toString(),
      simple: 'A single-use fresh random number generated just for this one proof interaction.',
      security: 'Nonce Re-use Hazard: If r is ever re-used with two different challenges, the secret x can be solved algebraically!',
      isSecret: true
    },
    {
      num: 4,
      title: '4. Commitment (t)',
      equation: 't = g^r mod p',
      val: computedT.toString(),
      simple: 'The prover commits to the nonce r before receiving the challenge.',
      security: 'Binding: Prevents the prover from changing their answer after seeing the challenge.',
      isSecret: false
    },
    {
      num: 5,
      title: '5. Verifier Challenge (c)',
      equation: 'c ∈_R {1, ..., q-1}',
      val: safeC.toString(),
      simple: 'A fresh unpredictable challenge issued by the server.',
      security: 'Interactive Randomness: Guarantees freshness and prevents pre-recorded playback.',
      isSecret: false
    },
    {
      num: 6,
      title: '6. Response (s)',
      equation: 's = (r + c · x) mod q',
      val: computedS.toString(),
      simple: 'The prover masks their secret x with r and c into a single value s.',
      security: 'Zero-Knowledge: Since r is uniform, s reveals zero information about x.',
      isSecret: false
    },
    {
      num: 7,
      title: '7. Verification Check',
      equation: 'g^s ≡ t · y^c (mod p)',
      val: `${leftSide} === ${rightSide} (${isMatch ? 'VALID' : 'INVALID'})`,
      simple: 'The server verifies that g^s equals t · y^c modulo p without asking for the secret.',
      security: 'Soundness: Without knowing x, a cheating prover will fail with probability 1 - 1/q.',
      isSecret: false
    }
  ];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-surface px-4 py-1.5 rounded-full border border-on-surface/30 text-xs font-extrabold text-primary mb-3 sticker-shadow-sm">
          <FlaskConical className="w-4 h-4 text-tertiary" />
          <span>Interactive Cryptographic Science Laboratory</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight">
          Cryptography Lab 🔬
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant font-medium mt-2">
          Step through all 7 stages of the Schnorr Identification Protocol. Tweak inputs in the live math sandbox to observe real-time modular arithmetic.
        </p>
      </div>

      {/* Subgroup Preset Switcher */}
      <Sticker variant="cream" shadow="md" className="p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-extrabold text-on-surface flex items-center gap-2">
              <Settings2 className="w-4 h-4 text-primary" />
              <span>Select Cryptographic Subgroup</span>
            </h2>
            <p className="text-xs text-on-surface-variant font-medium mt-0.5">
              Switch between classroom toy numbers and production 256-bit groups.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {Object.values(CRYPTO_PRESETS).map(preset => {
              const isSelected = activeParams.id === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setActiveParams(preset)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border-2 transition-all ${
                    isSelected
                      ? 'bg-primary-container border-on-surface shadow-sticker-sm text-on-surface'
                      : 'bg-surface border-outline-variant text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  {preset.name.split(' ')[0]} {preset.name.split(' ')[1]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Current Active Group Parameter Strip */}
        <div className="mt-4 pt-4 border-t border-dashed border-outline-variant grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
          <div className="bg-surface p-2.5 rounded-xl border border-outline-variant">
            <span className="text-[10px] text-on-surface-variant uppercase font-bold block">Modulus (p)</span>
            <span className="font-bold text-on-surface break-all">{activeParams.p}</span>
          </div>
          <div className="bg-surface p-2.5 rounded-xl border border-outline-variant">
            <span className="text-[10px] text-on-surface-variant uppercase font-bold block">Subgroup Order (q)</span>
            <span className="font-bold text-on-surface break-all">{activeParams.q}</span>
          </div>
          <div className="bg-surface p-2.5 rounded-xl border border-outline-variant">
            <span className="text-[10px] text-on-surface-variant uppercase font-bold block">Generator (g)</span>
            <span className="font-bold text-on-surface">{activeParams.g}</span>
          </div>
        </div>
      </Sticker>

      {/* Live Calculator Sandbox Controls */}
      <Sticker variant="yellow" shadow="md" className="p-6">
        <h3 className="text-base font-extrabold text-on-surface flex items-center gap-2 mb-4">
          <Calculator className="w-5 h-5 text-primary" />
          <span>Interactive Math Sandbox (Live Value Editor)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-on-surface uppercase mb-1">
              Custom Secret x:
            </label>
            <input
              type="number"
              min="1"
              max={Number(activeParams.q) - 1}
              value={customX}
              onChange={e => setCustomX(e.target.value)}
              className="w-full bg-surface border-2 border-on-surface rounded-xl px-3 py-2 font-mono font-bold text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-on-surface uppercase mb-1">
              Custom Nonce r:
            </label>
            <input
              type="number"
              min="1"
              max={Number(activeParams.q) - 1}
              value={customR}
              onChange={e => setCustomR(e.target.value)}
              className="w-full bg-surface border-2 border-on-surface rounded-xl px-3 py-2 font-mono font-bold text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-on-surface uppercase mb-1">
              Custom Challenge c:
            </label>
            <input
              type="number"
              min="1"
              max={Number(activeParams.q) - 1}
              value={customC}
              onChange={e => setCustomC(e.target.value)}
              className="w-full bg-surface border-2 border-on-surface rounded-xl px-3 py-2 font-mono font-bold text-sm"
            />
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-on-surface/20 flex items-center justify-between font-mono text-xs">
          <span className="text-on-surface-variant">Live Verification Check:</span>
          <span className={`font-extrabold px-3 py-1 rounded-full border ${
            isMatch ? 'bg-mint text-emerald-950 border-emerald-600' : 'bg-error-container text-error border-error'
          }`}>
            gˢ ({leftSide}) === t·yᶜ ({rightSide}) ➔ {isMatch ? 'PROVEN ✓' : 'FAILED ✗'}
          </span>
        </div>
      </Sticker>

      {/* 7-Step Interactive Math Walkthrough */}
      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-on-surface flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" />
          <span>7-Step Protocol Mathematical Breakdown</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {LAB_STEPS.map(step => (
            <Sticker
              key={step.num}
              variant={step.num === 7 ? 'pink' : 'white'}
              shadow="md"
              className="p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-primary">
                  {step.title}
                </span>
                {step.isSecret ? (
                  <span className="text-[10px] font-bold text-error bg-error-container px-2 py-0.5 rounded border border-error flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Private Secret
                  </span>
                ) : (
                  <span className="text-[10px] font-bold text-emerald-800 bg-mint px-2 py-0.5 rounded border border-emerald-400 flex items-center gap-1">
                    <EyeOff className="w-3 h-3" /> Zero Knowledge
                  </span>
                )}
              </div>

              <div className="bg-surface-container p-2.5 rounded-xl border border-outline-variant font-mono text-sm font-bold text-primary flex items-center justify-between">
                <span>{step.equation}</span>
                <span className="text-on-surface text-xs bg-surface px-2 py-0.5 rounded border border-outline-variant">
                  Val: {step.val}
                </span>
              </div>

              <div className="space-y-1.5 text-xs text-on-surface-variant font-medium">
                <p>
                  <strong className="text-on-surface">What happens: </strong>
                  {step.simple}
                </p>
                <p className="text-[11px] text-primary">
                  <strong className="text-primary font-bold">Why it matters: </strong>
                  {step.security}
                </p>
              </div>
            </Sticker>
          ))}
        </div>
      </section>

    </div>
  );
};
