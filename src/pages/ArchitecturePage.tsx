import React from 'react';
import { FlowerDecoration } from '../components/FlowerDecoration';
import { Sticker } from '../components/Sticker';
import { 
  Layers, 
  Cpu, 
  Database, 
  Server, 
  ArrowDown, 
  ArrowRight, 
  ShieldCheck, 
  Lock, 
  Code2, 
  Sparkles,
  Smartphone,
  Globe
} from 'lucide-react';

export const ArchitecturePage: React.FC = () => {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-surface px-4 py-1.5 rounded-full border border-on-surface/30 text-xs font-extrabold text-primary mb-3 sticker-shadow-sm">
          <Layers className="w-4 h-4 text-primary" />
          <span>System Architecture & Protocol Boundaries</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight">
          ProofID Architecture 🏛️
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant font-medium mt-2">
          An end-to-end overview of how the local client application, Schnorr cryptographic engine, and verification nodes interact.
        </p>
      </div>

      {/* Interactive Illustrated Architecture Flowchart */}
      <Sticker variant="cream" shadow="lg" className="p-6 sm:p-10 space-y-8 relative overflow-hidden">
        
        {/* Layer 1: Client Environment */}
        <div className="border-2 border-primary border-dashed rounded-3xl p-6 bg-surface relative">
          <div className="absolute -top-3 left-6 bg-primary text-on-primary px-3 py-0.5 rounded-full text-xs font-black uppercase tracking-wider">
            1. Client-Side Sandbox (Local-First)
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
            
            <div className="bg-surface-container p-4 rounded-2xl border border-on-surface/20 space-y-2">
              <div className="flex items-center gap-2 font-extrabold text-sm text-on-surface">
                <span className="text-xl">🧑‍💻</span>
                <span>User & Identity</span>
              </div>
              <p className="text-xs text-on-surface-variant">
                Manages username, reactive SVG avatar customizer, and UI state.
              </p>
            </div>

            <div className="bg-surface-container p-4 rounded-2xl border border-on-surface/20 space-y-2">
              <div className="flex items-center gap-2 font-extrabold text-sm text-on-surface">
                <Lock className="w-4 h-4 text-error" />
                <span>Secret Store (x)</span>
              </div>
              <p className="text-xs text-on-surface-variant">
                Isolated private key <code className="font-mono font-bold">x</code>. Never shared with verifiers or networks.
              </p>
            </div>

            <div className="bg-surface-container p-4 rounded-2xl border border-on-surface/20 space-y-2">
              <div className="flex items-center gap-2 font-extrabold text-sm text-on-surface">
                <Cpu className="w-4 h-4 text-primary" />
                <span>Schnorr Prover Engine</span>
              </div>
              <p className="text-xs text-on-surface-variant">
                Generates nonce <code className="font-mono">r</code>, commitment <code className="font-mono">t</code>, and response <code className="font-mono">s = r + cx</code>.
              </p>
            </div>

          </div>
        </div>

        {/* Network Protocol Pipeline */}
        <div className="flex flex-col items-center justify-center gap-2 py-2">
          <div className="bg-primary-container px-4 py-2 rounded-full border-2 border-on-surface text-xs font-extrabold text-on-surface flex items-center gap-2 shadow-sticker-sm">
            <Globe className="w-4 h-4 text-primary" />
            <span>Zero-Knowledge Wire Exchange: (Commitment t ➔, ⬅ Challenge c, Response s ➔)</span>
          </div>
          <ArrowDown className="w-6 h-6 text-on-surface-variant animate-bounce-subtle" />
        </div>

        {/* Layer 2: Server Verification Node */}
        <div className="border-2 border-secondary border-dashed rounded-3xl p-6 bg-surface relative">
          <div className="absolute -top-3 left-6 bg-secondary text-on-secondary px-3 py-0.5 rounded-full text-xs font-black uppercase tracking-wider">
            2. Verifier Node (FastAPI / Server Guardian)
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
            
            <div className="bg-surface-container p-4 rounded-2xl border border-on-surface/20 space-y-2">
              <div className="flex items-center gap-2 font-extrabold text-sm text-on-surface">
                <span className="text-xl">🤖</span>
                <span>Challenge Oracle</span>
              </div>
              <p className="text-xs text-on-surface-variant">
                Generates high-entropy random integer <code className="font-mono font-bold">c ∈_R Z_q</code> for each session.
              </p>
            </div>

            <div className="bg-surface-container p-4 rounded-2xl border border-on-surface/20 space-y-2">
              <div className="flex items-center gap-2 font-extrabold text-sm text-on-surface">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Verification Core</span>
              </div>
              <p className="text-xs text-on-surface-variant">
                Evaluates <code className="font-mono font-bold">g^s ≡ t · y^c (mod p)</code> in sub-millisecond time.
              </p>
            </div>

            <div className="bg-surface-container p-4 rounded-2xl border border-on-surface/20 space-y-2">
              <div className="flex items-center gap-2 font-extrabold text-sm text-on-surface">
                <Database className="w-4 h-4 text-tertiary" />
                <span>Public Directory</span>
              </div>
              <p className="text-xs text-on-surface-variant">
                Stores public identities <code className="font-mono">(username, y)</code> and audit session timestamps.
              </p>
            </div>

          </div>
        </div>

      </Sticker>

      {/* Core Architectural Tenets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <Sticker variant="yellow" shadow="md" className="p-6 space-y-3">
          <div className="text-2xl">🌱</div>
          <h3 className="font-extrabold text-base text-on-surface">Local-First Privacy</h3>
          <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
            Private keys are generated with secure random entropy in client browser memory and are never transmitted across any wire.
          </p>
        </Sticker>

        <Sticker variant="mint" shadow="md" className="p-6 space-y-3">
          <div className="text-2xl">⚡</div>
          <h3 className="font-extrabold text-base text-on-surface">Stateless Verifier</h3>
          <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
            The verifier needs zero secret knowledge. Even if the verifier machine is seized, no user secrets can be compromised.
          </p>
        </Sticker>

        <Sticker variant="pink" shadow="md" className="p-6 space-y-3">
          <div className="text-2xl">🛡️</div>
          <h3 className="font-extrabold text-base text-on-surface">Mathematical Soundness</h3>
          <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
            Backed by the hardness of the Discrete Logarithm Problem (DLP) in prime order subgroups.
          </p>
        </Sticker>

      </div>

    </div>
  );
};
