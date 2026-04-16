# minimal-mcp-server (stdio)

## What this is

A tiny MCP server that exposes two tools:

- `hello({ name })`
- `add({ a, b })`

It uses **stdio transport**, which is the most common pattern for local MCP servers (the host spawns the server and talks over stdin/stdout).

## Run

From this folder:

```bash
npm install
npm start
```

You won’t see much output because the server is waiting for an MCP client to connect over stdio.

To see it working end-to-end, run the sibling client example:

- `../minimal-mcp-client`

