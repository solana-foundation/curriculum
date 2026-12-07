# Week 5: Advanced Transaction Construction

## Overview

This week focuses on mastering Kit's approach to transaction construction. Topics include building complex transactions using transaction message APIs, handling priority fees, implementing retry mechanisms, and creating robust transaction confirmation flows.

## Learning Objectives

Learning outcomes for this week include:

1. Master Kit's transaction message API-based construction
2. Build multi-instruction transactions
3. Implement priority fees and compute budget optimization
4. Create robust retry and confirmation mechanisms
5. Handle partial signing and offline transactions

## Lessons

### Lesson 1: Transaction Construction with Kit APIs

**Topics Covered:**

- Understanding Kit's functional composition
- Transaction message creation and configuration
- Adding instructions with transaction message builders
- Transaction versioning: legacy and v0 (1232 bytes; v0 adds address lookup tables) and v1 (live on mainnet since 2026-09-15: 4096 bytes, no lookup tables, up to 64 inline addresses), the default for new code; a Kit plugin client builds v1 when its RPC plugin sets `transactionConfig: { version: 1 }` (omitting `version` gives v0)
- Lookup tables for v0 transactions
- Wallet fallback: before building v1 for a wallet to sign, check that `connected.supportedTransactionVersions` has `1`; otherwise build v0 (hardware wallets such as Ledger do not sign v1 as of December 2026)

**Lab Exercise: Transaction Builder with Kit APIs**

Create a transaction builder component that:

- Manages state for recipient, amount, and transaction status
- Uses the app client from Week 2 (`useClient<AppClient>()`), whose RPC plugin sets `transactionConfig: { version: 1 }`
- Implements transaction building function that:
  - Updates status through building phases
  - Fetches latest blockhash for transaction lifetime
  - Constructs transfer instruction with:
    - System program ID
    - Proper account keys (sender as signer/writable, recipient as writable)
    - Encoded data with transfer discriminator and amount in lamports
  - Uses Kit's transaction message APIs to:
    - Create a v1 transaction message (`createTransactionMessage({ version: 1 })`; set its resource limits before sending, as in Lesson 2)
    - Set fee payer signer
    - Set transaction lifetime with blockhash
    - Append transfer instruction
    - Support adding multiple instructions
  - Signs and sends transaction
  - Waits for confirmation at 'finalized' level
  - Handles errors appropriately
- Provides UI with:
  - Input fields for recipient and amount
  - Send button with status-based text
  - Disabled states during processing
  - Status indicator component

**Key Concepts:**

- Kit functional composition
- Transaction message structure
- Instruction format
- Signer management
- Version selection

### Lesson 2: Multi-Instruction Transactions and Compute Budget

**Topics Covered:**

- Building complex multi-instruction transactions
- Compute unit optimization
- Priority fees implementation
- Transaction size limits (1232 bytes for legacy and v0; 4096 bytes for v1, with up to 64 addresses and 64 instructions; sending or simulating a transaction over 1232 bytes needs `encoding: 'base64'`)
- Instruction ordering importance

**Lab Exercise: Complex Multi-Instruction Transactions**

Build a complex transaction builder that:

**Component Interface:**

- Accepts array of operations with type and data
- Supports transfer, tokenTransfer, and memo operations

**Transaction Building Logic:**

- Uses the app client from Week 2 (`useClient<AppClient>()`) and fetches latest blockhash
- Estimates compute units by simulation (`estimateResourceLimitsFactory`), using per-operation figures only as display hints
- Constructs compute budget instructions (the legacy/v0 form):
  - Sets compute unit limit (max 1.4M)
  - Sets priority fee in microlamports
  - On v1 these ComputeBudget instructions are ignored: the limits and the priority fee go in the message config instead (see the v1 form below)
- Maps operations to appropriate instructions
- Uses Kit transaction message APIs to build transaction:
  - Creates a v1 transaction message (`createTransactionMessage({ version: 1 })`), or a v0 message for the legacy/v0 form
  - Sets fee payer and lifetime
  - Adds compute budget instructions first (legacy/v0 form only; on v1 the limits and the fee go in the message config)
  - Appends operation instructions in order
- Simulates transaction before sending:
  - Checks for simulation errors
  - Logs compute units consumed
- Signs and sends final transaction

The v1 form of the budget (as of December 2026, `@solana/kit` 8.x):

```ts
const estimateAndSetLimits = estimateAndSetResourceLimitsFactory(
  estimateResourceLimitsFactory({ rpc })
);

// 1. v1 message: the priority fee is a total in lamports; limits start provisory
let message = pipe(
  createTransactionMessage({ version: 1 }),
  m => setTransactionMessageFeePayerSigner(signer, m),
  m => setTransactionMessageLifetimeUsingBlockhash(blockhash, m),
  m => appendTransactionMessageInstruction(instruction, m),
  m => setTransactionMessagePriorityFeeLamports(lamports(5_000n), m),
  m => fillTransactionMessageProvisoryResourceLimits(m),
);

// 2. One simulation measures the compute unit limit and the loaded-accounts data size
message = await estimateAndSetLimits(message);

// 3. Refresh the blockhash: the simulation took time
const { value: freshBlockhash } = await rpc.getLatestBlockhash().send();
message = setTransactionMessageLifetimeUsingBlockhash(freshBlockhash, message);
```

To set the two limits by hand instead, use `setTransactionMessageComputeUnitLimit` and `setTransactionMessageLoadedAccountsDataSizeLimit`; the unset v1 limits default to zero.

**UI Components:**

- Display operations with visual indicators
- Show compute unit estimates per operation
- Calculate total estimated compute units
- Display the priority fee: a total in lamports on v1; on the v0 fallback, micro-lamports per compute unit times the compute unit limit, divided by 1,000,000 and rounded up
- Execute button to trigger transaction
- Proper styling with cards and sections

**Key Concepts:**

- Compute budget management
- Priority fee strategies
- Instruction ordering
- Transaction simulation
- Error handling

### Lesson 3: Transaction Confirmation and Retry Strategies

**Topics Covered:**

- Confirmation strategies and commitment levels
- Implementing retry logic
- Handling dropped transactions
- WebSocket vs polling confirmation
- Transaction expiration handling (a blockhash lives 150 blocks, about 30 seconds at 200 ms slots as of December 2026, and about 60 seconds at the earlier 400 ms slots; on the manual path refresh it after any simulation)

**Lab Exercise: Transaction Confirmation and Retry System**

**TransactionConfirmer Class Implementation:**

- Create a class that accepts a Solana client from `createClient()`
- Implement confirmWithRetry method that:

  - Accepts signature and confirmation options
  - Uses configurable parameters (commitment, retries, delay, timeout)
  - Tracks elapsed time and attempt count
  - Implements retry loop with:
    - Timeout checking
    - Transaction confirmation attempts
    - Error result handling
    - Transaction details fetching (`getTransaction` with `maxSupportedTransactionVersion: 1`)
    - Delay between retries
    - Proper error logging
  - Returns confirmation status with slot and error info

- Implement confirmWithWebSocket method that:
  - Returns a Promise for async handling
  - Sets up timeout for WebSocket connection
  - Subscribes to signature notifications
  - Handles notification callbacks:
    - Clears timeout on response
    - Unsubscribes from notifications
    - Resolves with confirmation status
  - Manages error scenarios
  - Cleans up resources properly

**TransactionSender Component:**

- Manages transaction status states
- Implements sendAndConfirm function that:
  - Updates status through phases
  - Sends transaction and captures signature
  - Creates confirmer instance
  - Uses retry confirmation with custom options
  - Updates UI based on results
  - Handles errors gracefully
- Provides UI with:
  - Send & Confirm button
  - Disabled state during processing
  - Status display component integration

**Key Concepts:**

- Confirmation strategies
- Retry patterns
- Timeout handling
- WebSocket vs HTTP polling
- Error recovery

## Practical Assignment

### Build a Transaction Management System

Create a comprehensive transaction management interface that includes:

1. **Transaction Builder**

   - Visual instruction builder
   - Drag-and-drop instruction ordering
   - Compute unit estimation
   - Priority fee calculator

2. **Batch Transaction Tool**

   - Execute multiple operations in one transaction
   - Optimize instruction ordering
   - Handle size limits gracefully
   - Progress tracking

3. **Smart Confirmation System**

   - Adaptive retry logic
   - Multiple confirmation strategies
   - Transaction status tracking
   - Error recovery options

4. **Transaction Templates**
   - Save common transaction patterns
   - Quick-send templates
   - Parameter substitution
   - Share templates

**Requirements:**

- Use Kit's transaction message APIs throughout
- Implement comprehensive error handling
- Add transaction simulation before sending
- Include detailed logging
- Support offline transaction creation

**Evaluation Criteria:**

- Code architecture and reusability
- Error handling robustness
- User experience quality
- Performance optimization
- Testing coverage

## Additional Resources

### Required Reading

- [Solana Dev Skill — solana-foundation/solana-dev-skill](https://github.com/solana-foundation/solana-dev-skill/tree/main/skills/solana-dev)
- [@solana/kit Transaction Documentation](https://solana.com/developers/docs/clients/official/javascript)
- [Transaction Confirmation Best Practices](https://solana.com/developers/cookbook/transactions/confirmation)
- [Compute Budget Documentation](https://solana.com/developers/docs/core/fees/compute-budget)

### Supplementary Materials

- [Priority Fees Explained](https://www.helius.dev/docs/sending-transactions/optimizing-transactions)
- [Versioned Transactions Guide](https://solana.com/developers/cookbook/transactions/versions)

### Practice Exercises

1. Build a transaction fee estimator
2. Create a transaction debugger
3. Implement transaction batching
4. Add transaction scheduling

## Common Issues and Solutions

### Issue: Transaction too large

**Solution:**

- Use a v1 transaction (4096-byte limit; address lookup tables are not available on v1); on the v0 fallback for wallets without v1 support, create and use address lookup tables
- On the v0 fallback, reduce account references by using lookup tables
- Split large transactions into multiple smaller ones
- Consider instruction data optimization

### Issue: Compute units exceeded

**Solution:**

- Analyze compute unit usage per instruction
- Split instructions into chunks under compute limit
- Optimize instruction order for efficiency
- Consider using separate transactions
- Set appropriate compute unit limits

### Issue: v1 transaction fails with `MaxLoadedAccountsDataSizeExceeded`

**Solution:**

- Unset v1 limits default to zero, so set both the compute unit limit and the loaded-accounts data size limit
- On a plugin client, leave `estimateResourceLimits` at its default (`true`); on the manual path, estimate with `estimateAndSetResourceLimitsFactory`
- The estimate has no margin, so add headroom and round the data size up to the next 32 KiB page

### Issue: Transaction dropped

**Solution:**

- Fetch fresh blockhash for retry attempts
- Rebuild transaction with new blockhash
- Implement exponential backoff for retries
- Monitor transaction expiration
- Use durable nonces for critical transactions (they still work, but are being deprecated as of December 2026, so do not treat them as the long-term answer)

## Week 5 Quiz Questions

1. How do Kit's transaction message APIs improve transaction building?
2. When should you use v1, v0 and legacy transactions?
3. What factors determine optimal priority fees?
4. How do different confirmation strategies compare?
5. What are the benefits of transaction simulation?

## Hands-On Challenge

### Transaction Optimization Challenge

Build a tool that:

- Analyzes transaction compute usage
- Suggests optimization strategies
- Implements automatic batching
- Provides cost estimates
- Generates performance reports

**Advanced Features:**

- AI-powered instruction ordering
- Dynamic priority fee adjustment
- Predictive confirmation times
- Multi-cluster support

## Looking Ahead

Next week begins integration with Anchor programs. Topics include:

- Understanding Anchor IDLs
- Type generation from IDLs
- Calling program methods
- Handling program accounts

Prerequisites include reviewing Anchor documentation and having a basic understanding of how Anchor programs work.
