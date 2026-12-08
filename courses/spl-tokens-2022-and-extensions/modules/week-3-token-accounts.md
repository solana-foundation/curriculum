# Week 3: Creating Token-2022 Mints and Accounts

## Learning Objectives

- Master Token-2022 account creation patterns
- Understand account size calculations with extensions
- Implement basic token operations (mint, transfer, burn)
- Work with Associated Token Accounts for Token-2022

## Topics Covered

- Token-2022 account structures and layouts
- Account size calculation with `getMintSize()` / `getTokenSize()` from `@solana-program/token-2022`
- Rent exemption requirements for extended accounts
- Rent changes by cluster and over time, so query it (`getMinimumBalanceForRentExemption`) and never hard-code it: minimum balance = (128 + data length) x lamports per byte; as of December 2026 mainnet is 5,080 lamports per byte (a 165-byte token account costs 0.00148844 SOL, an 82-byte mint 0.0010668 SOL), devnet and testnet are already lower at 2,575, and further cuts are planned
- Associated Token Account Program compatibility
- Authority management (mint, freeze, close)
- Token decimals and UI amount calculations

## Hands-on Exercises

1. **Account Size Calculator**: Build tool to calculate sizes for different extension combinations
2. **Multi-Signature Mint**: Create mint with multisig authority
3. **Token Operations Suite**: Implement mint, transfer, burn, and close operations

## Reading Assignment

- [SPL Token-2022 Extensions Guide](https://www.solana-program.com/docs/token-2022/extensions) - Account sections
- Token-2022 Rust documentation on account structures
- [Solana Docs - Token Basics](https://solana.com/developers/docs/tokens/basics)

## Homework

- Build a comprehensive Token-2022 management CLI tool that:
  - Creates mints with configurable decimals
  - Manages multiple token accounts
  - Performs all basic operations (mint, transfer, burn)
  - Displays formatted balances with proper decimal handling
  - Includes error handling for common issues
- Create a TypeScript class wrapper for Token-2022 operations
- Write unit tests using LiteSVM (with `@solana/kit-plugin-litesvm`) for all operations
- Document gas costs for each operation type
