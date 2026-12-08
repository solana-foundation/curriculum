# Week 12: How Solana Achieves 65,000 TPS

## Learning Objectives

- Learn Solana's 8 innovations
- Understand how they work together
- See real performance numbers
- Explore the trade-offs

## Topics Covered

- Tower BFT: the original voting protocol (finality about 12.8 s), replaced by Alpenglow's Votor in October 2026 (finality target about 150 ms)
- Turbine: efficient data sharing
- Gulf Stream: no waiting pool
- Parallel processing magic
- Current performance reality
  - Slot time: 200 ms as of December 2026 (it was 400 ms before the 2026 reductions)
  - Block limit: 50M compute units per 200 ms block as of December 2026
  - Throughput: typical mainnet throughput is on the order of 2,000 transactions per second as of December 2026 (votes are no longer transactions since Alpenglow, so they are not part of this figure); the 65,000 TPS headline in this week's title is far above this everyday rate

## Reading Assignment

- **Required**: [Solana Developer Documentation](https://solana.com/developers/docs) - Overview and core concepts
- **Required**: [Solana's 8 Innovations](https://solana.com/news/8-innovations-that-make-solana-the-first-web-scale-blockchain) - describes the original design (published in 2019)
- **Supplementary**: [Agave validator client (GitHub)](https://github.com/anza-xyz/agave)

## Hands-on Exercises

1. **Component Puzzle**: How pieces fit together
2. **Transaction Journey**: Follow a transaction
3. **Speed Demo**: Use Solana testnet

## Homework

- Try Phantom wallet and Solana dApps
- Compare: Solana vs. Ethereum transaction
- Research: Why does Solana sometimes stop?

## Lab: "Solana Deep Dive"

- Set up a Solana development environment
- Deploy a simple program
- Measure actual performance

## Additional Resources

- [Solana Developer Documentation](https://solana.com/developers/docs)
- [Agave validator client (GitHub)](https://github.com/anza-xyz/agave)
