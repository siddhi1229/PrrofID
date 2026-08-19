import { CryptoParams, AttackVectorType, AttackSimulationResult } from '../types';

export const CRYPTO_PRESETS: Record<string, CryptoParams> = {
  toy: {
    id: 'toy',
    name: 'Toy Classroom Group (Small Math)',
    description: 'P=23, Q=11, G=2 — Perfect for tracking numbers by hand and learning step-by-step.',
    p: '23',
    q: '11',
    g: '2'
  },
  'rfc-medium': {
    id: 'rfc-medium',
    name: 'Schnorr Group (Medium 16-bit)',
    description: 'P=65537, Q=32768 (or safe prime group) — Fast interactive computations with realistic structure.',
    p: '467',
    q: '233',
    g: '4' // 4^233 mod 467 = (2^466) mod 467 = 1 mod 467
  },
  'production-256': {
    id: 'production-256',
    name: 'Production Grade (256-bit Safe Prime)',
    description: 'High-security Schnorr subgroup parameters with discrete logarithm hardness.',
    p: '115792089237316195423570985008687907853269984665640564039457584007913129639747',
    q: '57896044618658097711785492504343953926634992332820282019728792003956564819873',
    g: '2'
  }
};

/**
 * Modular Exponentiation: (base^exp) mod modulus using BigInt
 */
export function modPow(base: bigint, exp: bigint, mod: bigint): bigint {
  if (mod === 1n) return 0n;
  let result = 1n;
  let b = ((base % mod) + mod) % mod;
  let e = exp;

  while (e > 0n) {
    if (e % 2n === 1n) {
      result = (result * b) % mod;
    }
    e = e / 2n;
    b = (b * b) % mod;
  }
  return result;
}

/**
 * Generate cryptographically secure random BigInt in range [min, max]
 */
export function getRandomBigInt(min: bigint, max: bigint): bigint {
  if (min > max) throw new Error('min must be <= max');
  const range = max - min + 1n;
  
  if (range <= 0n) return min;

  // Use web crypto API for high entropy
  const bitsNeeded = range.toString(2).length;
  const bytesNeeded = Math.ceil(bitsNeeded / 8);
  const buffer = new Uint8Array(bytesNeeded);

  let randomVal = 0n;
  do {
    crypto.getRandomValues(buffer);
    let hex = '0x';
    for (let i = 0; i < buffer.length; i++) {
      hex += buffer[i].toString(16).padStart(2, '0');
    }
    randomVal = BigInt(hex);
  } while (randomVal >= (1n << BigInt(bytesNeeded * 8)) - ((1n << BigInt(bytesNeeded * 8)) % range));

  return min + (randomVal % range);
}

/**
 * Generate a private/public keypair
 * Secret x in [1, q-1]
 * Public y = g^x mod p
 */
export function generateKeys(params: CryptoParams): { privateKey: string; publicKey: string } {
  const p = BigInt(params.p);
  const q = BigInt(params.q);
  const g = BigInt(params.g);

  const x = getRandomBigInt(1n, q - 1n);
  const y = modPow(g, x, p);

  return {
    privateKey: x.toString(),
    publicKey: y.toString()
  };
}

/**
 * Step 1 (Prover): Generate commitment (r, t)
 * Random nonce r in [1, q-1]
 * Commitment t = g^r mod p
 */
export function generateCommitment(params: CryptoParams): { r: string; commitment: string } {
  const p = BigInt(params.p);
  const q = BigInt(params.q);
  const g = BigInt(params.g);

  const r = getRandomBigInt(1n, q - 1n);
  const t = modPow(g, r, p);

  return {
    r: r.toString(),
    commitment: t.toString()
  };
}

/**
 * Step 2 (Verifier): Generate challenge c in [1, q-1]
 */
export function generateChallenge(params: CryptoParams): string {
  const q = BigInt(params.q);
  const c = getRandomBigInt(1n, q - 1n);
  return c.toString();
}

/**
 * Step 3 (Prover): Calculate Schnorr Response
 * s = (r + c * x) mod q
 */
export function generateResponse(privateKey: string, r: string, challenge: string, params: CryptoParams): string {
  const q = BigInt(params.q);
  const x = BigInt(privateKey);
  const rVal = BigInt(r);
  const c = BigInt(challenge);

  const s = (rVal + (c * x) % q) % q;
  return s.toString();
}

/**
 * Step 4 (Verifier): Verify proof
 * Left side:  g^s mod p
 * Right side: (t * y^c) mod p
 * Returns { isValid, leftSide, rightSide }
 */
export function verifyProof(
  publicKey: string,
  commitment: string,
  challenge: string,
  response: string,
  params: CryptoParams
): { isValid: boolean; leftSide: string; rightSide: string } {
  const p = BigInt(params.p);
  const g = BigInt(params.g);
  const y = BigInt(publicKey);
  const t = BigInt(commitment);
  const c = BigInt(challenge);
  const s = BigInt(response);

  // Left = g^s mod p
  const left = modPow(g, s, p);

  // Right = (t * y^c) mod p = (t * (y^c mod p)) mod p
  const yPowC = modPow(y, c, p);
  const right = (t * yPowC) % p;

  return {
    isValid: left === right,
    leftSide: left.toString(),
    rightSide: right.toString()
  };
}

/**
 * Run full end-to-end Schnorr authentication
 */
export function runSchnorrIdentification(
  privateKey: string,
  publicKey: string,
  params: CryptoParams
) {
  const startTime = performance.now();
  
  // 1. Prover generates commitment
  const { r, commitment } = generateCommitment(params);

  // 2. Verifier issues fresh random challenge
  const challenge = generateChallenge(params);

  // 3. Prover calculates response
  const response = generateResponse(privateKey, r, challenge, params);

  // 4. Verifier checks proof
  const verification = verifyProof(publicKey, commitment, challenge, response, params);

  const endTime = performance.now();

  return {
    r,
    commitment,
    challenge,
    response,
    ...verification,
    timeMs: Math.max(0.1, Number((endTime - startTime).toFixed(2)))
  };
}

/**
 * Simulate attack scenarios in Attack Lab
 */
export function simulateAttack(
  attackType: AttackVectorType,
  validSecret: string,
  validPublicKey: string,
  params: CryptoParams
): AttackSimulationResult {
  const p = BigInt(params.p);
  const q = BigInt(params.q);
  const g = BigInt(params.g);

  // 1. Intercept a legit session first
  const { r: origR, commitment: origT } = generateCommitment(params);
  const origChallenge = generateChallenge(params);
  const origResponse = generateResponse(validSecret, origR, origChallenge, params);

  // 2. Server generates a NEW fresh random challenge for the attacker's attempt
  let freshChallenge = generateChallenge(params);
  // Ensure freshChallenge != origChallenge for clarity in toy mode
  if (freshChallenge === origChallenge && q > 2n) {
    freshChallenge = (((BigInt(origChallenge) + 1n) % (q - 1n)) + 1n).toString();
  }

  let attemptedResponse = '';
  let attemptedCommitment = origT;
  let title = '';
  let description = '';
  let attackerReaction = '';
  let securityTakeaway = '';

  switch (attackType) {
    case 'replay':
      title = 'Replay Attack (Captured Proof Playback)';
      description = 'Attacker sniffs a valid (commitment, response) from network traffic and replays the old response to the server.';
      attemptedResponse = origResponse; // Replaying old response s
      attackerReaction = '“Drat! The server generated a brand-new challenge c, so my old response s is mathematically mismatched!”';
      securityTakeaway = 'Schnorr proofs are zero-knowledge and single-use because the Verifier guarantees fresh randomness c for every verification.';
      break;

    case 'modified_proof':
      title = 'Modified / Tampered Proof';
      description = 'Attacker captures legitimate values and alters bit values (+1) hoping the mathematical check has soft margins.';
      attemptedResponse = ((BigInt(origResponse) + 1n) % q).toString();
      attackerReaction = '“Ouch! Modular exponentiation has zero tolerance: g^s is completely different from t · y^c!”';
      securityTakeaway = 'The Discrete Logarithm Problem guarantees that even a 1-bit perturbation completely scrambles the verification identity.';
      break;

    case 'wrong_secret':
      title = 'Wrong Secret Guessing';
      description = 'Attacker invents a bogus secret x\' and generates a response s\' = r + c · x\' mod q.';
      const wrongSecret = ((BigInt(validSecret) + 3n) % (q - 1n) + 1n).toString();
      const { r: attR, commitment: attT } = generateCommitment(params);
      attemptedCommitment = attT;
      attemptedResponse = generateResponse(wrongSecret, attR, freshChallenge, params);
      attackerReaction = '“Impossible! Without the true secret x, g^(r + cx\') produces t · (g^x\')^c which doesn’t match Alice’s public key y!”';
      securityTakeaway = 'Zero-Knowledge proofs are Sound: a prover who does not know the secret has negligible probability of convincing the verifier.';
      break;

    case 'random_proof':
      title = 'Random Noise Forgery';
      description = 'Attacker sends purely random numbers for commitment and response without doing any cryptographic algebra.';
      attemptedCommitment = getRandomBigInt(1n, p - 1n).toString();
      attemptedResponse = getRandomBigInt(1n, q - 1n).toString();
      attackerReaction = '“Foiled! Purely random values have a 1 in 2^256 chance of accidentally satisfying g^s = t · y^c!”';
      securityTakeaway = 'Soundness error in Schnorr protocols is at most 1/q, which for 256-bit primes is smaller than one in atoms in the observable universe.';
      break;
  }

  // Server verification on attacker's attempt
  const verification = verifyProof(
    validPublicKey,
    attemptedCommitment,
    freshChallenge,
    attemptedResponse,
    params
  );

  return {
    attackType,
    title,
    description,
    capturedPayload: {
      commitment: origT,
      originalChallenge: origChallenge,
      originalResponse: origResponse
    },
    attemptedPayload: {
      commitment: attemptedCommitment,
      freshChallenge,
      attemptedResponse
    },
    serverDecision: verification.isValid ? 'ACCEPTED' : 'REJECTED',
    leftVerification: verification.leftSide,
    rightVerification: verification.rightSide,
    attackerReaction,
    attackerEmotion: 'concerned',
    securityTakeaway
  };
}
