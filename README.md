# TiboGPT

A tiny, static status page answering the most important Codex question: has Tibo reset the usage limits?

## Local development

Requires Node.js 22.13 or newer.

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
```

The finished static site is written to `dist/`.

## Deploy to Cloudflare

```bash
pnpm exec wrangler login
pnpm deploy
```

The Cloudflare Worker serves only the static files from `dist/`; there is no server-side application code or database.
