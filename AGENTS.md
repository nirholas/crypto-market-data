# AGENTS.md: crypto-market-data

This repo holds two things:

1. A React 18 + Vite + Tailwind dashboard of live crypto prices, DeFi protocol TVL, yields and chain TVL (repo root, deployed to Cloudflare Pages at https://crypto-market-data.modelcontextprotocol.name/).
2. A stdio MCP server in `mcp-server/`, published on npm as `@nirholas/crypto-market-data-mcp` and registered in the MCP Registry as `io.github.nirholas/crypto-market-data`.

Both read the free public CoinGecko (`api.coingecko.com/api/v3`) and DeFiLlama (`api.llama.fi`, `yields.llama.fi`, `stablecoins.llama.fi`) APIs. No API keys.

## Commands

Dashboard (repo root):

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Vite dev server on port 3000 |
| `npm run build` | `tsc` type check, then `vite build` to `dist/` |
| `npm run lint` | ESLint, fails above 20 warnings |
| `npx vitest run` | Unit tests in `src/**/*.test.ts` (`npm test` runs vitest in watch mode) |

MCP server (`cd mcp-server`, its own `package.json` and lockfile):

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run build` | `tsc` from `src/index.ts` to `dist/index.js` |
| `npm test` | Builds, then runs `test/server.test.mjs` with `node --test`: starts `dist/index.js` over stdio and calls the live APIs |
| `npm run dev` | Runs `src/index.ts` with tsx |

The root vitest config excludes `mcp-server/**`; run each package's tests from its own directory.

## Layout

| Path | Contents |
|---|---|
| `src/pages/MarketsPage.tsx` | The dashboard page |
| `src/services/marketData.ts`, `src/hooks/useMarketData.ts` | CoinGecko and DeFiLlama fetches for the dashboard |
| `src/stores/` | Zustand stores (theme, accessibility, i18n, auth, wallet) |
| `src/components/` | Nav, footer, modals, accessibility helpers |
| `src/utils/` | Helpers and chain configs, with their unit tests |
| `mcp-server/src/index.ts` | The whole MCP server: 11 tools in one file |
| `mcp-server/test/server.test.mjs` | Stdio integration tests for the MCP server |
| `server.json` | MCP Registry entry; its `version` and npm `identifier` must match `mcp-server/package.json` (a test checks this) |
| `plugins/crypto-market-data/skills/market-data-mcp/SKILL.md` | Agent skill describing how to use the MCP server |
| `public/` | Static assets copied into the Pages build (`_headers`, `robots.txt`, `manifest.json`, `icon.svg`) |

## Rules

- Real API calls only. Do not add mock data or sample arrays.
- Releasing the MCP server: bump `mcp-server/package.json` and both versions in `server.json` together, run `npm test` in `mcp-server/`, then publish to npm before publishing `server.json` to the MCP Registry (the registry checks the published package's `mcpName`).
- License is all rights reserved (see `LICENSE`); keep package metadata at `SEE LICENSE IN LICENSE`.
