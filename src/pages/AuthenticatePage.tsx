import React, { useState, useEffect } from 'react';
import { useProof } from '../context/ProofContext';
import { Avatar } from '../components/Avatar';
import { FlowerDecoration } from '../components/FlowerDecoration';
import { Sticker } from '../components/Sticker';
import { VerificationBadge } from '../components/VerificationBadge';
import { CryptoEquation } from '../components/CryptoEquation';
import { 
  AuthState, 
  AvatarExpression 
} from '../types';
import { 
  generateCommitment, 
  generateChallenge, 
  generateResponse, 
  verifyProof, 
  modPow 
} from '../crypto/schnorr';
import { 
  Play, 
  RotateCcw, 
  StepForward, 
  Send, 
  Mail, 
  HelpCircle, 
  ShieldAlert, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  Cpu,
  Lock,
  Code2
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const AuthenticatePage: React.FC = () => {
  const { identity, activeParams, addSession, isTechMode } = useProof();

  // Authentication Flow State
  const [authState, setAuthState] = useState<AuthState>('idle');
  const [isTamperedMode, setIsTamperedMode] = useState<boolean>(false);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  // Cryptographic values for current run
  const [currentR, setCurrentR] = useState<string>('');
  const [currentCommitment, setCurrentCommitment] = useState<string>('');
  const [currentChallenge, setCurrentChallenge] = useState<string>('');
  const [currentResponse, setCurrentResponse] = useState<string>('');
  const [verificationResult, setVerificationResult] = useState<{
    isValid: boolean;
    leftSide: string;
    rightSide: string;
  } | null>(null);

  // Prover Avatar Dynamic Expression
  const getProverExpression = (): AvatarExpression => {
    switch (authState) {
      case 'generating_commitment':
      case 'generating_response':
        return 'thinking';
      case 'challenge_generated':
      case 'response_sent':
        return 'surprised';
      case 'verifying':
        return 'thinking';
      case 'success':
        return 'happy';
      case 'failure':
        return 'concerned';
      case 'idle':
      default:
        return 'smiling';
    }
  };

  // Reset flow
  const handleReset = () => {
    setAuthState('idle');
    setActiveStepIndex(0);
    setCurrentR('');
    setCurrentCommitment('');
    setCurrentChallenge('');
    setCurrentResponse('');
    setVerificationResult(null);
  };

  // Step 1: Commitment
  const executeCommitmentStep = () => {
    setAuthState('generating_commitment');
    setTimeout(() => {
      const { r, commitment } = generateCommitment(activeParams);
      setCurrentR(r);
      setCurrentCommitment(commitment);
      setAuthState('commitment_sent');
      setActiveStepIndex(1);
    }, 600);
  };

  // Step 2: Challenge
  const executeChallengeStep = () => {
    setTimeout(() => {
      const challenge = generateChallenge(activeParams);
      setCurrentChallenge(challenge);
      setAuthState('challenge_generated');
      setActiveStepIndex(2);
    }, 600);
  };

  // Step 3: Response
  const executeResponseStep = () => {
    setAuthState('generating_response');
    setTimeout(() => {
      const secretToUse = isTamperedMode
        ? ((BigInt(identity.privateKey) + 2n) % BigInt(activeParams.q)).toString()
        : identity.privateKey;

      const response = generateResponse(secretToUse, currentR, currentChallenge, activeParams);
      setCurrentResponse(response);
      setAuthState('response_sent');
      setActiveStepIndex(3);
    }, 600);
  };

  // Step 4: Verification
  const executeVerificationStep = () => {
    setAuthState('verifying');
    setTimeout(() => {
      const result = verifyProof(
        identity.publicKey,
        currentCommitment,
        currentChallenge,
        currentResponse,
        activeParams
      );

      setVerificationResult(result);
      const isSuccess = result.isValid;
      setAuthState(isSuccess ? 'success' : 'failure');
      setActiveStepIndex(4);

      if (isSuccess) {
        confetti({
          particleCount: 60,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#FFF1A8', '#FF8FA3', '#7DDFB2', '#6EC6FF']
        });
      }

      // Log to Session History
      addSession({
        username: identity.username,
        avatar: identity.avatar,
        status: isSuccess ? 'success' : 'failed',
        secretRevealed: false,
        proofVerified: isSuccess,
        details: {
          p: activeParams.p,
          q: activeParams.q,
          g: activeParams.g,
          y: identity.publicKey,
          r: currentR,
          commitment: currentCommitment,
          challenge: currentChallenge,
          response: currentResponse,
          leftSide: result.leftSide,
          rightSide: result.rightSide,
          timeMs: 3.4
        }
      });
    }, 800);
  };

  // Automated 1-Click Run
  const handleAutoRun = () => {
    handleReset();
    setAuthState('generating_commitment');

    // 1. Commitment
    const { r, commitment } = generateCommitment(activeParams);
    setCurrentR(r);
    setCurrentCommitment(commitment);

    setTimeout(() => {
      setAuthState('commitment_sent');
      setActiveStepIndex(1);

      // 2. Challenge
      setTimeout(() => {
        const challenge = generateChallenge(activeParams);
        setCurrentChallenge(challenge);
        setAuthState('challenge_generated');
        setActiveStepIndex(2);

        // 3. Response
        setTimeout(() => {
          setAuthState('generating_response');
          const secretToUse = isTamperedMode
            ? ((BigInt(identity.privateKey) + 2n) % BigInt(activeParams.q)).toString()
            : identity.privateKey;
          const response = generateResponse(secretToUse, r, challenge, activeParams);
          setCurrentResponse(response);
          setAuthState('response_sent');
          setActiveStepIndex(3);

          // 4. Verify
          setTimeout(() => {
            setAuthState('verifying');
            setTimeout(() => {
              const result = verifyProof(
                identity.publicKey,
                commitment,
                challenge,
                response,
                activeParams
              );
              setVerificationResult(result);
              const isSuccess = result.isValid;
              setAuthState(isSuccess ? 'success' : 'failure');
              setActiveStepIndex(4);

              if (isSuccess) {
                confetti({
                  particleCount: 70,
                  spread: 90,
                  origin: { y: 0.6 },
                  colors: ['#FFF1A8', '#FF8FA3', '#7DDFB2', '#6EC6FF']
                });
              }

              addSession({
                username: identity.username,
                avatar: identity.avatar,
                status: isSuccess ? 'success' : 'failed',
                secretRevealed: false,
                proofVerified: isSuccess,
                details: {
                  p: activeParams.p,
                  q: activeParams.q,
                  g: activeParams.g,
                  y: identity.publicKey,
                  r,
                  commitment,
                  challenge,
                  response,
                  leftSide: result.leftSide,
                  rightSide: result.rightSide,
                  timeMs: 3.4
                }
              });
            }, 700);
          }, 700);
        }, 700);
      }, 700);
    }, 700);
  };

  // Next manual step dispatcher
  const handleStepForward = () => {
    if (authState === 'idle') executeCommitmentStep();
    else if (authState === 'commitment_sent') executeChallengeStep();
    else if (authState === 'challenge_generated') executeResponseStep();
    else if (authState === 'response_sent') executeVerificationStep();
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-surface px-4 py-1.5 rounded-full border border-on-surface/30 text-xs font-extrabold text-primary mb-3 sticker-shadow-sm">
          <FlowerDecoration variant="daisy" size={20} color="#FFF1A8" spin />
          <span>Interactive Zero-Knowledge Arena</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight">
          Authentication Lab 🔑
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant font-medium mt-2">
          Watch a live zero-knowledge proof in action. Alice proves knowledge of her secret to the ProofID server without revealing it.
        </p>
      </div>

      {/* Arena Canvas */}
      <div className="bg-surface-container-lowest border-[2px] border-on-surface rounded-[36px] p-6 sm:p-10 sticker-shadow relative overflow-hidden">
        
        {/* Background watermark icons */}
        <div className="absolute top-4 left-4 opacity-10 pointer-events-none">
          <span className="text-7xl">🌼</span>
        </div>
        <div className="absolute bottom-4 right-4 opacity-10 pointer-events-none">
          <span className="text-7xl">🤖</span>
        </div>

        {/* Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b-2 border-dashed border-outline-variant">
          
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAutoRun}
              disabled={authState !== 'idle' && authState !== 'success' && authState !== 'failure'}
              className="bg-primary text-on-primary font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-full border border-on-surface sticker-btn flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Auto Authenticate</span>
            </button>

            <button
              type="button"
              onClick={handleStepForward}
              disabled={authState === 'success' || authState === 'failure' || authState.startsWith('generating_')}
              className="bg-secondary-container text-on-secondary-container font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-full border border-on-surface sticker-btn flex items-center gap-1.5"
            >
              <StepForward className="w-4 h-4" />
              <span>
                {authState === 'idle' && '1. Send Commitment'}
                {authState === 'commitment_sent' && '2. Issue Challenge'}
                {authState === 'challenge_generated' && '3. Send Response'}
                {authState === 'response_sent' && '4. Verify Math'}
                {(authState === 'success' || authState === 'failure') && 'Completed'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="bg-surface text-on-surface font-bold text-xs sm:text-sm p-2.5 rounded-full border border-on-surface hover:bg-surface-container transition-colors"
              title="Reset flow"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Tamper Switch (Educational) */}
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-on-surface select-none">
              <input
                type="checkbox"
                checked={isTamperedMode}
                onChange={e => setIsTamperedMode(e.target.checked)}
                className="w-4 h-4 text-error rounded border-2 border-on-surface focus:ring-0"
              />
              <span className={isTamperedMode ? 'text-error font-extrabold' : 'text-on-surface-variant'}>
                Simulate Tampered / Wrong Secret ⚠️
              </span>
            </label>
          </div>
        </div>

        {/* 3-Column Protocol Exchange Flow: Client | Wire | Server */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Column 1: Prover Client (Alice) */}
          <div className="md:col-span-3 flex flex-col items-center text-center space-y-3">
            <span className="text-[11px] font-black uppercase tracking-wider text-outline">
              Prover Client (Local Device)
            </span>

            <div className="w-32 h-32 rounded-full border-4 border-primary-fixed-dim bg-primary-container p-2 shadow-sticker flex items-center justify-center relative">
              <Avatar
                config={identity.avatar}
                size="lg"
                expressionOverride={getProverExpression()}
                isFloating={authState.startsWith('generating_')}
              />
              {/* Secret key locked badge */}
              <div className="absolute -bottom-2 -right-1 bg-surface border-2 border-on-surface rounded-full p-1.5 shadow-sm" title="Secret x is private">
                <Lock className="w-4 h-4 text-primary" />
              </div>
            </div>

            <div>
              <p className="text-lg font-extrabold text-on-surface flex items-center justify-center gap-1">
                <span>{identity.username}</span>
                <span>🌼</span>
              </p>
              <p className="text-xs text-on-surface-variant font-mono font-bold">
                Holds Secret <code className="text-primary font-bold">x</code>
              </p>
            </div>
          </div>

          {/* Column 2: Protocol Wire (3 Flying Steps) */}
          <div className="md:col-span-6 space-y-4 relative py-2">
            
            {/* Center Dashed Waterfall Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 border-l-2 border-dashed border-outline-variant -translate-x-1/2 -z-0" />

            {/* Message 1: Commitment t = g^r mod p */}
            <div
              className={`p-3.5 rounded-2xl border-2 transition-all relative z-10 ${
                activeStepIndex >= 1
                  ? 'bg-tertiary-container border-tertiary shadow-sticker-sm translate-x-1'
                  : 'bg-surface border-outline-variant/60 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-tertiary text-white flex items-center justify-center text-xs font-bold">
                    1
                  </div>
                  <div>
                    <div className="text-xs font-black uppercase text-on-tertiary-container flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5" />
                      <span>COMMITMENT</span>
                    </div>
                    <div className="font-mono text-xs font-bold text-tertiary">
                      t = gʳ mod p {currentCommitment ? `→ ${currentCommitment}` : ''}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-tertiary">
                  <span className="hidden sm:inline">Client ➔ Server</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Message 2: Challenge c */}
            <div
              className={`p-3.5 rounded-2xl border-2 transition-all relative z-10 ${
                activeStepIndex >= 2
                  ? 'bg-secondary-container border-secondary shadow-sticker-sm -translate-x-1'
                  : 'bg-surface border-outline-variant/60 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 text-xs font-bold text-secondary">
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Server ➔ Client</span>
                </div>
                <div className="flex items-center gap-2 text-right">
                  <div>
                    <div className="text-xs font-black uppercase text-on-secondary-container flex items-center justify-end gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>CHALLENGE</span>
                    </div>
                    <div className="font-mono text-xs font-bold text-secondary">
                      c ∈_R [1, q-1] {currentChallenge ? `→ ${currentChallenge}` : ''}
                    </div>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-secondary text-white flex items-center justify-center text-xs font-bold">
                    2
                  </div>
                </div>
              </div>
            </div>

            {/* Message 3: Response s = r + cx mod q */}
            <div
              className={`p-3.5 rounded-2xl border-2 transition-all relative z-10 ${
                activeStepIndex >= 3
                  ? 'bg-mint-container border-emerald-600 shadow-sticker-sm translate-x-1'
                  : 'bg-surface border-outline-variant/60 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">
                    3
                  </div>
                  <div>
                    <div className="text-xs font-black uppercase text-emerald-900 flex items-center gap-1.5">
                      <Send className="w-3.5 h-3.5" />
                      <span>RESPONSE PROOF</span>
                    </div>
                    <div className="font-mono text-xs font-bold text-emerald-800">
                      s = r + cx mod q {currentResponse ? `→ ${currentResponse}` : ''}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-emerald-800">
                  <span className="hidden sm:inline">Client ➔ Server</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>

          </div>

          {/* Column 3: Verifier Server */}
          <div className="md:col-span-3 flex flex-col items-center text-center space-y-3">
            <span className="text-[11px] font-black uppercase tracking-wider text-outline">
              ProofID Verifier Node
            </span>

            <div className="w-32 h-32 rounded-[2rem] border-4 border-outline-variant bg-surface-container-high p-3 shadow-sticker flex flex-col items-center justify-center relative">
              <div className="w-16 h-16 rounded-2xl bg-tertiary-container border-2 border-on-surface flex items-center justify-center text-3xl shadow-sm">
                🤖
              </div>
              <div className="mt-1 text-[10px] font-mono font-bold bg-surface px-2 py-0.5 rounded border border-outline-variant">
                Verifier Group P={activeParams.p}
              </div>
            </div>

            <div>
              <p className="text-lg font-extrabold text-on-surface">ProofID Guardian</p>
              <p className="text-xs text-on-surface-variant font-mono font-bold">
                Checks <code className="text-primary font-bold">g^s ≡ t · y^c</code>
              </p>
            </div>
          </div>

        </div>

        {/* Verification Result Banner */}
        {verificationResult !== null && (
          <div className="mt-8 pt-8 border-t-2 border-dashed border-outline-variant">
            <VerificationBadge
              isValid={verificationResult.isValid}
              username={identity.username}
              onReset={handleReset}
            />
          </div>
        )}

      </div>

      {/* Dual-Layer Cryptographic Mathematical Inspector */}
      {isTechMode && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-extrabold text-on-surface flex items-center gap-2">
              <Code2 className="w-5 h-5 text-primary" />
              <span>Live Protocol Inspector (Dual-Layer Cryptographic View)</span>
            </h2>
            <span className="text-xs font-mono bg-primary-container px-2.5 py-1 rounded-full border border-on-surface/30 font-bold">
              Subgroup: {activeParams.name}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Step 1: Commitment formula */}
            <CryptoEquation
              title="1. Commitment Calculation"
              equation="t = g^r mod p"
              description="Prover generates a fresh secret nonce r for this session only, then publishes the commitment t."
              variableValues={{
                'Generator g': activeParams.g,
                'Secret Nonce r': currentR || 'pending',
                'Commitment t': currentCommitment || 'pending',
                'Modulus p': activeParams.p
              }}
              whyItMatters="Binding property: Prover commits to r without revealing it."
            />

            {/* Step 2: Challenge formula */}
            <CryptoEquation
              title="2. Verifier Challenge"
              equation="c ∈_R {1, ..., q-1}"
              description="Verifier issues a fresh random challenge c. Since the prover cannot predict c in advance, cheating is impossible."
              variableValues={{
                'Challenge c': currentChallenge || 'pending',
                'Subgroup order q': activeParams.q
              }}
              secretRevealed={true}
              whyItMatters="Interactive randomness prevents precomputed replayed answers."
            />

            {/* Step 3: Response formula */}
            <CryptoEquation
              title="3. Prover Response"
              equation="s = (r + c · x) mod q"
              description="Prover masks the secret key x with the random nonce r and the challenge c."
              variableValues={{
                'Nonce r': currentR || 'pending',
                'Challenge c': currentChallenge || 'pending',
                'Secret x': identity.privateKey,
                'Response s': currentResponse || 'pending'
              }}
              whyItMatters="Zero-knowledge: The response s looks uniformly random because r is chosen fresh each time."
            />

            {/* Step 4: Verification equation */}
            <CryptoEquation
              title="4. Verification Equation"
              equation="g^s ≡ t · y^c (mod p)"
              description="Verifier calculates both sides independently using only public values (g, s, t, y, c, p)."
              variableValues={{
                'Left (g^s mod p)': verificationResult ? verificationResult.leftSide : 'pending',
                'Right ((t·y^c) mod p)': verificationResult ? verificationResult.rightSide : 'pending',
                'Equality Check': verificationResult ? (verificationResult.isValid ? 'MATCH ✓' : 'MISMATCH ✗') : 'pending'
              }}
              whyItMatters="Proof of Knowledge: Only a prover who knows x can satisfy this equation for arbitrary c."
            />

          </div>
        </section>
      )}

    </div>
  );
};
