# 05 — How MCP integrates with AI agents

## The big picture

An AI agent is usually:

- a model (LLM)
- a planner/executor loop (decides what to do next)
- a set of connected tools (MCP servers, built-in tools, etc.)

MCP fits in as the **tool connection layer**.

## How the “agent loop” uses MCP

Beginner-friendly view:

1. You ask: “Update my README based on the design.”
2. The agent thinks: “I need the design → call `figma.get_design_context`.”
3. The host calls the MCP tool on the Figma server.
4. The server returns structured output (code hints, screenshots, metadata).
5. The agent uses that output to decide next steps (e.g., change code, open PR).

This repeats until the goal is done.

## Multi-server workflows (composition)

MCP shines when you chain servers:

- **Design → Code**:
  - Figma MCP: fetch component specs
  - Repo MCP: search/update code
- **Debugging**:
  - Logs MCP: fetch error traces
  - GitHub MCP: search issues/PRs
  - Repo MCP: locate code paths and patch
- **Delivery**:
  - Repo MCP: create branch + commit
  - GitHub MCP: open PR + request review
  - Chat/Slack MCP: post deployment notes

The orchestration logic lives in the agent/host, not inside a single server.

## “How do MCP servers work with other AI agents?”

They work the same way:

- any agent inside a host that supports MCP can connect
- tools/resources are discovered and called the same way

In practice:

- the host exposes a UI listing available servers/tools
- the agent sees tool schemas and chooses calls

## Integration patterns (what to build)

### Pattern A: one server per system

- `github-mcp`
- `figma-mcp`
- `jira-mcp`
- `db-mcp`

Pros: clean ownership, small surface area  
Cons: cross-cutting policy duplicated unless you centralize it

### Pattern B: “gateway/orchestrator” server

One MCP server that internally calls other services.

Pros: centralized auth, audit, policy, caching  
Cons: becomes a big service; needs careful modularity

### Pattern C: hybrid

- small dedicated servers for sensitive systems
- a gateway for shared utilities + low-risk tools

This is common in real teams.

## Practical advice: guardrails that make agents reliable

- **Idempotency**: tools should accept an idempotency key for write operations.
- **Dry-run**: support `dry_run: true` for destructive actions.
- **Confirmation**: require an explicit `confirm_token` for high-risk operations.
- **Pagination**: never return huge lists without paging.
- **Timeouts**: enforce time budgets per tool call.

