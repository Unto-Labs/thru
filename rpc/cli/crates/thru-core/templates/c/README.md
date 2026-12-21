# {{PROJECT_NAME}}

A Thru blockchain program written in C.

## Prerequisites

- Thru C SDK installed at `~/.thru/sdk/c/`
- Thru toolchain installed at `~/.thru/sdk/toolchain/`

You can install these using:
```bash
thru dev toolchain install
thru dev sdk install c
```

## Building

To build the program:

```bash
make -j
```

The compiled program will be output to:
```
build/thruvm/bin/{{PROGRAM_NAME}}_c.bin
```

## Project Structure

```
{{PROJECT_NAME}}/
├── GNUmakefile          # Main build configuration
├── README.md            # This file
├── .gitignore           # Git ignore rules
└── examples/
    ├── Local.mk         # Build rules for programs
    └── {{PROGRAM_NAME}}.c  # Program source code
```

## Accounts

The template owns no accounts. If you add one, byte 0 of its data is a
one-byte `account_type` discriminator: one value per account layout,
starting at 1 (0 is invalid). A changed layout takes the next unused value;
values are never reused. Write the byte on create and check the owner and
the byte on every load. Your ABI's account root is `account_type: u8`
followed by a payload enum keyed on it. See
https://thru.org/docs/abi/authoring-guide/#program-accounts

## Deploying

`thru program create` uploads the program and creates it in one command.
The program's address comes from the seed alone, so use a seed nobody else on
the network has used, and keep it for upgrades:

```bash
SEED=prog_$(od -An -N4 -tx1 /dev/urandom | tr -d ' \n')
echo $SEED
thru program create $SEED build/thruvm/bin/{{PROGRAM_NAME}}_c.bin --dangerously-exclude-abi
```

This starter has no instructions, so it deploys without an ABI. Once your
program has instructions, describe them in `{{PROGRAM_NAME}}.abi.yaml` (see
https://thru.org/docs/abi/authoring-guide/) and pass
`--abi {{PROGRAM_NAME}}.abi.yaml` instead of `--dangerously-exclude-abi`. Upgrade
later with `thru program upgrade $SEED` and the same arguments. The C quickstart
walks through the whole flow:
https://thru.org/docs/program-development/building-a-c-program

## Development

Edit `examples/{{PROGRAM_NAME}}.c` to modify your program logic.

For more information on the Thru C SDK, see the SDK documentation at:
https://docs.thru.org/program-development/setting-up-thru-devkit

## License

See the main Thru network repository for license information.
