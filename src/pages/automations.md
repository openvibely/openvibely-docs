# Automations

Automations turn supported OpenVibely capabilities into project-scoped visual graphs with explicit handoffs. Use them when work needs multiple steps, human decisions, or GitHub state to remain visible in one place.

Open `Automations` from the app rail. The portfolio shows each saved Automation's lifecycle and health state; select one to open its live graph.

## Automations Versus Schedules

| Use Case | Best Surface |
|---|---|
| Run one task once or on a recurring cadence | [Schedule](schedule.html) |
| Connect schedules, tasks, approvals, GitHub actions, and outcomes | Automations |

Automations reuse the same Tasks, Schedule, Alerts, GitHub integrations, workers, and queues used elsewhere in OpenVibely. Existing tasks, schedules, alerts, and GitHub objects do not become Automations automatically.

## Create An Automation

Select `New Automation`, then choose a starting point.

| Starting Point | What It Does |
|---|---|
| `Template` | Starts from the maintained Native SDLC or GitHub SDLC topology. |
| `Describe` | Generates a browser-local design from a natural-language description for you to review. |
| `Custom` | Opens the builder with an empty custom graph. |
| `Import` | Select a `.yaml` or `.yml` file up to 64 KiB and preview the draft in the destination project. |

Check the project and server before importing. All four paths open the same builder. Save the draft to activate it.

## Find, Duplicate, Or Delete Automations

Use the Automation collection toolbar to search, filter by lifecycle, health, type, or adapter, and sort the portfolio. You can select saved Automations for confirmed bulk deletion; this removes Automation-owned trigger tasks and schedules, not independent implementation or outcome work.

Choose `Duplicate` from a supported saved Automation's action menu to open an unsaved `Copy of <name>` draft. It has no active graph or created resources until you save it. Saving creates independently owned Automation resources, so later edits, runs, pauses, and deletion do not alter the original. The Vision Driver Automation cannot be duplicated.

## Keyboard Navigation

On an Automation preview or edit page, use Command on macOS or Ctrl on Windows/Linux:

| Shortcut | Action |
|---|---|
| Command/Ctrl+K | Open or close the Automation breadcrumb selector. |
| Command/Ctrl+Shift+Up / Down | Open the previous or next Automation in the breadcrumb list. |
| Command/Ctrl+Shift+L | Return to the last Automation visited in this project and browser tab. |

Previous/next navigation stops at the ends of the list and preserves preview or edit mode. These navigation shortcuts pause inside text fields and editors or while a dialog or menu is open. Switching away from unsaved builder changes asks for confirmation.

## Build The Graph

The builder has three synchronized views.

| View | Purpose |
|---|---|
| `Graph` | Add, move, delete, and connect nodes on the visual canvas. |
| `Details` | Configure Automation metadata, node prompts and settings, and transition labels or conditions. |
| `YAML` | Edit the complete Automation definition directly. Switching back to Graph parses and validates the YAML before rebuilding the canvas. |

In Graph, select `Add node`, choose a supported capability, and drag from one node's right output handle to the next node's left input handle. Use Details or YAML to configure the new node.

| Node | Purpose |
|---|---|
| `Schedule` | Defines one-time or recurring work and creates its own task and schedule when saved. |
| `Task` | Defines project work, optionally assigned to a selected Agent. |
| `Create notification` | Creates a Native Alert notification when its connected task runs. |
| `Human approval` | Waits for a person to approve or reject the notification in Alerts. |
| `Approved inbox` | Processes approved work on its schedule. |
| `Publish to Channel` | Sends a reviewed message to a saved destination or a specific reply thread. |
| `Native implementation` | Performs approved implementation work inside OpenVibely. |
| `Create GitHub issue` | Creates a supported GitHub issue handoff. |
| `Human assignment` | Waits for an issue to be assigned in GitHub. |
| `GitHub inbox` | Creates implementation work from the assigned issue. |
| `Open pull request` | Opens or reuses the linked task pull request. |
| `Human review` | Observes human pull request review state. |
| `Outcome` | Marks a supported terminal result. |

The canvas supports selecting, moving, deleting, and reconnecting nodes and connections. Pan the canvas by dragging empty space; use zoom, `Fit`, and `Reset layout` to adjust the view.

## Save And Replace

The design remains in browser memory until you select `Save` or `Save changes`. Navigating away or refreshing discards unsaved edits.

Saving validates the complete graph, creates or reconciles required resources, and immediately applies the Automation in one database transaction. OpenVibely rejects unsupported or ambiguous handoffs, invalid connector directions, unsafe cycles, missing configuration, and cross-project or unavailable references.

Editing starts from a browser-local copy while the current saved graph continues to run. A successful save replaces that current graph while preserving the Automation identity and lifecycle state. There is no separate Publish step or restorable graph-version history.

If validation or resource creation fails, the save is rolled back and the previously saved graph remains active. A failed save does not leave a partially applied Automation.

## Monitor The Live Graph

Open a saved Automation to see its live Graph, Details, or read-only YAML. Node borders and labels show the highest-priority state currently present, including waiting, running, blocked, failed, and recently completed work.

Schedule and Task nodes link to their exact project tasks when bound. The live view refreshes while it remains visible, and tracked GitHub pull request state is refreshed automatically when it becomes stale.

Select `Run` from a live Automation, or `Run now` from its portfolio menu, to queue a manual run. This does not change the Automation's saved schedule cadence.

When an Automation creates task work while global, project, or model capacity is full, the task remains queued and dispatches when capacity becomes available. Queue pressure is not an Automation failure; use Workers to understand or change the applicable limits.

## Disable, Enable, Or Delete

| Action | Effect |
|---|---|
| `Disable` | Prevents new scheduled admissions while preserving the saved graph. |
| `Enable` | Allows eligible disabled work to enter execution again. |
| `Delete` | Removes the Automation and Automation-owned trigger schedules when deletion is safe. Existing domain tasks remain. |

Editing a disabled Automation does not activate it. Saving preserves its current lifecycle state.

## Update A Maintained Template

Native SDLC and GitHub SDLC Automations show `Update to latest template` when a newer maintained template revision is available.

Updating replaces the current nodes, connections, prompts, and schedules with the latest template. The Automation name and lifecycle state are preserved, but template customizations are not merged. Review the confirmation carefully before applying the update.

## Publish A Reviewed Message

1. Save a destination in **Channels** for X, Slack, Discord, Telegram or email.
2. Connect **Human approval** to **Approved inbox**, then **Publish to Channel**. Choose the recipient and set the inbox schedule.
3. In **Alerts**, check the account, destination and exact message. Private context stays out of the sent message.
4. Choose **Approve publication**. The next inbox run sends the approved version. Editing the draft clears approval and requires another review.

Choose **Fixed destination** to send every approved message to one saved target. Choose **Matching destination** when each reply should go to the original recipient or thread. A reply needs exactly one matching saved target. If there’s no unique match, use **Copy Response** and **Open Original** in Alerts to reply manually.

Check delivery in [Alerts](alerts.html#review-a-publication). If a send is interrupted and delivery can’t be confirmed, the automation leaves it for review to avoid sending a duplicate.

### Match Replies To Saved Destinations

For **Matching destination**, have the source task call `create_notification` once per reply. Put the proposed reply in `body`, private context in `message` and the original public link in `metadata.original_url`. The link lets you check the conversation. OpenVibely matches the destination using these strings in `metadata`.

| Field | Value |
|---|---|
| `platform` | Platform key saved in Channels |
| `target_kind` | `user` or `email` for a direct recipient, `channel` or `chat` for a thread |
| `target_id` | Exact recipient, channel or chat ID |
| `thread_id` | Exact thread ID, or an empty string for a direct recipient |

Verify the recipient and thread against the original link before approving. If the identifiers are missing or match more than one destination, the alert stays out of **Approved inbox**. Adding a destination later won’t queue that reply.

## Human Review Boundaries

Native approvals must be completed by a person in Alerts. GitHub assignment, pull request review, and merge remain human-controlled in GitHub. An Automation can observe those decisions and continue through configured handoffs, but it cannot approve itself or grant itself merge, release, or deployment authority.

GitHub nodes require a usable repository and provider authentication. Topologies that discover assigned issues or observe trusted GitHub actors also require the applicable GitHub Authorized Users configuration.

## Create From Chat

Chat can preview an Automation description in either chat mode. In `Orchestrate` mode, it can prepare the same supported save plan used by the visual builder.

Chat displays the exact save effects and waits for a later explicit confirmation in the same thread. Before confirmation, it creates no active Automation or runtime resources. After confirmation, it validates and saves through the same resource and safety boundaries as the web builder.

## Project Selection and Node Inspector

From **All projects**, start an automation draft and choose its destination project in the builder. Changing the selection retains the draft and filters agent choices to the destination. Select a graph node to open its resizable inspector; use Details, Schedule where available, and Connections to inspect or edit it. The toolbar toggle collapses or reopens the panel. Save applies the draft.


## Related Pages

| Page | Why It Matters |
|---|---|
| [Chat](chat.html) | Preview an Automation or prepare a confirmed save plan conversationally. |
| [Tasks](tasks.html) | Automation work remains visible as normal project tasks. |
| [Schedule](schedule.html) | Use a schedule when one task only needs time-based execution. |
| [Alerts](alerts.html) | Native human approvals are completed from Alerts. |
| [GitHub](github.html) | Configure repository, issue, pull request, and trusted-actor capabilities. |
| [Agents](agents.html) | Task nodes can use selected reusable Agents. |
| [Worker Capacity & Dispatch](workers.html) | Automation-created work still respects normal execution capacity. |
