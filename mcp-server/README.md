# Crypto Market Data MCP server

[![npm](https://img.shields.io/npm/v/@nirholas/crypto-market-data-mcp?style=flat&logo=npm)](https://www.npmjs.com/package/@nirholas/crypto-market-data-mcp)

`@nirholas/crypto-market-data-mcp` is a [Model Context Protocol](https://modelcontextprotocol.io) (MCP) server that gives AI assistants live cryptocurrency and DeFi market data from the public [CoinGecko](https://www.coingecko.com) and [DeFiLlama](https://defillama.com) APIs: prices, OHLC candles, trending coins, coin search, protocol and chain TVL, yield pools and stablecoins. No API keys required.

```bash
npx -y @nirholas/crypto-market-data-mcp
```

It runs over stdio and works with any MCP client: Claude Desktop, Claude Code, Cursor, and others. It is registered in the [MCP Registry](https://registry.modelcontextprotocol.io) as `io.github.nirholas/crypto-market-data`, and it is the companion to the [Crypto Market Data dashboard](https://crypto-market-data.modelcontextprotocol.name/) in the parent repo.

## Tools

| Tool | Arguments | Description |
|------|-----------|-------------|
| `get_crypto_price` | `ids` (required), `currencies` (default `usd`) | Current price, 24h change, and market cap for one or more coins (comma-separated CoinGecko IDs like `bitcoin,ethereum`) |
| `get_top_coins` | `limit` (default 20, max 100) | Top cryptocurrencies by market cap |
| `get_coin_details` | `id` (required) | Detailed information about a specific coin (e.g. `bitcoin`) |
| `get_ohlcv` | `id` (required), `days` (default 7; 1, 7, 14, 30, 90, 180, or 365) | OHLC candlestick data in USD |
| `get_trending` | none | Trending coins on CoinGecko |
| `search_coins` | `query` (required) | Search coins by name or symbol |
| `get_defi_protocols` | none | Top 50 DeFi protocols by TVL from DeFiLlama (centralized exchanges excluded) |
| `get_protocol_tvl` | `protocol` (required) | TVL history and details for one protocol (slug like `aave` or `uniswap`) |
| `get_chains_tvl` | none | TVL for all blockchain networks |
| `get_defi_yields` | none | Top 50 DeFi yield pools by TVL from DeFiLlama, with APY |
| `get_stablecoins` | none | Stablecoin market data and circulating supplies |

All results are returned as pretty-printed JSON text content.

## MCP client configuration

Claude Code:

```bash
claude mcp add crypto-market-data -- npx -y @nirholas/crypto-market-data-mcp
```

Claude Desktop (`claude_desktop_config.json`), Cursor (`.cursor/mcp.json`) and other clients that take an `mcpServers` map:

```json
{
  "mcpServers": {
    "crypto-market-data": {
      "command": "npx",
      "args": ["-y", "@nirholas/crypto-market-data-mcp"]
    }
  }
}
```

Requires Node.js 18+ (uses the built-in `fetch`). The package also installs a `crypto-market-data-mcp` command (`npm install -g @nirholas/crypto-market-data-mcp`). It prints `Crypto Market Data MCP server running on stdio` to stderr when ready.

Then ask your assistant things like "what's the current price of bitcoin and solana?" or "show me the top DeFi protocols by TVL".

## Build from source

```bash
git clone https://github.com/nirholas/crypto-market-data.git
cd crypto-market-data/mcp-server
npm install
npm run build   # compiles src/index.ts to dist/index.js
npm test        # builds, then runs the server over stdio against the live APIs
npm run dev     # runs tsx src/index.ts without a build step
```

Point a client at the build with `node /absolute/path/to/crypto-market-data/mcp-server/dist/index.js`.

## Notes

- Both upstream APIs are free public endpoints with rate limits; heavy usage can return HTTP 429, which the server surfaces as a tool error.
- Source lives in [`src/index.ts`](src/index.ts); it is a single-file server built on [`@modelcontextprotocol/sdk`](https://www.npmjs.com/package/@modelcontextprotocol/sdk).

## License

All rights reserved. See [LICENSE](LICENSE).
