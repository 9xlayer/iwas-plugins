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
| **OpenAI / ChatGPT** | [Agent Plugins ZIP](dist/iwas-openai-plugin.zip) | Private testing |
| **Cline** | `cline/` | Supported |

Grok, Cursor and Claude reference the [marketplace icon](https://raw.githubusercontent.com/9xlayer/iwas-plugins/main/assets/logo.svg).
OpenAI bundles the 512 px PNG.
Antigravity bundles the same [SVG](assets/logo.svg). The dark Passage A1 maskable
icon reserves 22.5% on each side for circular and rounded crops. Keep the
full square canvas when uploading. Use the [512 px](assets/logo-512.png)
or [1024 px](assets/logo-1024.png) export for listings that require PNG.
Keep the Cursor manifests aligned with `config/manifest.config.ts`.
Run `pnpm plugins:build` from the IWAS monorepo root to refresh the bundles.
Version 1.3.0 uses the same seven skills across all five public bundles. Upgrade
the IWAS backend first, review managed clients and reconnect for new permissions.
The optional stdio CLI has its own version independent of the plugin release.

## OpenAI private testing

Run `pnpm plugins:build:openai` in the IWAS monorepo. The ZIP includes all seven
skills, including Content Publisher. Its OAuth request includes the same seven
reads, two writes, blog publishing and renewal as the other full bundles.
Only eligible reads and renewal start selected. Existing connections need fresh
consent for additional access. Account and organization limits still apply.

In [ChatGPT Plugins](https://chatgpt.com/plugins), add a custom MCP server at
`https://getiwas.com/mcp` using OAuth. Test `read_service_health` first. Use a
dedicated account with sample data for tenant-specific workflows. Testing the
connection alone does not install the packaged skills.

The OpenAI ZIP uses the registered client `iwas-openai` with `client_secret_basic`.
Enter the secret only in the OpenAI dashboard. The ZIP pins the MCP resource
and six read scopes plus `offline_access` in `baseScopes`. Keep the full client
allowlist for role-eligible tool-level authorization. An empty `defaultScopes` array avoids
adding other provider defaults. Preserve the server-level
`extensions.com.openai.auth` required by the [OpenAI upload guide](https://developers.openai.com/plugins/deploy/submission).
The base Agent Plugins 1.0.0 MCP schema rejects this vendor extension.
Never place client secrets or tokens in a bundle.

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
├── openai/                         # OpenAI manifests and packaged icon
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
    "scope": "location:read router:read session:read analytics:read subscription:read blog:read diagnostics:read blog:write blog:publish diagnostics:write offline_access"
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
  --scopes "location:read,router:read,session:read,analytics:read,subscription:read,blog:read,diagnostics:read,blog:write,blog:publish,diagnostics:write,offline_access" \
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
          "location:read",
          "router:read",
          "session:read",
          "analytics:read",
          "subscription:read",
          "blog:read",
          "diagnostics:read",
          "blog:write",
          "blog:publish",
          "diagnostics:write",
          "offline_access"
        ]
      }
    }
  }
}
```

> **IMPORTANT (`offline_access`):** Include `"offline_access"` for automatic renewal. Without renewal, sign in again when the token expires.

---

### Scope Catalog Reference

Register the **All plugin tools** profile once for the seven-skill bundle. Before switching an existing client, review the difference in **System Admin → AI Agents**. Users reconnect to approve additional scopes. Eligible reads and renewal are selected by default. Users may decline renewal. Issue triage requires explicit `diagnostics:write`. Publishing requires both `blog:write` and `blog:publish`. IWAS still checks account roles and organization access.

Cursor, Claude Code and ChatGPT include this request in their manifests. Grok Terminal and Antigravity send a public discovery header so IWAS can suggest the same request in the initial 401 response. A host may ignore the suggestion. A matching managed profile supplies the request only when the host omits scopes. If the host sends fewer scopes, reconnect with the required request or use an approved CLI connection. Claude Desktop has a separate read-only preset.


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
