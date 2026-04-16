import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

/**
 * Minimal MCP server (stdio transport).
 *
 * Exposes:
 * - tool: hello({ name })
 * - tool: add({ a, b })
 *
 * This is intentionally tiny: it exists to show the MCP shape end-to-end.
 */

const server = new Server(
  { name: "minimal-mcp-server", version: "0.1.0" },
  {
    capabilities: {
      tools: {},
    },
  },
);

server.tool("hello", { name: z.string().min(1).default("world") }, async ({ name }) => {
  return {
    content: [
      {
        type: "text",
        text: `Hello, ${name}! (from MCP server)`,
      },
    ],
  };
});

server.tool("add", { a: z.number(), b: z.number() }, async ({ a, b }) => {
  const sum = a + b;
  return {
    content: [
      { type: "text", text: `sum=${sum}` },
      { type: "json", json: { a, b, sum } },
    ],
  };
});

const transport = new StdioServerTransport();
await server.connect(transport);

