# Week 1: Introduction to SPL Token Standards

## Learning Objectives

- Understand the evolution from SPL Token to Token-2022
- Compare capabilities of both token programs
- Identify use cases for Token-2022 extensions
- Set up development environment for token development

## Topics Covered

- History and limitations of the original SPL Token program
- The SPL Token program today (as of December 2026): since epoch 971 (May 2026) the program at `TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA` runs p-token, a compute-optimized reimplementation with the same instructions and account layouts (a transfer costs about 76 compute units instead of about 4,645)
- p-token adds `batch`, `withdraw_excess_lamports` and `unwrap_lamports`; it no longer logs instruction names, so do not parse logs for "Instruction: Transfer"
- Token-2022 as a superset of SPL Token functionality
- Overview of the available extensions (mint-level and token-account-level)
- `PermissionedBurn`, added to Token-2022 in program v11.0.0 (2026): burning requires approval from an authority; see the [Token-2022 extension guide](https://www.solana-program.com/docs/token-2022/extensions)
- Backward compatibility and instruction layout preservation
- Program addresses: Token vs Token-2022
- Ecosystem adoption and wallet support

## Hands-on Exercises

1. **Token Program Explorer**: Use Solana Explorer to examine existing SPL tokens and Token-2022 tokens
2. **CLI Exploration**: Use spl-token CLI to query both token types
3. **Extension Discovery**: Identify real-world tokens using extensions (USDP, etc.)

## Reading Assignment

- [SPL Token-2022 Documentation](https://www.solana-program.com/docs/token-2022) - Overview section
- [What are Token Extensions?](https://www.helius.dev/blog/what-is-token-2022)
- [Neodyme Security Article](https://neodyme.io/en/blog/token-2022/) - Introduction only

## Homework

- Research and document 3 real-world use cases where Token-2022 extensions would be beneficial over regular SPL tokens
- Install and configure development tools:
  - Solana CLI (latest version)
  - spl-token CLI
  - Anchor framework
  - VS Code with Rust analyzer
- Create a comparison table of SPL Token vs Token-2022 features
- Run through the SPL Token basics tutorial using regular token program as preparation
