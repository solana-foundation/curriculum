# Anchor 3-Hour Workshop - Live Scaffold

**PDA Integration + IDL-Based Client Interaction**

Welcome to the live coding scaffold for the 3-Hour Solana Anchor & dApp Workshop! This is your hands-on environment where we'll build upon the 1-hour counter program and add powerful PDA (Program Derived Address) functionality with real client interaction.

## What's New in 3h vs 1h

### **PDA Mastery**
- **Deterministic Addresses**: Learn how PDAs create predictable, program-controlled accounts
- **Seed Management**: Master the art of crafting seeds for unique PDA derivation
- **Bump Validation**: Understand how bumps ensure PDA uniqueness and security

### **Client Integration**
- **IDL-Based Interaction**: Use generated Interface Definition Language for type-safe program calls
- **Real dApp Patterns**: Experience how frontend applications communicate with Solana programs
- **State Management**: Fetch and display on-chain data in your client applications

### **Production-Ready Concepts**
- **Account Validation**: Proper PDA constraints and ownership checks
- **Error Handling**: Robust client-side error management
- **Type Safety**: Leverage TypeScript for bulletproof program interactions

## Quick Start

### Prerequisites
- **Solana CLI (Agave)**: `solana --version ≥ 4.1`
- **Anchor Framework**: `anchor --version = 1.2.2`
- **Rust**: `rustc ≥ 1.89`
- **Node.js**: `node --version ≥ 20.18`
- **cargo-build-sbf**: installed separately since Agave 4.5 (`cargo install cargo-build-sbf --force --locked`); run this if `anchor build` says `cargo build-sbf` is missing

### Verify Your Setup
Before starting, run these commands to ensure everything is ready:

```bash
# Check Solana version (should be ≥ 4.1)
solana --version

# Check Anchor version (should be 1.2.2)  
anchor --version

# Check Rust version (should be ≥ 1.89)
rustc --version

# Check Node.js version (should be ≥ 20.18)
node --version
```

**If any command fails or shows an outdated version, please install/update before proceeding.**

### Pre-flight Checklist
```bash
# 1. Set up localnet (if not running)
solana-test-validator --reset --quiet &

# 2. Configure for localnet
solana config set --url localhost

# 3. Verify localnet is running
solana cluster-version
```

## Workshop Structure

### **Hour 1-2: Program Development**
Building on the 1h counter program (if you haven't completed it, see the [1h Workshop](../anchor-1h/) first), we'll extend it with PDA functionality:

```rust
// TODO: Add PDA state account
#[account]
pub struct State {
    pub count: u64,
}

// TODO: Implement PDA initialization
pub fn initialize_pda(ctx: Context<InitializePda>) -> Result<()> {
    let state = &mut ctx.accounts.state;
    state.count = 0;
    Ok(())
}

// TODO: Add PDA update functionality
pub fn update_pda(ctx: Context<UpdatePda>) -> Result<()> {
    let state = &mut ctx.accounts.state;
    state.count = state.count.checked_add(1).unwrap();
    Ok(())
}
```

### **Hour 3: Client Integration**
We'll build a minimal client that interacts with our PDA program:

```typescript
// TODO: Derive PDA using findProgramAddressSync
const [statePda, bump] = anchor.web3.PublicKey.findProgramAddressSync(
  [Buffer.from("state"), payer.publicKey.toBuffer()],
  program.programId
);

// TODO: Initialize PDA from client
await program.methods
  .initializePda()
  .accountsPartial({
    state: statePda,
    payer: payer.publicKey,
    systemProgram: anchor.web3.SystemProgram.programId,
  })
  .rpc();
```

## Build & Deploy

### **Step 1: Build the Program**
```bash
# From the code/ directory:
cd counter
anchor build
```

**Expected Output:**
```
Finished `release` profile [optimized] target(s) in X.XXs
```

### **Step 2: Deploy to Localnet**
```bash
anchor program deploy --provider.cluster localnet
```

**Expected Output:**
```
Deploying program: counter
Program ID: [YOUR_PROGRAM_ID] (set by `target/deploy/counter-keypair.json`, which `anchor build` creates)
Skipping IDL deployment on localnet
```

### **Step 3: Run Tests**
```bash
anchor test --provider.cluster localnet --skip-local-validator --skip-deploy
```

On localnet, `anchor test` starts Surfpool by default. `--skip-local-validator` reuses the validator from the pre-flight step, and `--skip-deploy` reuses the program you just deployed.

**Expected Output:**
```
✔ initialize → increment → fetch
✔ PDA: derive → initialize → update → fetch
```

## Client Demo

### **Step 1: Install Dependencies**
```bash
# From the code/ directory:
cd client
yarn install
```

### **Step 2: Run Client Script**
```bash
ANCHOR_PROVIDER_URL=http://localhost:8899 ANCHOR_WALLET=~/.config/solana/id.json yarn ts-node callProgram.ts
```

**Expected Output:**
```
Starting Anchor 3h Workshop Client Demo
==========================================
Program ID: [YOUR_PROGRAM_ID]
Payer: [YOUR_WALLET_ADDRESS]
Derived PDA: [YOUR_PDA_ADDRESS]
Bump: [YOUR_BUMP_VALUE]

Initializing PDA...
PDA initialized! Count = 0

Updating PDA (1st time)...
PDA updated! Count = 1

Updating PDA (2nd time)...
PDA updated! Count = 2

Updating PDA (3rd time)...
PDA updated! Count = 3

Client demo completed successfully!
Final PDA state: count = 3
PDA address: [YOUR_PDA_ADDRESS]
```

## Workshop Completion Checklist

Mark these off as you complete them:

- [ ] Program builds successfully (`anchor build`)
- [ ] Program deploys to localnet (`anchor program deploy`)
- [ ] All tests pass (`anchor test`)
- [ ] Client script runs successfully
- [ ] You can explain PDA derivation
- [ ] You understand IDL-based client interaction
- [ ] You can modify the PDA seeds and see the address change

## 🎓 Learning Outcomes

By the end of this workshop, you'll understand:

### **PDA Fundamentals**
- **Deterministic Derivation**: How seeds create predictable addresses
- **Bump Management**: Why bumps matter for PDA uniqueness
- **Account Constraints**: Proper validation in Anchor contexts

### **Client Integration**
- **IDL Usage**: Type-safe program interaction patterns
- **State Fetching**: Reading on-chain data efficiently
- **Error Handling**: Robust client-side error management

### **dApp Architecture**
- **Program-Client Communication**: How frontends interact with programs
- **State Management**: Managing application state across the blockchain
- **Production Patterns**: Real-world development practices

## 🔧 Troubleshooting

### **Program ID Mismatch**
If you see `DeclaredProgramIdMismatch` errors:
```bash
# Update the program ID in lib.rs
declare_id!("YOUR_ACTUAL_PROGRAM_ID");

# Update Anchor.toml
[programs.localnet]
counter = "YOUR_ACTUAL_PROGRAM_ID"
```

Or run `anchor keys sync`: it rewrites `declare_id!` and the `[programs.<cluster>]` entry in `Anchor.toml` from `target/deploy/counter-keypair.json` (add `--provider.cluster localnet` to sync the localnet entry). Rebuild, then copy `target/idl/counter.json` to `../client/counter.json`, because the client takes the program ID from the IDL.

### **Localnet Validator Won't Start**
```bash
# Kill any existing validator
pkill solana-test-validator

# Start fresh
solana-test-validator --reset --quiet &

# Verify it's running
solana cluster-version
```

### **Client Connection Issues**
If the client can't connect:
```bash
# Verify localnet is running
solana cluster-version

# Check wallet configuration
solana config get

# Ensure you're on localnet
solana config set --url localhost
```

### **Yarn Install Fails**
```bash
# Clear cache and retry
yarn cache clean
yarn install

# If still failing, try npm
npm install
```

### **Program Deploys But Tests Fail**
```bash
# Check if program is actually deployed
solana program show [YOUR_PROGRAM_ID]

# Redeploy if needed
anchor program deploy --provider.cluster localnet

# Run tests again
anchor test --provider.cluster localnet --skip-local-validator --skip-deploy
```

### **Build Errors**
If you encounter build issues:
```bash
# Clean and rebuild
anchor clean
anchor build

# If Rust issues, update Rust
rustup update
```

### **Environment Variable Issues**
If client script fails with environment errors:
```bash
# Set environment variables explicitly
export ANCHOR_PROVIDER_URL=http://localhost:8899
export ANCHOR_WALLET=~/.config/solana/id.json

# Then run the script
yarn ts-node callProgram.ts
```

## Resources

- **[Anchor Documentation](https://www.anchor-lang.com/docs)**: Comprehensive Anchor documentation
- **[Solana Docs - PDAs](https://solana.com/developers/docs/core/pda)**: Official PDA documentation
- **[1h Workshop](../anchor-1h/)**: Foundation concepts

## Next Steps

After completing this workshop:
1. **Explore Advanced PDAs**: Multi-seed PDAs, cross-program invocations
2. **Build Full dApps**: Add React frontends, wallet integration
3. **Deploy to Mainnet**: Take your programs to production
4. **Join the Community**: Connect with other Solana developers

---

**Ready to build the future of decentralized applications? Let's dive in!**

*This scaffold is designed for live coding sessions. All commands are tested and ready to run.*
