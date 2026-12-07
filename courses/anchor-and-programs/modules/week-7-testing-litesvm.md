# Week 7: Comprehensive Testing with Litesvm Framework

## Learning Objectives

- Master the Litesvm testing framework for 10x faster test execution
- Implement test-driven development workflows for Anchor programs
- Design comprehensive test suites covering all program functionality
- Use advanced testing patterns including time manipulation and state verification
- Build automated testing pipelines for continuous integration

## Topics Covered

- Litesvm framework setup and configuration
- Test-driven development (TDD) methodology for blockchain programs
- Unit testing vs integration testing strategies
- Time manipulation and clock control in tests
- Account state verification and assertion patterns
- Error testing and failure scenario coverage
- Mock data generation and test fixtures
- Test organization and modular design

## Hands-on Exercises

1. **Comprehensive Test Suite**: Build complete test coverage for a complex program
2. **TDD Practice**: Develop a new program using test-driven development
3. **Time Manipulation**: Test time-sensitive functionality with clock controls
4. **Error Scenario Testing**: Implement tests for all possible error conditions
5. **Test Organization**: Structure tests into logical modules and create reusable utilities

## Reading Assignment

- [Litesvm Documentation](https://www.anchor-lang.com/docs/testing/litesvm)
- [Anchor Testing Framework](https://www.anchor-lang.com/docs/testing)
- [Test-Driven Development Best Practices](https://www.freecodecamp.org/news/test-driven-development-what-it-is-and-what-it-is-not-41fa6bca02a2/)

## Homework

- Convert existing programs to use Litesvm testing framework
- Build a comprehensive test suite with good coverage for a medium-complexity program
- Implement error testing for all custom error types
- Create test utilities and reusable helper functions
- Document testing patterns and common test scenarios
- Practice test-driven development by writing tests before implementing features

## Litesvm Framework Setup

### Installation and Configuration

<!-- UPDATE: version alignment – dependency versions aligned to Anchor 1.2.2 and LiteSVM 0.18 (Agave 4.3-based) as of December 2026; TypeScript-side tests use @solana/kit-plugin-litesvm -->

```toml
# Cargo.toml
[dev-dependencies]
# litesvm 0.18 needs Rust 1.97.1 or newer
litesvm = "0.18"
anchor-lang = "1.2"
solana-account = "4"
solana-keypair = "3"
solana-signer = "3"
solana-transaction = "4"
```

For TypeScript-side tests, use `@solana/kit-plugin-litesvm` with a kit plugin client:

```ts
import { createClient, lamports } from '@solana/kit';
import { litesvm } from '@solana/kit-plugin-litesvm';
import { airdropSigner, generatedSigner } from '@solana/kit-plugin-signer';

const client = await createClient()
  .use(generatedSigner())
  .use(litesvm())
  .use(airdropSigner(lamports(1_000_000_000n)));
```

### Basic Test Structure

```rust
use anchor_lang::prelude::*;
use litesvm::LiteSVM;
use solana_keypair::Keypair;
use solana_signer::Signer;
use solana_transaction::Transaction;

#[test]
fn test_program_initialization() {
    let mut svm = LiteSVM::new();

    // Deploy your program at the id it declares with declare_id!
    svm.add_program_from_file(your_program::id(), "target/deploy/your_program.so").unwrap();

    // Your test logic here
    let payer = Keypair::new();
    svm.airdrop(&payer.pubkey(), 1_000_000_000).unwrap();

    // Test program interactions
    assert!(test_passed);
}
```

## Testing Patterns

### State Verification

```rust
use anchor_lang::AccountDeserialize;

#[test]
fn test_account_state() {
    let mut svm = LiteSVM::new();
    svm.add_program_from_file(your_program::id(), "target/deploy/your_program.so").unwrap();

    // Initialize test account
    let user_account = Keypair::new();

    // Execute program instruction
    // ... instruction execution code ...

    // Verify account state
    let account_data = svm.get_account(&user_account.pubkey()).unwrap();
    let user_state = UserAccount::try_deserialize(&mut account_data.data.as_slice()).unwrap();

    assert_eq!(user_state.owner, expected_owner);
    assert_eq!(user_state.balance, expected_balance);
}
```

### Error Testing

```rust
#[test]
fn test_expected_failures() {
    let mut svm = LiteSVM::new();
    svm.add_program_from_file(your_program::id(), "target/deploy/your_program.so").unwrap();

    // Test unauthorized access
    let unauthorized_user = Keypair::new();
    let result = execute_restricted_instruction(&mut svm, &unauthorized_user);

    assert!(result.is_err());
    // Anchor writes the error name to the program logs
    let failed = result.unwrap_err();
    assert!(failed.meta.logs.iter().any(|log| log.contains("Unauthorized")));
}
```

### Time Manipulation

```rust
#[test]
fn test_time_sensitive_operations() {
    let mut svm = LiteSVM::new();
    svm.add_program_from_file(your_program::id(), "target/deploy/your_program.so").unwrap();

    // Set specific timestamp for testing
    let test_timestamp = 1000000000i64;
    let mut clock = svm.get_sysvar::<Clock>();
    clock.slot = 100;
    clock.unix_timestamp = test_timestamp;
    svm.set_sysvar::<Clock>(&clock);

    // Test time-dependent functionality
    let result = execute_time_locked_instruction(&mut svm);
    assert!(result.is_ok());

    // Advance time and test expiration
    clock.slot = 200;
    clock.unix_timestamp = test_timestamp + 86400; // +1 day
    svm.set_sysvar::<Clock>(&clock);

    let expired_result = execute_time_locked_instruction(&mut svm);
    assert!(expired_result.is_err());
}
```

## Test Categories

### Unit Tests

- Individual instruction testing
- Account validation testing
- Constraint verification
- Error condition coverage

### Integration Tests

- Multi-instruction workflows
- End-to-end user scenarios
- State transition validation
- Complete user workflows

### Security Tests

- Access control validation
- Authority verification
- Attack vector testing
- Edge case coverage

## Advanced Testing Techniques

### Mock Data Generation

```rust
use rand::Rng;

fn generate_test_user() -> (Keypair, u64, Vec<u8>) {
    let keypair = Keypair::new();
    let initial_balance = rand::thread_rng().gen_range(1000..10000);
    let metadata = vec![1, 2, 3, 4]; // Mock metadata

    (keypair, initial_balance, metadata)
}

#[test]
fn test_with_random_data() {
    let mut svm = LiteSVM::new();
    // ... setup ...

    let test_users: Vec<_> = (0..10).map(|_| generate_test_user()).collect();

    for (user_keypair, balance, metadata) in test_users {
        // Test with generated data
        let result = create_user_account(&mut svm, &user_keypair, balance, metadata);
        assert!(result.is_ok());
    }
}
```

### Fixture Management

```rust
struct TestEnvironment {
    svm: LiteSVM,
    program_id: Pubkey,
    users: Vec<Keypair>,
    admin: Keypair,
}

impl TestEnvironment {
    fn new() -> Self {
        let mut svm = LiteSVM::new();
        svm.add_program_from_file(your_program::id(), "target/deploy/your_program.so").unwrap();

        let admin = Keypair::new();
        svm.airdrop(&admin.pubkey(), 10_000_000_000).unwrap();

        let users: Vec<Keypair> = (0..5).map(|_| {
            let user = Keypair::new();
            svm.airdrop(&user.pubkey(), 1_000_000_000).unwrap();
            user
        }).collect();

        Self {
            svm,
            program_id: your_program::id(),
            users,
            admin,
        }
    }

    fn execute_instruction(&mut self, instruction: Instruction, signers: &[&Keypair]) -> litesvm::types::TransactionResult {
        let transaction = Transaction::new_signed_with_payer(
            &[instruction],
            Some(&self.admin.pubkey()),
            signers,
            self.svm.latest_blockhash(),
        );

        self.svm.send_transaction(transaction)
    }
}
```

### Assertion Helpers

```rust
fn assert_account_exists(svm: &LiteSVM, address: &Pubkey) {
    assert!(svm.get_account(address).is_some(), "Account should exist");
}

fn assert_token_balance_equals(svm: &LiteSVM, token_account: &Pubkey, expected_amount: u64) {
    let account = svm.get_account(token_account).expect("Token account should exist");
    let token_account_data = TokenAccount::unpack(&account.data).expect("Should be valid token account");
    assert_eq!(token_account_data.amount, expected_amount);
}

fn assert_program_error(result: litesvm::types::TransactionResult, expected_error: &str) {
    let failed = result.unwrap_err();
    assert!(
        failed.meta.logs.iter().any(|log| log.contains(expected_error)),
        "Expected error '{}', got {:?}", expected_error, failed.err
    );
}
```

## Test Organization

### Test File Structure

```
tests/
├── unit/
│   ├── instructions/
│   ├── accounts/
│   └── constraints/
├── integration/
│   ├── workflows/
│   └── scenarios/
├── performance/
│   └── benchmarks/
└── utils/
    ├── fixtures.rs
    ├── helpers.rs
    └── assertions.rs
```

### Test Data Management

```rust
// tests/utils/fixtures.rs
pub struct TestFixtures {
    pub admin: Keypair,
    pub users: Vec<Keypair>,
    pub program_id: Pubkey,
}

impl TestFixtures {
    pub fn new() -> Self {
        Self {
            admin: Keypair::new(),
            users: (0..5).map(|_| Keypair::new()).collect(),
            program_id: your_program::id(),
        }
    }

    pub fn setup_svm(&self) -> LiteSVM {
        let mut svm = LiteSVM::new();

        // Airdrop to admin and users
        svm.airdrop(&self.admin.pubkey(), 10_000_000_000).unwrap();
        for user in &self.users {
            svm.airdrop(&user.pubkey(), 1_000_000_000).unwrap();
        }

        svm
    }
}
```

### Modular Test Utilities

```rust
// tests/utils/helpers.rs
use litesvm::LiteSVM;
use anchor_lang::solana_program::instruction::Instruction;
use solana_keypair::Keypair;
use solana_signer::Signer;
use solana_transaction::Transaction;

pub fn execute_instruction(
    svm: &mut LiteSVM,
    instruction: Instruction,
    payer: &Keypair,
    signers: &[&Keypair],
) -> litesvm::types::TransactionResult {
    let mut all_signers = vec![payer];
    all_signers.extend(signers);

    let transaction = Transaction::new_signed_with_payer(
        &[instruction],
        Some(&payer.pubkey()),
        &all_signers,
        svm.latest_blockhash(),
    );

    svm.send_transaction(transaction)
}

pub fn create_test_account(svm: &mut LiteSVM, owner: &Pubkey, space: usize) -> Keypair {
    let account = Keypair::new();
    let lamports = svm.minimum_balance_for_rent_exemption(space);
    svm.set_account(account.pubkey(), solana_account::Account::new(lamports, space, owner)).unwrap();
    account
}
```

## Running Tests

### Local Test Execution

In Anchor 1.x, `anchor test` builds the workspace programs and runs the test script from `Anchor.toml`. For the LiteSVM template that script is `cargo test`, and `anchor init` writes `skip_local_validator = true`, so no local network is started. For templates that test against a network, `anchor test` starts Surfpool as the local network by default and deploys the programs to it.

```bash
# Build the program first
anchor build

# Run all tests
cargo test

# Run specific test
cargo test test_user_registration

# Run tests with output
cargo test -- --nocapture

# Run tests in specific module
cargo test integration::
```

### Basic Performance Testing

```rust
use std::time::Instant;

#[test]
fn test_instruction_performance() {
    let mut svm = LiteSVM::new();
    let fixtures = TestFixtures::new();
    let mut test_svm = fixtures.setup_svm();

    // Deploy program
    test_svm.add_program_from_file(fixtures.program_id, "target/deploy/your_program.so").unwrap();

    let start = Instant::now();

    // Execute test instruction
    let user = &fixtures.users[0];
    let instruction = create_test_instruction(&fixtures.program_id, &user.pubkey());
    execute_instruction(&mut test_svm, instruction, &fixtures.admin, &[user])
        .expect("Instruction should execute successfully");

    let duration = start.elapsed();
    println!("Execution time: {:?}", duration);

    // Basic performance assertion
    assert!(duration.as_millis() < 1000, "Should execute within 1 second");
}
```

## Test-Driven Development Workflow

### TDD Cycle with Litesvm

```rust
// 1. Write failing test first
#[test]
fn test_user_registration() {
    let mut svm = LiteSVM::new();
    let fixtures = TestFixtures::new();
    let mut test_svm = fixtures.setup_svm();

    // This will fail initially because register_user doesn't exist yet
    let result = register_user(&mut test_svm, &fixtures.users[0], "Alice");
    assert!(result.is_ok());

    // Verify user was registered
    let user_account = get_user_account(&test_svm, &fixtures.users[0].pubkey());
    assert_eq!(user_account.name, "Alice");
}

// 2. Implement minimal code to make test pass
// 3. Refactor and improve
// 4. Repeat cycle
```

### Integration Test Examples

```rust
#[test]
fn test_complete_user_workflow() {
    let mut svm = LiteSVM::new();
    let fixtures = TestFixtures::new();
    let mut test_svm = fixtures.setup_svm();

    test_svm.add_program_from_file(fixtures.program_id, "target/deploy/your_program.so").unwrap();

    let user = &fixtures.users[0];

    // Step 1: Register user
    let register_ix = create_register_instruction(&fixtures.program_id, &user.pubkey(), "Alice");
    execute_instruction(&mut test_svm, register_ix, &fixtures.admin, &[user]).unwrap();

    // Step 2: Deposit funds
    let deposit_ix = create_deposit_instruction(&fixtures.program_id, &user.pubkey(), 1000);
    execute_instruction(&mut test_svm, deposit_ix, &fixtures.admin, &[user]).unwrap();

    // Step 3: Make transaction
    let transfer_ix = create_transfer_instruction(
        &fixtures.program_id,
        &user.pubkey(),
        &fixtures.users[1].pubkey(),
        500,
    );
    execute_instruction(&mut test_svm, transfer_ix, &fixtures.admin, &[user]).unwrap();

    // Verify final state
    let sender_account = get_user_account(&test_svm, &user.pubkey());
    let receiver_account = get_user_account(&test_svm, &fixtures.users[1].pubkey());

    assert_eq!(sender_account.balance, 500);
    assert_eq!(receiver_account.balance, 500);
}
```

## Anchor v2 Preview: Testing

Anchor v2 is a release candidate (2.0.0-rc.4 as of December 2026) and is not audited; this course targets Anchor 1.2.x.

- The `anchor-v2-testing` crate wraps LiteSVM. As of rc.4 it is a git dependency, added as a dev-dependency: `anchor-v2-testing = { git = "https://github.com/otter-sec/anchor", tag = "v2.0.0-rc.4" }`.
- Tests import LiteSVM through it (`anchor_v2_testing::litesvm::LiteSVM`) and create the VM with `anchor_v2_testing::svm()`:

```rust
use anchor_v2_testing::litesvm::LiteSVM;

fn setup() -> LiteSVM {
    let mut svm = anchor_v2_testing::svm();
    let bytes = include_bytes!("../../../target/deploy/counter.so");
    svm.add_program(counter::id(), bytes).unwrap();
    svm
}
```

- The v2 CLI adds `anchor test --profile` (flamegraphs), `anchor debugger` and `anchor coverage`, which reuse the traces recorded by the same tests.

See [Profiling and debugger](https://v2.anchor-lang.com/docs/v2/testing/profiling-and-debugger/) in the v2 docs.

## Resources

- [Litesvm Documentation](https://www.anchor-lang.com/docs/testing/litesvm)
- [Anchor Testing Guide](https://www.anchor-lang.com/docs/testing)
- [Rust Testing Documentation](https://doc.rust-lang.org/book/ch11-00-testing.html)
