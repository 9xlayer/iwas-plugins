export interface PluginManifestConfig {
  id: string;
  name: string;
  fullName: string;
  version: string;
  developer: {
    name: string;
    website: string;
    email?: string;
  };
  branding: {
    category: string;
    descriptionHuman: string;
    descriptionModel: string;
    logoUrl: string;
    screenshots?: string[];
  };
  mcp: {
    serverUrl: string;
    transport: 'sse' | 'stream' | 'http';
    authType: 'oauth2' | 'bearer' | 'none';
    authorizationUrl?: string;
    tokenUrl?: string;
  };
  legal: {
    privacyPolicyUrl: string;
    termsOfServiceUrl: string;
  };
  starterPrompts: string[];
  activeSkills: string[];
}

export const iwasPluginManifest: PluginManifestConfig = {
  id: 'iwas',
  name: 'IWAS',
  fullName: 'IWAS – Intelligent WiFi Access & Presence Service',
  version: '1.2.0',
  developer: {
    name: '9xlayer',
    website: 'https://getiwas.com',
    email: 'support@getiwas.com',
  },
  branding: {
    category: 'Business',
    descriptionHuman:
      'Monitor IWAS Passpoint connectivity, Presence visits, webhook failures, sessions and revenue. Review or publish news with explicit approval.',
    descriptionModel:
      'Use IWAS to inspect venue routers, Passpoint enrollment, Presence visits, webhook deliveries, subscription usage, diagnostics, sessions and revenue. Confirm any content changes before writing.',
    logoUrl: 'https://raw.githubusercontent.com/9xlayer/iwas-plugins/main/assets/logo.svg',
    screenshots: [
      'https://getiwas.com/screenshots/diagnostics.jpg',
      'https://getiwas.com/screenshots/revenue.jpg',
      'https://getiwas.com/screenshots/sessions.jpg',
    ],
  },
  mcp: {
    serverUrl: 'https://getiwas.com/mcp',
    transport: 'sse',
    authType: 'oauth2',
    authorizationUrl: 'https://getiwas.com/api/auth/oauth2/authorize',
    tokenUrl: 'https://getiwas.com/api/auth/oauth2/token',
  },
  legal: {
    privacyPolicyUrl: 'https://getiwas.com/privacy',
    termsOfServiceUrl: 'https://getiwas.com/terms',
  },
  starterPrompts: [
    '@IWAS, check network health and diagnose any router or RADIUS issues.',
    '@IWAS, investigate recent system errors and triage open issues.',
    '@IWAS, trace request {requestId} and inspect failure timeline.',
    '@IWAS, produce a revenue digest for today.',
    '@IWAS, how many active Passpoint sessions are currently online?',
    '@IWAS, check Passpoint enrollment and router health at my venue.',
    '@IWAS, summarize Presence visits for the last seven days.',
    '@IWAS, investigate failed webhook deliveries over the last 24 hours.',
    '@IWAS, list recent blog posts.',
  ],
  activeSkills: [
    'iwas-network-diagnostics',
    'iwas-revenue-digest',
    'iwas-session-monitor',
    'iwas-passpoint',
    'iwas-presence',
    'iwas-webhooks',
    'iwas-content-publisher',
  ],
};
