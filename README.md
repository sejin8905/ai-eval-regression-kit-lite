# AI Eval Regression Kit Lite

Free TypeScript starter code for local AI eval regression checks.

This is the public Lite version of **AI Eval Regression Kit** by ArchiNode.

## What This Includes

- tiny mock provider
- text contains eval
- JSON schema eval
- Markdown-style report
- demo script
- tests

## Why This Exists

AI apps can break after a prompt, model, JSON schema, or tool definition change.

This Lite repo shows the basic pattern:

```text
eval cases -> mock provider -> scorer -> report
```

## Quickstart

```bash
pnpm install
pnpm test
pnpm dev
```

## Paid Version

The paid version adds:

- full eval suite runner
- more text scorers
- JSON/Zod scorer
- tool-call scorers
- custom scorer support
- baseline regression comparison
- CLI runner
- Markdown report files
- support classifier example
- JSON output example
- tool-call example
- CI guide
- provider notes
- commercial license

Gumroad:

https://archinode.gumroad.com/l/ai-eval-regression-kit

## Important

This is source code, not hosted SaaS.

This is not a complete eval platform.

It does not guarantee model quality, security, compliance, or production readiness.
