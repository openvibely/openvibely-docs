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

Switching destinations preserves draft text and attachments. See [Chat](chat.html#working-across-servers) for conversations across servers and [Projects](projects.html) for project settings.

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
