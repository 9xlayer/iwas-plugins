# IWAS Antigravity Plugin

Official **Google Antigravity** plugin for **IWAS** (**Intelligent WiFi Access & Presence Service**).

This plugin packages IWAS skills, workspace rules, and MCP configurations into a deployable bundle compliant with the [Antigravity Plugin System](https://antigravity.google/docs/plugins/).

## Included Capabilities

### Skills
- `iwas-network-diagnostics`: Liveness, FreeRADIUS heartbeat, router telemetry, and error event auditing.
- `iwas-session-monitor`: Live session tracking, online user counts, accounting usage per MAC/device.
- `iwas-revenue-digest`: Periodic revenue breakdown, subscription usage, and peak-hour detection.
- `iwas-passpoint` checks venue connectivity and enrollment.
- `iwas-presence` summarizes visits within an authorized venue.
- `iwas-webhooks` investigates failed deliveries.
- `iwas-content-publisher`: Captive portal blog authoring, announcements, and media assets.

### Rules
- `observability-and-diagnostics.md`: Enforces live runtime telemetry over speculation.
- `prefer-mcp-live-data.md`: Prioritizes live IWAS MCP data queries over guessed counts.

### MCP Integration
- Connects directly to the IWAS Model Context Protocol endpoint at `https://getiwas.com/mcp` via SSE.

## OAuth permissions

Version 1.3.0 sends `x-iwas-mcp-profile: plugin` to ask IWAS for the shared OAuth scope list in its initial challenge. This public header never grants access. The remote host controls the request. For a managed client, choose **All plugin tools** in IWAS. This profile applies when the host omits scopes. Eligible reads and renewal start selected. Enable issue triage, blog writing or publishing only when needed and permitted by your role.

If the host sends a narrower request, repeating it cannot add permissions. Reconnect with the needed scopes. For a local stdio alternative, use an approved device client that permits the following request, then configure the host to run `npx -y @iwas/mcp@1.3.0 mcp` instead of the remote entry.

```sh
npx -y @iwas/mcp@1.3.0 login --scopes "location:read router:read session:read analytics:read subscription:read blog:read diagnostics:read blog:write blog:publish diagnostics:write offline_access"
```

## Installation in Antigravity

### Option 1: Workspace Direct (Recommended for Project Repositories)
Copy or symlink this plugin folder into `.agents/plugins/iwas`:
```bash
mkdir -p .agents/plugins
cp -r plugins/dist/antigravity .agents/plugins/iwas
```

### Option 2: Workspace Config (`.agents/plugins.json`)
Register the plugin directory in your project's `.agents/plugins.json`:
```json
{
  "entries": [
    {
      "path": "plugins/dist/antigravity"
    }
  ]
}
```

### Option 3: Global Installation (`~/.gemini/config/plugins.json`)
To make IWAS available across all projects on your machine, add the path to your global configuration:
```json
{
  "entries": [
    {
      "path": "/path/to/iwas/plugins/dist/antigravity"
    }
  ]
}
```
