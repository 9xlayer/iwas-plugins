---
name: iwas-package-optimizer
description: Review retired guest WiFi package history and current SaaS or visit revenue. Do not recommend new guest package pricing.
---

# IWAS Package Optimizer Skill

Guest package sales are retired. Use this skill when the user asks to:
- "Review historical WiFi packages or package revenue."
- "Explain why package tools are unavailable."
- "Compare current SaaS or visit revenue with archived guest sales."

## Workflow Procedure

1. **State the product boundary:**
   - IWAS no longer sells guest packages, issues vouchers or runs a captive portal.
   - `list_packages`, `get_package`, `summarize_package_performance` and `suggest_promo_windows` are retired.

2. **Current financial overview:**
   - Call `get_dashboard_stats` for current earnings, router health and visit or session overview.
   - Call `get_revenue_breakdown` for hourly revenue trends.

3. **Network usage context:**
   - Call `list_today_sessions` and `list_active_sessions` when the user asks about current access rather than historical sales.

4. **Deliver Recommendations:**
   - Separate historical guest sales from current SaaS subscription and wallet revenue.
   - Do not recommend new guest package prices, voucher campaigns or captive-portal promotions.
   - Direct operators to Passpoint enrollment, venue grants and SaaS billing for current operations.
