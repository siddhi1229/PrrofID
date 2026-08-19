import React, { useState } from 'react';
import { useProof } from '../context/ProofContext';
import { Avatar } from '../components/Avatar';
import { AvatarCreator } from '../components/AvatarCreator';
import { FlowerDecoration } from '../components/FlowerDecoration';
import { Sticker } from '../components/Sticker';
import { 
  KeyRound, 
  ShieldCheck, 
  Sparkles, 
  Eye, 
  EyeOff, 
  RefreshCw, 
  Check, 
  AlertTriangle,
  Lock,
  UserCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { generateKeys } from '../crypto/schnorr';

export const IdentityPage: React.FC = () => {
  const { identity, setIdentity, activeParams } = useProof();

  const [usernameInput, setUsernameInput] = useState(identity.username);
  const [avatarDraft, setAvatarDraft] = useState(identity.avatar);
  const [secretRevealed, setSecretRevealed] = useState(false);
  const [justGenerated, setJustGenerated] = useState(false);

  const handleGenerateIdentity = () => {
    const { privateKey, publicKey } = generateKeys(activeParams);
    const updated = {
      username: usernameInput.trim() || 'Anonymous Prover 🌼',
      avatar: avatarDraft,
      privateKey,
      publicKey,
      createdAt: new Date().toISOString()
    };
    setIdentity(updated);
    setJustGenerated(true);

    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFF1A8', '#FF8FA3', '#7DDFB2', '#6EC6FF', '#A78BFA']
    });

    setTimeout(() => setJustGenerated(false), 3000);
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Page Title */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 bg-surface px-4 py-1 rounded-full border border-on-surface/30 text-xs font-extrabold text-primary mb-3">
          <FlowerDecoration variant="daisy" size={20} color="#FFF1A8" spin />
          <span>Identity Enrollment & Avatar Studio</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight">
          Grow Your Identity 🌼
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant font-medium mt-2">
          Plant the cryptographic seeds for your zero-knowledge profile. Customize your personal avatar and generate your local keypair.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Form & Customization Studio */}
        <div className="lg:col-span-7 space-y-8">
          <Sticker variant="cream" shadow="lg" className="p-6 sm:p-8 space-y-8">
            
            {/* Step 1: Name Input */}
            <div className="space-y-3">
              <label htmlFor="username-input" className="block text-base sm:text-lg font-extrabold text-on-surface flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center text-xs font-mono font-bold">1</span>
                <span>What's your name?</span>
              </label>
              <input
                id="username-input"
                type="text"
                value={usernameInput}
                onChange={e => setUsernameInput(e.target.value)}
                placeholder="e.g. Alice, Daisy, or Sunflower..."
                className="w-full bg-surface border-2 border-on-surface rounded-2xl px-4 py-3.5 text-base sm:text-lg font-bold text-on-surface placeholder:text-outline-variant focus:outline-none focus:border-primary focus:bg-primary-container/20 transition-all shadow-sm"
              />
            </div>

            {/* Step 2: Avatar Creator */}
            <div className="space-y-3 pt-4 border-t-2 border-dashed border-outline-variant">
              <div className="text-base sm:text-lg font-extrabold text-on-surface flex items-center gap-2 mb-2">
                <span className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center text-xs font-mono font-bold">2</span>
                <span>Choose your ProofID avatar</span>
              </div>
              <AvatarCreator config={avatarDraft} onChange={setAvatarDraft} />
            </div>

            {/* Step 3: Keypair Generation Action */}
            <div className="pt-4 border-t-2 border-dashed border-outline-variant space-y-3">
              <div className="text-base sm:text-lg font-extrabold text-on-surface flex items-center gap-2 mb-2">
                <span className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center text-xs font-mono font-bold">3</span>
                <span>Generate Cryptographic Identity</span>
              </div>

              <button
                type="button"
                onClick={handleGenerateIdentity}
                className="w-full bg-primary text-on-primary font-extrabold text-base sm:text-lg py-4 px-6 rounded-2xl border-2 border-on-surface sticker-btn flex items-center justify-center gap-3 bouncy-hover shadow-md"
              >
                <KeyRound className="w-5 h-5" />
                <span>Generate & Save Identity</span>
                {justGenerated ? <Check className="w-5 h-5 text-emerald-300" /> : <Sparkles className="w-5 h-5 text-primary-container" />}
              </button>

              {justGenerated && (
                <div className="p-3 bg-mint-container border-2 border-mint rounded-xl text-center text-xs font-bold text-emerald-900 animate-in fade-in duration-300">
                  🎉 Identity & Cryptographic Keys generated and saved to your device!
                </div>
              )}
            </div>
          </Sticker>
        </div>

        {/* Right Column: Live Result Identity Card Preview */}
        <div className="lg:col-span-5 sticky top-24 space-y-6">
          <div className="bg-primary-container border-[2px] border-on-surface rounded-[32px] p-6 sm:p-8 sticker-shadow relative overflow-hidden">
            {/* Decorative Corner Flowers */}
            <div className="absolute top-3 right-3 opacity-60">
              <FlowerDecoration variant="star" size={32} color="#FF8FA3" spin />
            </div>
            <div className="absolute bottom-3 left-3 opacity-60">
              <FlowerDecoration variant="daisy" size={32} color="#6EC6FF" />
            </div>

            {/* Header */}
            <div className="text-center mb-6">
              <p className="text-[11px] font-black uppercase tracking-widest text-on-primary-container mb-1">
                Your Zero-Knowledge Profile
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-on-surface">
                YOUR IDENTITY
              </h3>
            </div>

            {/* Avatar Stage with Blob Background */}
            <div className="flex justify-center mb-6 relative">
              <div className="absolute inset-0 bg-surface rounded-full opacity-60 w-36 h-36 mx-auto scale-110 blur-sm" />
              <div className="w-36 h-36 bg-surface-container-lowest border-2 border-on-surface rounded-full flex items-center justify-center p-3 relative z-10 shadow-sticker">
                <Avatar config={avatarDraft} size="xl" isFloating />
              </div>
            </div>

            {/* Details Box */}
            <div className="bg-surface-container-lowest border-2 border-on-surface rounded-2xl p-5 space-y-4 relative z-10">
              {/* Username Display */}
              <div className="text-center border-b border-dashed border-outline-variant pb-3">
                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Username</p>
                <p className="text-xl font-extrabold text-on-surface truncate mt-0.5">
                  {usernameInput.trim() || identity.username}
                </p>
              </div>

              {/* Public Key Card */}
              <div className="bg-surface-container rounded-xl p-3 space-y-1">
                <div className="flex items-center justify-between text-xs font-bold text-on-surface-variant">
                  <span className="flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-primary" /> Public Key (y)
                  </span>
                  <span className="text-[10px] text-emerald-800 font-mono font-bold bg-mint px-1.5 py-0.2 rounded">
                    Public
                  </span>
                </div>
                <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-2 font-mono text-xs text-primary font-bold break-all select-all">
                  y = {identity.publicKey}
                </div>
                <p className="text-[10px] text-on-surface-variant">
                  Derived from <code className="font-mono">y = g^x mod p</code>. Shared with verifiers.
                </p>
              </div>

              {/* Private Key Card */}
              <div className="bg-surface-container rounded-xl p-3 space-y-1">
                <div className="flex items-center justify-between text-xs font-bold text-on-surface-variant">
                  <span className="flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5 text-error" /> Secret Key (x)
                  </span>
                  <button
                    type="button"
                    onClick={() => setSecretRevealed(prev => !prev)}
                    className="text-[11px] text-primary hover:underline font-bold flex items-center gap-1"
                  >
                    {secretRevealed ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                    <span>{secretRevealed ? 'Hide' : 'Reveal'}</span>
                  </button>
                </div>
                <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-lg p-2 font-mono text-xs text-on-surface font-bold break-all">
                  {secretRevealed ? (
                    <span className="text-error font-extrabold select-all">x = {identity.privateKey}</span>
                  ) : (
                    <span className="tracking-widest text-outline">••••••••••••••</span>
                  )}
                </div>
                <div className="flex items-start gap-1 text-[10px] text-error font-semibold pt-1">
                  <AlertTriangle className="w-3 h-3 flex-shrink-0 mt-0.5" />
                  <span>Private Knowledge — this secret NEVER leaves your browser.</span>
                </div>
              </div>
            </div>

            {/* Local Security Badge */}
            <div className="mt-4 text-center text-xs font-bold text-primary flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Cryptographic Identity active across all ProofID Labs</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
