# Anchor and Solana Programs: Teaching Resources

## Primary Learning Materials

### [**Official Anchor Documentation**](https://www.anchor-lang.com/)

The authoritative source for Anchor framework documentation. Essential for understanding current syntax, features, and best practices. Updated regularly with new releases.

### [**Anchor v2 Documentation (release candidate)**](https://v2.anchor-lang.com/docs/v2/)

Documentation for Anchor v2, a release candidate (2.0.0-rc.4 as of December 2026) that is not audited; this course targets Anchor 1.2.x. Includes the [migration guide from v1](https://v2.anchor-lang.com/docs/v2/get-started/migrating-from-v1/).

### [**Anchor Book (Comprehensive Guide)**](https://github.com/coral-xyz/anchor-book)

In-depth explanations of Anchor concepts with progressive examples. Excellent for structured learning paths and understanding the "why" behind framework design decisions. The repository was last updated in December 2024, so its code predates Anchor 1.0.

### [**Solana Playground (Browser IDE)**](https://playground.solana.com/)

No-installation development environment perfect for quick demonstrations and student exercises. Includes pre-built examples. As of November 2026 it builds programs with Anchor 1.1.2 (this course uses 1.2.2) and does not return an IDL after a build.

### [**Solana Developer Documentation**](https://solana.com/developers/docs)

Foundation knowledge for understanding Solana's architecture. Critical for explaining how Anchor abstracts underlying Solana concepts.

## Video Tutorials and Courses

### [**Solana Foundation Official Course - Intro to Anchor (archived)**](https://github.com/solana-foundation/developer-content/blob/main/content/courses/onchain-development/intro-to-anchor.md)

Structured curriculum with hands-on exercises. Includes starter code and progressive difficulty. The course files are kept in a GitHub repository that is archived (last updated January 2025), so its code predates Anchor 1.0.

### [**Helius Beginner's Guide to Anchor**](https://www.helius.dev/blog/an-introduction-to-anchor-a-beginners-guide-to-building-solana-programs)

Comprehensive written guide with code examples. Explains concepts from first principles, making it ideal for students new to blockchain development.

### [**QuickNode Anchor Tutorial Series**](https://www.quicknode.com/guides/solana-development/anchor/how-to-write-your-first-anchor-program-in-solana-part-1)

Multi-part series covering basic to advanced topics. Includes practical examples and common pitfall warnings.

## Example Projects and Code Repositories

### [**Solana Program Examples (Official)**](https://github.com/solana-foundation/program-examples)

Comprehensive collection of example programs organized by topic. Each example includes tests and documentation. Perfect for demonstrating specific concepts.

### [**NFT Implementation Examples**](https://github.com/687c/solana-nft-anchor)

Complete NFT minting implementation using Anchor. Demonstrates Metaplex integration and Token-2022 features.

### [**Zero-Copy Advanced Examples**](https://github.com/solana-developers/anchor-zero-copy-example)

Performance optimization patterns for large data structures. Essential for teaching efficient program design.

## Security and Best Practices

### [**Sealevel Attacks Repository**](https://github.com/coral-xyz/sealevel-attacks)

Collection of common vulnerabilities and their fixes. Each attack includes explanation, vulnerable code, and secure implementation.

### [**Solana Smart Contract Security Best Practices**](https://github.com/slowmist/solana-smart-contract-security-best-practices)

Comprehensive security checklist with code examples. Organized by vulnerability type with mitigation strategies.

### [**Helius Security Guide**](https://www.helius.dev/blog/a-hitchhikers-guide-to-solana-program-security)

Narrative guide to Solana security concepts. Explains security from attacker's perspective, making threats concrete.

### [**Sec3 Audit Guidelines**](https://www.sec3.dev/blog/how-to-audit-solana-smart-contracts-part-4-the-anchor-framework)

Professional audit methodology adapted for educational use. Teaches systematic approach to finding vulnerabilities.

## Testing Frameworks and Tools

### [**LiteSVM**](https://www.anchor-lang.com/docs/testing/litesvm)

litesvm is a fast and lightweight library for testing Solana programs. It works by creating an in-process Solana VM optimized for program developers. This makes it much faster to run and compile than alternatives like solana-program-test and solana-test-validator. litesvm is available in Rust, TS/JS and Python (as part of the solders library). The current Anchor stack uses LiteSVM or Mollusk for unit tests and Surfpool, the local network that `anchor test` starts by default in Anchor 1.x, for integration tests.

## Development Environment Setup

### [**Official Installation Guide**](https://www.anchor-lang.com/docs/installation)

Comprehensive setup instructions for all platforms. Includes troubleshooting section for common issues.

### [**Solana CLI Installation**](https://solana.com/developers/docs/intro/installation/dependencies)

Prerequisite tooling setup. Covers Windows (WSL), macOS, and Linux with platform-specific considerations.

### [**VS Code Extension for Anchor**](https://marketplace.visualstudio.com/items?itemName=Ayushh.vscode-anchor)

IDE integration for syntax highlighting and snippets. Improves developer experience significantly.

## Advanced Topics and Patterns

### [**RareSkills Anchor Account Types Deep Dive**](https://www.rareskills.io/post/anchor-account-types)

Detailed explanation of `#[derive(Accounts)]` patterns. Clarifies when to use different account types with examples.

### [**Account Constraints Guide**](https://www.quicknode.com/guides/solana-development/anchor/how-to-use-constraints-in-anchor)

Complete reference for Anchor constraints. Each constraint explained with use cases and security implications.

### [**Cross-Program Invocation Patterns**](https://solana.com/developers/docs/core/cpi)

A Cross Program Invocation (CPI) refers to when one program invokes the instructions of another program. This allows for the composability of Solana programs.

## Community and Support Resources

### [**Anchor Discord Server**](https://discord.com/invite/NHHGSXAnXk)

Official community server. Active help channels and direct access to framework maintainers.

### [**Solana Tech Discord**](https://discord.com/invite/solana)

145,000+ member community. Dedicated Anchor channels with quick response times for student questions.

### [**Stack Overflow Anchor Tag**](https://stackoverflow.com/questions/tagged/anchor-solana)

Growing collection of Q&A. Good for finding solutions to common problems students encounter.

### [**Reddit r/solana**](https://reddit.com/r/solana)

344,000+ subscribers. Mix of technical discussions and ecosystem news. Good for keeping curriculum current.

## Assessment and Project Resources

### [**60 Days of Solana Curriculum**](https://www.rareskills.io/solana-tutorial) 

Structured learning path with assessments. Designed for experienced developers transitioning to Solana.

### [**FreeCodeCamp Solana Curriculum**](https://www.freecodecamp.org/news/solana-curriculum/)

Project-based learning approach. Includes grading rubrics and assessment strategies.

### [**RiseIn Solana Bootcamp Materials**](https://www.risein.com/bootcamps/solana-bootcamp)

Free bootcamp sponsored by Solana Foundation. Includes lesson plans and project specifications.

## Specialized Topics for Capstone Project

### [**Token-2022 Implementation Guide**](https://www.solana-program.com/docs/token-2022)

Advanced token features for NFT ticketing. Covers metadata extensions and transfer hooks.

### [**SPL Governance Framework**](https://github.com/solana-labs/solana-program-library/tree/master/governance)

DAO implementation patterns. Useful for advanced event management features.

### [**NFT Ticketing References**](https://www.seatlabnft.com/blog/how-verifying-nft-tickets-admitting-attendees-into-a-venue-works)

Real-world NFT ticketing implementation details. Covers QR code validation and fraud prevention.

### [**Dynamic QR Code Patterns**](https://belong.net/blog/qr-code-integration-nft-ticketing)

Security patterns for ticket validation. Explains rotating codes and offline verification.

## Career and Industry Resources

### [**Solana Jobs Board**](https://web3.career/solana-jobs)

Current job listings requiring Anchor skills. Useful for showing career relevance and salary ranges.

### [**Developer Ecosystem Report**](https://unchainedcrypto.com/a-big-2024-crypto-trend-solana-attracts-more-new-developers-than-ethereum/)

Industry statistics showing Solana growth. Helps motivate students with market opportunity data.

### [**Solana Hackathon Platform (Colosseum)**](https://colosseum.com/)

Regular hackathons with significant prizes. Great for student project competitions and real-world experience.

## Documentation and Reference Tools

### [**Anchor API Documentation**](https://docs.rs/anchor-lang/latest/anchor_lang/)

Rust API reference. Essential for understanding framework internals and advanced usage.

### [**TypeScript Client Documentation**](https://www.anchor-lang.com/docs/clients/typescript)

JavaScript/TypeScript library reference. Critical for frontend integration lessons.

### [**Solana Cookbook**](https://solana.com/developers/cookbook)

Quick reference for common patterns. Excellent cheat sheet for students during projects.

## Deployment and Production Resources

### [**Anchor CLI Reference**](https://www.anchor-lang.com/docs/cli)

Complete command reference with examples. Covers deployment, testing, and program management.

### [**Mainnet Deployment Guide**](https://solana.com/developers/docs/programs/deploying)

Production deployment best practices. Includes cost considerations and upgrade patterns.

## Performance and Optimization

### [**Compute Optimization Guide**](https://github.com/solana-developers/cu_optimizations)

Techniques for efficient programs. Includes profiling tools and common optimizations. The examples use Anchor 0.30.1.

### [**Transaction Size Limits**](https://www.rareskills.io/post/solana-multiple-transactions)

Understanding and working with Solana's constraints. Essential for complex program design. The article describes the 1232-byte limit of legacy and v0 transactions; transaction v1, live on mainnet since September 15, 2026, raises it to 4096 bytes.

## Supplementary Learning Platforms

### [**Solana U (University Program)**](https://solana.com/news/introducing-solana-u-a-new-program-for-student-builders)

Resources for academic institutions. Includes curriculum support and guest speaker programs.

### [**101 Blockchains Anchor Tutorial**](https://101blockchains.com/solana-anchor/)

Alternative perspective on Anchor concepts. Good for students who need different explanations.

### [**Alchemy's Anchor Overview**](https://www.alchemy.com/overviews/solana-anchor)

High-level framework introduction. Useful for course introduction materials.

## Teaching Tools and Utilities

### [**Solana Explorer**](https://explorer.solana.com/)

Essential for demonstrating transactions and account states. Supports all networks including localnet.

### [**Anchor IDL Viewer**](https://anchor.so/)

Visual IDL explorer for any Anchor program. Helps students understand program interfaces.

### **Compute Unit Calculator**

- Built into Solana Explorer transaction details
- Shows exact compute usage for optimization lessons. Critical for performance tuning exercises.

---

_Last updated: December 2026_
_Compiled for university-level Anchor and Solana Programs_
