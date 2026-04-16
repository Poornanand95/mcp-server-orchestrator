# 02 — Core MCP concepts (beginner)

## The main actors

- **AI model**: the LLM generating reasoning and text.
- **Agent**: the “persona + workflow runner” around the model (decides when to call tools).
- **Host application**: the product embedding the agent (IDE, desktop app, web app).
- **MCP client**: code in the host that speaks MCP.
- **MCP server**: a separate process exposing tools/resources to the host.

## Tools vs resources (high level)

- **Tool** = “do something”
  - Input: JSON (validated by schema)
  - Output: structured content
  - Example: `create_github_issue({ title, body })`
- **Resource** = “read something”
  - Addressed by a URI
  - Example: `repo://docs/api.md` or `figma://file/XYZ/node/123`

Some servers only provide tools, some only resources, most provide both.

## Transports (how the host talks to the server)

You’ll commonly see MCP servers run with:

- **stdio**: the host launches the server as a child process and communicates over stdin/stdout
  - Good for local development
  - Easy to sandbox via process permissions
- **HTTP / SSE / WebSocket** (host-dependent): the server runs as a network service
  - Good for shared servers, remote access, multi-user setups

The core idea stays the same: the host sends JSON messages, the server responds with JSON messages.

## Schemas (why tools are reliable)

Each tool publishes an **input schema** describing:

- required fields
- field types (string/number/array/object)
- constraints (min/max, enums, patterns)

This enables:

- better UI in hosts (auto-generated forms)
- safer execution (validation before running)
- more reliable agent behavior (the model sees constraints)

## A typical lifecycle

1. **Host starts** and loads a list of MCP servers (config).
2. For each server:
   - host connects (stdio or network)
   - host asks “what tools/resources do you have?”
3. Agent chooses a tool to call based on user request.
4. Host calls tool with JSON input.
5. Server executes and returns results.

## Security model (crucial)

MCP is powerful, so treat it like giving an API key to automation.

Good defaults:

- **Least privilege**: a server should only do what it must.
- **Explicit allowlists**: only allow specific actions/paths/domains.
- **Redaction**: never return secrets in tool outputs.
- **Audit logs**: log tool calls + parameters (sanitized) + outcomes.
- **Rate limiting**: protect upstream systems.

## Why “orchestrators” exist

When you have multiple servers, you usually also need:

- common auth handling (SSO/OAuth, API keys)
- common policy (deny certain tools on prod, restrict file paths)
- shared utilities (retry, caching, pagination)
- observability (metrics, traces, audit logs)

An orchestrator can be a codebase that standardizes these concerns.

