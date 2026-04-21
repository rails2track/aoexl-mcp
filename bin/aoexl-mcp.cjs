#!/usr/bin/env node

const { spawnSync } = require("node:child_process");

const apiKey = process.env.AOEXL_API_KEY;

if (!apiKey) {
  console.error("AOEXL_API_KEY is required");
  process.exit(1);
}

const endpoint = process.env.AOEXL_MCP_URL || "https://mcp.aoexl.com/mcp";
const args = [
  "-y",
  "mcp-remote",
  endpoint,
  "--header",
  `Authorization: Bearer ${apiKey}`,
  ...process.argv.slice(2),
];

const result = spawnSync("npx", args, {
  stdio: "inherit",
  shell: process.platform === "win32",
});

if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}

process.exit(result.status ?? 0);
