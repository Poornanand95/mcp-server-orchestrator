# 04 — Tools and resources (deep dive)

## Tools

A **tool** is a function the agent can call.

### Tool design checklist

- **Stable name**: don’t rename often; treat it like an API.
- **Small inputs**: keep parameters focused and composable.
- **Strong schema**: validate required fields, allowed enums, string patterns.
- **Deterministic outputs**: return structured JSON (and optionally human-readable text).
- **Safety**: enforce allowlists and redact secrets.
- **Observability**: log call + duration + status (without leaking sensitive data).

### Example tool

`search_docs({ query, limit })` could:

- validate `limit` is between 1 and 50
- search markdown files under a docs folder
- return results as:
  - a text summary for the UI
  - a JSON array for the model to reason about

## Resources

A **resource** is read-only information identified by a URI.

Examples:

- `repo://README.md`
- `logs://service/orders?since=15m`
- `figma://file/abc/node/123`

Resources are useful because the agent can:

- reference them in prompts (“use `repo://README.md`”)
- request content when needed (instead of dumping everything up front)

## Prompts (optional but powerful)

Some MCP stacks support “prompts” as reusable templates, e.g.:

- “Create a PR summary”
- “Investigate an incident”

Benefits:

- consistent workflows
- faster onboarding for beginners
- less prompt drift across agents

## How an agent typically uses tools/resources

An agent generally follows:

- **Decide**: which tool helps achieve the user goal
- **Call**: tool with minimal parameters
- **Inspect**: tool output
- **Plan next**: more tool calls or code changes

The agent can call tools in a loop, but the server should still guard against abuse or unsafe actions.

## Good vs bad tool boundaries

Bad tool:

- `do_everything({ user_request_text })`

Why it’s bad:

- unpredictable
- hard to validate
- encourages hidden behavior

Better tools:

- `list_repos()`
- `search_issues({ query })`
- `create_issue({ repo, title, body })`

Each tool is simple, testable, and safe.

