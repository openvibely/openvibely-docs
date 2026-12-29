# Models

Models tell OpenVibely how to run AI work. Users configure them from Settings → Providers, then pick them as project defaults, task-specific choices, or agent defaults.

## Bring Your Own Model Access

Connect OpenAI, Anthropic, or Google Gemini with supported account sign-in or an API key. Use the built-in OpenVibely provider for guest or account-credit access, or connect a local or self-hosted inference server. See [Model Providers](model-providers.html#provider-matrix) for the available connection choices.

### Local Inference Setup

Start your inference server and load or install a model before configuring it in OpenVibely. Enter its base URL, save the connection to discover models, then select one in Chat or a task. Configure authentication if your endpoint requires it.

The endpoint must be reachable from the machine or container running OpenVibely. For a remote server or Docker installation, `localhost` refers to that runtime, not automatically to your laptop. Set context and output limits to match your inference server. Coding and orchestration capabilities depend on the selected model's tool support and quality.

Local inference sends model requests to your configured local endpoint. Enabled external tools and integrations can still make network requests; selecting a local model does not make every workflow offline.

## Built-In Agent Runtime

OpenVibely includes its own provider clients, agent execution, tool handling, and orchestration. It talks directly to configured provider APIs or inference endpoints. You do not need to install Claude Code, Codex CLI, or another coding-agent binary to run its built-in agents. An OpenAI/Codex model name identifies model access, not a requirement to run the Codex CLI.

The model service is still required: either a hosted provider or a running local inference server. Repository workflows use Git and the project's build/test tools; optional skills and integrations may require their own tools or services. See [Runtime Dependencies](installation.html#runtime-dependencies).

## Connect A Provider

1. Open **Settings → Providers → Add provider**.
2. Choose the provider and authentication method. Enter an API key or connect your account through OAuth; local providers use their server URL.
3. Save the connection. Available models are discovered for that account.
4. Open **Edit** on its provider card, choose the **Models** tab, select a model, and adjust its supported settings or mark it as the default. Save your changes.

Use **Refresh models** on the provider card to reload its catalog. Give additional connections to the same provider distinct names so you can distinguish accounts in the model picker.

## OpenVibely Account Access

The built-in OpenVibely provider offers guest access where available. Sign in to use your OpenVibely account and its model credit. Account usage meters show the available balance; insufficient credit stops work with an error instead of repeatedly retrying it. You can also connect your own provider accounts or local inference server.

## Reconnect An Account

Each OAuth account can be connected to only one provider card. If you see **This account is already connected**, use the card named in the message. If that card is signed out, choose **Reconnect** on the card or in the account usage popup. To add another card for the same provider, sign in with a different account.

If a localhost callback cannot open on a remote installation, paste the full callback URL into the sign-in form and choose **Complete OAuth**. Sign-out retains the account identity and usage history; reconnect the same account to resume using it.

## Supported Providers

| Connection | Setup |
|---|---|
| OpenVibely | Guest access or account sign-in for managed models and account credit. |
| OpenAI, Anthropic | OAuth or an API key. Models depend on the connected account. |
| Google Gemini | API key or Google sign-in with a Personal or Business account. |
| Ollama | Server URL; the default is `http://localhost:11434`. |
| LM Studio, vLLM, SGLang, LiteLLM | Server URL and an optional API key. |
| Custom endpoint | An OpenAI-compatible server URL and optional API key. |

## OpenAI-Compatible Models

Choose **LM Studio**, **vLLM**, **SGLang**, **LiteLLM**, or **Custom endpoint** in **Add provider**. Enter the server URL and an API key if the server requires one, then save to discover models. The endpoint must provide a compatible model list; this form does not offer manual model-ID entry.

Use HTTPS for public endpoints. Localhost and private-network endpoints can use HTTP. On a remote installation, the endpoint must be reachable from the server running OpenVibely.

Existing connections may retain hosted-provider presets, custom authentication headers, extra request bodies, or a model-list URL. The provider form does not offer these settings for new connections.

## Reasoning And Model Settings

The provider editor’s **Models** tab shows only settings supported by the selected provider and model. `gpt-6-astra` offers `low`, `medium`, `high`, `xhigh`, and `max` reasoning effort, uses `medium` when no effort is configured, and does not support `none` or configurable temperature. `gpt-6-sol` and `gpt-6-luna` add `none` to those effort choices and also default to `medium`. OpenVibely hides Temperature for Astra and ignores stale submitted temperature values.

Current Claude models can expose `xhigh` where the provider supports it. Claude Opus 5.5, Fable 5.2, Mythos 5.2, Fable 5.1, and Mythos 5.1 are available in the Anthropic selector; consult [Model Providers](model-providers.html) for their supported effort levels and provider-specific constraints.

## Context Limits And Setup

The provider editor has Provider and Models tabs and supports OAuth connection before saving. Compatible endpoints can supply model metadata through discovery; Ollama setup can discover installed models from its base URL.

In the Models tab, `Context window` sets the working context size and `Compact at tokens` controls when history is compacted. The editor fills suggested positive values from the model's limits; verify the window against your server when discovery cannot report it.

OpenAI-compatible and Ollama configurations also expose `Max output tokens`. Leave room for input when setting this value. For context windows below 32,768 tokens, runtime budgeting caps the reserved output allowance at one quarter of the window, except when Ollama has an explicit output limit. This is a runtime budgeting rule, not a restriction enforced by the editor. OpenAI and Anthropic adapters manage their output budgets without this control. Conversation composers offer searchable model selection, saved favorites, and supported reasoning-effort overrides.

## Manage Provider Connections

Each provider card represents a connection and its discovered models. Edit the connection to change authentication or use its **Models** tab for per-model settings. Credentials and refresh state are shared across models linked to that connection; usage remains attributed to the account used.

## Mixture Of Models

Existing mixtures combine private advice from reference models into one aggregator response. You can use saved mixtures, but you cannot create or edit them in **Settings → Providers**. See [Mixture of Models](mixture-of-models.html) for existing-configuration behavior.

## Task Execution Settings

In a connection’s **Models** tab, select a model to set **Max workers**, **Worker timeout (seconds)**, and **Start created tasks automatically**. Save to apply the changes. See [Worker Capacity & Dispatch](workers.html) for how model limits combine with project and global limits.

## Choosing Defaults

Set an app-level default model if most work should use the same provider. Set a project default when a repository should prefer a different model. Pick a task model only when the task needs a one-off override.

## Fast Mode

For supported OpenAI and Claude models, the model controls offer **Fast mode**. It requests faster service with higher cost or plan usage. Model, reasoning-effort, and Fast mode selections persist for the relevant Chat or task context.


## Related Pages

| Page | Why It Matters |
|---|---|
| [Quickstart](quickstart.html) | The first task requires at least one usable model. |
| [Analytics](analytics.html#sidebar-usage-meters) | Check account credit, allowances, and reconnect status. |
| [Agents](agents.html) | Agents can inherit or choose model behavior. |
| [Mixture of Models](mixture-of-models.html) | Explains existing mixture configurations. |
| [Model Selection & Tool Policy](model-selection-tool-policy.html) | Explains Plan/Orchestrate tool boundaries and provider-native tools. |
| [Worker Capacity & Dispatch](workers.html) | Model configs participate in capacity control. |
| [Model Providers](model-providers.html) | Provider-specific setup details live there. |

## Composer Model Menu

In Chat or a task thread, click the model name at the bottom of the composer to open **Models**. **Command/Ctrl+M** opens or closes the same menu. The menu selects from your configured models; add or edit configurations in **Settings → Providers**.

### Find And Select A Model

- **Provider icons:** Select a provider in the icon rail to show its models. OpenAI-compatible configurations use their provider preset names where available.
- **Search models:** Search by configuration name, provider, model ID, or the model's displayed details. Results appear directly in the menu across provider groups.
- **Favorites:** Click a model's star to add or remove it from **Favorites** in the main menu. Favorites are saved, so frequently used models are easier to reach next time.
- **Default** uses the project default or falls back to the app default. Changing the default later does not switch tasks already assigned a model.
- **Auto** lets OpenVibely select a model for the request. Select a named model to keep that task on a specific configuration.

Available choices depend on the composer. See [Model Selection & Tool Policy](model-selection-tool-policy.html).

Click a model row to select it. The composer displays the selected model. You can also navigate rows with Up/Down, move from the provider rail into the model list with Right, return to the rail with Left, and activate a focused model with Enter.

### Reasoning Effort And Fast Mode

The menu shows controls supported by the selected model:

| Control | What It Does |
|---|---|
| **Reasoning effort** | A slider chooses among that model's supported effort levels. Available levels vary by model. |
| **Fast mode** | Requests the provider's priority service option for supported models. Availability depends on the model; it is separate from reasoning effort. |
| **Use default** | Clears the override for that control and returns to the model's configured/default behavior. |

Unsupported controls are hidden. You do not need duplicate model configurations just to change effort or Fast mode for a conversation.

### Where Choices Are Saved

New tasks remember model preferences separately for each server. Choose the destination first, then check the model, reasoning effort, and Fast mode. A provider catalog refresh keeps your selection when the model is still available.

Chat model choices and overrides are saved for the project conversation. In All projects Chat, the model, reasoning effort, and Fast mode preferences are saved separately for each user. Existing task threads save their own model settings. Effort and Fast mode overrides are tracked per model, so switching models can restore the corresponding saved choices. These conversation controls do not rewrite the shared model configuration in Settings.

If settings or favorites cannot be loaded or saved, the picker displays an error. Follow its retry instruction rather than assuming the choice was saved.
