# Servers

Connect local and remote installations to manage their projects, tasks, and chats from one app. Choose which server runs the work and use the models and agents configured there.

## Connect A Server

1. Open **Settings → Servers → Add Server**.
2. Enter the server URL and a name.
3. Enter your account credentials for that server, or leave them empty if it allows anonymous access.
4. Choose **Save & connect**.

For SSO, save the server first, then choose **Sign in with SSO**. Saved passwords can be revealed or changed in the server dialog.

## Choose Where Work Runs

**All Projects** combines work across connected servers. Use the searchable server and project pickers in the composer to choose where a task or conversation runs. The server picker is hidden when only one server is available.

Models and agents come from the selected destination. Server icons distinguish remote work in project and task navigation. Connecting a server does not copy its repositories or move execution onto your local machine.

For **New Task**, select the server and model, then send. If the project is missing, a destination organization admin can clone the published default branch automatically using that server’s credentials. Local edits and project settings stay on the source machine.

## Move A Task

In an idle task, select the destination server and model, then send a follow-up. The move starts when you send. Once confirmed, the destination owns the task and the source machine can go offline.

Conversation-only tasks can move without a Git checkout. The conversation, checklist and saved attachments move with the task. Agent assignments and automatic Git actions stay on the source server.

For tasks with a Git checkout, the move also includes linked PR details, unpushed commits and edits. Ignored files stay behind. If the task’s checkout is missing or inaccessible, restore it before moving.

**Moving a checkout replaces the existing checkout for that task on the destination**, including untracked and ignored files. Save any destination-only work elsewhere first.

Both servers must support transfers. The limit is 100 MB. Wait for uploads to finish. Attachments in your follow-up and unsent draft transfer automatically. If a draft attachment is unavailable, reattach it and retry.

Only standalone tasks created in the app can move. Tasks with child tasks or pending messages can’t move. Wait for queued messages to finish, clear the goal even if it’s already achieved, remove schedules, disable chaining and resolve Git conflicts.

If the transfer fails, fix the reported problem and send the saved draft again to retry the same task. If the destination task opens but you see no response, check its thread before resending. The follow-up may already be running.

Swarms, automation tasks, channel tasks, submodules and Git LFS are unsupported.

## Work Across Project Copies

Use `@` to reference a task on another connected copy of the same project. An agent can inspect its thread or swarm, edit the task, start it, or send a follow-up when your permissions allow. The task stays on its server and uses that server’s workers.

Automations can act on accessible tasks across project copies, but create new tasks on their own server. If a server is offline, search results may be incomplete.

See [Chat](chat.html#working-across-servers) for conversations across servers.

## Reconnect An Offline Server

Open **Settings → Servers** and reconnect the saved server. If authentication has changed, update its credentials or sign in again through SSO.

When a destination is offline, drafts are preserved and sending is blocked until you reconnect or choose another destination.

## Local Services

The **Run Local services** switch in **Settings → Servers** controls local execution, channels, and automations. Turn it off to use remote servers without starting new local work. Active local work drains before dependent services stop; the interface and remote connections remain available.

The setting survives restarts in desktop and web installations. Desktop stores it in its config file; standalone web servers store it in the database. For desktop startup configuration, see [Local Services environment settings](environment.html#local-services).

## Related Pages

- [Projects](projects.html): create, select, and configure projects.
- [Chat](chat.html): work with conversations across servers.
- [Settings](settings.html): find the Servers controls and other settings.
- [Environment Variables](environment.html): configure desktop local services at startup.

## Cloud Workspaces

In the desktop app, signing in with your OpenVibely account connects its available hosted workspaces through **Cloud**. The connection is associated with the signed-in local user and renews its authorization automatically. Use **Disconnect** or **Reconnect** for this managed connection; manually added servers keep their own credentials and settings.

Server cards show live connection status. Unavailable servers reconnect with increasing, staggered delays; choose **Reconnect now** to try immediately. Background refreshes preserve the current workspace and saved project pins.
