import React from 'react';
import { FlowerDecoration } from '../components/FlowerDecoration';
import { Sticker } from '../components/Sticker';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Database, 
  Lock, 
  EyeOff, 
  AlertTriangle, 
  Server, 
  KeyRound, 
  CheckCircle, 
  XCircle,
  HelpCircle
} from 'lucide-react';

export const ThreatModelPage: React.FC = () => {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-surface px-4 py-1.5 rounded-full border border-on-surface/30 text-xs font-extrabold text-primary mb-3 sticker-shadow-sm">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Cryptographic Security Guarantees & Threat Matrix</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight">
          Threat Model 🛡️
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant font-medium mt-2">
          Clear, illustrated breakdowns of what ProofID protects against, and the explicit physical boundaries of zero-knowledge cryptography.
        </p>
      </div>

      {/* 4 Illustrated Threat Scenarios */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Scenario 1: Replay Attack */}
        <Sticker variant="cream" shadow="md" className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-secondary-container border border-on-surface flex items-center justify-center text-xl shadow-sm">
              🔁
            </div>
            <span className="text-xs font-black uppercase text-emerald-800 bg-mint px-2.5 py-1 rounded-full border border-emerald-400">
              ✓ Fully Protected
            </span>
          </div>

          <h3 className="text-lg font-extrabold text-on-surface">1. Replay & Network Sniffing</h3>
          <p className="text-xs sm:text-sm text-on-surface-variant font-medium leading-relaxed">
            An eavesdropper captures the transmitted proof transcripts <code className="font-mono">(t, c, s)</code> on a public Wi-Fi network and attempts to replay them later.
          </p>

          <div className="bg-surface-container p-3.5 rounded-xl border border-outline-variant font-mono text-xs space-y-1.5">
            <div className="text-on-surface-variant text-[11px] font-bold uppercase">Attack Sequence</div>
            <div className="text-on-surface">Captured Old Proof: <span className="font-bold">s = r + c·x</span></div>
            <div className="text-primary">Server Fresh Challenge: <span className="font-bold">c' ≠ c</span></div>
            <div className="text-error font-extrabold">Result: g^s ≢ t · y^c' ➔ REJECTED ✗</div>
          </div>
        </Sticker>

        {/* Scenario 2: Server Database Breach */}
        <Sticker variant="cream" shadow="md" className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-tertiary-container border border-on-surface flex items-center justify-center text-xl shadow-sm">
              🗄️
            </div>
            <span className="text-xs font-black uppercase text-emerald-800 bg-mint px-2.5 py-1 rounded-full border border-emerald-400">
              ✓ Fully Protected
            </span>
          </div>

          <h3 className="text-lg font-extrabold text-on-surface">2. Server Database Breach</h3>
          <p className="text-xs sm:text-sm text-on-surface-variant font-medium leading-relaxed">
            A hacker completely compromises the server database and dumps all stored records.
          </p>

          <div className="bg-surface-container p-3.5 rounded-xl border border-outline-variant font-mono text-xs space-y-1.5">
            <div className="text-on-surface-variant text-[11px] font-bold uppercase">Server Storage Dump</div>
            <div className="text-on-surface">Username: <span className="font-bold">Alice</span> ✓</div>
            <div className="text-on-surface">Public Key: <span className="font-bold">y = g^x mod p</span> ✓</div>
            <div className="text-emerald-700 font-extrabold">Secret x: NEVER STORED ON SERVER 🔒</div>
            <div className="text-xs text-on-surface-variant font-sans font-medium pt-1">
              No password hashes exist to crack or dictionary-attack.
            </div>
          </div>
        </Sticker>

        {/* Scenario 3: Man-in-the-Middle Eavesdropping */}
        <Sticker variant="cream" shadow="md" className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-mint-container border border-on-surface flex items-center justify-center text-xl shadow-sm">
              📡
            </div>
            <span className="text-xs font-black uppercase text-emerald-800 bg-mint px-2.5 py-1 rounded-full border border-emerald-400">
              ✓ Zero-Knowledge
            </span>
          </div>

          <h3 className="text-lg font-extrabold text-on-surface">3. Passive Eavesdropping</h3>
          <p className="text-xs sm:text-sm text-on-surface-variant font-medium leading-relaxed">
            An attacker records 1,000,000 successful authentications between Alice and the server.
          </p>

          <div className="bg-surface-container p-3.5 rounded-xl border border-outline-variant font-mono text-xs space-y-1.5">
            <div className="text-on-surface-variant text-[11px] font-bold uppercase">Mathematical Protection</div>
            <div className="text-on-surface">Each run uses fresh random nonce: <span className="font-bold">r_i</span></div>
            <div className="text-on-surface">Response distribution: <span className="font-bold">Uniform over Z_q</span></div>
            <div className="text-emerald-700 font-extrabold">Information Leaked: EXACTLY 0 BITS</div>
          </div>
        </Sticker>

        {/* Scenario 4: Compromised Client Secret (Physical Limitation) */}
        <Sticker variant="coral" shadow="md" className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-red-100 border border-on-surface flex items-center justify-center text-xl shadow-sm">
              💻
            </div>
            <span className="text-xs font-black uppercase text-error bg-error-container px-2.5 py-1 rounded-full border border-error">
              ⚠️ Boundary Limit
            </span>
          </div>

          <h3 className="text-lg font-extrabold text-on-surface">4. Compromised Client Device</h3>
          <p className="text-xs sm:text-sm text-on-surface-variant font-medium leading-relaxed">
            Malware or physical theft extracts the secret key <code className="font-mono font-bold">x</code> directly from Alice's local browser memory.
          </p>

          <div className="bg-surface-container p-3.5 rounded-xl border border-outline-variant font-mono text-xs space-y-1.5">
            <div className="text-error text-[11px] font-bold uppercase">Physical Boundary</div>
            <div className="text-error font-extrabold">Secret x Compromised on Device</div>
            <div className="text-xs text-on-surface font-sans font-medium pt-1">
              Zero-Knowledge protocols protect data in transit and server breaches, but cannot protect a stolen client key. Hardware security modules (WebAuthn / Secure Enclave) are recommended for high-security endpoints.
            </div>
          </div>
        </Sticker>

      </div>

      {/* Security Guarantees & Limitations Comparison Matrix */}
      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold text-on-surface text-center">
          Security Guarantees vs Boundaries Matrix 📋
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full bg-surface-container-lowest border-2 border-on-surface rounded-2xl overflow-hidden sticker-shadow text-left text-xs sm:text-sm">
            <thead className="bg-primary-container border-b-2 border-on-surface font-extrabold text-on-surface uppercase tracking-wider text-[11px]">
              <tr>
                <th className="p-4">Threat Scenario</th>
                <th className="p-4">Conventional Password / Hash</th>
                <th className="p-4">ProofID (Schnorr Zero-Knowledge)</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-medium text-on-surface">
              <tr className="hover:bg-surface-container">
                <td className="p-4 font-bold">Server Database Theft</td>
                <td className="p-4 text-error">Passwords/hashes dumped & cracked with GPUs</td>
                <td className="p-4 text-emerald-800 font-bold">Server only holds public key y. Zero secrets to steal.</td>
                <td className="p-4"><span className="bg-mint text-emerald-950 font-bold px-2 py-0.5 rounded text-xs">IMMUNE</span></td>
              </tr>
              <tr className="hover:bg-surface-container">
                <td className="p-4 font-bold">Eavesdropping / Wi-Fi Sniffing</td>
                <td className="p-4 text-error">Replayable unless HTTPS is flawless</td>
                <td className="p-4 text-emerald-800 font-bold">Interactive fresh challenge c makes transcript single-use.</td>
                <td className="p-4"><span className="bg-mint text-emerald-950 font-bold px-2 py-0.5 rounded text-xs">IMMUNE</span></td>
              </tr>
              <tr className="hover:bg-surface-container">
                <td className="p-4 font-bold">Password Reuse Across Sites</td>
                <td className="p-4 text-error">One breach compromises all user accounts</td>
                <td className="p-4 text-emerald-800 font-bold">Secret is distinct keypair; proof leaks zero data to verifier.</td>
                <td className="p-4"><span className="bg-mint text-emerald-950 font-bold px-2 py-0.5 rounded text-xs">IMMUNE</span></td>
              </tr>
              <tr className="hover:bg-surface-container">
                <td className="p-4 font-bold">Client Device Malware / Key Logger</td>
                <td className="p-4 text-error">Password logged as typed</td>
                <td className="p-4 text-error">Malware can read key if unencrypted in memory.</td>
                <td className="p-4"><span className="bg-error-container text-error font-bold px-2 py-0.5 rounded text-xs">BOUNDARY</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
};
