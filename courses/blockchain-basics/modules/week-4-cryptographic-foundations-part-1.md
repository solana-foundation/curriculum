# Week 4: Cryptography Basics for Blockchain

## Learning Objectives

- Understand hash functions (blockchain's building block)
- Learn about digital signatures (proving who you are)
- See how these enable trustless systems
- Build your first cryptographic application

## Topics Covered

- Hash functions explained simply
- What makes a hash function secure?
- Digital signatures = unforgeable signatures
- Public and private keys
- Signatures and quantum computers (Week 15 returns to this):
  - Shor's algorithm would break elliptic-curve and RSA signatures on a large fault-tolerant quantum computer; hash functions are only weakened (Grover's algorithm)
  - NIST's post-quantum standards: FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA), published August 2024; FN-DSA (Falcon) is still being standardized
  - The cost is size: an Ed25519 signature is 64 bytes, against 666 bytes for Falcon-512, 2,420 for ML-DSA-44 and 7,856 for SLH-DSA-128s
- How Bitcoin uses these tools

## Reading Assignment

- **Required**: "Cryptography for Blockchain" - introductory guide
- **Watch**: "How Bitcoin Works Under the Hood" (focus on crypto parts)
- **Optional**: [Post-Quantum Cryptography](https://csrc.nist.gov/projects/post-quantum-cryptography) - NIST's overview of the post-quantum standards (preview for Week 15)

## Hands-on Exercises

1. **Hash Explorer**: Play with online hash calculators
2. **Sign and Verify**: Use a tool to sign messages
3. **Build a Chain**: Connect blocks with hashes

## Homework

- Code: Create a simple password storage system using hashes
- Code: Build a basic digital signature checker
- Experiment: Try to "break" MD5 (hint: use online tools)

## Lab: "Crypto Tools Workshop"

- Use Python libraries for hashing and signing
- Build a simple proof-of-work miner
- Create your first blockchain!
