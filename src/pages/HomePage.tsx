import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProof } from '../context/ProofContext';
import { Avatar } from '../components/Avatar';
import { FlowerDecoration } from '../components/FlowerDecoration';
import { Sticker } from '../components/Sticker';
import { 
  KeyRound, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles, 
  Lock, 
  Send, 
  CheckCircle, 
  Play, 
  RefreshCw,
  EyeOff,
  Layers,
  FlaskConical
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { runSchnorrIdentification } from '../crypto/schnorr';

export const HomePage: React.FC = () => {
  const { identity, activeParams } = useProof();

  // Mini live demo state on hero
  const [demoState, setDemoState] = useState<'idle' | 'running' | 'success'>('idle');
  const [demoResult, setDemoResult] = useState<any>(null);

  const runQuickDemo = () => {
    setDemoState('running');
    setTimeout(() => {
      const res = runSchnorrIdentification(identity.privateKey, identity.publicKey, activeParams);
      setDemoResult(res);
      setDemoState('success');
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#FFF1A8', '#FF8FA3', '#7DDFB2', '#6EC6FF']
      });
    }, 900);
  };

  return (
    <div className="min-h-screen py-6 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-16">
      
      {/* Hero Section */}
      <section className="text-center pt-8 pb-12 relative">
        {/* Floating background decorative stickers */}
        <div className="absolute top-0 left-4 sm:left-12 opacity-80 animate-float hidden md:block">
          <FlowerDecoration variant="daisy" size={56} color="#FFF1A8" spin />
        </div>
        <div className="absolute top-12 right-6 sm:right-16 opacity-80 animate-float hidden md:block">
          <FlowerDecoration variant="star" size={52} color="#FF8FA3" spin />
        </div>
        <div className="absolute bottom-4 left-10 opacity-70 hidden lg:block">
          <FlowerDecoration variant="leaf-cluster" size={48} />
        </div>
        <div className="absolute bottom-6 right-8 opacity-70 hidden lg:block">
          <FlowerDecoration variant="tulip" size={44} color="#6EC6FF" />
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-surface border-2 border-on-surface px-4 py-1.5 rounded-full sticker-shadow-sm text-xs sm:text-sm font-extrabold text-primary mb-6">
          <Sparkles className="w-4 h-4 text-secondary" />
          <span>Zero-Knowledge Identity Verification</span>
          <span className="text-base">🌼</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-on-surface tracking-tight leading-[1.1] mb-6">
          Prove you know it.<br />
          <span className="text-primary bg-primary-container/80 px-3 rounded-2xl inline-block mt-1">
            Don't reveal it.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-xl text-on-surface-variant max-w-2xl mx-auto font-medium leading-relaxed mb-8">
          ProofID demonstrates zero-knowledge authentication using the <strong>Schnorr Identification Protocol</strong>. 
          Keep your secrets safe in your local garden while letting the world verify you hold the key.
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/identity"
            className="bg-secondary-container text-on-secondary-container font-extrabold text-base sm:text-lg px-8 py-4 rounded-full border-2 border-on-surface sticker-btn flex items-center gap-2 bouncy-hover"
          >
            <KeyRound className="w-5 h-5" />
            <span>Create Your Identity</span>
            <ArrowRight className="w-5 h-5" />
          </Link>

          <Link
            to="/authenticate"
            className="bg-surface text-on-surface font-extrabold text-base sm:text-lg px-7 py-4 rounded-full border-2 border-on-surface sticker-btn flex items-center gap-2 hover:bg-surface-container"
          >
            <span>Open Auth Lab</span>
            <span className="text-xl">🔑</span>
          </Link>
        </div>

        {/* Interactive Quick Try Widget */}
        <div className="mt-12 max-w-xl mx-auto">
          <Sticker variant="cream" shadow="md" className="p-5 text-left relative overflow-hidden">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Avatar config={identity.avatar} size="xs" />
                <span className="font-extrabold text-sm text-on-surface">
                  {identity.username}'s Active Prover Key
                </span>
              </div>
              <span className="text-[11px] font-mono bg-primary-container px-2 py-0.5 rounded-md border border-on-surface/30">
                y = {identity.publicKey}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4 bg-surface p-3 rounded-xl border border-outline-variant">
              <div className="text-xs text-on-surface-variant font-medium">
                {demoState === 'idle' && 'Test an instant zero-knowledge handshake now.'}
                {demoState === 'running' && 'Generating commitment t, challenge c, response s...'}
                {demoState === 'success' && '✓ Verified! Secret was never transmitted over the wire.'}
              </div>

              <button
                type="button"
                onClick={runQuickDemo}
                disabled={demoState === 'running'}
                className="bg-primary text-on-primary text-xs font-bold px-4 py-2 rounded-xl border border-on-surface sticker-btn flex items-center gap-1.5 flex-shrink-0"
              >
                {demoState === 'running' ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
                <span>{demoState === 'success' ? 'Run Again' : 'Try Live ZK'}</span>
              </button>
            </div>

            {demoResult && demoState === 'success' && (
              <div className="mt-3 pt-3 border-t border-dashed border-outline-variant grid grid-cols-3 gap-2 font-mono text-[11px] text-center">
                <div className="bg-tertiary-container p-1.5 rounded-lg border border-tertiary/30">
                  <div className="text-[9px] uppercase font-bold text-tertiary">Commitment</div>
                  <div className="font-bold text-on-surface">t = {demoResult.commitment}</div>
                </div>
                <div className="bg-secondary-container p-1.5 rounded-lg border border-secondary/30">
                  <div className="text-[9px] uppercase font-bold text-secondary">Challenge</div>
                  <div className="font-bold text-on-surface">c = {demoResult.challenge}</div>
                </div>
                <div className="bg-mint-container p-1.5 rounded-lg border border-mint/40">
                  <div className="text-[9px] uppercase font-bold text-emerald-800">Response</div>
                  <div className="font-bold text-on-surface">s = {demoResult.response}</div>
                </div>
              </div>
            )}
          </Sticker>
        </div>
      </section>

      {/* 3-Step Vertical Illustrated Journey */}
      <section className="space-y-10">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-on-surface mb-3">
            How Zero-Knowledge Authentication Works 🌼
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant font-medium">
            Unlike passwords where you send your secret to a server, ProofID proves you own the secret through interactive mathematical challenge-response.
          </p>
        </div>

        <div className="max-w-3xl mx-auto relative space-y-8">
          {/* Vertical Connecting Line */}
          <div className="absolute left-8 sm:left-1/2 top-10 bottom-10 w-0.5 border-l-2 border-dashed border-on-surface/30 -translate-x-1/2 -z-10" />

          {/* Step 1: The Secret */}
          <div className="flex flex-col sm:flex-row items-center gap-6 bg-surface border-2 border-on-surface p-6 sm:p-8 rounded-[2rem] sticker-shadow wiggly-border hover:-translate-y-1 transition-transform">
            <div className="w-28 h-28 flex-shrink-0 bg-primary-container rounded-full border-2 border-on-surface flex items-center justify-center p-3 shadow-inner relative">
              <span className="text-5xl">📦</span>
              <span className="absolute -bottom-1 -right-1 bg-secondary text-white text-xs font-bold rounded-full w-7 h-7 flex items-center justify-center border border-on-surface">
                1
              </span>
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-primary bg-primary-container px-2.5 py-0.5 rounded-full border border-on-surface/30">
                  Step 1: Private Knowledge
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-on-surface">The Secret (Locked Box)</h3>
              <p className="text-sm text-on-surface-variant font-medium leading-relaxed">
                You generate a unique private secret (<code className="font-mono font-bold text-primary">x</code>) on your device. 
                It stays isolated in your browser sandbox and <strong>never crosses the network</strong>.
              </p>
            </div>
          </div>

          {/* Step 2: The Proof */}
          <div className="flex flex-col sm:flex-row-reverse items-center gap-6 bg-surface border-2 border-on-surface p-6 sm:p-8 rounded-[2rem] sticker-shadow wiggly-border hover:-translate-y-1 transition-transform">
            <div className="w-28 h-28 flex-shrink-0 bg-tertiary-container rounded-full border-2 border-on-surface flex items-center justify-center p-3 shadow-inner relative">
              <span className="text-5xl">💌</span>
              <span className="absolute -bottom-1 -right-1 bg-secondary text-white text-xs font-bold rounded-full w-7 h-7 flex items-center justify-center border border-on-surface">
                2
              </span>
            </div>
            <div className="space-y-2 text-center sm:text-right">
              <div className="flex items-center justify-center sm:justify-end gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-tertiary bg-tertiary-container px-2.5 py-0.5 rounded-full border border-on-surface/30">
                  Step 2: The Interaction
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-on-surface">The Mathematical Shadow</h3>
              <p className="text-sm text-on-surface-variant font-medium leading-relaxed">
                Instead of sending your password, ProofID generates a temporary nonce (<code className="font-mono font-bold text-tertiary">r</code>) 
                and solves a random server challenge (<code className="font-mono font-bold text-tertiary">c</code>) via <code className="font-mono font-bold">s = r + cx</code>.
              </p>
            </div>
          </div>

          {/* Step 3: Verification */}
          <div className="flex flex-col sm:flex-row items-center gap-6 bg-surface border-2 border-on-surface p-6 sm:p-8 rounded-[2rem] sticker-shadow wiggly-border hover:-translate-y-1 transition-transform">
            <div className="w-28 h-28 flex-shrink-0 bg-mint-container rounded-full border-2 border-on-surface flex items-center justify-center p-3 shadow-inner relative">
              <span className="text-5xl">🤖</span>
              <span className="absolute -bottom-1 -right-1 bg-secondary text-white text-xs font-bold rounded-full w-7 h-7 flex items-center justify-center border border-on-surface">
                3
              </span>
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-emerald-800 bg-mint-container px-2.5 py-0.5 rounded-full border border-on-surface/30">
                  Step 3: Cryptographic Certainty
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-on-surface">Zero-Knowledge Verification</h3>
              <p className="text-sm text-on-surface-variant font-medium leading-relaxed">
                The server checks <code className="font-mono font-bold">g^s ≡ t · y^c (mod p)</code>. If the puzzle pieces fit, 
                your identity is confirmed with 100% mathematical certainty without revealing a single bit of your secret!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="pt-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-on-surface mb-8">
          Explore the ProofID Universe 🌸
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <Sticker variant="white" shadow="md" className="p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-secondary-container border-2 border-on-surface flex items-center justify-center text-2xl shadow-sm">
                🛡️
              </div>
              <h3 className="text-lg font-extrabold text-on-surface">Attack Lab</h3>
              <p className="text-xs sm:text-sm text-on-surface-variant font-medium">
                Play the role of a mischievous attacker trying replay attacks, modified proofs, and secret guessing. Watch why the math never fails.
              </p>
            </div>
            <Link
              to="/attack-lab"
              className="text-xs font-bold text-secondary flex items-center gap-1.5 hover:underline pt-2"
            >
              <span>Launch Attack Simulations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Sticker>

          {/* Card 2 */}
          <Sticker variant="white" shadow="md" className="p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-tertiary-container border-2 border-on-surface flex items-center justify-center text-2xl shadow-sm">
                🔬
              </div>
              <h3 className="text-lg font-extrabold text-on-surface">Cryptography Lab</h3>
              <p className="text-xs sm:text-sm text-on-surface-variant font-medium">
                Step-by-step cartoon science lab. Adjust secret nonces, explore modular arithmetic, and calculate Schnorr equations live.
              </p>
            </div>
            <Link
              to="/crypto-lab"
              className="text-xs font-bold text-tertiary flex items-center gap-1.5 hover:underline pt-2"
            >
              <span>Open Science Sandbox</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Sticker>

          {/* Card 3 */}
          <Sticker variant="white" shadow="md" className="p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-mint-container border-2 border-on-surface flex items-center justify-center text-2xl shadow-sm">
                ⚡
              </div>
              <h3 className="text-lg font-extrabold text-on-surface">System Performance</h3>
              <p className="text-xs sm:text-sm text-on-surface-variant font-medium">
                Benchmark real-time proof generation, verification times, and payload sizes right in your browser.
              </p>
            </div>
            <Link
              to="/performance"
              className="text-xs font-bold text-emerald-800 flex items-center gap-1.5 hover:underline pt-2"
            >
              <span>Run Live Benchmarks</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Sticker>
        </div>
      </section>

    </div>
  );
};
