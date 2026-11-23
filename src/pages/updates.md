# Updates

Released desktop apps and server binaries can update themselves from the OpenVibely release service. Source checkouts and Docker containers use their own update workflows.

## Update Support

| Installation | Update Method |
|---|---|
| macOS, Linux, or Windows desktop app | Updates install automatically by default, or can be approved manually. The app replaces itself and restarts. |
| macOS, Linux, or Windows server binary | Updates install automatically by default, or can be approved manually. The binary replaces itself and restarts. |
| Docker | Pull the new image and replace the container. Keep `/data` mounted. |
| Source checkout | Pull the desired source revision and rebuild. |

## Automatic Updates

Open **Settings → App updates** to enable or disable automatic updates for the installation. They are enabled by default, including existing installations without a saved preference. Only administrators and owners can change this setting.

On supported installations, the updater verifies and stages a release, stops admitting new work, waits for active tasks, chats, and automations to finish, then installs and restarts. Hosted updates remain controlled by the hosting administrator; source builds and manually deployed Docker containers require manual deployment. The settings page indicates when automatic installation is unavailable.

Disabling the setting prevents new automatic installations; an already accepted update continues. Hiding update notifications does not disable automatic installation.

## What Users See

OpenVibely periodically checks the configured release channel. When a newer authorized release is available, an update notice appears throughout the app; you do not need to remain on the Alerts page.

The Alerts icon also indicates when an update is available.

Open `Alerts` to see the current version, available version, release notes, update state, active AI operations, and any failure message.

After three failed automatic update checks, OpenVibely pauses checks for 24 hours before trying again.

## Accept Or Dismiss An Update

When automatic updates are disabled, or you want to accept an update manually:

1. Open **Alerts** from the app rail when the update indicator appears.
2. Review the **OpenVibely update** card: current and available versions, release notes, update state, and active work.
3. Once the replacement is downloaded and verified, click **Update OpenVibely** to accept installation. Only organization admins and owners can manage updates.
4. Watch the card for progress while the app waits for active work, installs the update, and restarts. Browser tabs reload after the new server is healthy.

The app-wide **Update available** notice is also actionable: clicking its body accepts the update for a user allowed to manage updates, then opens Alerts. For other users, it opens Alerts without approving installation. To inspect release details before accepting, open Alerts from the rail directly.

Click the notice's **×** to dismiss that notification without accepting the update. The update can still be reached through Alerts. When **Cancel** is offered on the update card, it is available in the ready or waiting-for-idle stages; it is not a general undo after installation starts.

## Update Stages


| Step | What Happens |
|---|---|
| Download and verify | OpenVibely downloads the replacement and verifies it against signed release metadata before automatic or manual acceptance. |
| Drain | After acceptance, it waits for active AI operations to finish. |
| Replace | A recovery helper replaces the installed app or executable. |
| Restart | The new version starts and reports healthy. |
| Complete or roll back | The update is marked complete. If startup or health validation fails, the helper restores the previous version. |

Once an update has been downloaded, verified, and approved, installation can continue even if the release service becomes unavailable.

The updater replaces application files only. App data stays in the platform data directory listed on [Deployment Modes](deployment.html).

Browser tabs automatically reload after the restarted server reports a healthy new version, so the updated UI appears without a manual refresh. Native desktop windows load the new UI when the app restarts.

Update targets are bound to their signed release metadata, artifact digest, platform, variant, and the current build's compatibility requirements. OpenVibely also revalidates cached downloads before installation and rejects substituted, incompatible, incorrectly cached, or unsigned targets.

## Retry A Failed Update

Use the manual retry control after a download failure, interruption, cancellation, or rollback. The updater validates and reuses staged files when possible, and downloads missing artifacts when needed. A version already accepted automatically is not automatically accepted again after failure, cancellation, or rollback, including across restarts; a newer release can still install automatically.

## Reinstall After A Failed Update

Rerun the hosted installer with the same variant. The installer coordinates with any unfinished update recovery and replaces the installed application without deleting its data.

```bash
curl -fsSL https://openvibely.ai/install.sh | bash -s -- --variant binary
```

```powershell
& ([scriptblock]::Create((irm https://openvibely.ai/install.ps1))) -Variant binary
```

Use `desktop` instead of `binary` for the desktop app. Do not manually delete update state files as a normal recovery step; keep the failure message from Alerts for troubleshooting.

## Docker Updates

Pull and run the new image while reusing the existing `/data` volume:

```bash
docker pull openvibely/openvibely:0.13.0
docker stop openvibely
docker rm openvibely
docker run -d \
  --name openvibely \
  -p 3001:3001 \
  -v openvibely_data:/data \
  openvibely/openvibely:0.13.0
```

For production, pin an immutable image digest rather than relying only on a mutable tag.

## Related Pages

See [Installation](installation.html), [Deployment Modes](deployment.html), [Alerts](alerts.html), and [Troubleshooting](troubleshooting.html).
