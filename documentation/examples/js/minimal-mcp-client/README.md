# minimal-mcp-client (connects to local server)

## What this is

This is a small script that:

- spawns the sibling MCP server (`../minimal-mcp-server`) using **stdio**
- lists available tools
- calls:
  - `hello({ name: "beginner" })`
  - `add({ a: 2, b: 5 })`

## Run

From this folder:

```bash
npm install
npm start
```

Expected output includes the tool list and results from both tool calls.

