# Settings

Click the **gear at the bottom of the app rail** to open Settings. The left task list becomes settings navigation. Choose a destination there, or use **Back** to return to the workspace. Expand **Appearance** to select Themes, Layout, or Chat.

## Settings Destinations

| Destination | What You Can Configure | Guide |
|---|---|---|
| Servers | Connect other installations and control local execution. | [Servers](servers.html) |
| Appearance | Theme colors, workspace layout, and conversation presentation. | See the controls below. |
| Shortcuts | Search keyboard actions and filter by category; check the focus requirements for each shortcut. | [Keyboard Shortcuts](keyboard-shortcuts.html) |
| Providers | Connect API keys, supported subscription accounts, or local inference; configure models, defaults, and generation settings. | [Models](models.html) |
| Agents | Configure reusable execution profiles, plugins, marketplace sources, skills, lifecycle hooks, and advanced settings. | [Agents](agents.html) |
| Skills | Browse and manage reusable instructions, including bundled document skills and optional learning behavior. | [Skill Curation](skills-and-learning.html) |
| Channels | Connect external services, authorize inbound users, and configure outbound destinations. | [Channels](channels.html) |
| Organization | Rename the organization, create invitation links, manage organization roles and membership, and revoke invitations. Ordinary members need explicit project access; admins/owners can access all projects. | [Authentication](authentication.html#organization-members) |
| App updates | Enable or disable automatic installation on supported installations. | [Updates](updates.html#automatic-updates) |
| Workers | Configure execution capacity and understand global, project, and model limits. | [Worker Capacity & Dispatch](workers.html) |

Available actions depend on your organization and project permissions. Opening Settings does not grant permission to administer shared resources. Appearance display preferences are saved in the current browser or desktop webview; model connections and other shared configuration have their own scope and permissions.

## Appearance: Themes

Open **Settings → Appearance → Themes**, search the theme catalog, and select a palette. The default theme is **OpenVibely Indigo**. The former Dark theme is now **OpenVibely Carbon**. Upgrading from the old default switches you to Indigo once. Select Carbon to keep the previous palette. **OpenVibely Onyx** adds a dark palette with blue accents. The chosen theme applies across the workspace, including conversations, boards, schedules, and code review.

## Appearance: Layout

| Control | Choices And Purpose |
|---|---|
| Frame | **New** is the default, with a slimmer top bar, narrower left rail, and faded tab dividers. Choose **Classic** for the previous layout. |
| Surfaces | **Default** uses the theme's standard backgrounds. **Layered** separates the outer frame, page, and cards with distinct shades. |
| Task list | **Floating** leaves a gap between the list and main page. **Unified** joins them into one continuous surface. |
| Project tabs | **Detached** keeps tabs separate from the page. **Attached** visually connects the active tab to the page. |
| Account usage meters | **Logos + rings**, **Circle + dots**, **Circle + dots + numbers**, **Logo fill**, or **Logos + bars**. |
| Task board columns | **Faint tint**, **Filled**, **Inset cards**, or **Tint + header strip** changes how the board's drop zones and cards are distinguished. |

Use the visual previews to compare options. These change presentation; closing tabs, moving tasks, and changing task categories are separate workspace actions.

Layout defaults are **Default** surfaces, **Floating** task list, **Detached** project tabs, **Logos + rings** usage meters, and **Faint tint** board columns. Saved layout choices are kept in local storage. Settings reopens the last section you visited, with Agents as the initial section.

## Account Usage Meters

In Appearance, choose Logos + rings, Circle + dots, Circle + dots + numbers, Logo fill, or Logos + bars to display provider allowances in the app rail. See [Sidebar Usage Meters](analytics.html#sidebar-usage-meters).

## Project Computer

Open **Settings → Project Computer** and select a project to enable computer use and configure resources, time zone, idle shutdown, and preview quality. See [Project Computers](project-computers.html).

## Appearance: Chat

These controls apply to Chat and task threads.

| Control | Choices And Purpose |
|---|---|
| Tool output | **Full** shows tool calls and results directly. **Compact** folds consecutive tool activity and thinking into expandable groups while keeping assistant text visible. |
| Width | **Full width** uses the available conversation space. **Focused** centers a narrower column for easier reading. |
| Assistant bubbles | **Off** places assistant messages directly on the page. **On** gives them filled bubble backgrounds. |
| Bubble and composer color step | **Off** uses the card background shade. **On** lifts bubbles and the composer one shade above cards. |

Compact tool output is a display preference: expand a group to inspect its contents.

## App Settings Versus Project Settings

Use the gear for the destinations above. For repository details, project defaults, project worker limits, Skills & Memory permissions, or project sharing, **right-click an individual project tab → Project Settings**. All projects has no project-settings modal of its own.

See [Projects](projects.html), [Skills and Memory Permissions](projects.html#skills-and-memory-permissions), and [Sharing And Ownership](projects.html#sharing-and-ownership) for those controls. Deployment environment variables are documented separately in [Configuration](configuration.html).

## Custom Pages

Open **Custom pages** to describe a page for an agent to build, install an existing package, or manage published pages. See [Custom Pages](custom-pages.html).

## App Updates

Administrators can enable or disable automatic installation in **Settings → App updates**. It is enabled by default on supported installations. See [Updates](updates.html#automatic-updates) for idle waiting, manual acceptance, and retries.
