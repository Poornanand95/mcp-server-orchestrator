# 01 — What is MCP?

## The problem MCP solves

Large Language Models (LLMs) are great at generating and reasoning about text, but they are **not automatically connected to your real systems**:

- your filesystem
- GitHub
- Figma
- databases
- internal APIs
- logs/monitoring tools

If you want an AI agent to do real work (read a file, create a ticket, query logs), you need a safe, structured way for the agent to ask for those actions and for your system to provide the results.

## The idea

**MCP (Model Context Protocol)** is a standard way for an AI “host” (like an IDE agent) to connect to external capabilities provided by “servers”.

- **Host**: the app that contains the AI agent (Cursor, Claude Desktop, your custom agent runner).
- **MCP server**: a process that exposes capabilities (tools) and information (resources).
- **Client**: the piece inside the host that speaks MCP to the server.

Put simply:

- The **agent** decides *what it wants to do* (e.g., “list files”, “create a diagram”).
- The **host** sends a structured request to an **MCP server**.
- The **server** executes that request (with whatever permissions you allow) and returns a structured response.

## Why it’s useful

- **Standard interface**: tools/resources look the same to the agent regardless of what they connect to.
- **Safer than “just run shell”**: servers can enforce authentication, allowlists, validation, rate limits, and redaction.
- **Composable**: one agent can use multiple MCP servers at once (e.g., GitHub + Figma + internal APIs).
- **Shareable**: you can reuse the same MCP server across many agents/hosts.

## A quick mental model (beginner-friendly)

Think of MCP like “USB for AI tools”:

- The host is the laptop.
- The MCP server is a device.
- Tools/resources are the device’s functions and data.
- MCP is the plug + protocol that makes the connection consistent.

## What MCP servers typically provide

- **Tools**: actions with inputs/outputs (e.g., `search_repo`, `create_issue`, `run_query`).
- **Resources**: read-only data that can be referenced (e.g., `repo://README.md`, `figma://file/abc`).
- **Prompts (optional)**: reusable prompt templates for the agent, often used to standardize workflows.

## Where this fits in an “orchestrator”

An “orchestrator” usually means one (or both) of these:

- **A bundle of MCP servers**: many servers, each integrating one system (GitHub, Figma, DB, etc.).
- **A coordinator**: something that routes, composes, or enforces policy across servers (auth, auditing, tenancy, quotas).

Even if you start with one small server, the same concepts scale to dozens.

