# Configuration

OpenVibely is configured primarily with environment variables. `start.sh` loads `.env` when present, then starts the server.

## Runtime Variables

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `3001` in server mode, `0` in desktop mode | HTTP port; desktop uses ephemeral by default |
| `DATABASE_DRIVER` | `sqlite` | Persistence backend; SQLite is currently the only supported backend. Other values fail startup. |
| `DATABASE_PATH` | App-data directory's `openvibely.db` | SQLite database path; server defaults to `~/.openvibely`, desktop uses its platform application-data directory |
| `DATABASE_URL` | empty | Loaded but not used by server startup |
| `ENVIRONMENT` | `development` | Runtime label |
| `PROJECT_REPO_ROOT` | App-data directory's `repos` | Managed clone root |
| `OPENVIBELY_APP_DATA_DIR` | mode-specific | Overrides app-data root and changes DB/repo defaults |
| `OPENVIBELY_ENABLE_LOCAL_REPO_PATH` | false in server, true in desktop | Enables local path project source mode |

## Auth Variables

| Variable | Purpose |
|---|---|
| `AUTH_ENABLED` | Explicit built-in login toggle |
| `AUTH_USERNAME` | Initial owner username |
| `AUTH_PASSWORD` | Initial owner password; changing it later does not reset the account |
| `AUTH_SESSION_SECRET` | HMAC secret for `ov_session` cookie |
| `AUTH_SESSION_TTL` | Session lifetime, default `24h` |
| `AUTH_TRUSTED_PROXIES` | Proxy IPs/CIDRs trusted for authentication rate limiting; empty by default |

If `AUTH_ENABLED` is unset, auth is inferred enabled when both username and password are present. If auth is enabled, username, password, and session secret are required.

## Model Provider Configuration

Open **Settings → Providers** to connect accounts or inference servers, discover models, and choose defaults. The connection form accepts authentication and server URLs; it does not expose manual model IDs or custom gateway headers. Environment variables provide bootstrap secrets and deployment-wide OAuth settings. See [Model Providers](model-providers.html).

## Integration Variables

- `ANTHROPIC_API_KEY`
- `TELEGRAM_BOT_TOKEN`
- `DISCORD_BOT_TOKEN`
- `GITHUB_APP_ID`
- `GITHUB_APP_SLUG`
- `GITHUB_APP_PRIVATE_KEY`
- `SLACK_CLIENT_ID`
- `SLACK_CLIENT_SECRET`
- `SLACK_APP_TOKEN`
- `SLACK_BOT_TOKEN`

Email IMAP/SMTP settings, channel Authorized Users/Senders, Outbound Message Targets, and the explicit-unsaved-target policy are configured in the Channels UI. Inbound allowlists are system-level; outbound targets and policy are stored per project.

## Deployment Variables

- `APP_BASE_URL`
- `OAUTH_REDIRECT_MODE`
- Provider OAuth client IDs, secrets, authorize URLs, token URLs, and scopes.
- Git SSL variables: `GIT_SSL_CAINFO`, `SSL_CERT_FILE`, and `GIT_SSL_NO_VERIFY`.

## Organization Accounts

Open **Settings → Organization** to manage the installation's organization, members, roles, and invitation links. Local authentication must be enabled to invite members. Invitations can grant member or admin access, expire after seven days, and can be revoked. Personal interface preferences follow each signed-in user, and conversation messages retain their sender identity.

Joining the organization grants no project access. Owners and organization admins/owners assign explicit Viewer, Editor, or Maintainer roles in **Project Settings → Sharing**. See [Project Sharing](projects.html#sharing-and-ownership) for setup and role capabilities. Project permissions control application access, not process/filesystem isolation. Hosted SSO currently supports the workspace owner only, not multi-member invitations.

On upgrade, existing authenticated sessions must sign in again. Local `AUTH_USERNAME` and `AUTH_PASSWORD` initialize the owner account once; changing them later does not change its stored credentials. Password-change/reset UI is not yet available. Authentication cannot be disabled after adding other members.

## Trusted Authentication Proxies

`AUTH_TRUSTED_PROXIES` accepts comma-separated proxy IPs or CIDRs for authentication rate limiting. Forwarded client addresses are ignored by default. Configure only the proxies in front of your installation.
