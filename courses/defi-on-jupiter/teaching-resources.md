# DeFi on Jupiter: Teaching Resources

## Primary Learning Materials

**Jupiter Developer Documentation**

- https://developers.jup.ag/docs/get-started
- The authoritative source for Jupiter development. Covers the current APIs, including Swap V2, Trigger V2, Tokens V2, and Price V3. Essential for understanding DeFi integration on Solana.

**Swap API V2: Order and Execute**

- https://developers.jup.ag/docs/swap/order-and-execute
- Guide to the Meta-Aggregator path of Swap API V2 (`/order` and `/execute`), which superseded the Ultra API in March 2026. Covers the order, sign, and execute flow, error codes, the fee model, and referral setup. Ideal for teaching quick integration of swaps.

**Swap API V2: Build (Router Path)**

- https://developers.jup.ag/docs/swap/build
- Reference for the Router path of Swap API V2 (`/build`), which returns raw swap instructions for custom transactions and CPI and replaces the Metis `/quote` and `/swap-instructions` pair. Essential for teaching swap mechanics and fee integration.

**Trigger Order API V2 Documentation**

- https://developers.jup.ag/docs/trigger
- Guides for Trigger V2: vault-based limit orders (price, OCO, and OTOCO orders) and DCA orders, with wallet-signature authentication. Covers depositing, creating, editing, canceling, and retrieving orders. Perfect for teaching advanced order strategies in DeFi applications.

**DCA Orders (Trigger V2) Documentation**

- https://developers.jup.ag/docs/trigger/dca
- The current recurring-order flow: DCA orders in Trigger V2, which superseded the Recurring API (unmaintained since July 2026). Covers creating, canceling, and retrieving DCA orders. Key for teaching automated trading flows.

**Tokens API V2 Documentation**

- https://developers.jup.ag/docs/tokens
- Covers token search, verification, Organic Score, and the `audit` flags (mint and freeze authority). Tokens API V1 has been retired. Essential for teaching SPL token management and verification.

**Price API V3 Documentation**

- https://developers.jup.ag/docs/price
- Covers `GET /price/v3` (up to 50 mints per call), its heuristics-based pricing, and its limits. Price API V2 has been retired. Critical for teaching price tracking and limitations.

**Perps API Documentation**

- https://developers.jup.ag/docs/perps
- Work-in-progress guide for perpetual futures integration. Useful for advanced DeFi topics and future-proofing curriculum.

**Routing Integrations**

- https://developers.jup.ag/docs/swap
- Explains the two Swap API V2 paths and how Jupiter routes swaps: on-chain venues (Metis), JupiterZ market makers, Dflow, and OKX compete on every `/order` request, while `/build` uses Metis on-chain routing only. Key for teaching how Jupiter optimizes swap performance.

**API Reference**

- https://developers.jup.ag/docs/api-reference/swap/order
- Parameter-level API reference, starting with Swap API V2 `GET /order`. Perfect for quick reference during class exercises and project development.

## Example Projects and Code Repositories

**Jupiter DevRel GitHub Organization**

- https://github.com/Jupiter-DevRel
- Official repository with TypeScript, Python, and Rust examples for Jupiter APIs. Includes Python and Rust SDKs for streamlined integration.

**Referral Program**

- https://developers.jup.ag/docs/tool-kits/referral-program
- Complete reference for implementing integrator fees and referral accounts with Swap API V2. Ideal for teaching monetization strategies.

**Sweeper UI**

- https://github.com/Jupiter-DevRel/sweeper-ui
- Lightweight dApp demonstrating wallet token sweeping, filtering, and auto-swapping with the legacy Ultra API (superseded by Swap API V2). Perfect for classroom demos and student projects.

**Jupiverse Kit**

- https://github.com/dannxbt/jupiverse-kit
- Community-built React component library (not an official Jupiter product) for Jupiter Plugin and Wallet Kit. Simplifies building swap and wallet interfaces. Ideal for teaching React-based DeFi apps. Its dependencies still pin the deprecated `@jup-ag/terminal`, so check them before use.

**Jupiter Plugin (formerly Swap Terminal)**

- https://developers.jup.ag/docs/tool-kits/plugin
- Plug-and-play swap widget for quick integration, added with a script tag or the `@jup-ag/plugin` npm package. Includes code examples for embedding in web apps. Great for teaching rapid prototyping.

**Jupiter Wallet Kit (formerly Unified Wallet Kit)**

- https://developers.jup.ag/docs/tool-kits/wallet-kit
- Wallet adapter for seamless wallet integration, built on the legacy wallet-adapter stack. Supports Phantom, Solflare, and Backpack. Essential for teaching wallet connectivity.

## Best Practices and examples

**API Setup Guide**

- https://developers.jup.ag/docs/portal/setup
- Instructions for configuring Jupiter APIs securely. Covers authentication and environment setup: keyless requests to `api.jup.ag` work at a low rate limit, and API keys come from the Developer Platform portal. Critical for teaching secure API usage.

**API Responses**

- https://developers.jup.ag/docs/portal/responses
- Details on handling API responses. Includes error handling strategies. Essential for robust application development.

**API Rate Limits**

- https://developers.jup.ag/docs/portal/rate-limits
- Guidelines for managing rate limits. Lists the limits for keyless access and each plan, plus a separate bucket for `/swap/v2/execute`; higher limits need an API key from the Developer Platform portal. Key for production-ready apps.

## Advanced Topics and Patterns

**Transaction Optimization**

- Priority fees for faster swaps
- Transaction versions (as of December 2026, v0 is the default and v1 is opt-in): on v1 the priority fee is a total in lamports set in the message, and ComputeBudget instructions are ignored (https://developers.jup.ag/docs/swap/advanced/transaction-versions)
- Retry strategies for failed API calls
- Handling slippage and confirmation delays
- RPC endpoint selection for reliability

## Community and Support Resources

**Jupiter Discord**

- https://discord.gg/jup
- Active community for Jupiter developers. Dedicated channels for API support. Ideal for real-time student assistance.

**Telegram Dev Updates**

- https://t.me/jup_dev
- Official channel for Jupiter developer updates. Provides latest API changes and tips. Useful for keeping curriculum current.

**DevRel X Account**

- https://x.com/JupDevRel
- Follow for real-time updates, tutorials, and community projects. Great for student engagement and inspiration.