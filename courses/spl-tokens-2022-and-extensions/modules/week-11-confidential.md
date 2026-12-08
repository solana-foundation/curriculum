# Week 11: Confidential Transfers (Theory & Preparation)

## Learning Objectives

- Understand zero-knowledge proof concepts for privacy
- Learn ElGamal encryption implementation
- Prepare for confidential transfer deployment
- Design privacy-preserving token systems

## Topics Covered

- Zero-knowledge proof fundamentals
- ElGamal encryption for balance hiding
- Twisted ElGamal for transfer amounts
- Proofs and transaction size: the zero-knowledge proofs do not fit in a 1232-byte transaction, so a confidential transfer spans several dependent transactions; the 4096-byte transaction v1 format allows a single transaction, but as of December 2026 the official guides still describe a transfer that spans a few dependent transactions
- Auditor key configuration
- Privacy vs compliance balance
- Post-quantum note: balances are encrypted with ElGamal on an elliptic curve, which is not post-quantum, and unlike signatures, encrypted data recorded on a public ledger is exposed to "harvest now, decrypt later" (as of December 2026 no post-quantum scheme is live in Solana's protocol)
- Availability as of December 2026: confidential transfers work on mainnet and devnet (the ZK ElGamal proof program was disabled in June 2025 and re-enabled on mainnet at epoch 982, June 2026, after audits); the Token-2022 build bundled with `solana-test-validator` has no confidential-transfer support, so run the lab on devnet or on a mainnet-forking local network such as Surfpool

## Hands-on Exercises

1. **ZK Proof Explorer**: Examine confidential transfer theory
2. **Encryption Setup**: Configure ElGamal keys
3. **Privacy Design**: Plan confidential token architecture

## Reading Assignment

- [Confidential Balances guide (Solana Program docs)](https://www.solana-program.com/docs/confidential-balances)
- Confidential transfers whitepaper
- Zero-knowledge proof tutorials
- Privacy coin comparison studies
- Regulatory perspectives on private transfers

## Homework

- Design a privacy-preserving payment system:
  - Define privacy requirements
  - Plan auditor key management
  - Design compliance framework
  - Create key generation tools
  - Build privacy policy documentation
  - Prepare migration strategy
- Research and document:
  - Use cases for confidential transfers
  - Regulatory considerations
  - Performance implications
  - Integration challenges
- Create educational materials on ZK concepts
