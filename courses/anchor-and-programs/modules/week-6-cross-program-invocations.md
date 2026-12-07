# Week 6: Cross-Program Invocations (CPIs) and SPL Token Integration

## Learning Objectives

- Master Cross-Program Invocation patterns and security considerations
- Integrate with SPL Token program for token operations
- Implement CPI security patterns and account validation
- Handle error propagation across program boundaries
- Build complex multi-program interactions

## Topics Covered

- **CPI fundamentals**: calling other programs from within your program
- **SPL Token program integration**: minting, transferring, burning tokens
- **CPI security patterns:** account validation and authority checking
- **PDA signing in CPIs:** using program-derived addresses as signers
- Error handling and propagation across program boundaries
- Composability patterns and program interaction design
- **Common CPI targets:** System, Token, Associated Token, and custom programs

## Hands-on Exercises

1. **Token Wrapper Program**: Build a program that manages SPL tokens with additional functionality
2. **CPI Security Testing**: Implement and test various CPI security patterns
3. **Multi-Program Flow**: Create a system that coordinates multiple programs
4. **Error Propagation**: Practice handling errors across program boundaries
5. **PDA Authority**: Use PDAs as signing authorities in CPIs

## Reading Assignment

- [SPL Token Documentation](https://www.solana-program.com/docs/token)
- [Anchor CPI Guide](https://www.anchor-lang.com/docs/cross-program-invocations)
- [CPI Security Patterns](https://github.com/slowmist/solana-smart-contract-security-best-practices)

## Homework

- Build a token staking program that integrates with SPL Token
- Create a marketplace escrow system using CPIs for token transfers
- Implement a token airdrop program with batch distribution
- Build a wrapped token program with additional metadata
- Test CPI error scenarios and implement proper error handling

## Core CPI Patterns

### Basic Token Transfer CPI

```rust
use anchor_spl::token::{self, Token, TokenAccount, Transfer};

#[derive(Accounts)]
pub struct TransferTokens<'info> {
    #[account(mut)]
    pub from: Account<'info, TokenAccount>,
    #[account(mut)]
    pub to: Account<'info, TokenAccount>,
    pub authority: Signer<'info>,
    pub token_program: Program<'info, Token>,
}

pub fn transfer_tokens(ctx: Context<TransferTokens>, amount: u64) -> Result<()> {
    let cpi_accounts = Transfer {
        from: ctx.accounts.from.to_account_info(),
        to: ctx.accounts.to.to_account_info(),
        authority: ctx.accounts.authority.to_account_info(),
    };

    let cpi_ctx = CpiContext::new(ctx.accounts.token_program.key(), cpi_accounts);

    token::transfer(cpi_ctx, amount)
}
```

### PDA Authority CPI

```rust
pub fn transfer_with_pda_authority(ctx: Context<TransferWithPDA>, amount: u64) -> Result<()> {
    let signer_seeds: &[&[&[u8]]] = &[&[
        b"authority",
        &[ctx.accounts.authority_pda.bump],
    ]];

    let cpi_accounts = Transfer {
        from: ctx.accounts.from.to_account_info(),
        to: ctx.accounts.to.to_account_info(),
        authority: ctx.accounts.authority_pda.to_account_info(),
    };

    let cpi_ctx = CpiContext::new_with_signer(ctx.accounts.token_program.key(), cpi_accounts, signer_seeds);

    token::transfer(cpi_ctx, amount)
}
```

## SPL Token Operations

Since epoch 971 (May 2026), the SPL Token program at its usual program id on mainnet runs p-token, an optimized implementation: its account layouts and existing instructions are unchanged, so the CPI calls on this page still work, and token CPIs use far fewer compute units.

### Minting Tokens

- `mint_to`: Create new tokens to a token account
- Authority validation and mint account configuration
- Decimal handling and precision considerations

### Token Transfers

- `transfer`: Move tokens between accounts
- `transfer_checked`: Transfer with mint and decimal validation
- Batch transfer patterns and optimization

### Burning Tokens

- `burn`: Destroy tokens from circulation
- `burn_checked`: Burn with validation
- Supply management strategies

## Security Considerations

### Account Validation

- Always verify account ownership in CPIs
- Validate token account mints match expectations
- Check account initialization status
- Verify program IDs for all CPI targets
- After a CPI that changes an account you read again, call `reload()` on it so you do not act on the stale pre-CPI copy
- Use Anchor 1.2.2 or later: since account data direct mapping went live on mainnet (November 2026), earlier releases fail with `ExternalAccountDataModified` when a typed account is reassigned through a CPI

### Authority Patterns

- Use PDAs as program authorities for automation
- Implement multi-signature patterns for high-value operations
- Validate authority chains in complex hierarchies
- Implement emergency controls and circuit breakers

### Error Handling

- Propagate errors properly across program boundaries
- Implement transaction rollback patterns
- Handle partial success scenarios
- Provide meaningful error messages

## Common CPI Targets

### System Program

- Account creation and rent payment
- Account ownership transfers
- Space allocation and reallocation

### Associated Token Program

- Automatic token account creation
- Standard token account addressing
- Integration with wallet standards

### Custom Programs

- Protocol-specific integrations
- Composable DeFi primitives
- Cross-protocol communication

## Anchor v2 Preview: CPI

Anchor v2 is a release candidate (2.0.0-rc.4 as of December 2026) and is not audited; this course targets Anchor 1.2.x.

- CPI accounts are passed as borrow-tracked `CpiHandle`s, made with `cpi_handle()` (read-only) or `cpi_handle_mut()` (writable), so Rust can reject concurrent mutable access to the same typed account at compile time.
- After a CPI, a `BorshAccount` is reacquired with `reacquire_borrow_mut()` (this replaces v1's `reload()`). A zero-copy `Account` needs `revalidate_after_cpi()` only if the callee could close, reassign or resize it, or calls back into your program.

```rust
let accounts = token::accounts::TransferChecked {
    from: ctx.accounts.from.cpi_handle_mut(),
    mint: ctx.accounts.mint.cpi_handle(),
    to: ctx.accounts.to.cpi_handle_mut(),
    authority: ctx.accounts.authority.cpi_handle(),
};
let cpi = CpiContext::new(ctx.accounts.token_program.address(), accounts);
```

See [Cross-program invocation](https://v2.anchor-lang.com/docs/v2/fundamentals/cpi/) in the v2 docs.

## Resources

- [SPL Token Examples](https://solana.com/developers/docs/tokens)
- [Anchor CPI Examples](https://github.com/otter-sec/anchor/tree/master/examples/tutorial)
- [Token Program Guide](https://www.quicknode.com/guides/solana-development/anchor/token-2022)
