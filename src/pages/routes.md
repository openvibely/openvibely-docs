# Routes

This reference summarizes the major route groups registered by OpenVibely. Use runtime Swagger for detailed API schemas.

## UI Routes

| Area | Routes |
|---|---|
| Entry point | `/` redirects to `/chat`, preserving an explicit `project_id`. |
| Analytics | `/analytics` |
| Project dialogs | `/projects/new`, `/projects/:id/edit`; `/projects` returns a JSON project list. |
| Tasks | `/tasks`, `/tasks/:taskId`, task executions, status, changes, thread, run, cancel, category, reorder, chain |
| Automations | `/automations`, `/automations/new`, builder, live graph, pause, resume, external refresh, and delete actions |
| Schedule | `/schedule`, `/tasks/:taskId/schedule`, `/schedules/:id`, `/schedules/:scheduleId/reschedule` |
| Agents | `/agents`, `/agents/generate`, plugin state/marketplaces/install, lifecycle hooks, skills JSON, agent-owned skill routes |
| Providers | `/providers`, provider settings, refresh, reconnect, and delete actions. `/models` opens the same Providers page for old bookmarks; model OAuth routes remain available. |
| Workers | `/workers`, worker stats routes |
| Channels | `/channels`, GitHub, Slack, Telegram, Discord, Email, outbound message targets, webhooks |
| Worktrees | `/tasks/:taskId/worktree`, merge, PR, resolve, abort, cleanup, settings |
| Chat | `/chat`, `/chat/send`, chat attachments, clear history |
| Alerts | `/alerts`, unread count, read/delete actions |
| Insights | `/insights`, `/upcoming`, `/history` |
| Events | `/events/live`, `/events/chat/:exec_id` |
| Lifecycle APIs | `/api/tasks/:id/lifecycle-executions`, `/api/lifecycle-executions/:id/events` |

## Swagger

Swagger UI is served at `/swagger/*`.
