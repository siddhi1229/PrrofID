import React, { useState } from 'react';
import { useProof } from '../context/ProofContext';
import { Avatar } from '../components/Avatar';
import { FlowerDecoration } from '../components/FlowerDecoration';
import { Sticker } from '../components/Sticker';
import { AttackVectorType, AttackSimulationResult } from '../types';
import { simulateAttack } from '../crypto/schnorr';
import { 
  ShieldAlert, 
  Bug, 
  RotateCcw, 
  Rocket, 
  XCircle, 
  RefreshCw, 
  Lock, 
  ShieldCheck, 
  HelpCircle,
  FileEdit,
  Dice5,
  Sparkles
} from 'lucide-react';

const ATTACK_OPTIONS: { id: AttackVectorType; label: string; icon: string; desc: string }[] = [
  {
    id: 'replay',
    label: 'Replay Attack',
    icon: '🔁',
    desc: 'Capture a previous valid proof from Alice and try to send it again as your own.'
  },
  {
    id: 'modified_proof',
    label: 'Modified Proof (Bit Tampering)',
    icon: '✏️',
    desc: 'Alter math bits (+1) of a captured proof to see if the server notices.'
  },
  {
    id: 'wrong_secret',
    label: 'Wrong Secret Guessing',
    icon: '🔑',
    desc: 'Invent a fake secret x\' and attempt to generate a valid response.'
  },
  {
    id: 'random_proof',
    label: 'Random Noise Forgery',
    icon: '🎲',
    desc: 'Send random numbers for commitment and response without computing discrete logs.'
  }
];

export const AttackLabPage: React.FC = () => {
  const { identity, activeParams, addSession } = useProof();

  const [selectedAttack, setSelectedAttack] = useState<AttackVectorType>('replay');
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simulationResult, setSimulationResult] = useState<AttackSimulationResult | null>(() => {
    // Initial default simulation for quick discovery
    return simulateAttack('replay', identity.privateKey, identity.publicKey, activeParams);
  });

  const handleLaunchAttack = () => {
    setIsSimulating(true);

    setTimeout(() => {
      const result = simulateAttack(selectedAttack, identity.privateKey, identity.publicKey, activeParams);
      setSimulationResult(result);
      setIsSimulating(false);

      // Log blocked attack attempt to session history
      addSession({
        username: 'Mischievous Attacker 🦹',
        avatar: {
          baseStyle: 'custom',
          expression: 'alert',
          skinTone: '#FFF1A8',
          hairStyle: 'spiky',
          hairColor: '#29251F',
          clothingColor: '#BA1A1A',
          accessory: 'glasses',
          bgShape: 'circle'
        },
        status: 'attack_blocked',
        attackType: result.title,
        secretRevealed: false,
        proofVerified: false,
        details: {
          p: activeParams.p,
          q: activeParams.q,
          g: activeParams.g,
          y: identity.publicKey,
          r: 'captured',
          commitment: result.attemptedPayload.commitment,
          challenge: result.attemptedPayload.freshChallenge,
          response: result.attemptedPayload.attemptedResponse,
          leftSide: result.leftVerification,
          rightSide: result.rightVerification,
          timeMs: 1.8
        }
      });
    }, 700);
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
      
      {/* Header with Caution Tape Style */}
      <div className="text-center max-w-3xl mx-auto bg-surface border-2 border-primary border-dashed rounded-3xl p-6 sm:p-8 sticker-shadow relative overflow-hidden">
        <div className="absolute -top-3 -right-3 bg-surface p-2 rounded-full border-2 border-on-surface sticker-shadow-sm rotate-12">
          <Bug className="w-6 h-6 text-error" />
        </div>

        <div className="inline-flex items-center gap-2 bg-error-container text-on-error-container px-4 py-1 rounded-full border border-error text-xs font-black uppercase mb-3">
          <ShieldAlert className="w-4 h-4" />
          <span>Security Testing Zone • Interactive Attacker Sandbox</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight">
          Attack Lab 🛡️
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant font-medium mt-2">
          Play the role of a mischievous attacker trying to trick the ProofID verifier. See firsthand why zero-knowledge mathematics makes eavesdropping and forging mathematically impossible.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Attack Vector Selector */}
        <div className="lg:col-span-5 space-y-6">
          <Sticker variant="cream" shadow="md" className="p-6 space-y-6">
            
            <h2 className="text-base font-extrabold text-on-surface flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>Select Attack Vector</span>
            </h2>

            <div className="space-y-3">
              {ATTACK_OPTIONS.map(opt => {
                const isSelected = selectedAttack === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedAttack(opt.id)}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-start gap-3.5 ${
                      isSelected
                        ? 'border-error bg-error-container/60 shadow-sticker-sm scale-102'
                        : 'border-outline-variant bg-surface hover:bg-surface-container'
                    }`}
                  >
                    <span className="text-2xl mt-0.5">{opt.icon}</span>
                    <div>
                      <div className={`text-xs font-black uppercase tracking-wider ${isSelected ? 'text-error' : 'text-on-surface'}`}>
                        {opt.label}
                      </div>
                      <div className="text-xs text-on-surface-variant font-medium mt-1 leading-relaxed">
                        {opt.desc}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Launch Attack Button */}
            <button
              type="button"
              onClick={handleLaunchAttack}
              disabled={isSimulating}
              className="w-full bg-error text-white font-extrabold text-base py-4 px-6 rounded-2xl border-2 border-on-surface sticker-btn flex items-center justify-center gap-2 hover:bg-red-700 shadow-md"
            >
              {isSimulating ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Rocket className="w-5 h-5" />}
              <span>{isSimulating ? 'Simulating Server Verification...' : 'Launch Attack!'}</span>
            </button>
          </Sticker>
        </div>

        {/* Right Column: Live Attack Canvas & Simulation */}
        <div className="lg:col-span-7 sticky top-24 space-y-6">
          <div className="bg-surface-container-high border-[2px] border-primary rounded-[32px] p-6 sm:p-8 sticker-shadow relative overflow-hidden min-h-[480px] flex flex-col justify-between">
            
            {/* Top Row: Server Reaction */}
            <div className="flex justify-end relative z-10">
              <div className="bg-surface-container-lowest border-2 border-primary p-4 rounded-2xl flex items-center gap-3.5 shadow-sm max-w-sm">
                <div className="w-12 h-12 rounded-full bg-tertiary-container border border-on-surface flex items-center justify-center text-2xl flex-shrink-0">
                  🤖
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase text-on-surface-variant">Verifier Server</div>
                  <div className="bg-error-container text-on-error-container px-2 py-0.5 rounded text-xs font-extrabold inline-flex items-center gap-1 border border-error mt-0.5">
                    <XCircle className="w-3.5 h-3.5" />
                    <span>✗ PROOF REJECTED</span>
                  </div>
                  <div className="text-[10px] text-primary font-mono font-bold mt-1">
                    NEW CHALLENGE: c = {simulationResult?.attemptedPayload.freshChallenge}
                  </div>
                </div>
              </div>
            </div>

            {/* Middle Row: The Intercepted Network Payload */}
            <div className="my-6 relative z-10 text-center">
              <div className="inline-flex items-center gap-2 bg-surface border-2 border-error text-error px-4 py-2 rounded-xl text-xs font-extrabold sticker-shadow-sm animate-bounce-subtle">
                <span>⚠️ Intercepted Attack Payload in Transit</span>
              </div>
              <div className="mt-2 text-xs font-mono text-on-surface-variant font-bold">
                Attempted: s = {simulationResult?.attemptedPayload.attemptedResponse}
              </div>
            </div>

            {/* Bottom Row: Attacker Character */}
            <div className="flex justify-start relative z-10">
              <div className="bg-surface-container-lowest border-2 border-error p-5 rounded-2xl flex flex-col sm:flex-row items-center sm:items-start gap-4 shadow-sm max-w-md">
                {/* Attacker Avatar with domino mask styling */}
                <div className="w-24 h-24 bg-primary-container rounded-full border-2 border-on-surface flex items-center justify-center relative flex-shrink-0 shadow-inner overflow-hidden">
                  <span className="text-5xl">🦹</span>
                  <div className="absolute bottom-0 inset-x-0 bg-error text-white text-[9px] font-bold text-center py-0.5">
                    ATTACKER
                  </div>
                </div>

                <div className="space-y-2 text-center sm:text-left">
                  <h3 className="font-extrabold text-base text-error flex items-center justify-center sm:justify-start gap-1.5">
                    <span>Mischievous Hacker</span>
                    <span>😟</span>
                  </h3>
                  <p className="text-xs text-on-surface font-medium italic bg-surface p-2.5 rounded-xl border border-outline-variant">
                    {simulationResult?.attackerReaction}
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Mathematical Verification Breakdown Card */}
          {simulationResult && (
            <Sticker variant="cream" shadow="md" className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-error flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4" />
                  <span>Why the Attack Failed Mathematically</span>
                </span>
                <span className="text-xs font-mono bg-error-container text-error font-extrabold px-2 py-0.5 rounded border border-error">
                  {simulationResult.leftVerification} ≠ {simulationResult.rightVerification}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 font-mono text-xs text-center">
                <div className="bg-surface p-2 rounded-lg border border-outline-variant">
                  <div className="text-[10px] text-on-surface-variant font-bold">Left (g^s mod p)</div>
                  <div className="font-extrabold text-on-surface">{simulationResult.leftVerification}</div>
                </div>
                <div className="bg-surface p-2 rounded-lg border border-outline-variant">
                  <div className="text-[10px] text-on-surface-variant font-bold">Right ((t·y^c) mod p)</div>
                  <div className="font-extrabold text-error">{simulationResult.rightVerification}</div>
                </div>
              </div>

              <p className="text-xs text-on-surface-variant font-medium leading-relaxed bg-surface p-3 rounded-xl border border-outline-variant/60">
                <strong className="text-on-surface font-bold">Security Takeaway: </strong>
                {simulationResult.securityTakeaway}
              </p>
            </Sticker>
          )}
        </div>

      </div>

    </div>
  );
};
