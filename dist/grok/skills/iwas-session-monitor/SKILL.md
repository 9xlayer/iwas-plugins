---
name: iwas-session-monitor
description: Monitor real-time active Passpoint sessions, inspect today's connection history, and query accounting usage per authorization.
---

# IWAS Session Monitor Skill

Use this skill when the user asks to:
- "Check active Passpoint sessions right now."
- "Inspect today's connection log and total bandwidth usage."
- "Lookup accounting details for a specific authorization."

## Workflow Procedure

1. **Active Real-Time Sessions:**
   - Call `list_active_sessions` (with `limit: 20` or requested page size) to retrieve live Passpoint accounting sessions.
   - Extract authorization ID, venue or NAS context when present, connection duration, and data transfer metrics.

2. **Daily Activity & Trends:**
   - Call `list_today_sessions` to evaluate connections first seen today.

3. **Deep Accounting Query (Optional):**
   - If a specific authorization ID is targeted, call `get_session_accounting` with that UUID to retrieve cumulative counters and the session timeline.

4. **Response Formatting:**
   - Summarize active network load and aggregated throughput.
   - Flag any long-running or abnormally high-bandwidth sessions.
   - Present a concise table of active sessions. Do not require a package, voucher or guest MAC registration.
