# Post X Promote — Make Your Own Bounty

This entry is a small program that copies one file.

## What it does

`main.ts` reads `POST.json` from the repository's root directory and
writes an exact byte-for-byte copy of it into the output directory,
also under the name `POST.json`.

## What POST.json holds

`POST.json` holds a single JSON object with one key, `url`. Its value
is a placeholder web address for a post on X. The real address is not
known yet and will be filled in later.

## How to run it locally

Create the output directory first, point the two environment variables
at the repository and the output directory, then run the program with
Node:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

If anything goes wrong, the program prints an error message and exits
with a non-zero exit status.

When the environment variables are not set, the repository's root
defaults to `/bot` and the output directory defaults to `/output`.
