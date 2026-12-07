# Week 1: Anchor Framework Introduction and Workspace Setup

## Learning Objectives

- Understand the role of Anchor in Solana program development
- Set up a complete Anchor development environment
- Create and structure an Anchor workspace
- Write your first Anchor program (counter example)
- Understand Anchor's IDL generation and type safety benefits

## Topics Covered

- Anchor framework overview and advantages over native Solana programs
- Development environment setup (Rust, Solana CLI, Anchor CLI)
- Workspace structure and configuration files
- Program modules and organization patterns
- IDL (Interface Definition Language) generation
- Basic Anchor program anatomy: `lib.rs`, `Cargo.toml`, `Anchor.toml`
- Introduction to Anchor macros: `#[program]`, `#[derive(Accounts)]`, `#[account]`

## Hands-on Exercises

1. **Environment Setup**: Install and configure Rust, Solana CLI, and Anchor CLI
2. **First Anchor Project**: Initialize workspace with `anchor init` command
3. **Counter Program**: Build a simple counter program with increment/decrement functionality
4. **IDL Exploration**: Examine generated IDL and understand its structure
5. **Testing Setup**: Run basic tests using Anchor's testing framework

## Reading Assignment

- [Anchor Installation Guide](https://www.anchor-lang.com/docs/installation#:~:text=agave%2Dinstall%20update-,Install%20Anchor%20CLI,-Anchor%20is%20a)
- [Solana Developer Documentation - Introduction](https://solana.com/developers/docs)
- [An Introduction to Anchor: A Beginner’s Guide to Building Solana Programs](https://www.helius.dev/blog/an-introduction-to-anchor-a-beginners-guide-to-building-solana-programs)

## Homework

- Complete environment setup and verify all tools are working correctly
- Build and deploy the counter program to localnet
- Explore the Solana Playground and run through basic examples
- Create a simple "Hello World" program that stores and retrieves a greeting message to your name
- Document common setup issues encountered and their solutions
- Read through the official Anchor examples repository to familiarize yourself with project structure

## Anchor v2 Preview: Where v2 Stands

Anchor v2 is a release candidate (2.0.0-rc.4 as of December 2026) and is not audited; this course targets Anchor 1.2.x.

- `anchor-lang` is rewritten on pinocchio, and accounts with fixed-size data are zero-copy by default.
- Account structs and wrappers no longer carry the `<'info>` lifetime.
- The v2 docs publish benchmark numbers that they call directional: their `helloworld` counter is a 10.5 KB binary that uses 1,436 compute units, reported as 11.9x smaller and 4.1x cheaper in compute units than the older Anchor implementation of the same program.
- Weeks 2 to 4 and 6 to 10 each end with a short Anchor v2 preview. The full picture is in the [Anchor v2 documentation](https://v2.anchor-lang.com/docs/v2/).

## Resources

- [Solana Playground](https://playground.solana.com) - Browser-based IDE for testing
- [Anchor Examples](https://github.com/solana-foundation/program-examples)
- [VS Code Anchor Extension](https://marketplace.visualstudio.com/items?itemName=Ayushh.vscode-anchor)
