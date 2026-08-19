import React, { useState } from 'react';
import { useProof } from '../context/ProofContext';
import { Avatar } from '../components/Avatar';
import { FlowerDecoration } from '../components/FlowerDecoration';
import { Sticker } from '../components/Sticker';
import { CryptoEquation } from '../components/CryptoEquation';
import { 
  ArrowLeftRight, 
  Mail, 
  HelpCircle, 
  Send, 
  CheckCircle2, 
  Lock, 
  EyeOff, 
  ShieldCheck, 
  Code2,
  BookOpen,
  Sparkles
} from 'lucide-react';

interface ProtocolStageDetail {
  id: string;
  stageName: string;
  title: string;
  formula: string;
  sender: 'Client' | 'Server';
  receiver: 'Server' | 'Client';
  transmitted: boolean;
  secretRevealed: boolean;
  summary: string;
  algebraicExplanation: string;
  securityGuarantee: string;
}

export const ProtocolPage: React.FC = () => {
  const { identity, activeParams } = useProof();
  const [selectedStageId, setSelectedStageId] = useState<string>('commitment');

  const STAGES: ProtocolStageDetail[] = [
    {
      id: 'commitment',
      stageName: 'Phase 1: Commitment',
      title: 'Generate Nonce r and Commitment t',
      formula: 't = g^r mod p',
      sender: 'Client',
      receiver: 'Server',
      transmitted: true,
      secretRevealed: false,
      summary: 'Alice chooses a fresh, single-use random integer r ∈ [1, q-1] and computes t = g^r mod p. She sends t to the server.',
      algebraicExplanation: 'The commitment t is an ephemeral public key. Due to the Discrete Logarithm Problem in the subgroup of order q, an eavesdropper cannot extract r from t.',
      securityGuarantee: 'Binding and Hiding: Commits Alice to a secret random state for this session without revealing any information about her long-term secret x.'
    },
    {
      id: 'challenge',
      stageName: 'Phase 2: Verifier Challenge',
      title: 'Issue Random Challenge c',
      formula: 'c ∈_R {1, ..., q-1}',
      sender: 'Server',
      receiver: 'Client',
      transmitted: true,
      secretRevealed: false,
      summary: 'The server generates a uniformly random challenge c from the subgroup order and transmits it to Alice.',
      algebraicExplanation: 'The unpredictability of c is critical. If a dishonest prover knew c before choosing r, they could forge a valid proof without knowing x.',
      securityGuarantee: 'Interactive Soundness: Guarantees that Alice must solve a fresh challenge on the spot and cannot replay a previous interaction.'
    },
    {
      id: 'response',
      stageName: 'Phase 3: Prover Response',
      title: 'Compute Schnorr Response s',
      formula: 's = (r + c · x) mod q',
      sender: 'Client',
      receiver: 'Server',
      transmitted: true,
      secretRevealed: false,
      summary: 'Alice computes the linear equation s = (r + c · x) mod q using her secret x, the challenge c, and her nonce r. She sends s to the server.',
      algebraicExplanation: 'Because r is a uniformly distributed random value unknown to the server, the response s is also uniformly distributed over [0, q-1] and leaks zero statistical information about x.',
      securityGuarantee: 'Zero Knowledge: The secret x is mathematically masked by the one-time pad property of the secret nonce r.'
    },
    {
      id: 'verification',
      stageName: 'Phase 4: Mathematical Verification',
      title: 'Verify Proof Equality',
      formula: 'g^s ≡ t · y^c (mod p)',
      sender: 'Server',
      receiver: 'Server',
      transmitted: false,
      secretRevealed: false,
      summary: 'The server verifies the proof by computing g^s mod p and (t · y^c) mod p. If both values match, access is granted.',
      algebraicExplanation: 'Proof of Correctness:\n  g^s = g^(r + c·x)\n      = g^r · (g^x)^c\n      = t · y^c (mod p).\nThe equality holds if and only if Alice knew the true secret x.',
      securityGuarantee: 'Completeness and Soundness: An honest prover always convinces the verifier, and a dishonest prover is rejected with overwhelming probability.'
    }
  ];

  const selectedStage = STAGES.find(s => s.id === selectedStageId) || STAGES[0];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-surface px-4 py-1.5 rounded-full border border-on-surface/30 text-xs font-extrabold text-primary mb-3 sticker-shadow-sm">
          <ArrowLeftRight className="w-4 h-4 text-primary" />
          <span>Schnorr Identification Protocol Waterfall</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight">
          Protocol Inspector 🔄
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant font-medium mt-2">
          Click through each stage of the Schnorr Zero-Knowledge protocol to inspect the algebraic steps, network transmissions, and mathematical guarantees.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Interactive Waterfall Communication Path */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-sm font-extrabold text-on-surface uppercase tracking-wider mb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            Protocol Timeline (Click a stage)
          </h2>

          <div className="space-y-3 relative">
            {STAGES.map((stage, idx) => {
              const isSelected = stage.id === selectedStageId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedStageId(stage.id)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-primary-container border-on-surface shadow-sticker scale-102 font-extrabold'
                      : 'bg-surface border-outline-variant hover:bg-surface-container hover:scale-101'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border ${
                        isSelected
                          ? 'bg-primary text-on-primary border-on-surface'
                          : 'bg-surface-container-high text-on-surface border-outline-variant'
                      }`}
                    >
                      {idx + 1}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-on-surface">{stage.stageName}</div>
                      <div className="font-mono text-xs font-extrabold text-primary">{stage.formula}</div>
                    </div>
                  </div>

                  <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider bg-surface px-2.5 py-1 rounded-full border border-outline-variant">
                    {stage.sender} ➔ {stage.receiver}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mathematical Proof Identity Card */}
          <Sticker variant="yellow" shadow="md" className="p-5 mt-6">
            <h3 className="text-xs font-black uppercase tracking-wider text-primary mb-2 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              Core Algebraic Identity
            </h3>
            <div className="bg-surface p-3 rounded-xl border border-on-surface/30 font-mono text-xs font-bold text-on-surface leading-relaxed select-all">
              gˢ = g^(r + cx) = g^r · (g^x)^c = t · y^c (mod p)
            </div>
            <p className="text-[11px] text-on-surface-variant mt-2">
              This single identity connects the prover's ephemeral nonce <code className="font-bold">r</code> with their registered public key <code className="font-bold">y</code>.
            </p>
          </Sticker>
        </div>

        {/* Right Column: Deep Dive Educational Detail Card */}
        <div className="lg:col-span-7 sticky top-24">
          <Sticker variant="cream" shadow="lg" className="p-6 sm:p-8 space-y-6">
            
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b-2 border-dashed border-outline-variant pb-4">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-primary bg-primary-container px-3 py-1 rounded-full border border-on-surface/30">
                  {selectedStage.stageName}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-on-surface mt-2">
                  {selectedStage.title}
                </h3>
              </div>
            </div>

            {/* Formula Block */}
            <div className="bg-surface-container border-2 border-on-surface/40 rounded-2xl p-4 font-mono font-extrabold text-lg sm:text-xl text-primary text-center select-all">
              {selectedStage.formula}
            </div>

            {/* Security Guarantee Badges */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white p-3 rounded-xl border border-on-surface/20 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <div>
                  <div className="text-[10px] font-bold text-on-surface-variant uppercase">Transmitted</div>
                  <div className="text-xs font-black text-on-surface">
                    {selectedStage.transmitted ? 'Yes (Public)' : 'No (Local Check)'}
                  </div>
                </div>
              </div>

              <div className="bg-white p-3 rounded-xl border border-on-surface/20 flex items-center gap-2">
                <EyeOff className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <div>
                  <div className="text-[10px] font-bold text-on-surface-variant uppercase">Secret Revealed</div>
                  <div className="text-xs font-black text-emerald-700">0 Bits (Zero-Knowledge)</div>
                </div>
              </div>
            </div>

            {/* Simple Explanation */}
            <div className="space-y-2">
              <h4 className="text-xs font-black uppercase tracking-wider text-on-surface flex items-center gap-1.5">
                <span>Friendly Layer</span>
                <span className="text-sm">🌼</span>
              </h4>
              <p className="text-sm text-on-surface-variant leading-relaxed font-medium bg-surface p-4 rounded-xl border border-outline-variant/60">
                {selectedStage.summary}
              </p>
            </div>

            {/* Technical & Algebraic Explanation */}
            <div className="space-y-2">
              <h4 className="text-xs font-black uppercase tracking-wider text-primary flex items-center gap-1.5">
                <Code2 className="w-4 h-4" />
                <span>Technical Cryptographic Layer</span>
              </h4>
              <div className="text-xs font-mono text-on-surface leading-relaxed whitespace-pre-line bg-surface-container p-4 rounded-xl border border-outline-variant select-all">
                {selectedStage.algebraicExplanation}
              </div>
            </div>

            {/* Security Guarantee */}
            <div className="bg-secondary-container/40 border border-secondary/40 rounded-xl p-4 flex items-start gap-2.5 text-xs text-on-surface font-medium">
              <ShieldCheck className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
              <div>
                <strong className="font-extrabold text-secondary">Cryptographic Guarantee: </strong>
                {selectedStage.securityGuarantee}
              </div>
            </div>

          </Sticker>
        </div>

      </div>

    </div>
  );
};
