# Troubleshooting

This page collects common operational issues that follow from the source-verified configuration and workflow model.

## Server Does Not Start

- For source builds, confirm Go `1.26.6+` is installed.
- If auth is enabled, confirm `AUTH_USERNAME`, `AUTH_PASSWORD`, and `AUTH_SESSION_SECRET` are all set.
- Check `logs/openvibely.log` when using `./start.sh`.
- Ensure the selected `PORT` is available.

## Installed Command Is Not Found

- Open a new terminal after installation so the shell reloads its command lookup and `PATH`.
- On macOS or Linux, run `command -v openvibely` or `command -v openvibely-desktop`.
- On Windows, reopen PowerShell and run `Get-Command openvibely` or use the Start Menu shortcut.
- If an old command points to a deleted installation, remove that stale command or symlink and rerun the hosted installer.

## An Update Is Not Offered

- Confirm the running app is a released desktop or binary build. Source builds do not self-update.
- Open `Alerts` and inspect the current version, release channel, and update state.
- Confirm a newer release has been promoted to the app's configured channel.
- Restart the app if it has not completed its periodic release check.

## An Update Fails Or Rolls Back

- Read the exact failure shown in `Alerts`; the updater restores the previous version when the replacement does not start or report healthy.
- Rerun the hosted installer with the same `desktop` or `binary` variant to repair the application files. App data is stored separately and remains in place.
- Do not normally delete `update-state.json`, `update-coordinator.json`, or `update-drain.json` by hand. The app and installer coordinate unfinished recovery.
- See [Updates](updates.html) for the complete update and reinstall flow.

## OAuth Returns To Localhost On A VPS

- Set `APP_BASE_URL` to your public origin, for example `https://app.example.com`.
- Use `OAUTH_REDIRECT_MODE=auto` or `hosted`.
- Ensure provider callback URLs match the app callback routes.

## OAuth Account Already Connected

Open **Settings → Providers** and find the card named in the message. If it’s signed out, [reconnect the existing account](models.html#reconnect-an-account) to keep its usage history.

## Dictation Does Not Work

- **Dictation was denied.** On macOS, open **System Settings → Privacy & Security**. Check **Microphone** and **Speech Recognition** for OpenVibely or the browser you’re using. In a browser, also check the site’s microphone permission.
- **Cannot access the microphone.** Check the selected audio input and make sure the microphone is connected.
- **Dictation is unavailable here.** Open the web app in Chrome or Safari and try again.
- **Dictation lost its connection.** Check your network before retrying.

## Local Repository Paths Are Missing

- In server mode, set `OPENVIBELY_ENABLE_LOCAL_REPO_PATH=true`.
- In desktop mode, local paths are enabled by default.
- Open Project Settings and inspect `Repository path status`.
- For `Missing`, correct the saved path or browse to an accessible checkout.
- For `Unknown`, confirm the OpenVibely process can inspect the configured path from its current host or container.

## Memory Does Not Write

- Confirm the project has a local `repo_path`.
- Confirm memory is enabled for the project.
- Check project memory read/write permissions, the main task's tool results, and `System: Memory Consolidation` run status for errors.
- Remember memory writes to `.openvibely/memories` inside the selected repo.

## Tasks Stay Queued

- Check global worker capacity.
- Check project `max_workers`.
- Check model `max_workers` and `worker_timeout`.
- Confirm the selected model credentials are valid.
- For swarms, remember the parent's `Max workers` limits planned slices but does not override execution capacity.

## Worktree Setup Fails

- Open the task error and project Alert; OpenVibely fails closed instead of modifying the main checkout.
- Confirm the repository exists, its merge target is valid, and Git can create a worktree.
- Create an initial commit before running repository-changing tasks in a new empty repository.

## A Channel Ignores Messages

- Add the sender to the selected project's Authorized Users or Authorized Senders list; Slack, Telegram, Discord, and Email are project-scoped and deny-by-default.
- For Discord server channels and threads, mention the bot and verify Message Content Intent and channel permissions.
- For Email, confirm the message is unread, not self-sent or automated, and IMAP polling is connected.
- Verify the channel's active project when work appears in an unexpected workspace.

## Outbound Messages Fail

- Confirm the platform channel is configured and the selected project has a matching saved or Home target.
- Test the target from `Channels` -> `Outbound Message Targets`.
- Enable `Allow explicit unsaved targets` only when the prompt intentionally uses an unsaved destination.
- Confirm Chat is in `Orchestrate` mode and the selected provider/agent supports `send_message`.

## Mixture Of Models Is Slow Or Expensive

- Select a single model when the extra calls and latency are not useful.
- You can’t edit a mixture in **Settings → Providers**. See [how existing mixtures work](mixture-of-models.html).
- Check provider rate limits and underlying model credentials.
- Remember every turn calls all references plus the aggregator.

## GitHub SDLC Skips Work

- Assign the issue to the PAT owner or a configured GitHub Authorized User.
- Remove stale prompt requirements for an existing PR or mandatory `approved` label.
- Keep recurring inbox/finder tasks schedule-driven; put persisted goals on implementation tasks instead.
- Confirm the implementation task has a worktree branch before publishing its pull request.
