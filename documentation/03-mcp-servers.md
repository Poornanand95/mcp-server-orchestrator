# 03 — MCP servers: how they work

## What is an MCP server?

An MCP server is a program (usually a Node/Python/Go process) that:

- exposes a list of **tools** (actions) and **resources** (read-only context),
- receives structured requests from an MCP client,
- executes those requests against real systems (APIs, files, databases),
- returns structured results that an AI agent can use.

The server is where you put:

- authentication to upstream systems (OAuth, API keys, SSO)
- input validation and policy checks
- retry/backoff and error normalization
- redaction of sensitive data
- audit logging

## The shape of a server (conceptual)

Most servers follow this pattern:

- define metadata: name, version
- register tools with JSON schemas
- (optionally) register resources with URIs
- start listening on a transport (stdio or HTTP)

## A “tool” is an RPC endpoint

You can think of each tool like an RPC method:

- **tool name**: stable identifier (`search_repo`)
- **input schema**: JSON Schema for parameters
- **handler**: function that runs the action
- **result**: usually “content” blocks (text, JSON) for the host to show and/or feed to the model

## Error handling (what good servers do)

Good servers:

- return predictable error types/messages
- include user-safe messages (no secrets)
- include diagnostic details only when safe
- normalize upstream errors (timeouts, 403s, 404s)

## Policy and safety (must-have in real orgs)

Examples of server-side policies:

- allow only certain GitHub orgs/repos
- allow file reads only under a workspace path
- block tool calls that try to exfiltrate secrets (`/etc/passwd`, cloud metadata)
- enforce “no production changes” unless a specific approval token is present

This is why servers are better than giving an agent unrestricted shell/network access.

## How servers “work with other AI agents”

Servers do **not** talk to the model directly. They talk to the **host**.

Multiple agents can use the *same* server if they can connect to it, for example:

- Cursor agent + your custom CLI agent both connect to `github-mcp`
- One agent uses `figma-mcp` to fetch design context, then uses `repo-mcp` to implement code changes

The **composition** happens in the agent/host layer:

- agent decides: “call server A, then server B”
- host executes tool calls and returns results
- agent uses results to plan next steps

## Stdio vs network: which should you choose?

- **Stdio** is simplest:
  - host launches server locally
  - permissions are inherited from the user/process
  - great for development and single-user workflows
- **Network server** is better when:
  - you want a shared, centrally managed service
  - you need enterprise auth, auditing, quotas
  - you want the same tools used by many people

## Deployment (practical advice)

If you deploy an MCP server in a company:

- run it like any other internal API
- require auth (mTLS/OAuth)
- log tool calls (sanitized)
- rate limit
- treat tool handlers like production endpoints (timeouts, retries, circuit breakers)

