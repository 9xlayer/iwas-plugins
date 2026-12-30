# IWAS for Grok

Monitor Passpoint connectivity, Presence visits, webhook deliveries, sessions, revenue and service health. Review IWAS news or prepare a draft. The seven skills use one remote MCP server and ship under the MIT license.

## Install from source

From a checkout of [iwas-plugins](https://github.com/9xlayer/iwas-plugins), run the following commands and review the trust prompt.

```sh
grok plugin validate "$PWD/dist/grok"
grok plugin install "$PWD/dist/grok"
```

Open `/plugins` to check that IWAS is enabled. In `/mcps`, select **iwas** and sign in through the browser. Verify the organization and requested permissions before approving. The server at `https://getiwas.com/mcp` requires an IWAS account and an OAuth client accepted by the deployment. Installing skills alone grants no access.

If client registration is restricted, ask the deployment operator for an approved OAuth client. Alternatively, disable the remote entry and configure a local stdio server using the [IWAS MCP CLI](https://www.npmjs.com/package/@iwas/mcp). Run `npx -y @iwas/mcp@1.3.0 login` in your terminal first. Use command `npx` with arguments `["-y", "@iwas/mcp@1.3.0", "mcp"]` for the local server. Never put tokens in chat, the plugin or source control.

## OAuth permissions

Version 1.3.0 sends `x-iwas-mcp-profile: plugin` to ask IWAS for the shared OAuth scope list in its initial challenge. This public header never grants access. The remote host controls the request. For a managed client, choose **All plugin tools** in IWAS. This profile applies when the host omits scopes. Eligible reads and renewal start selected. Enable issue triage, blog writing or publishing only when needed and permitted by your role.

If the host sends a narrower request, repeating it cannot add permissions. Reconnect with the needed scopes. For a local stdio alternative, use an approved device client that permits the following request, then configure the host to run `npx -y @iwas/mcp@1.3.0 mcp` instead of the remote entry.

```sh
npx -y @iwas/mcp@1.3.0 login --scopes "location:read router:read session:read analytics:read subscription:read blog:read diagnostics:read blog:write blog:publish diagnostics:write offline_access"
```

## Verify access

Ask Grok to list the venues you can access, check router health at one venue, or summarize failed webhook deliveries over the last day. Tools and prompts depend on your deployment, role and OAuth grant.

Use read scopes for monitoring. Venue and router checks require `location:read` and `router:read`. Enrollment and accounting require `session:read`. Visits, deliveries and revenue use `analytics:read`. Plan limits use `subscription:read`. Diagnostics and news use `diagnostics:read` and `blog:read`. Grant write or publish permissions only for intended changes. Review each change before approving it.

[Privacy](https://getiwas.com/privacy) · [Terms](https://getiwas.com/terms) · [Support](mailto:support@getiwas.com)
