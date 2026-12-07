# Week 13: Blockchain Integration (Optional)

## Learning Objectives

- Understand blockchain RPC concepts
- Integrate Solana SDK basics
- Query blockchain data
- Extend project with blockchain features

## Topics Covered

- Blockchain RPC endpoints
- Public key cryptography basics
- Solana SDK introduction
- Account queries
- Transaction parsing
  - Transactions come in legacy, v0 and v1 formats (v1 has been live on mainnet since September 15, 2026). Code that reads transactions or blocks over RPC must pass `maxSupportedTransactionVersion: 1` (Rust: `max_supported_transaction_version: Some(1)`).
  - Readers that do not opt in fail on v1 transactions: `getTransaction` returns error `-32015`, and a single v1 transaction makes a whole `getBlock` call fail. The `solana-*` Rust crates handle v1 from version 4.2.x.

## Hands-on Exercises

1. **RPC Explorer**: Query blockchain data
2. **Account Inspector**: Fetch account details
3. **Project Extension**: Add blockchain to server

## Reading Assignment

- [Solana documentation basics](https://solana.com/developers/docs/quickstart)
- [Solana RPC API reference](https://solana.com/developers/docs/rpc/http)

## Homework

- Integrate blockchain queries into project (2-3 RPC endpoints)
- Complete [Solana Playground](https://beta.solpg.io) tutorials:
  - "Hello World" program
  - "Basic Account Management"
- Review [Solana Program Examples](https://github.com/solana-foundation/program-examples):
  - basics/hello-solana
  - basics/account-data
