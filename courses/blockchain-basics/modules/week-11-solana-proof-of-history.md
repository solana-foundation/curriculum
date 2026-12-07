# Week 11: Solana's Innovation - Proof of History

## Learning Objectives

- Understand Solana's big idea
- Learn how Proof of History works
- See why time helps consensus
- Compare with other blockchains
- Understand why Solana replaced Proof of History and Tower BFT with Alpenglow in 2026

## Topics Covered

- The problem: blockchains are slow
- Solana's original solution: a built-in clock
- How Proof of History works
- Why it enabled high speed
- Integration with other parts
- What Proof of History did: a hash-chain clock that ordered events before consensus (live from 2020 to October 2026)
- What replaced it: Alpenglow's Votor (validators vote directly, votes are aggregated into BLS certificates, a block is final in one round with 80% of stake or two rounds with 60%, finality target about 150 ms); leaders no longer emit ticks

## Reading Assignment

- **Required**: [Proof of History: Bringing Time to Crypto](https://solana.com/news/proof-of-history) - Solana's explanation of PoH, the original design (live from 2020 until October 2026)
- **Required**: [Alpenglow](https://solana.com/upgrades/alpenglow) - Solana Foundation page on the consensus protocol that replaced Proof of History and Tower BFT (live since October 2026)
- **Supplementary**: [Solana Developer Documentation](https://solana.com/developers/docs) - General Solana documentation

## Hands-on Exercises

1. **Build a Clock**: SHA-256 chain demonstration
2. **Verify History**: Check proofs in parallel
3. **Speed Test**: Compare with Bitcoin

## Homework

- Code: Implement basic Proof of History
- Measure: Time to generate vs. verify
- Essay: "Why didn't Bitcoin think of this?" (1 page)

## Lab: "Solana's Secret Sauce"

- Build a PoH generator
- Add events to the timeline
- See the speed difference

## Additional Resources

- [Solana Developer Documentation](https://solana.com/developers/docs)
- [Agave validator client (GitHub)](https://github.com/anza-xyz/agave)
