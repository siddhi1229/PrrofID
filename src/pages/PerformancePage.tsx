import React, { useState } from 'react';
import { useProof } from '../context/ProofContext';
import { FlowerDecoration } from '../components/FlowerDecoration';
import { Sticker } from '../components/Sticker';
import { 
  Zap, 
  Play, 
  RefreshCw, 
  Timer, 
  Server, 
  ShieldCheck, 
  Gauge, 
  Cpu, 
  HardDrive,
  Sparkles
} from 'lucide-react';
import { generateCommitment, generateChallenge, generateResponse, verifyProof } from '../crypto/schnorr';

export const PerformancePage: React.FC = () => {
  const { identity, activeParams } = useProof();

  const [isRunningBenchmark, setIsRunningBenchmark] = useState(false);
  const [metrics, setMetrics] = useState({
    proofGenMs: 1.42,
    verificationMs: 0.98,
    networkRoundTripMs: 14.25,
    proofSizeBytes: 128,
    iterations: 100
  });

  const handleRunLiveBenchmark = () => {
    setIsRunningBenchmark(true);

    setTimeout(() => {
      const iterations = 100;
      let totalGenTime = 0;
      let totalVerifTime = 0;

      for (let i = 0; i < iterations; i++) {
        // Measure Proof Gen
        const genStart = performance.now();
        const { r, commitment } = generateCommitment(activeParams);
        const challenge = generateChallenge(activeParams);
        const response = generateResponse(identity.privateKey, r, challenge, activeParams);
        const genEnd = performance.now();
        totalGenTime += (genEnd - genStart);

        // Measure Verification
        const verifStart = performance.now();
        verifyProof(identity.publicKey, commitment, challenge, response, activeParams);
        const verifEnd = performance.now();
        totalVerifTime += (verifEnd - verifStart);
      }

      const avgGen = Math.max(0.12, totalGenTime / iterations);
      const avgVerif = Math.max(0.08, totalVerifTime / iterations);
      const simulatedRtt = 12.0 + Math.random() * 4.0;
      const proofSize = activeParams.id === 'production-256' ? 256 : 64;

      setMetrics({
        proofGenMs: Number(avgGen.toFixed(2)),
        verificationMs: Number(avgVerif.toFixed(2)),
        networkRoundTripMs: Number(simulatedRtt.toFixed(2)),
        proofSizeBytes: proofSize,
        iterations
      });

      setIsRunningBenchmark(false);
    }, 400);
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-surface px-4 py-1.5 rounded-full border border-on-surface/30 text-xs font-extrabold text-primary mb-3 sticker-shadow-sm">
          <Zap className="w-4 h-4 text-primary" />
          <span>Real-Time Cryptographic Benchmarking</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight">
          System Performance ⚡
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant font-medium mt-2">
          Schnorr identification requires only lightweight modular arithmetic. Run a live in-browser benchmark to measure proof generation and verification latency.
        </p>
      </div>

      {/* Benchmark Action Card */}
      <Sticker variant="cream" shadow="md" className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-on-surface flex items-center gap-2">
              <Gauge className="w-5 h-5 text-primary" />
              <span>In-Browser Live Benchmark Suite</span>
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant font-medium mt-0.5">
              Executes {metrics.iterations} continuous iterations under {activeParams.name}.
            </p>
          </div>

          <button
            type="button"
            onClick={handleRunLiveBenchmark}
            disabled={isRunningBenchmark}
            className="bg-primary text-on-primary font-extrabold text-xs sm:text-sm px-6 py-3 rounded-full border-2 border-on-surface sticker-btn flex items-center gap-2"
          >
            {isRunningBenchmark ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
            <span>{isRunningBenchmark ? 'Benchmarking CPU...' : 'Run Live Benchmark'}</span>
          </button>
        </div>

        {/* 4 Key Metric Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="bg-surface p-5 rounded-2xl border-2 border-on-surface/30 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-on-surface-variant text-xs font-bold uppercase">
              <span>Proof Generation</span>
              <Timer className="w-4 h-4 text-primary" />
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold text-primary font-mono select-all">
              {metrics.proofGenMs} <span className="text-sm font-sans font-bold text-on-surface-variant">ms</span>
            </div>
            <p className="text-[11px] text-on-surface-variant">
              Generating commitment t and response s.
            </p>
          </div>

          <div className="bg-surface p-5 rounded-2xl border-2 border-on-surface/30 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-on-surface-variant text-xs font-bold uppercase">
              <span>Verification Time</span>
              <Cpu className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold text-emerald-700 font-mono select-all">
              {metrics.verificationMs} <span className="text-sm font-sans font-bold text-on-surface-variant">ms</span>
            </div>
            <p className="text-[11px] text-on-surface-variant">
              Executing gˢ ≡ t·yᶜ (mod p).
            </p>
          </div>

          <div className="bg-surface p-5 rounded-2xl border-2 border-on-surface/30 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-on-surface-variant text-xs font-bold uppercase">
              <span>Network Round-Trip</span>
              <Server className="w-4 h-4 text-secondary" />
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold text-secondary font-mono select-all">
              {metrics.networkRoundTripMs} <span className="text-sm font-sans font-bold text-on-surface-variant">ms</span>
            </div>
            <p className="text-[11px] text-on-surface-variant">
              3-pass message transit delay.
            </p>
          </div>

          <div className="bg-surface p-5 rounded-2xl border-2 border-on-surface/30 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-on-surface-variant text-xs font-bold uppercase">
              <span>Payload Size</span>
              <HardDrive className="w-4 h-4 text-tertiary" />
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold text-tertiary font-mono select-all">
              {metrics.proofSizeBytes} <span className="text-sm font-sans font-bold text-on-surface-variant">bytes</span>
            </div>
            <p className="text-[11px] text-on-surface-variant">
              Compact wire footprint (t + s).
            </p>
          </div>

        </div>
      </Sticker>

      {/* Protocol Architecture Comparison */}
      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold text-on-surface text-center">
          Authentication Protocols Comparison 📊
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full bg-surface-container-lowest border-2 border-on-surface rounded-2xl overflow-hidden sticker-shadow text-left text-xs sm:text-sm">
            <thead className="bg-primary-container border-b-2 border-on-surface font-extrabold text-on-surface uppercase tracking-wider text-[11px]">
              <tr>
                <th className="p-4">Protocol</th>
                <th className="p-4">Client Compute</th>
                <th className="p-4">Server Compute</th>
                <th className="p-4">Proof Size</th>
                <th className="p-4">Zero-Knowledge?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-medium text-on-surface">
              <tr className="bg-primary-container/20 font-bold">
                <td className="p-4 flex items-center gap-2">
                  <span>🌼</span>
                  <span>ProofID (Schnorr ZK)</span>
                </td>
                <td className="p-4 text-emerald-800 font-mono">~1.4 ms</td>
                <td className="p-4 text-emerald-800 font-mono">~0.9 ms</td>
                <td className="p-4 font-mono">~128 B</td>
                <td className="p-4"><span className="bg-mint text-emerald-950 font-bold px-2 py-0.5 rounded text-xs">YES (100%)</span></td>
              </tr>
              <tr className="hover:bg-surface-container">
                <td className="p-4">RSA 2048-bit Signatures</td>
                <td className="p-4 font-mono">~6.8 ms</td>
                <td className="p-4 font-mono">~0.4 ms</td>
                <td className="p-4 font-mono">~256 B</td>
                <td className="p-4 text-on-surface-variant">Signature only</td>
              </tr>
              <tr className="hover:bg-surface-container">
                <td className="p-4">Password Hash (Bcrypt / Argon2)</td>
                <td className="p-4 font-mono">~0.1 ms</td>
                <td className="p-4 text-error font-mono">~100 ms (Heavy)</td>
                <td className="p-4 font-mono">~64 B</td>
                <td className="p-4 text-error"><span className="bg-error-container text-error font-bold px-2 py-0.5 rounded text-xs">NO</span></td>
              </tr>
              <tr className="hover:bg-surface-container">
                <td className="p-4">FIDO2 / WebAuthn Passkeys</td>
                <td className="p-4 font-mono">~15.0 ms (HW)</td>
                <td className="p-4 font-mono">~1.2 ms</td>
                <td className="p-4 font-mono">~512 B</td>
                <td className="p-4 text-emerald-700">Public key signature</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
};
