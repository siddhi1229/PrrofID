import secrets


# Toy parameters for learning only.
# These are NOT cryptographically secure.
P = 23
Q = 11
G = 2


def generate_keys():
    """Generate a Schnorr private/public key pair."""
    private_key = secrets.randbelow(Q - 1) + 1
    public_key = pow(G, private_key, P)

    return private_key, public_key


def generate_commitment():
    """Generate random nonce r and commitment R."""
    r = secrets.randbelow(Q - 1) + 1
    R = pow(G, r, P)

    return r, R


def generate_challenge():
    """Generate a random verifier challenge."""
    return secrets.randbelow(Q - 1) + 1


def generate_response(private_key, r, challenge):
    """Calculate Schnorr response."""
    return (r + challenge * private_key) % Q


def verify(public_key, commitment, challenge, response):
    """Verify the Schnorr proof."""
    left = pow(G, response, P)
    right = (commitment * pow(public_key, challenge, P)) % P

    return left == right


def main():
    print("=== Schnorr Identification Protocol ===\n")

    # 1. Generate keys
    private_key, public_key = generate_keys()

    print("[1] Key Generation")
    print("Private key:", private_key)
    print("Public key: ", public_key)

    # 2. Generate commitment
    r, commitment = generate_commitment()

    print("\n[2] Commitment")
    print("Random r:   ", r)
    print("Commitment R:", commitment)

    # 3. Generate challenge
    challenge = generate_challenge()

    print("\n[3] Challenge")
    print("Challenge c:", challenge)

    # 4. Generate response
    response = generate_response(
        private_key,
        r,
        challenge
    )

    print("\n[4] Response")
    print("Response s:", response)

    # 5. Verify
    result = verify(
        public_key,
        commitment,
        challenge,
        response
    )

    print("\n[5] Verification")
    print("Result:", result)

    if result:
        print("\n✓ Schnorr proof verified successfully!")
    else:
        print("\n✗ Schnorr proof verification failed!")


if __name__ == "__main__":
    main()