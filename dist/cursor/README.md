# IWAS Cursor Plugin

> **IWAS** — Intelligent WiFi Access & Presence Service
>
> **Status:** Pending Review (Submitted to Cursor Marketplace)

Distribute Passpoint diagnostics, live session monitoring, revenue reporting, and content publishing directly into Cursor.

## Features

- **Network Diagnostics (`iwas-network-diagnostics`)**: Comprehensive health checks for IWAS API, FreeRADIUS gateway heartbeat, WireGuard VPN tunnels, and router status.
- **Session Monitor (`iwas-session-monitor`)**: Real-time Passpoint session auditing, accounting metrics, and authorization history.
- **Revenue Digest (`iwas-revenue-digest`)**: Daily and periodic revenue digests and peak-hour analysis for SaaS, wallet and historical sales.
- `iwas-passpoint` checks venue connectivity and enrollment.
- `iwas-presence` summarizes visits within an authorized venue.
- `iwas-webhooks` investigates failed deliveries.
- **Content Publisher (`iwas-content-publisher`)**: Author and manage blog articles, venue announcements, and news.

## MCP Configuration & Setup in Cursor

IWAS connects to Cursor via **OAuth 2.1** over SSE and HTTP at:
```text
https://getiwas.com/mcp
```

Use the plugin settings to enter the registered client ID. Provide a secret only for confidential clients. For a public PKCE client using manual configuration, omit the secret field. Keep credentials outside shared project files.

Register the **All plugin tools** profile once for the seven-skill bundle. Before switching an existing client, review the difference in **System Admin → AI Agents**. Users reconnect to approve additional scopes. Eligible reads and renewal are selected by default. Users may decline renewal. Issue triage requires explicit `diagnostics:write`. Publishing requires both `blog:write` and `blog:publish`. IWAS still checks account roles and organization access.

### 1. Production Setup (Static Credentials — Recommended)

Because Cursor's UI does not currently prompt for Initial Access Tokens, production environments use pre-registered static credentials:

1. **Ask your IWAS deployment operator** to provision a client ID and secret via:
   ```bash
   pnpm mcp:create-client -- --client-id cursor --name "Cursor IDE" --redirect-uri http://localhost:8787/callback --redirect-uri https://www.cursor.com/agents/mcp/oauth/callback --redirect-uri cursor://anysphere.cursor-mcp/oauth/callback --scopes "location:read,router:read,session:read,analytics:read,subscription:read,blog:read,diagnostics:read,blog:write,blog:publish,diagnostics:write,offline_access" --apply
   ```

2. **For manual setup, configure the server in your private Cursor settings. Avoid a duplicate plugin connection.**
   ```json
   {
     "mcpServers": {
       "iwas": {
         "url": "https://getiwas.com/mcp",
         "auth": {
           "CLIENT_ID": "cursor",
           "CLIENT_SECRET": "<your-client-secret>",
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
   > **Note on `offline_access`:** Always specify `"offline_access"` to obtain a refresh token. Without it, access tokens expire after 1 hour, requiring repeated manual sign-in.

### 2. Local Development (Automatic DCR)

When connecting to a local IWAS instance running with `MCP_DCR_MODE=anonymous`:
```json
{
  "mcpServers": {
    "iwas": {
      "url": "https://<your-dev-domain>/mcp"
    }
  }
}
```
Cursor automatically registers dynamically upon first call.

### 3. DCR with Initial Access Token (RFC 7591)

If your environment runs with `MCP_DCR_MODE=token`, register via HTTP before adding to Cursor:
```bash
curl -X POST https://getiwas.com/api/auth/oauth2/register \
  -H "Authorization: Bearer <MCP_DCR_INITIAL_ACCESS_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "client_name": "Cursor IDE",
    "redirect_uris": ["http://localhost:8787/callback"],
    "grant_types": ["authorization_code", "refresh_token"],
    "response_types": ["code"],
    "scope": "location:read router:read session:read analytics:read subscription:read blog:read diagnostics:read blog:write blog:publish diagnostics:write offline_access"
  }'
```
Use the returned `client_id` and `client_secret` in your `.cursor/mcp.json`.

## License

MIT © [9xlayer](https://getiwas.com)
