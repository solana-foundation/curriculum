# Week 2: State Definition with #[account] and Automatic Serialization

## Learning Objectives

- Master the `#[account]` attribute for defining program state
- Understand automatic discriminators and their role in account identification
- Implement custom serialization and deserialization patterns
- Design efficient data structures for on-chain storage

## Topics Covered

- `#[account]` attribute deep dive and automatic trait implementations
- Account discriminators: automatic generation and custom values
- Space calculation for accounts
- Data structure design best practices for on-chain storage
- Account initialization patterns and ownership
- Zero-copy deserialization for large data structures

## Hands-on Exercises

1. **Note-Taking Program**: Create a program that stores and manages user notes
2. **Data Structure Design**: Implement various data types (Vec, HashMap equivalents, nested structs)
3. **Space Calculator**: Build a utility to calculate account space requirements
4. **Discriminator Explorer**: Examine how Anchor generates and uses discriminators

## Reading Assignment

- [Solana Account Model](https://solana.com/developers/docs/core/accounts)
- [RareSkills - Anchor Account Types](https://www.rareskills.io/post/anchor-account-types)

## Homework

- Build a complete note-taking program with CRUD operations
- Implement a user profile system with nested data structures
- Create a library program that manages book records with different data types

## Key Concepts to Master

- Account space = 8 (discriminator) + data size + padding
- Account ownership and program authority
- Discriminator collision prevention

## Anchor v2 Preview: Accounts Are Zero-Copy by Default

Anchor v2 is a release candidate (2.0.0-rc.4 as of December 2026) and is not audited; this course targets Anchor 1.2.x.

- In v2, `Account<T>` is zero-copy: the account bytes are cast directly into `T`, so `T` must be a fixed-size `Pod` type.
- A fixed-size `#[account]` struct must have no padding holes. A one-field `u64` struct such as the workshop counter keeps its definition; the v2 docs' multi-field example uses `Address` with the alignment-1 wrappers `PodU64` and `PodBool`.
- Variable-length data such as `String` and `Vec` uses `#[account(borsh)]` with `BorshAccount<T>`:

```rust
#[account(borsh)]
pub struct Profile {
    pub owner: Address,
    pub name: String,
    pub friends: Vec<Address>,
}
```

See [Account data model](https://v2.anchor-lang.com/docs/v2/programs/account-data-model/) in the v2 docs.

## Resources

- [Space Calculation Tools](https://github.com/GitBolt/anchor-space-calculator)
