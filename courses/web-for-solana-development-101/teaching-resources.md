# Web for Solana Development 101: Teaching Resources

> **Stack note:** This course uses `@solana/kit` with kit plugin clients (`createClient().use(...)`). Framework-kit (`@solana/client` + `@solana/react-hooks`) is **deprecated** and has been removed from all course materials — update any legacy facilitator slides or examples accordingly. As of December 2026, new code sends transaction v1 (set `transactionConfig: { version: 1 }` on the `@solana/kit-plugin-rpc` client) and reads transactions with `maxSupportedTransactionVersion: 1`.

## Primary Learning Materials

- **[Official Solana Documentation](https://solana.com/developers/docs)**  
  The authoritative source for Solana development. Essential for understanding core concepts, account model, and transaction structure. Continuously updated with new features.

- **[Solana Dev Skill — solana-foundation/solana-dev-skill](https://github.com/solana-foundation/solana-dev-skill/tree/main/skills/solana-dev)**
  Modern Solana client patterns with `@solana/kit` and `@solana/kit-plugin-*` packages. Plugin composition via `createClient().use(...)` with conventions for dApp development.

- **[@solana/kit Documentation](https://solana.com/developers/docs/clients/official/javascript)**
  The modern Solana SDK (v8.x) with Kit-native types, transaction message APIs, plugin client architecture, and functional composition patterns.

- **[Solana Cookbook](https://solana.com/developers/cookbook)**  
  Copy-paste solutions for common Solana development patterns. Perfect for quick reference during class exercises. Prefer the modern `@solana/kit` recipes.

- **[Anchor Documentation](https://www.anchor-lang.com/docs)**  
  Complete guide to the Anchor framework. Critical for understanding IDL generation and client-side interactions. Updated with each Anchor release.

## Video Tutorials and Courses

- **[freeCodeCamp Solana Curriculum (archived, web3.js 1.x era)](https://github.com/freeCodeCamp/solana-curriculum)**  
  [Mirror on freeCodeCamp](https://www.freecodecamp.org/news/solana-curriculum/)  
  Comprehensive curriculum with 10 core projects and 5 integrated projects. Self-paced with interactive exercises.

- **[60 Days of Solana by RareSkills](https://www.rareskills.io/solana-tutorial)**  
  Daily bite-sized tutorials covering all aspects of Solana development, including web-frontend lessons.

- **[Solana Blockchain Developer Bootcamp (Udemy)](https://www.udemy.com/course/solana-developer/)**  
  64.5 hours of video (Rust + JavaScript). Includes downloadable resources.

## Example Projects and Code Repositories

- **[Solana Program Examples](https://github.com/solana-foundation/program-examples)**  
  [Docs mirror](https://solana.com/developers/docs/programs/examples)  
  Official examples with web-client implementations, maintained by Solana Foundation.

- **[dApp Scaffold (archived, legacy)](https://github.com/solana-labs/dapp-scaffold)**  
  Legacy scaffolding for Solana dApps. Reference only — new projects should use `create-solana-dapp`.

- **[Next.js Solana Starter Kit (legacy)](https://github.com/aeminium-labs/nextjs-solana-starter-kit)**  
  Full-stack template with TypeScript and UI components. Legacy: built on Wallet Adapter and `@solana/web3.js` 1.x (last updated January 2023). Reference only — new projects should use `create-solana-dapp`.

- **[Wallet Adapter + Shadcn Components (legacy)](https://github.com/luigiremor/solana-wallet-adapter-base-ui-shadcn)**  
  UI components using shadcn/ui for wallet-connection interfaces. Wallet Adapter is legacy — new apps should use Wallet Standard discovery via `@solana/kit-plugin-wallet`.

## Security and Best Practices

- **[Neodyme Solana Security Course](https://neodyme.io/en/)**  
  Comprehensive security training for Solana developers.

- **[Solana Security Audits](https://github.com/anza-xyz/security-audits)**  
  Collection of professional audit reports and guidelines.

- **Web3 Security Considerations**  
  Covered in Solana documentation — input validation, wallet-interaction hardening, rate-limiting patterns.

## Testing Frameworks and Tools

- **[Solana Playground](https://playground.solana.com)**  
  Browser-based IDE with pre-loaded templates for quick prototyping.

- **[Anchor Test Framework](https://www.anchor-lang.com/docs/testing)**  
  Built into Anchor CLI — supports frontend testing with simulated blockchain.

## Development Environment Setup

- **[Solana CLI Installation](https://solana.com/developers/docs/intro/installation/dependencies)**  
  Essential command-line tools for wallet management and program deployment.

- **[Node.js and Package Managers](https://nodejs.org/en/learn/getting-started/an-introduction-to-the-npm-package-manager)**  
  Node 20.18+ recommended; use **npm** or **yarn**. TypeScript config templates included.

## Advanced Topics and Patterns

- **[Migrating to Kit](https://solana.com/developers/docs/frontend/web3-compat)**
  How `@solana/web3.js` and wallet-adapter concepts map onto `@solana/kit`. The interim `@solana/web3-compat` package is superseded; where a library still expects web3.js types, `@solana/web3.js` v3 (built on Kit internals) is the bridge.

- **[Codama IDL Code Generation](https://github.com/codama-idl/codama)**
  Generate Kit-native TypeScript clients from program IDLs. The modern approach to type-safe program interactions.

- **[LiteSVM Testing Framework](https://github.com/LiteSVM/litesvm)**
  Fast, lightweight in-process Solana VM for unit testing. Supports Rust, TypeScript, and Python.

- **[Wallet Integration Patterns (blog, legacy wallet-adapter)](https://blog.anishde.dev/creating-a-custom-solana-connect-wallet-ui-with-react-and-chakra-ui)**  
  Custom wallet UIs, multi-wallet strategies, and state-management best practices.

- **[Transaction Optimization](https://www.helius.dev/docs/sending-transactions/optimizing-transactions)**  
  Priority fees, compute-budget tuning, retry logic, and confirmation patterns. ComputeBudget-instruction tuning applies to legacy and v0 transactions; on transaction v1 set `priorityFeeLamports` in `transactionConfig` (a total in lamports) instead.

- **[Transaction v1: Larger Transactions](https://solana.com/upgrades/larger-transaction-sizes)**
  Official upgrade page for the 4096-byte transaction format, with the priority fee and resource limits in the message. [Runnable examples](https://github.com/solana-foundation/upgrades-examples/tree/main/transaction-v1) in TypeScript, Rust, Python and Go.

- **[Solana Upgrades](https://solana.com/upgrades)**
  Official pages for protocol upgrades such as Alpenglow consensus, 200 ms slots, and reduced rent.

- **[Migrating from Anchor v1 to v2](https://v2.anchor-lang.com/docs/v2/get-started/migrating-from-v1/)**
  Anchor v2 is a release candidate (2.0.0-rc.4 as of December 2026); this course targets Anchor 1.2.x. Read the guide to see what changes.

## Community and Support Resources

- **[Solana Tech Discord](https://discord.gg/solana)**
- **[Solana Stack Exchange](https://solana.stackexchange.com/)**
- **[Superteam DAO](https://superteam.fun/)** — bounties, regional chapters
- **GitHub Discussions** — active on major Solana repos

## Assessment and Project Resources

- **[Solana Breakpoint Projects](https://solana.com/breakpoint)**
- **Project Assessment Rubric Template**
  - Technical Implementation 40 %
  - User Experience 25 %
  - Code Quality 20 %
  - Documentation 15 %

## Specialized Topics for Capstone Projects

### **Note-Taking dApp Architecture**

- PDA design for user notes
- CRUD operations with Anchor
- Rich-text editor integration
- Encryption for private notes

### **DeFi Frontend Patterns**

- Token-swap interfaces
- Liquidity-pool visualizations
- Yield-farming dashboards
- Portfolio tracking

### **NFT Gallery Implementation**

- Metaplex integration
- Collection display logic
- Marketplace functionality
- Metadata handling

## Career and Industry Resources

- **[Solana Jobs Board](https://jobs.solana.com/)**
- **[Colosseum Accelerator](https://colosseum.com/)**
- **[Solana Hacker Houses](https://luma.com/solanahackerhouse)**  
  Official calendar of in-person Hacker House and community build events worldwide.

## Documentation and Reference Tools

- **[@solana/wallet-adapter Docs (legacy)](https://github.com/anza-xyz/wallet-adapter)**
  Legacy wallet adapter framework. Reference only — Wallet Standard discovery via `@solana/kit-plugin-wallet` covers modern wallets.
- **[Anchor 1.x TypeScript Client (`@anchor-lang/core`)](https://www.anchor-lang.com/docs/clients/typescript)**
- **[Solana Web3.js Documentation (legacy)](https://github.com/solana-foundation/solana-web3.js)**
  Reference for the classic `@solana/web3.js` API. Version 3 (the npm default since October 2026) is rebuilt on Kit internals and is the migration target for web3.js 1.x codebases; new code should use `@solana/kit` with kit plugins.

## Deployment and Production Resources

- **[Vercel Deployment Guide — Optimized for Next.js Solana Apps](https://vercel.com/guides/deploying-nextjs-with-vercel)**  
  Covers environment variable setup, RPC endpoint management, and best practices for staging & production.

- **[QuickNode RPC Services](https://www.quicknode.com/chains/sol)** — reliable RPC infra (free tier available).

- **[Helius RPC & APIs](https://www.helius.dev/)** — enhanced APIs, webhooks, DAS for compressed NFTs.

---

## Wallet-Specific Documentation

- **[Phantom Wallet Docs](https://docs.phantom.com/introduction)** — most-used Solana wallet; full developer guide.
- **[Solflare Wallet Docs](https://docs.solflare.com/)** — multi-platform wallet with hardware-wallet support.
- **[Backpack Wallet](https://docs.backpack.app/)** — xNFT support and built-in debugging tools.

---

## Additional Teaching Resources

- **University Partnership Programs** — Solana Foundation education grants, guest lecturers, hackathon sponsorships.
- **[Assessment Templates – Rubric Design](https://www.buffalo.edu/catt/teach/develop/design/designing-assessments/rubrics.html)**
- **Industry Guest Speakers** — DevRel engineers, dApp founders, security researchers, infra providers.

---

_Last updated: December 2026_

_Compiled for university-level Web for Solana Development courses_
