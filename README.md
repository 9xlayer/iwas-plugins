# IWAS Plugins

Official AI Assistant Plugins & Skills for **IWAS** (**Intelligent WiFi Access & Presence Service**).

This repository contains multi-platform extensions, tools, skills, and model-context protocol (MCP) configurations enabling AI assistants to monitor and manage IWAS deployments.

## Supported Platforms

| Platform | Manifest & Location | Status |
| --- | --- | --- |
| **Grok** | [Installation and OAuth](dist/grok/README.md) | Install from source |
| **Cursor Marketplace** | `.cursor-plugin/marketplace.json`, `cursor/` | Pending Review (Submitted) |
| **Google Antigravity** | `antigravity/plugin.json`, `antigravity/` | Supported |
| **Anthropic Claude** | `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` | Supported |
| **OpenAI / ChatGPT** | `openai/plugin.json` | Supported |
| **Cline** | `cline/` | Supported |

Grok, Cursor, OpenAI and Claude reference the [marketplace icon](https://raw.githubusercontent.com/9xlayer/iwas-plugins/main/assets/logo.svg).
Antigravity bundles the same [SVG](assets/logo.svg). The dark Passage A1 maskable
icon reserves 22.5% on each side for circular and rounded crops. Keep the
full square canvas when uploading. Use the [512 px](assets/logo-512.png)
or [1024 px](assets/logo-1024.png) export for listings that require PNG.
Keep the Cursor manifests aligned with `config/manifest.config.ts`.
Run `pnpm plugins:build` from the IWAS monorepo root to refresh the bundles.

## Included Skills

- **`iwas-network-diagnostics`**: Liveness, FreeRADIUS heartbeat, router telemetry, and error event auditing.
- **`iwas-session-monitor`**: Live Passpoint session tracking, today's connections, and accounting usage per authorization.
- **`iwas-revenue-digest`**: Periodic revenue breakdown and peak-hour detection for SaaS, wallet and historical sales.
- `iwas-passpoint` checks venue connectivity and enrollment.
- `iwas-presence` summarizes visits within an authorized venue.
- `iwas-webhooks` investigates failed deliveries.
- **`iwas-content-publisher`**: Blog authoring, announcements, and media assets.

## Directory Structure

```text
iwas-plugins/
├── .cursor-plugin/
│   └── marketplace.json            # Repo marketplace (source: ./cursor)
├── .claude-plugin/
│   ├── plugin.json                 # Claude plugin manifest (+ shared logo metadata)
│   └── marketplace.json            # Claude marketplace (owner email + homepage)
├── assets/
│   ├── logo.svg                    # Shared marketplace icon
│   ├── logo-512.png
│   └── logo-1024.png
├── antigravity/                    # Antigravity plugin package
│   ├── plugin.json                 # Antigravity manifest
│   ├── mcp_config.json             # Antigravity MCP config
│   ├── rules/                      # Diagnostics & MCP rules
│   └── skills/                     # Synced skills
├── cursor/                         # Cursor Plugin package (Add-from-folder target)
│   ├── .cursor-plugin/
│   │   ├── marketplace.json        # self-source "." for folder install
│   │   └── plugin.json
│   ├── rules/
│   ├── agents/
│   ├── commands/
│   ├── hooks/
│   ├── skills/
│   └── mcp.json
├── grok/                           # Source for the Grok setup guide
├── dist/
│   ├── antigravity/                # Distributable Antigravity plugin package
│   ├── cursor/                     # Built copy of cursor/ (+ refreshed skills)
│   ├── grok/                       # Installable Grok bundle
│   ├── claude/
│   ├── openai/
│   └── iwas-openai-plugin.zip
├── skills/                         # Canonical skills source
├── cline/
├── openai/                         # OpenAI Connected App (logo + screenshots from manifest)
├── config/
├── scripts/
├── LICENSE
└── README.md
```

### Install in Google Antigravity

Antigravity discovers plugins either within a customization root (`.agents/plugins/<name>/`) or explicitly registered in `plugins.json` (see [Antigravity Plugins Guide](https://antigravity.google/docs/plugins/)):

1. Build all plugins: `pnpm plugins:build` (or `pnpm plugins:build:antigravity`).
2. To use inside your project workspace, either:
   - Copy or symlink `plugins/dist/antigravity` to `.agents/plugins/iwas`.
   - Or add `plugins/dist/antigravity` into `.agents/plugins.json`:
     ```json
     {
       "entries": [
         { "path": "plugins/dist/antigravity" }
       ]
     }
     ```
3. For global machine-wide availability, register the path in `~/.gemini/config/plugins.json`.

### Install locally in Cursor

"Add plugins from folder" looks for `.cursor-plugin/marketplace.json` **inside the folder you select**.

1. Build: `pnpm plugins:build` (from monorepo root).
2. Customize → Plugins → **Add from folder**.
3. Select one of:
   - `plugins/cursor`
   - `plugins/dist/cursor`
   - `plugins/` (repo marketplace → loads `./cursor`)
4. Open **Plugins → Configure** on the IWAS plugin and set `CLIENT_ID` and the secret for confidential clients
   (provision with `pnpm mcp:create-client`).

## MCP Client Configuration & Authentication

IWAS exposes a high-performance Model Context Protocol (MCP) endpoint over Server-Sent Events (SSE) and HTTP at:
```text
https://getiwas.com/mcp
```

All agent interactions are authenticated using **OAuth 2.1 with PKCE**, strictly scoped to your tenant organization, and subject to fine-grained role-based access control (RBAC).

IWAS supports three client onboarding mechanisms:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1. CIMD (Client ID Metadata Document)                                       │
│    • Client provides HTTPS URL as client_id (stateless, SSRF-validated)     │
│    • Zero configuration needed in client                                    │
│    • Recommended for: Claude Desktop, modern CIMD-aware IDEs                │
├─────────────────────────────────────────────────────────────────────────────┤
│ 2. DCR (Dynamic Client Registration — RFC 7591)                             │
│    • Client registers dynamically via POST /api/auth/oauth2/register        │
│    • Local Dev: MCP_DCR_MODE=anonymous (Cursor auto-registers unprompted)   │
│    • Production: MCP_DCR_MODE=token (requires Bearer Initial Access Token)  │
├─────────────────────────────────────────────────────────────────────────────┤
│ 3. Static Pre-Registered Credentials                                        │
│    • Operator creates client via CLI; user configures CLIENT_ID/SECRET      │
│    • Recommended for: Production Cursor IDE, CI/CD & Headless Services      │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### Option 1: CIMD (Client ID Metadata Document — Zero Configuration)

For clients that implement the OAuth 2.0 Client ID Metadata Document specification, simply specify the IWAS MCP URL. The client automatically discovers endpoints, verifies the authorization server metadata via `/.well-known/oauth-protected-resource`, and dynamically onboards without prior registration.

Add to your MCP settings (e.g. Claude Desktop or CIMD-compatible client):

```json
{
  "mcpServers": {
    "iwas": {
      "url": "https://getiwas.com/mcp"
    }
  }
}
```

*Flow:* On first tool invocation, your client receives a `401 Unauthorized` challenge, opens your default browser for IWAS sign-in, lets you choose the tenant organization, and approves requested scopes.

---

### Option 2: Dynamic Client Registration (DCR — RFC 7591)

#### 2.1 Local Development / Self-Hosted (`MCP_DCR_MODE=anonymous`)
When running IWAS locally or on internal infrastructure with `MCP_DCR_MODE=anonymous`, clients like Cursor can self-register automatically without credentials:

```json
{
  "mcpServers": {
    "iwas": {
      "url": "https://<your-dev-domain>/mcp"
    }
  }
}
```

> **Security Note:** Anonymous DCR is strictly refused in production (`NODE_ENV=production`) to prevent database denial-of-service and client name spoofing.

#### 2.2 Production DCR with Initial Access Token (`MCP_DCR_MODE=token`)
In secure environments where DCR is permitted with authorization, the deployment operator sets an initial secret:
```bash
MCP_DCR_MODE=token
MCP_DCR_INITIAL_ACCESS_TOKEN=<your-random-high-entropy-token>
```

Your automated onboarding script or client registers dynamically by passing the initial access token:

```bash
curl -X POST https://getiwas.com/api/auth/oauth2/register \
  -H "Authorization: Bearer <MCP_DCR_INITIAL_ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "client_name": "Cursor Agent",
    "redirect_uris": ["http://localhost:8787/callback"],
    "grant_types": ["authorization_code", "refresh_token"],
    "response_types": ["code"],
    "scope": "diagnostics:read location:read router:read session:read analytics:read subscription:read blog:read offline_access"
  }'
```

The response returns `client_id` and `client_secret` (or client registration access token) to plug into your client.

---

### Option 3: Static Pre-Registered Credentials (Recommended for Production Cursor)

Because the Cursor IDE's MCP interface currently has no input field for an Initial Access Token, the production-safe standard for Cursor is using **Static Credentials**.

#### Step 1: Provision Client (Operator CLI)
Run the provisioning command on your IWAS server:

```bash
pnpm mcp:create-client -- \
  --client-id cursor \
  --name "Cursor IDE" \
  --redirect-uri http://localhost:8787/callback \
  --redirect-uri https://www.cursor.com/agents/mcp/oauth/callback \
  --redirect-uri cursor://anysphere.cursor-mcp/oauth/callback \
  --scopes "diagnostics:read,location:read,router:read,session:read,analytics:read,subscription:read,blog:read,offline_access" \
  --apply
```

#### Step 2: Configure Client in Cursor (`.cursor/mcp.json` or Settings)
Add the static credentials to your Cursor configuration:

```json
{
  "mcpServers": {
    "iwas": {
      "url": "https://getiwas.com/mcp",
      "auth": {
        "CLIENT_ID": "cursor",
        "CLIENT_SECRET": "<your-provisioned-client-secret>",
        "scopes": [
          "diagnostics:read",
          "location:read",
          "router:read",
          "session:read",
          "analytics:read",
          "blog:read",
          "subscription:read",
          "offline_access"
        ]
      }
    }
  }
}
```

> **IMPORTANT (`offline_access`):** Always include `"offline_access"` in `scopes`. Without it, OAuth access tokens expire after 1 hour with no automatic refresh, forcing you to re-authenticate manually.

---

### Scope Catalog Reference

The Cursor defaults grant read access and request refresh support. Add `diagnostics:write`, `blog:write` or `blog:publish` only for approved operations. Update both the registered client and client configuration, then authorize again. Existing grants may need to be revoked.


| Scope | Capability |
| :--- | :--- |
| `diagnostics:read` | Platform/network health, error events, spans, and FreeRADIUS heartbeat (`iwas-network-diagnostics`). |
| `location:read` / `router:read` | Resolve venues and inspect router connectivity. |
| `subscription:read` | Inspect subscription limits and usage. |
| `diagnostics:write` | Triage issues (resolve/ignore) via diagnostics tools. |
| `session:read` | Monitor active Passpoint sessions and accounting usage (`iwas-session-monitor`). |
| `analytics:read` | Inspect revenue, Presence visits and webhook deliveries (`iwas-revenue-digest`, `iwas-presence`, `iwas-webhooks`). |
| `blog:read` / `blog:write` / `blog:publish` | Author and publish blog articles and venue announcements (`iwas-content-publisher`). |
| `offline_access` | Enables silent token rotation and background renewal without re-prompting. |

---

## Validation

Validate the Grok bundle and Cursor marketplace manifest.

```bash
grok plugin validate "$PWD/dist/grok"
node scripts/validate-template.mjs
```

## Security & Privacy

- Communications with the IWAS API use TLS encryption.
- MCP tools adhere to strict role-based access control (RBAC) and OAuth 2.0 / bearer token authorization.
- Privacy Policy: [https://getiwas.com/privacy](https://getiwas.com/privacy)
- Terms of Service: [https://getiwas.com/terms](https://getiwas.com/terms)

## License

MIT © [9xlayer](https://getiwas.com)
