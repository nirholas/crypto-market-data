# Crypto Market Data

Crypto Market Data is a free live dashboard that shows cryptocurrency prices, DeFi protocol TVL, yield pools and chain TVL from the public CoinGecko and DeFiLlama APIs, and it ships a Model Context Protocol (MCP) server that gives AI assistants the same data.

<!-- three.ws:badges -->
[![GitHub stars](https://img.shields.io/github/stars/nirholas/crypto-market-data?style=flat&logo=github)](https://github.com/nirholas/crypto-market-data/stargazers) [![Last commit](https://img.shields.io/github/last-commit/nirholas/crypto-market-data?style=flat)](https://github.com/nirholas/crypto-market-data/commits) [![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat)](https://github.com/nirholas/crypto-market-data/pulls) [![AI agent friendly](https://img.shields.io/badge/AI%20agents-AGENTS.md%20%2B%20llms.txt-6d5dfc?style=flat)](https://github.com/nirholas/crypto-market-data/blob/HEAD/AGENTS.md)
<!-- /three.ws:badges -->


**Live dashboard: [https://crypto-market-data.modelcontextprotocol.name/](https://crypto-market-data.modelcontextprotocol.name/)**

I originally built this within [Lyra Web3 Playground](https://github.com/nirholas/lyra-web3-playground) and pulled it out as something very simple: a good learning project to build and deploy, with live data from CoinGecko and DeFiLlama and no backend.

## Features

- **Cryptocurrencies**: top coins by market cap with price, 24h change, market cap, 24h volume and 7-day sparklines, plus a global market stats bar (CoinGecko)
- **DeFi Protocols**: protocol TVL rankings with category and 1-day and 7-day change (DeFiLlama)
- **Yields**: DeFi yield farming pools with a stablecoin-only filter (DeFiLlama)
- **Chains**: total value locked per blockchain (DeFiLlama)
- **Responsive**: works on desktop and mobile
- **No backend, no account, no API key**: the browser calls the public APIs directly and caches responses in memory (1 minute for CoinGecko, 5 minutes for DeFiLlama)

## Quick Start

Requires Node.js 20.19 or newer (Vite 7).

```bash
git clone https://github.com/nirholas/crypto-market-data.git
cd crypto-market-data
npm install
npm run dev      # Vite dev server on http://localhost:3000
```

Other commands: `npm run build` (type-check, then static build into `dist/`), `npm run lint`, `npm test -- --run`.

## Deploy

The dashboard is a static Vite build hosted on Cloudflare Pages (project `crypto-market-data`) at [https://crypto-market-data.modelcontextprotocol.name](https://crypto-market-data.modelcontextprotocol.name/).

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and deploys on every push to `main` when GitHub Actions is available. It needs the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets. To deploy by hand with those variables exported:

```bash
npm ci && npm run build
npx wrangler@4 pages deploy dist --project-name=crypto-market-data --branch=main
```

What the build publishes, from `public/`:

- `robots.txt` (search and AI crawlers allowed), `sitemap.xml`, `llms.txt`, `llms-full.txt` and `.well-known/security.txt` at the site root
- `404.html`, a real not-found page. Cloudflare Pages only falls back to `index.html` for unknown paths when a build has no `404.html`, so `scripts/postbuild.mjs` also writes `dist/markets/index.html` for the one client-side route besides `/`
- `_headers`, which sets the security headers and long-lived caching for `/assets/*`

To host under a sub-path, set `BASE_PATH` (for example `BASE_PATH=/crypto-market-data/`) before building; the absolute URLs in `index.html` and `public/` then need to be changed to match.

Verify:

```bash
curl -sI https://crypto-market-data.modelcontextprotocol.name/ | head -1   # HTTP/2 200
curl -sI https://crypto-market-data.modelcontextprotocol.name/llms.txt | grep -i content-type   # text/plain
```

## MCP Server

This repo also bundles a [Model Context Protocol](https://modelcontextprotocol.io) server in [`mcp-server/`](mcp-server/) that exposes the same CoinGecko and DeFiLlama data to AI assistants (Claude Desktop, Cursor, and other MCP clients): live prices, OHLCV candles, trending coins, coin search, DeFi protocol/chain TVL, yields, and stablecoin supplies.

It is published on npm as [`@nirholas/crypto-market-data-mcp`](https://www.npmjs.com/package/@nirholas/crypto-market-data-mcp) and listed in the MCP Registry as `io.github.nirholas/crypto-market-data`. Add it to Claude Code with:

```bash
claude mcp add crypto-market-data -- npx -y @nirholas/crypto-market-data-mcp
```

See [`mcp-server/README.md`](mcp-server/README.md) for the full tool list (11 tools), other clients, and building from source.

## Data Sources

- [CoinGecko](https://www.coingecko.com) - Cryptocurrency prices and market data
- [DeFiLlama](https://defillama.com) - DeFi protocol TVL and yield data

## FAQ

### What is Crypto Market Data?

A React and Vite dashboard of live crypto prices, DeFi protocol TVL, yields and chain TVL, plus an MCP server (`@nirholas/crypto-market-data-mcp`) that gives AI assistants the same data.

### Is it free?

Yes. The dashboard and the MCP server are free to use, with no account and no payment. The source is public but not open source: see the license question below.

### Do I need an API key?

No. The dashboard and the MCP server call the free public CoinGecko and DeFiLlama endpoints. Those endpoints are rate limited, so heavy use can return HTTP 429, which the MCP server reports as a tool error.

### Why does the dashboard say "Failed to load market data"?

Most often the free CoinGecko endpoint answered HTTP 429 (rate limit exceeded). Wait a minute and reload. Responses are cached in memory for 1 minute, so repeated clicks do not add requests.

### Which tools does the MCP server provide?

Eleven: `get_crypto_price`, `get_top_coins`, `get_coin_details`, `get_ohlcv`, `get_trending`, `search_coins`, `get_defi_protocols`, `get_protocol_tvl`, `get_chains_tvl`, `get_defi_yields` and `get_stablecoins`.

### Which MCP clients does it work with?

Any client that launches stdio servers, including Claude Code, Claude Desktop and Cursor. The command is `npx -y @nirholas/crypto-market-data-mcp`.

### What Node.js version is required?

Node.js 18 or newer for the MCP server, which uses the built-in `fetch`. Node.js 20.19 or newer to build the dashboard (Vite 7).

### Where is the dashboard deployed?

On Cloudflare Pages at https://crypto-market-data.modelcontextprotocol.name/. The Deploy section above has the `wrangler` command.

### Is it open source?

The source is public, but the license is all rights reserved. See [LICENSE](LICENSE).

## License

All rights reserved. See [LICENSE](LICENSE).

## Documentation

Live dashboard: **https://crypto-market-data.modelcontextprotocol.name/**

- [Getting started](docs/getting-started.md) covers install and first run.
- [Examples](docs/examples.md) has copy-paste snippets.

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=nirholas/crypto-market-data&type=Date)](https://www.star-history.com/#nirholas/crypto-market-data&Date)

<!-- three.ws:growth -->
## Support the project

If crypto-market-data saves you time, **[star it on GitHub](https://github.com/nirholas/crypto-market-data)**. Stars are how other developers and AI agents find the repositories worth trusting, and they cost you one click.

Know someone who would use it? [Post on X](https://twitter.com/intent/tweet?text=crypto-market-data%3A%20Live%20cryptocurrency%20and%20DeFi%20market%20data&url=https%3A%2F%2Fgithub.com%2Fnirholas%2Fcrypto-market-data) · [Share on Bluesky](https://bsky.app/intent/compose?text=crypto-market-data%3A%20Live%20cryptocurrency%20and%20DeFi%20market%20data%20https%3A%2F%2Fgithub.com%2Fnirholas%2Fcrypto-market-data) · [Share on LinkedIn](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgithub.com%2Fnirholas%2Fcrypto-market-data) · [Submit to Hacker News](https://news.ycombinator.com/submitlink?u=https%3A%2F%2Fgithub.com%2Fnirholas%2Fcrypto-market-data&t=crypto-market-data%3A%20Live%20cryptocurrency%20and%20DeFi%20market%20data) · [Share on Reddit](https://www.reddit.com/submit?url=https%3A%2F%2Fgithub.com%2Fnirholas%2Fcrypto-market-data&title=crypto-market-data%3A%20Live%20cryptocurrency%20and%20DeFi%20market%20data)

## Built for AI agents too

Coding agents and LLM tooling can read this repo directly: [AGENTS.md](./AGENTS.md), [llms.txt](https://crypto-market-data.modelcontextprotocol.name/llms.txt), [llms-full.txt](https://crypto-market-data.modelcontextprotocol.name/llms-full.txt). Point an agent at `https://github.com/nirholas/crypto-market-data` and it has the context it needs.

## More from the same author

- [All repositories by nirholas](https://github.com/nirholas/nirholas#readme): the full catalog, grouped by topic
- [three.ws](https://three.ws): the platform for 3D AI agents with Solana wallets, a skill marketplace and x402 payments
- Questions or ideas: [open an issue](https://github.com/nirholas/crypto-market-data/issues) or [start a discussion](https://github.com/nirholas/crypto-market-data/discussions)

## Contributors

[![Contributors](https://contrib.rocks/image?repo=nirholas/crypto-market-data)](https://github.com/nirholas/crypto-market-data/graphs/contributors)

<!-- /three.ws:growth -->

<!-- nirholas:watermark -->

---

<p align="center">
  Built by <a href="https://github.com/nirholas"><b>nirholas</b></a> · <a href="https://x.com/nichxbt">@nichxbt</a> · <a href="https://github.com/nirholas">github.com/nirholas</a>
</p>

<!-- /nirholas:watermark -->
