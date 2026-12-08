# DeFi on Jupiter: Building with Solana’s Premier DEX Aggregator

## Overview

Jupiter is a decentralized exchange (DEX) aggregator and a cornerstone of DeFi on the Solana blockchain. By aggregating liquidity from multiple Solana-based DEXs like Raydium, Orca, and OpenBook V2, Jupiter ensures optimal token swap rates, minimal slippage, and low transaction fees, leveraging Solana’s high-speed, low-cost infrastructure. This course equips developers with the skills to integrate Jupiter’s powerful APIs and toolkits into their applications, enabling seamless token swaps, custom orders, and monetized trade flows. Through hands-on projects, learners will build practical DeFi solutions using Jupiter’s Swap API V2 (which superseded the Ultra API and the Metis Swap API in March 2026), Trigger Order API V2 (limit and DCA orders), and open-source toolkits.

## Learning Objectives

- Rapidly onboard to Solana and Jupiter using Swap API V2 (the `/order` and `/execute` endpoints)
- Understand Jupiter’s programs and their capabilities
- Query and manage SPL Tokens using the Tokens API V2 and Price API V3
- Execute token swaps with Swap API V2
- Create and deploy limit and recurring (DCA) orders using the Trigger Order API V2
- Monetize applications through Jupiter’s integrator fees
- Leverage open-source toolkits like Jupiter Plugin and Jupiter Wallet Kit
- Master advanced swap parameterization and on-chain program interactions

## Prerequisites

- Solid understanding of JavaScript ES6+ and basic TypeScript
- Basic knowledge of REST APIs and asynchronous programming
- Familiarity with Solana’s programs, instructions, accounts, and transactions
- Knowledge of creating and deploying a program on Solana
- Understanding of how to build and send Solana transactions
- General understanding of blockchain concepts is helpful but not required

## Course Outline

The course covers the following key areas, culminating in a comprehensive project:

### 1. Quick Start with Solana and Jupiter (Swap API V2)

- Setting up a Solana and Jupiter development environment
- Performing token swaps via Swap API V2 (`/order` to get a quote and transaction, `/execute` to land it)
- Querying wallet balances through Solana RPC (as of December 2026, Jupiter’s current docs list no replacement for the legacy Ultra balances endpoint)
- Searching for tokens in the Solana ecosystem with the Tokens API V2 (`GET /tokens/v2/search`)
- Conducting token security checks with the `audit` fields of the Tokens API V2 (the Shield API survives only as a legacy Ultra endpoint)

### 2. Introduction to Jupiter Programs

- Overview of Jupiter’s API suite and their use cases
- Configuring the development environment for Jupiter APIs
- Building and sending transactions
- Understanding priority fees and slippage in DeFi transactions
  - As of December 2026, Swap API V2 returns v0 transactions by default and v1 is opt-in; a v1 transaction carries its compute-unit limit and priority fee (a total in lamports) in the message instead of in ComputeBudget instructions

### 3. SPL Token Management (Tokens API V2 & Price API V3)

- Exploring the history and structure of Solana’s token ecosystem
- Querying specific token details
- Filtering tokens by various parameters
- Verifying custom tokens (optional)
- Retrieving token prices and understanding API limitations

### 4. Token Swaps (Swap API V2)

- Understanding the swap process and flow
- Fetching quotes for token swaps
- Retrieving and signing transactions for swaps, and landing them with `/execute` (`/order` transactions) or through your own RPC (`/build` transactions)
  - When code reads swap results back over RPC, it passes `maxSupportedTransactionVersion: 1` so that v1 transactions can be read
- Implementing best practices for swap execution

### 5. Limit and Recurring Orders (Trigger Order API V2)

- Exploring limit orders and recurring strategies
- Setting up and deploying limit orders
- Configuring recurring order strategies as DCA orders (the separate Recurring API has been unmaintained since July 2026)
- Applying best practices for order management

### 6. Advanced Swap Parameterization (Swap API V2 `/order` and `/build`, CPI)

- Deep dive into `/order` and `/build` request parameters
- Configuring Swap API parameters for custom use cases
- Building transactions from swap instructions (`/build`, the Router path)
  - v0 transactions use address lookup tables to stay under 1232 bytes; v1 transactions (4096 bytes, up to 64 inline addresses) have no address lookup tables
- Interacting with Jupiter’s swap aggregator via on-chain programs

### 7. Monetizing Applications (Integrator Fees)

- Understanding Jupiter’s referral program
- Creating referral accounts and token accounts
- Adding fees to transactions across APIs
- Claiming earned fees

### 8. Open-Source Toolkits (Jupiter Plugin & Jupiter Wallet Kit)

- Exploring Jupiter Plugin (formerly Terminal) and Jupiter Wallet Kit (formerly Unified Wallet Kit)
- Integrating the Plugin into applications with minimal code
- Implementing the Wallet Kit, which is built on the legacy wallet-adapter stack, for seamless wallet connectivity

## Target Audience

This course is designed for intermediate web developers and hackathon builders eager to integrate real token swaps, custom orders, or monetized trade flows into Solana applications. It’s ideal for developers with JavaScript/TypeScript experience looking to leverage Jupiter’s liquidity aggregation with minimal backend effort. The hands-on approach ensures practical skills for building DeFi solutions on Solana.

- **Level:** Intermediate (in web development), Beginner to Intermediate (in blockchain)
- **Focus:** Practical DeFi integration, Jupiter APIs, and production-ready patterns

## Assignments

### Foundation Assignments

1. **Environment Setup:** Configure a Solana and Jupiter development environment
2. **Swap API V2 Swap:** Perform a token swap using Swap API V2 (`/order` and `/execute`)
3. **Token Explorer:** Build a token search and balance viewer

### Interaction Assignments

1. **Swap Quote Builder:** Create a tool to fetch and display swap quotes
2. **Transaction Flow:** Implement a signed transaction flow with RPC
3. **Token Price Tracker:** Build a real-time token price viewer

### Advanced Assignments

1. **Limit Order Setup:** Deploy a limit order using the Trigger Order API V2
2. **Recurring Strategy:** Implement a recurring order strategy
3. **Referral Fee Integration:** Add and claim integrator fees in a transaction

### Major Project

1. **Final Project:** Build a clone of jup.ag, integrating Swap API V2, Trigger Order API V2, and open-source toolkits for token swaps, order management, and monetization

## Resources

### Core Documentation
- [Jupiter Developer Docs](https://developers.jup.ag/docs/get-started) - Comprehensive API reference
- [Solana RPC API Documentation](https://solana.com/developers/docs/rpc/http) - For transaction and account queries
- [Jupiter Plugin](https://github.com/jup-ag/plugin) - Open-source swap interface toolkit (formerly Jupiter Terminal)
- [Jupiter Wallet Kit](https://developers.jup.ag/docs/tool-kits/wallet-kit) - Wallet integration toolkit (formerly Unified Wallet Kit)