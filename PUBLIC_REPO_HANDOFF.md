# Aoexl MCP Public Repo Handoff

This package is prepared to live in a separate public repo so the main monorepo can remain private.

## Intended public repo

```text
git@github-business:rails2track/aoexl-mcp.git
```

## Current public identity

- npm package: `aoexl-mcp`
- MCP Registry name: `io.github.rails2track/aoexl-sign`
- Hosted endpoint: `https://mcp.aoexl.com/mcp`

## Files that belong in the public repo

- `bin/aoexl-mcp.cjs`
- `README.md`
- `package.json`
- `server.json`
- `smithery.yaml`

## Push steps once the repo exists

From this folder:

```bash
cd /Users/aryansingh/repos/compdf_esgin/mcp-connector
git init
git branch -M main
git remote add origin git@github-business:rails2track/aoexl-mcp.git
git add .
git commit -m "Initial public Aoexl MCP connector"
git push -u origin main
```

## npm follow-up

The currently published npm package still points to the old personal GitHub repo in npm metadata. After the public repo exists, publish the next patch release from this folder:

```bash
cd /Users/aryansingh/repos/compdf_esgin/mcp-connector
npm publish --access public
```

That will update the public npm metadata to the new `rails2track` GitHub identity.

## Registry / listing follow-up

After the public repo exists, make sure these listing surfaces use the same identity:

- Smithery listing repo reference
- MCP Registry listing repo reference
- any docs that link to the old personal repo
