# Chat

Chat is your single control center for everything happening in a project. Describe what you want — a bug fix, a new feature, a refactor across multiple files — and Chat creates the tasks, runs them in parallel, and reports back. No terminal, no separate AI windows, no manual task wiring. One conversation drives the whole project.

## Who Shares A Conversation

Chat within a project is shared with authorized project members. **All projects Chat** is personal to the signed-in user: its history, pending messages, active runs, and model preferences are separate from other users. All projects can coordinate only projects you have access to; creating a task still requires choosing an owning project with the necessary permissions.

Older shared All projects history remains admin/owner-only after upgrade. See [Personal And Shared Conversations](authentication.html#personal-and-shared-conversations).

## Chat As Your Single Control Center

The fundamental idea behind Chat is that you should never need more than one window open. Instead of keeping a terminal running, a separate AI session for research, another for writing code, and a third for tests, you stay on the Chat page and describe what you want done. OpenVibely creates the tasks, runs them, and reports back — all from that one conversation.

This matters most when a request has multiple parts. Say you want to add a new feature with backend changes, frontend wiring, and tests. Rather than creating each task manually, switching between them, and tracking what finished, you describe the request once in Chat and ask it to break the work apart. Chat creates the task cards, starts the independent ones in parallel, and remains the place you return to ask what is done, what is blocked, and what should happen next. Each task keeps its own thread, diff review, and lifecycle — but the original request and the coordination stay in the Chat window.

Chat embeds clickable task links inline as it creates work, so you can jump to a task detail, review the diff, send a follow-up, and come back to Chat without losing your place in the conversation.

**What Chat can orchestrate from a single conversation:**

- Create one task, many independent tasks, or one coordinated swarm from a natural-language request
- Set a persistent goal on a task so the Goal Agent drives it to completion automatically
- Execute tasks and report their status back into the conversation
- Send follow-up instructions into individual task threads
- Inspect task state, changes, agent output, and lifecycle events
- Schedule work, prepare confirmed Automation save plans, manage alerts, and coordinate across the whole project
- Send proactive messages through saved Slack, Telegram, Discord, or Email outbound targets
- Accept steering or queue new prompts while a response is already in progress
- Answer structured clarification questions in place before Chat continues

That is the core OpenVibely flow: stay on the Chat page while the orchestrator handles the parallel work. Use the left task list to inspect individual tasks as work progresses; the Tasks page provides a board view when useful. Return to Chat to continue coordination.

## How Chat Writes Task Prompts

When Chat creates a task, it does not paste your words verbatim. It rewrites your request into a detailed, actionable instruction the executing agent can work from immediately.

If you say "fix the login bug," Chat creates a prompt along the lines of "Debug and fix the login bug that prevents users from signing in. Investigate the authentication flow, identify the root cause, and implement a fix with tests." The agent receives something specific enough to act on — you never had to spell all that out.

This matters because the coding agent that runs the task has no memory of your conversation. The task prompt is everything it knows. A thin prompt produces thin results. Chat's rewrite closes that gap automatically.

**What gets embedded in the rewritten prompt:**

- The intent and scope of your request, expanded into a clear instruction
- Any file paths, code snippets, or configuration you pasted into Chat — included verbatim so the agent acts on the exact code you showed it
- Screenshots or attachments referenced alongside the relevant instruction
- Concrete acceptance criteria or constraints you mentioned in passing

You can always open the task and read the full prompt Chat wrote. If it missed something, edit it before the task runs. But in most cases Chat produces a prompt that would have taken several minutes to write yourself.

## What Users Do

Open `Chat` from the app rail. Pick the project first, then use the chat input to ask questions, plan changes, attach files, or orchestrate work.

Mermaid diagrams in responses render directly in Chat and task threads, making flows and relationships easier to inspect alongside the conversation. Image attachments open in a shared viewer with zoom and navigation controls.

| UI Capability | What It Enables |
|---|---|
| Project-scoped messages | Keep conversation grounded in the selected project. |
| Model and agent controls | Choose `Auto`, the default model, or a specific configured agent/model when available. |
| Chat modes | Choose `Orchestrate` when you want OpenVibely to take action, or `Plan` when you want safer planning and analysis first. |
| Attachments | Add files as extra context for the conversation. |
| Streaming responses | Watch answers arrive live instead of waiting for a full page refresh. |
| Clear history | Reset the conversation for the selected project when needed. |

## Reference A Task

Type `@` and search by task name. Select a result to give Chat the exact task reference. In Shared Chat, choose the project first. You can also reference tasks on connected copies of that project.

For example, mention two tasks and ask, “Which parts of these changes overlap?” To follow up on a specific passage in an agent’s reply, open the [task thread](task-threads-followups.html#collect-follow-ups).

## Work With Documents

Attach a document or describe a new one, then ask the AI to read, create, or edit it. The built-in Paperworks skills support Word files, spreadsheets, presentations, and PDFs, with published outputs for download and follow-up revisions. Use Orchestrate for file creation or edits. See [Documents With Paperworks](documents.html) for examples and setup.

## Models And Conversation Controls

Click the model name at the bottom of the composer, or press **Command/Ctrl+M**, to open the model menu. Browse provider submenus, search configured models, or star favorites for quick access. Supported models expose a **Reasoning effort** slider and **Fast mode** toggle, each with **Use default** to reset its override. See [Composer Model Menu](models.html#composer-model-menu) for selection, keyboard controls, and saved settings.

Chat and task threads allow editing pending queued messages and steering instructions before delivery. Opening the editor holds the message from dispatch until editing finishes. Already-delivered instructions cannot be edited.

Drafts remain scoped to their project or task while navigating. Response activity shows context compaction progress, and Mermaid diagrams render when their complete blocks arrive during streaming.

## Plan And Orchestrate Modes

The chat input includes a mode selector with two options. OpenVibely defaults to `Orchestrate` when no mode is selected, and the selected mode is remembered per project in the browser.

| Mode | Use It When | Behavior |
|---|---|---|
| `Orchestrate` | You want Chat to help create, inspect, or coordinate real project work. | Enables action-oriented chat tools such as creating and managing tasks, reading project state, and coordinating workflow actions. |
| `Plan` | You want to think through an approach before anything is created or changed. | Keeps the conversation planning-oriented and limits action tools so the assistant can analyze, propose steps, and refine the plan first. |

A good default workflow is to start in `Plan` for vague or risky work, then switch to `Orchestrate` when the next task is clear. Plan mode does not execute mutation markers or action text; Orchestrate-capable providers use runtime tool calls for real actions. When a `Plan` turn finishes, Chat surfaces a prompt to continue in `Orchestrate` mode so you can move from analysis to action without manually switching modes.

## Clarification Questions

When Chat needs a bounded decision before continuing, it can show one to three question cards directly in the conversation. Each card presents two or three described choices, identifies the recommended choice when one is available, and also accepts a custom answer. Use `Recommended and move forward` to accept the suggested path quickly, or move through the cards and submit your own selections together. Questions appear and resolve in the open conversation as Chat updates, without requiring a page refresh.

Pending questions survive page refreshes and application restarts, so you can return to the same decision without losing the request. This interactive question flow is available in web Chat; task-thread follow-ups continue to use normal messages.

## Create Automations From Chat

Chat can preview a visual Automation graph from a description in either mode without persisting anything. In `Orchestrate` mode, ask Chat to prepare an Automation from a Template, description, or Blank starting point. It displays the exact save plan and waits for a later explicit confirmation in the same thread before creating the Automation or any runtime resources.

After confirmation, Chat uses the same validation, resource, and safety boundaries as the visual builder. See [Automations](automations.html) for supported nodes, graph editing, live state, and human review boundaries.

## Parallel Task Example

When a request has multiple independent parts, ask Chat to split them explicitly:

```
Plan the changes needed for OAuth login, then create separate tasks for backend routes, UI wiring, tests, and docs. Run the independent tasks in parallel where possible and keep this chat updated as they finish.
```

In `Orchestrate` mode, Chat creates multiple task cards and can execute them immediately. Each task keeps its own status, thread, lifecycle events, diff review, and worktree actions — but the original Chat page stays the place to ask what is done, what is blocked, and what comes next.

## What Stays Centralized

- The selected project context stays fixed for the whole conversation.
- Chat history keeps the original request, plan, and follow-up decisions together in one place.
- Task links produced by Chat open the relevant task detail without leaving the project workflow.
- Running chat turns can accept steering or queue follow-up prompts instead of forcing a new session.

## Outbound Messages

In `Orchestrate` mode, Chat can send messages through configured Slack, Telegram, Discord, and Email channels. Save allowed destinations under `Channels` -> `Outbound Message Targets`, optionally mark one Home target per platform, and ask Chat to send to the saved name or destination. Inbound Authorized Users and outbound targets are separate controls: one determines who may instruct OpenVibely, while the other determines where agents may proactively send.

By default, sends are limited to saved or Home targets. Operators can separately allow explicit unsaved destinations when that broader policy is required. See [Outbound Messaging](outbound-messaging.html) for target formats, project scope, and safety controls.

## Stop An Active Response

While Chat is generating, the send control becomes `Stop response`. Use it to cancel the active model run; the conversation records that cancellation instead of presenting the turn as a normal completion. This does not remove prompts already queued for later. Cancel a queued row separately if it should not run.

## Streaming And Reconnects

Chat reconnects live streams from the last received output offset and catches up from durable output before showing terminal completion. Composer attachments are preserved across the reconnect. If a browser or gateway connection drops briefly, wait for catch-up before resending the prompt to avoid duplicate work.

## Queueing And Steering

If Chat is already responding, a new prompt can become queued input for the next turn. When the UI offers active-turn steering, a prompt can instead redirect the current response. This keeps the project conversation responsive without forcing users to open another thread just to add context or correct scope.

## Conversation Appearance

See [Settings → Appearance: Chat](settings.html#appearance-chat) for the complete control reference.

Open **Settings → Appearance** to choose full-width or focused conversations, show or hide assistant bubbles, and adjust the bubble/composer color step. These settings apply to Chat and task threads. Default or layered surfaces work with your selected theme, and visual previews show the choices before you switch.

On wider windows, the left task list works as a vertical Kanban beside Chat: open tasks, use row action menus, and move work between categories without visiting the Tasks board. Select All projects to manage combined work with project labels on task rows.

## Long Conversations and Compaction

Context compaction summarizes older context to leave room for continued work. Progress appears in response activity. Recovery checkpoints preserve compacted conversation state across restarts and provider changes, including tool exchanges, attachments, and steering. This conversation context is separate from project memory.

Long threads render visible content incrementally, load older history as you scroll, and preserve your reading position during background updates. SVG and math render during streaming alongside Mermaid diagrams. Tool output has a copy control for the complete output, including text hidden by the preview.

## When To Use Chat

Use Chat when the task is not fully formed yet or when one request needs coordinated parallel work. Good examples include asking what changed in a project, breaking a broad request into tasks, comparing implementation options, asking OpenVibely to create follow-up work from a discussion, or managing several task threads from one central chat window.

Create a task when you already know the exact unit of work. Open it from the task list for its thread, scheduling, review, and other controls. Use the Tasks page when you want board columns, filters, or batch actions.

## Typical Flow

1. Select a project tab, or All projects for a combined conversation and workspace.
2. Open Chat.
3. Pick `Plan` or `Orchestrate` from the chat input controls.
4. Ask a question or describe the request.
5. Attach files if they help explain the request.
6. Use the response to continue planning, create tasks, or inspect existing project work.

## Compact Output and Navigation

Open **Settings → Appearance → Chat** to choose compact or full tool output. Compact output groups consecutive tool activity into expandable rows and is the default; existing saved choices are preserved. Expand activity to inspect tool details.

Open **Settings → Shortcuts** for keyboard controls, or see [Keyboard Shortcuts](keyboard-shortcuts.html) for the full reference and focus requirements. Settings also contains the appearance controls and worker limits previously reached from separate navigation entries.

## Image Generation and Editing

In an OpenAI conversation with tools and file publication enabled, ask for an image or changes to an existing image. Generated PNGs appear as downloadable chat artifacts. You can request transparent backgrounds and use recent conversation images or local PNG, JPEG, and WebP references, up to five at a time.

Your OpenAI API key or OAuth account must support image generation. This feature is unavailable in Plan mode or when file publication is disabled.


## Large Pasted Text

Large pasted text appears as a card in the Chat or task composer. Open the card to inspect or edit it, or choose **Show in composer** to return it to the text field. This keeps long logs, code, and specifications manageable before sending.

For a conversation alongside a project dashboard or tool, see [Custom Pages](custom-pages.html).

## Related Pages

| Page | Why It Matters |
|---|---|
| [Automations](automations.html) | Chat can preview graphs and prepare a save plan that requires explicit confirmation. |
| [Swarm Orchestration](swarm-orchestration.html) | Chat can create a coordinated parent with planner, worker, reviewer, and merger roles. |
| [Runtime Capabilities](runtime-capabilities.html) | Shows which actions Orchestrate, tasks, and providers can receive. |
| [Outbound Messaging](outbound-messaging.html) | Configures safe project-scoped destinations for proactive sends. |
| [Task Goals](task-goals.html) | Chat can set, pause, resume, and clear goals on tasks from Orchestrate mode. |
| [Prompt Queue & Steering](prompt-queue-steering.html) | Explains what happens when prompts arrive during an active chat turn. |
| [Tasks](tasks.html) | Chat can lead into executable task work. |
| [Task Threads & Follow-Ups](task-threads-followups.html) | Chat can inspect or send follow-ups into task threads. |
| [Attachments As Context](attachments.html) | Files can be attached to chat and task context. |
| [Model Selection & Tool Policy](model-selection-tool-policy.html) | Plan and Orchestrate expose different tool boundaries. |
| [Agents](agents.html) | Agents define reusable behavior for execution and orchestration. |

For SVG drawings, interactive HTML outputs, gallery controls, and revision examples, see [Create SVGs And HTML Previews](attachments.html#create-svgs-and-html-previews).

## Working Across Servers

In **All Projects**, choose a server and then a project before sending. Search either picker to find the destination. The model picker groups choices by provider and uses that server’s models. Switching destinations preserves draft text and attachments. An offline destination blocks sending until it is reachable or you choose another one. See [Servers](servers.html).

## Navigate Conversation History

Use the prompt markers beside Chat or a task thread to preview earlier requests and jump directly to them. Choose **Latest** to return to current messages. New prompts update the navigation automatically, and older history loads as needed.

The message box expands as you type multiple lines, then scrolls internally when it reaches its height limit. Sending or clearing the draft returns it to its normal size.
