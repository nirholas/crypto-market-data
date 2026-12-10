// Runs the built server (dist/index.js) over stdio against the live public APIs,
// and checks the package is the one server.json registers with the MCP Registry.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const read = (rel) => JSON.parse(readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8"));
const pkg = read("../package.json");
const serverJson = read("../../server.json");

let client;

before(async () => {
  client = new Client({ name: "crypto-market-data-test", version: "1.0.0" });
  await client.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: [fileURLToPath(new URL("../dist/index.js", import.meta.url))],
      stderr: "ignore",
    })
  );
});

after(async () => {
  await client?.close();
});

const callJson = async (name, args = {}) => {
  const res = await client.callTool({ name, arguments: args });
  assert.notEqual(res.isError, true, `${name} failed: ${res.content?.[0]?.text}`);
  return JSON.parse(res.content[0].text);
};

test("package is the one server.json registers, at the same version", () => {
  assert.equal(pkg.mcpName, serverJson.name);
  const npmEntry = serverJson.packages.find((p) => p.registryType === "npm");
  assert.equal(npmEntry.identifier, pkg.name);
  assert.equal(npmEntry.version, pkg.version);
  assert.equal(serverJson.version, pkg.version);
});

test("serverInfo reports the installed package version", () => {
  assert.equal(client.getServerVersion()?.version, pkg.version);
});

test("lists all 11 tools", async () => {
  const { tools } = await client.listTools();
  assert.deepEqual(
    tools.map((t) => t.name).sort(),
    [
      "get_chains_tvl",
      "get_coin_details",
      "get_crypto_price",
      "get_defi_protocols",
      "get_defi_yields",
      "get_ohlcv",
      "get_protocol_tvl",
      "get_stablecoins",
      "get_top_coins",
      "get_trending",
      "search_coins",
    ]
  );
});

test("get_defi_yields returns up to 50 yield pools", async () => {
  const pools = await callJson("get_defi_yields");
  assert.ok(Array.isArray(pools) && pools.length > 0 && pools.length <= 50);
  assert.ok(typeof pools[0].pool === "string" && typeof pools[0].apy !== "undefined");
});

test("get_defi_protocols returns DeFi protocols only, largest TVL first", async () => {
  const protocols = await callJson("get_defi_protocols");
  assert.ok(protocols.length > 0 && protocols.length <= 50);
  assert.deepEqual(protocols.filter((p) => p.category === "CEX").map((p) => p.name), []);
  for (let i = 1; i < protocols.length; i++) assert.ok((protocols[i - 1].tvl ?? 0) >= (protocols[i].tvl ?? 0));
});
