# Week 15: Future Directions and Open Problems

## Learning Objectives

- Analyze cross-chain interoperability challenges and solutions
- Evaluate privacy technologies for public blockchains
- Assess quantum computing threats and post-quantum designs
- Understand decentralized governance mechanisms
- Identify open research problems in distributed consensus

## Topics Covered

- Cross-chain interoperability:
  - Heterogeneous consensus
  - Bridge security
  - Atomic swaps
  - Light client protocols
- Privacy technologies:
  - Zero-knowledge rollups
  - Private computation
  - Confidential transactions
    - Solana example: Token-2022 confidential transfers, available on mainnet and devnet again since mid-2026 (the ZK ElGamal proof program was re-enabled)
  - Privacy-preserving consensus
- Quantum threats:
  - Vulnerable cryptographic primitives: elliptic-curve and RSA signatures would be broken by Shor's algorithm on a large fault-tolerant quantum computer; hashes are only weakened (Grover's algorithm)
  - Post-quantum signatures: NIST's ML-DSA (FIPS 204) and SLH-DSA (FIPS 205); Falcon (FN-DSA) is still being standardized
  - Quantum-resistant hash functions: the basis of hash-based signature schemes such as SLH-DSA and Winternitz one-time signatures
  - Migration strategies: open problems such as hybrid schemes, key rotation, pre-registered recovery keys and hash-based vaults (see Quantum Resistance below)
- Decentralized governance:
  - On-chain voting
  - Quadratic funding
  - Futarchy
  - DAO frameworks
- Open research questions

## Hands-on Exercises

1. **Bridge Builder**: Design a cross-chain communication protocol
2. **ZK Circuit**: Implement simple zero-knowledge proof
3. **Governance Simulator**: Model different voting mechanisms

## Reading Assignment

- **Required**: [SoK: Communication Across Distributed Ledgers](https://eprint.iacr.org/2019/1128) by Zamyatin et al. (IACR ePrint 2019/1128)
- **Required**: [Quantum Attacks on Bitcoin, and How to Protect Against Them](https://arxiv.org/abs/1710.10377) by Aggarwal et al. (arXiv:1710.10377)
- **Supplementary**: [Governance in Blockchain Technologies & Social Contract Theories](https://link.springer.com/article/10.1007/s10676-020-09538-y) by Reijers et al. (Ethics and Information Technology, 2021)
- **Supplementary**: [Solana Is Going Post-Quantum](https://solana.com/news/solana-is-going-post-quantum) by the Solana Foundation (2026-12-03): announced targets, not shipped features
- **Supplementary**: [Transition to Post-Quantum Cryptography Standards (NIST IR 8547)](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf) by NIST (October 2026)
- **Supplementary**: [Solana's Post-Quantum Path In the AI Era](https://www.anza.xyz/blog/solanas-post-quantum-path-in-the-ai-era) by Anza (2026-12-03)
- **Supplementary**: [Solana Winternitz Vault](https://github.com/blueshift-gg/solana-winternitz-vault) by Blueshift: an unaudited hash-based vault to read, not to use

## Final Project Presentations

Students present their distributed ledger system designs:

- 15-minute presentation
- 5-minute Q&A
- Peer evaluation
- Focus on novel contributions

## Discussion Topics

### Panel 1: Scalability vs Decentralization

- Can we have both?
- Role of hardware improvements
- Social scalability limits

### Panel 2: Privacy vs Compliance

- Regulatory requirements
- Privacy-preserving compliance
- The right to be forgotten

### Panel 3: Governance Evolution

- Code as law limitations
- Human coordination at scale
- Mechanism design

## Research Frontiers

### Interoperability

1. **Trust-Minimized Bridges**:

   - Light client verification
   - Fraud proofs
   - Validity proofs

2. **Cross-Chain Communication**:

   - IBC (Cosmos)
   - XCM (Polkadot)
   - LayerZero

3. **Shared Security**:
   - Pooled validation
   - Mesh security
   - Interchain security

### Privacy Innovations

1. **Efficient ZK Proofs**:

   - PLONKs and STARKs
   - Recursive composition
   - Hardware acceleration

2. **Private Smart Contracts**:

   - Secret Network
   - Aztec Protocol
   - Aleo

3. **Regulatory Privacy**:
   - Selective disclosure
   - Compliance proofs
   - Auditability

### Quantum Resistance

1. **Migration Challenges**:

   - Backward compatibility
   - Key size growth: an Ed25519 signature is 64 bytes; Falcon-512 is 666, ML-DSA-44 is 2,420 and SLH-DSA-128s is 7,856, while Solana transactions are limited to 1232 bytes (legacy and v0) or 4096 bytes (v1)
   - Performance impact

2. **New Primitives**:
   - Lattice-based crypto
   - Hash-based signatures
   - Quantum money

3. **What Is Exposed on Solana**:

   - A Solana address is an Ed25519 public key, so every ordinary account has an exposed public key; program derived addresses have no private key
   - Consensus votes use BLS12-381 signatures (Alpenglow), another elliptic-curve scheme
   - Hashes are only weakened; "harvest now, decrypt later" applies to encryption, not to signatures
   - NIST IR 8547 (final, October 2026): quantum-vulnerable public-key algorithms, EdDSA included, are deprecated after 2030 and disallowed after 2035 in NIST standards

4. **Where Solana Stands (December 2026)**:

   - No post-quantum signature scheme is live in Solana's protocol; the Foundation's guidance to asset owners is that no action is needed today
   - On 2026-12-03 the Solana Foundation announced targets, not shipped features: March 31, 2027 for post-quantum asset security on mainnet (users pre-register recovery keys under Falcon-512, ML-DSA-44 and SLH-DSA-128s in a new native program) and the end of 2027 for post-quantum consensus ("Quantumglow", hash-based signatures replacing BLS12-381); no SIMD exists yet for the recovery-key program
   - An unaudited experiment to read, not a product to use: the Solana Winternitz Vault (hash-based one-time signatures, a new vault per spend)

### Governance Innovation

1. **Mechanism Design**:

   - Conviction voting
   - Retroactive funding
   - Prediction markets

2. **Social Consensus**:
   - Off-chain governance
   - Rough consensus
   - Fork choice

## Open Problems

1. **The Scalability Trilemma**: Is it fundamental?
2. **Sustainable Security**: Post-subsidy blockchain security
3. **MEV Minimization**: Fair transaction ordering
4. **State Growth**: Sustainable storage solutions
5. **Decentralization Metrics**: How to measure?
6. **Consensus Finality**: Optimizing for different needs (Solana example: Alpenglow, live since October 2026, targets finality in about 150 ms, down from about 12.8 s under Tower BFT)
7. **Cross-Chain Security**: Shared vs independent
8. **Privacy vs Performance**: Fundamental trade-off?
9. **Governance Capture**: Preventing plutocracy
10. **Quantum Transition**: Smooth migration path

## Industry Outlook

- Central Bank Digital Currencies
- Enterprise blockchain adoption
- DeFi evolution
- Web3 infrastructure
- Regulatory developments

## Career Paths

- Blockchain research
- Protocol development
- Security auditing
- DeFi development
- Blockchain consulting

## Course Wrap-up

- Key takeaways
- Further learning resources
- Research opportunities
- Industry connections

## Additional Resources

- [Zero Knowledge Podcast](https://zeroknowledge.fm/)
