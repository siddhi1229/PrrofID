import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserIdentity, AvatarConfig, CryptoParams, SessionRecord } from '../types';
import { CRYPTO_PRESETS, generateKeys } from '../crypto/schnorr';

interface ProofContextType {
  identity: UserIdentity;
  setIdentity: (identity: UserIdentity) => void;
  updateAvatar: (avatar: Partial<AvatarConfig>) => void;
  regenerateKeys: () => void;
  activeParams: CryptoParams;
  setActiveParams: (params: CryptoParams) => void;
  sessions: SessionRecord[];
  addSession: (session: Omit<SessionRecord, 'id' | 'timestamp'>) => void;
  clearSessions: () => void;
  isTechMode: boolean;
  setIsTechMode: (val: boolean | ((prev: boolean) => boolean)) => void;
}

const DEFAULT_AVATAR: AvatarConfig = {
  baseStyle: 'daisy',
  expression: 'smiling',
  skinTone: '#FFF1A8',
  hairStyle: 'curly',
  hairColor: '#685F25',
  clothingColor: '#FF8FA3',
  accessory: 'flower-crown',
  bgShape: 'circle'
};

const INITIAL_PARAMS = CRYPTO_PRESETS['toy'];

// Initial key generation for Alice default
const defaultKeys = generateKeys(INITIAL_PARAMS);

const DEFAULT_IDENTITY: UserIdentity = {
  username: 'Alice 🌼',
  avatar: DEFAULT_AVATAR,
  privateKey: defaultKeys.privateKey,
  publicKey: defaultKeys.publicKey,
  createdAt: new Date().toISOString()
};

const ProofContext = createContext<ProofContextType | undefined>(undefined);

export const ProofProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [identity, setIdentityState] = useState<UserIdentity>(() => {
    const saved = localStorage.getItem('proofid_user_identity');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing stored identity', e);
      }
    }
    return DEFAULT_IDENTITY;
  });

  const [activeParams, setActiveParamsState] = useState<CryptoParams>(() => {
    const saved = localStorage.getItem('proofid_crypto_params');
    if (saved && CRYPTO_PRESETS[saved]) {
      return CRYPTO_PRESETS[saved];
    }
    return INITIAL_PARAMS;
  });

  const [sessions, setSessions] = useState<SessionRecord[]>(() => {
    const saved = localStorage.getItem('proofid_sessions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing stored sessions', e);
      }
    }
    // Default mock seed session so session history is immediately engaging
    return [
      {
        id: 'seed-session-1',
        username: 'Alice 🌼',
        avatar: DEFAULT_AVATAR,
        timestamp: new Date(Date.now() - 1000 * 60 * 12).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'success',
        secretRevealed: false,
        proofVerified: true,
        details: {
          p: '23',
          q: '11',
          g: '2',
          y: defaultKeys.publicKey,
          r: '7',
          commitment: '8',
          challenge: '4',
          response: '3',
          leftSide: '8',
          rightSide: '8',
          timeMs: 2.45
        }
      }
    ];
  });

  const [isTechMode, setIsTechMode] = useState<boolean>(true);

  // Sync identity to localStorage
  const setIdentity = (newIdentity: UserIdentity) => {
    setIdentityState(newIdentity);
    localStorage.setItem('proofid_user_identity', JSON.stringify(newIdentity));
  };

  const updateAvatar = (partial: Partial<AvatarConfig>) => {
    const updated = {
      ...identity,
      avatar: { ...identity.avatar, ...partial }
    };
    setIdentity(updated);
  };

  const setActiveParams = (params: CryptoParams) => {
    setActiveParamsState(params);
    localStorage.setItem('proofid_crypto_params', params.id);
    // Regenerate keys under the new prime group
    const { privateKey, publicKey } = generateKeys(params);
    setIdentity({
      ...identity,
      privateKey,
      publicKey
    });
  };

  const regenerateKeys = () => {
    const { privateKey, publicKey } = generateKeys(activeParams);
    setIdentity({
      ...identity,
      privateKey,
      publicKey
    });
  };

  const addSession = (session: Omit<SessionRecord, 'id' | 'timestamp'>) => {
    const newRecord: SessionRecord = {
      ...session,
      id: `sess-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };
    setSessions(prev => {
      const updated = [newRecord, ...prev.slice(0, 49)];
      localStorage.setItem('proofid_sessions', JSON.stringify(updated));
      return updated;
    });
  };

  const clearSessions = () => {
    setSessions([]);
    localStorage.removeItem('proofid_sessions');
  };

  return (
    <ProofContext.Provider
      value={{
        identity,
        setIdentity,
        updateAvatar,
        regenerateKeys,
        activeParams,
        setActiveParams,
        sessions,
        addSession,
        clearSessions,
        isTechMode,
        setIsTechMode
      }}
    >
      {children}
    </ProofContext.Provider>
  );
};

export const useProof = () => {
  const context = useContext(ProofContext);
  if (!context) {
    throw new Error('useProof must be used within a ProofProvider');
  }
  return context;
};
