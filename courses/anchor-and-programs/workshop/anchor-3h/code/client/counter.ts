/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/counter.json`.
 */
export type Counter = {
  "address": "841TgnQsPTuTihCn22RaBCTgpnAiG4QL3oQLkyrw3L6N",
  "metadata": {
    "name": "counter",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "Created with Anchor"
  },
  "docs": [
    "Main program module containing all instruction handlers",
    "Each public function becomes an instruction that clients can invoke"
  ],
  "instructions": [
    {
      "name": "increment",
      "docs": [
        "Increment the counter by 1 with overflow protection",
        "",
        "This instruction modifies an existing Counter account.",
        "Uses `checked_add` to prevent integer overflow attacks.",
        "",
        "# Accounts",
        "- `counter`: Existing account to be modified (must be mutable)"
      ],
      "discriminator": [
        11,
        18,
        104,
        9,
        104,
        174,
        59,
        33
      ],
      "accounts": [
        {
          "name": "counter",
          "docs": [
            "Existing counter account to be modified",
            "",
            "Constraints:",
            "- `mut`: Account must be mutable to allow state changes"
          ],
          "writable": true
        }
      ],
      "args": []
    },
    {
      "name": "initialize",
      "docs": [
        "Initialize a new Counter account with count = 0",
        "",
        "This instruction creates a new account on-chain and sets its initial state.",
        "The `init` constraint automatically handles account creation via the System Program.",
        "",
        "# Accounts",
        "- `counter`: New account to be created (payer funds the account creation)",
        "- `payer`: Signer who pays for account creation and rent",
        "- `system_program`: Required for account creation (CPI to System Program)"
      ],
      "discriminator": [
        175,
        175,
        109,
        31,
        13,
        152,
        155,
        237
      ],
      "accounts": [
        {
          "name": "counter",
          "docs": [
            "New counter account to be created",
            "",
            "Constraints:",
            "- `init`: Creates a new account (fails if account already exists)",
            "- `payer = payer`: The payer account pays for account creation",
            "- `space = 8 + 8`: 8 bytes for discriminator + 8 bytes for u64 count"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "payer",
          "docs": [
            "Account that signs the transaction and pays for account creation",
            "",
            "Constraints:",
            "- `mut`: Account must be mutable (required for paying rent)"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "systemProgram",
          "docs": [
            "System Program required for account creation",
            "",
            "Anchor automatically validates this is the correct System Program ID"
          ],
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "initializePda",
      "docs": [
        "Initialize a new PDA (Program Derived Address) with count = 0",
        "",
        "PDAs are deterministic addresses derived from seeds and the program ID.",
        "They allow programs to own accounts without requiring a private key.",
        "The seeds ensure the same payer always gets the same PDA address.",
        "",
        "# Accounts",
        "- `state`: PDA to be created with deterministic seeds",
        "- `payer`: Signer who pays for account creation and provides seed material",
        "- `system_program`: Required for PDA account creation"
      ],
      "discriminator": [
        178,
        254,
        136,
        212,
        127,
        85,
        171,
        210
      ],
      "accounts": [
        {
          "name": "state",
          "docs": [
            "PDA state account to be created",
            "",
            "Constraints:",
            "- `init`: Creates a new account",
            "- `payer = payer`: Payer funds the account creation",
            "- `space = 8 + 8`: Account size (discriminator + data)",
            "- `seeds = [b\"state\", payer.key().as_ref()]`: Deterministic seeds",
            "- `bump`: Anchor automatically finds and validates the canonical bump"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "payer"
              }
            ]
          }
        },
        {
          "name": "payer",
          "docs": [
            "Payer account that provides seed material and funds creation"
          ],
          "writable": true,
          "signer": true
        },
        {
          "name": "systemProgram",
          "docs": [
            "System Program for PDA account creation"
          ],
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "updatePda",
      "docs": [
        "Update the PDA counter by 1 with overflow protection",
        "",
        "This instruction modifies an existing PDA account.",
        "The PDA constraints ensure we're operating on the correct account.",
        "",
        "# Accounts",
        "- `state`: Existing PDA to be modified",
        "- `payer`: Signer who provides seed material for PDA derivation"
      ],
      "discriminator": [
        229,
        63,
        241,
        182,
        220,
        190,
        61,
        161
      ],
      "accounts": [
        {
          "name": "state",
          "docs": [
            "Existing PDA state account to be modified",
            "",
            "Constraints:",
            "- `mut`: Account must be mutable",
            "- `seeds = [b\"state\", payer.key().as_ref()]`: Must match creation seeds",
            "- `bump`: Validates the canonical bump for security"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  116,
                  97,
                  116,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "payer"
              }
            ]
          }
        },
        {
          "name": "payer",
          "docs": [
            "Payer account that provides seed material for PDA derivation",
            "",
            "Note: No `mut` constraint needed since we're not modifying the payer"
          ],
          "signer": true
        }
      ],
      "args": []
    }
  ],
  "accounts": [
    {
      "name": "counter",
      "discriminator": [
        255,
        176,
        4,
        245,
        188,
        253,
        124,
        25
      ]
    },
    {
      "name": "state",
      "discriminator": [
        216,
        146,
        107,
        94,
        104,
        75,
        182,
        177
      ]
    }
  ],
  "types": [
    {
      "name": "counter",
      "docs": [
        "Counter account structure for traditional account management",
        "",
        "This struct defines the data layout for accounts created with the `init` constraint.",
        "Anchor automatically handles serialization/deserialization using Borsh.",
        "The 8-byte discriminator is automatically prepended by Anchor."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "count",
            "docs": [
              "Current count value - stored as 8-byte unsigned integer"
            ],
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "state",
      "docs": [
        "State account structure for PDA-based storage",
        "",
        "Identical structure to Counter but used for PDA accounts.",
        "Demonstrates that the same data structure can be used for both",
        "traditional accounts and PDAs."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "count",
            "docs": [
              "Current count value - stored as 8-byte unsigned integer"
            ],
            "type": "u64"
          }
        ]
      }
    }
  ]
};
