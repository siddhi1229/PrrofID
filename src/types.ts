export type AvatarBaseStyle = 'daisy' | 'cloud' | 'cactus' | 'star' | 'pebble' | 'custom';
export type AvatarExpression = 'smiling' | 'thinking' | 'surprised' | 'happy' | 'concerned' | 'alert';
export type AvatarAccessory = 'none' | 'glasses' | 'flower-crown' | 'cape' | 'bow' | 'tiny-key' | 'shield';

export interface AvatarConfig {
  baseStyle: AvatarBaseStyle;
  expression: AvatarExpression;
  skinTone: string;
  hairStyle: 'none' | 'short' | 'curly' | 'pigtails' | 'spiky' | 'wavy';
  hairColor: string;
  clothingColor: string;
  accessory: AvatarAccessory;
  bgShape: 'circle' | 'wobbly-blob' | 'squircle' | 'flower';
}

export interface UserIdentity {
  username: string;
  avatar: AvatarConfig;
  privateKey: string; // x (secret)
  publicKey: string;  // y = g^x mod p
  createdAt: string;
}

export interface CryptoParams {
  id: 'toy' | 'rfc-medium' | 'production-256';
  name: string;
  description: string;
  p: string; // prime modulus
  q: string; // subgroup prime order
  g: string; // generator
}

export type AuthState = 
  | 'idle'
  | 'generating_commitment'
  | 'commitment_sent'
  | 'challenge_generated'
  | 'generating_response'
  | 'response_sent'
  | 'verifying'
  | 'success'
  | 'failure';

export interface ProtocolExchange {
  stepName: string;
  stage: 'commitment' | 'challenge' | 'response' | 'verification';
  sender: 'Client' | 'Server';
  receiver: 'Server' | 'Client';
  variableName: string;
  formula: string;
  value: string;
  secretTransmitted: boolean;
  explanation: string;
  whyItMatters: string;
}

export interface SessionRecord {
  id: string;
  username: string;
  avatar: AvatarConfig;
  timestamp: string;
  status: 'success' | 'failed' | 'attack_blocked';
  attackType?: string;
  secretRevealed: boolean;
  proofVerified: boolean;
  details: {
    p: string;
    q: string;
    g: string;
    y: string;
    r: string;
    commitment: string;
    challenge: string;
    response: string;
    leftSide: string; // g^s mod p
    rightSide: string; // (t * y^c) mod p
    timeMs: number;
  };
}

export type AttackVectorType = 'replay' | 'modified_proof' | 'wrong_secret' | 'random_proof';

export interface AttackSimulationResult {
  attackType: AttackVectorType;
  title: string;
  description: string;
  capturedPayload: {
    commitment: string;
    originalChallenge: string;
    originalResponse: string;
  };
  attemptedPayload: {
    commitment: string;
    freshChallenge: string;
    attemptedResponse: string;
  };
  serverDecision: 'REJECTED' | 'ACCEPTED';
  leftVerification: string;
  rightVerification: string;
  attackerReaction: string;
  attackerEmotion: AvatarExpression;
  securityTakeaway: string;
}
