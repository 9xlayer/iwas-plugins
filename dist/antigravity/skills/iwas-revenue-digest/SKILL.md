---
name: iwas-revenue-digest
description: Produce daily or periodic revenue digests and analyze hourly revenue trends for IWAS SaaS, wallet and retained historical sales.
---

# IWAS Revenue Digest Skill

Use this skill when the user asks to:
- "Summarize revenue for today or this week."
- "Show peak earning hours."
- "Compare current SaaS or wallet revenue with historical guest sales."

## Workflow Procedure

1. **High-Level Financial Overview:**
   - Call `get_dashboard_stats` to retrieve:
     - `earningsToday`, `earningsChange`
     - `monthlyRevenue`, `monthlyExpenses`, and `profit`
     - `activeUsersCount`, `usageGb`

2. **Granular Revenue Breakdown:**
   - Call `get_revenue_breakdown` to extract hourly and daily revenue.
   - Treat any remaining package rows as historical guest sales, not a live catalog.

3. **Deliver Digest Report:**
   - Provide a clean executive summary including today's total and growth rate.
   - Include a concise Markdown table showing peak earning windows.
   - Do not recommend voucher campaigns or guest package promotions. Guest WiFi sales are retired.
