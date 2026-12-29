# Alerts

Alerts surface project-scoped events that need attention. The Alerts badge in the app rail shows unread alerts, and live app events can update the badge while users are working.

## What Users See

Open `Alerts` from the app rail.

System update status also appears on this page when a packaged desktop app or server binary finds an available release. The update notice itself can appear throughout the app, and the Alerts icon indicates update availability. Open the update card to review the release and use **Update OpenVibely** to accept it when authorized. See [Updates](updates.html#accept-or-dismiss-an-update) for approval, dismissal, and restart behavior.

| UI Element | Purpose |
|---|---|
| Unread badge | Shows when the selected project has alerts that have not been read. |
| Alert list | Shows failures, follow-up requests, custom app-generated notices, and Native notifications that may require a decision. |
| Approve or reject | Records the human decision for a pending Native notification; a connected Automation can observe the result and continue through the matching handoff. |
| Mark read | Clears attention from one alert. |
| Mark all read | Clears all current unread alerts for the project. |
| Search, filter, and sort | Finds alerts by text and narrows the list by state, severity, type, or source. |
| Bulk actions | In selection mode, marks several alerts read or deletes selected alerts after confirmation. |
| Delete | Removes alerts that are no longer useful. |

## Review A Publication

Open the draft in Alerts and check the sending account, recipient or thread, subject, and message. **Private context** is only for your review.

- **Approve publication** queues this version for the next Approved inbox run.
- **Edit draft** lets you change the message. **Save for review** clears any approval, so approve the revised version before it can go out.
- **Regenerate** asks the source task for a replacement draft while review is pending.
- **Reject** stops the draft from being sent.

X publication drafts must fit the 280 weighted-character limit before approval. If a draft is too long, choose **Edit draft**, shorten the post, then choose **Save for review** and approve the revised version.

If delivery failed before sending began, choose **Retry on next inbox run** when offered. If delivery is unconfirmed, check the destination before sending another copy. See [Publish a reviewed message](automations.html#publish-a-reviewed-message).

## Account Usage Alerts

OpenVibely automatically monitors supported provider accounts and creates usage-limit alerts. Alerts identify the account and plan where available, so you can see which connection needs attention. Repeated alerts for the same limit window are deduplicated.

Open Analytics to inspect live account limits and available usage resets. See [Insights](insights.html) for account usage controls.

## Alert Types

| Type | Meaning |
|---|---|
| `task_failed` | A task failed and likely needs inspection. |
| `task_needs_followup` | A task produced or requires follow-up work. |
| `custom` | App logic created a custom alert. |

## Severities

| Severity | Meaning |
|---|---|
| `info` | Informational. |
| `warning` | Attention recommended. |
| `error` | Failure or high-priority issue. |

## How Alerts Fit The Workflow

Alerts are not a replacement for the task board. Use them as a notification and human-decision layer: they point you back to a task, execution, project event, or Automation handoff that deserves attention. When a task fails, open the task detail page to inspect execution output, thread history, and any generated changes.

For an Automation `Human approval` node, approve or reject the real pending notification in Alerts. The graph can observe that human decision and follow a configured branch, but it cannot decide for you.

A repository-changing task also creates an alert when its isolated worktree cannot be prepared. OpenVibely does not fall back to the main checkout; correct the repository or initial-commit problem before retrying.

## Related Pages

| Page | Why It Matters |
|---|---|
| [Automations](automations.html) | Native approval nodes wait for a human decision in Alerts. |
| [Git Worktrees & Merge Safety](git-worktrees.html) | Worktree setup failures are fail-closed and actionable. |
| [Tasks](tasks.html) | Most alerts point back to task activity. |
| [Worker Capacity & Dispatch](workers.html) | Capacity and timeouts can affect failures and delays. |
| [Insights](insights.html) | Longer-term trends appear in insight surfaces. |
| [Updates](updates.html) | Packaged app update status and approval appear on Alerts. |
