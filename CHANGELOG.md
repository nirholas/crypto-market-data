# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [mcp-server 1.0.1] - 2026-12-10

### Added

- The MCP server is published on npm as `@nirholas/crypto-market-data-mcp` (run it with `npx -y @nirholas/crypto-market-data-mcp`) and registered as `io.github.nirholas/crypto-market-data`.
- `npm test` in `mcp-server/` runs the built server over stdio against the live APIs.

### Fixed

- `get_defi_yields` always failed with HTTP 404: it called `api.llama.fi/pools`; it now calls `yields.llama.fi/pools`.
- `get_defi_protocols` returned centralized exchanges (15 of the top 50); it now excludes DeFiLlama's `CEX` category.
- serverInfo reports the installed package version instead of a hardcoded `1.0.0`.

## [1.0.0] - 2026-02-11

### Added

- Initial release
