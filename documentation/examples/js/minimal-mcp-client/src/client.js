import path from "node:path";
import { fileURLToPath } from "node:url";

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// This client spawns the sibling minimal server project.
const serverEntry = path.resolve(
  __dirname,
  "../../minimal-mcp-server/src/server.js",
);

const transport = new StdioClientTransport({
  command: "node",
  args: [serverEntry],
});

const client = new Client(
  { name: "minimal-mcp-client", version: "0.1.0" },
  { capabilities: {} },
);

await client.connect(transport);

const tools = await client.listTools();
console.log("Available tools:", tools.tools.map((t) => t.name));

const hello = await client.callTool({
  name: "hello",
  arguments: { name: "beginner" },
});
console.log("hello() ->", hello);

const add = await client.callTool({
  name: "add",
  arguments: { a: 2, b: 5 },
});
console.log("add() ->", add);

await client.close();

