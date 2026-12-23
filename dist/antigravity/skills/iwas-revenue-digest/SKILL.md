---
name: iwas-revenue-digest
description: Produce daily or periodic SaaS revenue and network operations digests for IWAS subscriptions and retained historical sales.
---

# IWAS Revenue Digest Skill

Use this skill when the user asks to:
- "Summarize SaaS revenue and fleet status for today or this week."
- "Compare current SaaS subscription revenue with retained historical guest sales."

## Workflow Procedure

1. **High-Level Overview:**
   - Call `get_dashboard_stats` to retrieve active users, SaaS earnings, monthly revenue, and router fleet health.

2. **Revenue Breakdown:**
   - Call `get_revenue_breakdown` to inspect SaaS revenue and retained historical records.
   - Treat any remaining package rows as historical guest sales, not a live catalog.

3. **Deliver Digest Report:**
   - Provide a concise executive summary of SaaS performance and fleet status.
   - Do not recommend voucher campaigns or guest package promotions. Guest WiFi sales are retired.
