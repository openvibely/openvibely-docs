# Models

Models tell OpenVibely how to run AI work. Users configure them from Settings → Providers, then pick them as project defaults, task-specific choices, or agent defaults.

## Bring Your Own Model Access

OpenVibely connects to hosted model providers, gateways, and local or self-hosted inference servers. Bring API keys for providers such as Anthropic, OpenAI, DeepSeek, Mistral, Groq, Cerebras, and Together; use gateways such as OpenRouter or NVIDIA NIM; connect supported Anthropic/OpenAI/Google accounts through OAuth; or run local inference. Built-in presets simplify setup, and custom OpenAI-compatible endpoints support additional providers and gateways. See the [provider catalog](model-providers.html#built-in-presets) for the full preset list.

| Access Path | How To Set It Up |
|---|---|
| Provider API key | Choose Anthropic, OpenAI, Google Gemini, or an OpenAI-compatible provider in **Settings → Providers**, select API-key authentication where offered, and enter your credentials. Usage is charged to your provider account. |
| Anthropic subscription sign-in | Choose Anthropic and OAuth, then connect your Claude account using the built-in sign-in flow. The app implements subscription OAuth access; availability and usage limits depend on the connected account. |
| OpenAI subscription sign-in | Choose OpenAI and OAuth, then connect your ChatGPT account using the built-in sign-in flow. The app uses the connected account's supported model access and limits. |
| Google sign-in | Choose Google Gemini and OAuth, then select your personal or business account type. See [Gemini setup and models](model-providers.html#google-gemini). |
| Local Ollama | Run Ollama with an installed model, choose Ollama, and set the base URL reachable from OpenVibely. The default is `http://localhost:11434`. |
| Other local or self-hosted inference | Choose an OpenAI-compatible preset such as LM Studio, Local vLLM, or SGLang, or supply a custom compatible endpoint and model ID. |

API-key billing and subscription access are separate authentication paths. Connecting an account does not guarantee every model or feature is available on its plan. Choose the auth method that matches the access you intend to use.

### Local Inference Setup

Start your inference server and load or install a model before configuring it in OpenVibely. Enter its base URL, discover models where supported or enter the model ID manually, then save the configuration and select it in Chat or a task. Configure authentication if your endpoint requires it.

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

Use the provider card or account usage popup to reconnect without leaving your current project. If a localhost callback cannot open on a remote installation, paste the full callback URL into the sign-in form and choose **Complete OAuth**. Sign-out retains the account identity and usage history; reconnect the same account to resume using it.

## Supported Providers

| Provider | Typical Use |
|---|---|
| Anthropic | Hosted Claude models through OAuth or API key auth. |
| OpenAI | Hosted OpenAI/Codex-compatible flows through OAuth or API key auth. |
| Ollama | Local models through a local or configured Ollama base URL. |
| OpenAI-compatible | Providers and gateways that expose an OpenAI-style Chat Completions API, including presets and custom endpoints. |
| Mixture of Models | A virtual config that sends a turn to multiple reference models, then asks one configured aggregator model to produce the final response. |

A `test` provider exists in source code for tests and is not documented as a normal production provider.

## OpenAI-Compatible Models

Choose an OpenAI-compatible preset when your provider or gateway already matches one of the supported setup patterns. OpenVibely ships presets for hosted gateways and providers such as OpenRouter, NVIDIA NIM, DeepInfra, Fireworks, Groq, Mistral, Cerebras, Together, Hugging Face Router, DeepSeek, Moonshot, DashScope/Qwen, Z.AI/GLM, StepFun, Tencent TokenHub, and several local runtimes including vLLM, LM Studio, SGLang, LiteLLM, Inferrs, and ds4. Presets fill in the expected endpoint details and, when the provider exposes a compatible model list, the Providers screen can discover available models for you.

Use a custom OpenAI-compatible endpoint for local gateways, self-hosted inference, or providers that are not listed as presets. In that case, provide the base URL, auth header behavior if required, and either discover models from the endpoint or enter the model ID manually. Public endpoints should use HTTPS; plain HTTP is intended for localhost or private network hosts. The full preset list lives in [Model Providers](model-providers.html).

## Reasoning And Model Settings

The Model dialog shows only settings supported by the selected provider and model. `gpt-6-astra` offers `low`, `medium`, `high`, `xhigh`, and `max` reasoning effort, uses `medium` when no effort is configured, and does not support `none` or configurable temperature. `gpt-6-sol` and `gpt-6-luna` add `none` to those effort choices and also default to `medium`. OpenVibely hides Temperature for Astra and ignores stale submitted temperature values.

Current Claude models can expose `xhigh` where the provider supports it. Claude Opus 5.5, Fable 5.2, Mythos 5.2, Fable 5.1, and Mythos 5.1 are available in the Anthropic selector; consult [Model Providers](model-providers.html) for their supported effort levels and provider-specific constraints.

## Context Limits And Setup

The provider editor has Provider and Models tabs and supports OAuth connection before saving. Compatible endpoints can supply model metadata through discovery; Ollama setup can discover installed models from its base URL.

In the Models tab, `Context window` sets the working context size and `Compact at tokens` controls when history is compacted. The editor fills suggested positive values from the model's limits; verify the window against your server when discovery cannot report it.

OpenAI-compatible and Ollama configurations also expose `Max output (tokens)`. Leave room for input; for context windows smaller than 32,768 tokens, the editor limits output to one quarter of the window. OpenAI and Anthropic adapters manage their output budgets without this control. Conversation composers offer searchable model selection, saved favorites, and supported reasoning-effort overrides.

## Manage Provider Connections

Each provider card represents a connection and its discovered models. Edit the connection to change authentication or use its **Models** tab for per-model settings. Credentials and refresh state are shared across models linked to that connection; usage remains attributed to the account used.

## Mixture Of Models

Create a Mixture of Models after configuring the individual models it should call. Choose one or more references and one aggregator; references run concurrently as private advisory calls with tools disabled, then the aggregator receives their output and produces the visible response with its supported runtime capabilities.

Each turn calls every reference plus the aggregator, so the Models dialog shows the expected call count and cost warning. The dialog also controls reference timeout and separate reference/aggregator temperatures. Mixtures cannot recursively reference other mixtures, and a model config cannot be deleted while a mixture still depends on it.

See [Mixture of Models](mixture-of-models.html) for execution order, defaults, capacity, failure behavior, and tool policy.

## Choosing Defaults

Set an app-level default model if most work should use the same provider. Set a project default when a repository should prefer a different model. Pick a task model only when the task needs a one-off override.

## Fast Mode

For supported OpenAI and Claude models, the model controls offer **Fast mode**. It requests faster service with higher cost or plan usage. Model, reasoning-effort, and Fast mode selections persist for the relevant Chat or task context.


## Related Pages

| Page | Why It Matters |
|---|---|
| [Quickstart](quickstart.html) | The first task requires at least one usable model. |
| [Agents](agents.html) | Agents can inherit or choose model behavior. |
| [Mixture of Models](mixture-of-models.html) | Configures advisory references and the acting aggregator. |
| [Model Selection & Tool Policy](model-selection-tool-policy.html) | Explains Plan/Orchestrate tool boundaries and provider-native tools. |
| [Worker Capacity & Dispatch](workers.html) | Model configs participate in capacity control. |
| [Model Providers](model-providers.html) | Provider-specific setup details live there. |

## Composer Model Menu

In Chat or a task thread, click the model name at the bottom of the composer to open **Models**. **Command/Ctrl+M** opens or closes the same menu. The menu selects from your configured models; add or edit configurations in **Settings → Providers**.

### Find And Select A Model

- **Provider icons:** Select a provider in the icon rail to show its models. OpenAI-compatible configurations use their provider preset names where available.
- **Search models:** Search by configuration name, provider, model ID, or the model's displayed details. Results appear directly in the menu across provider groups.
- **Favorites:** Click a model's star to add or remove it from **Favorites** in the main menu. Favorites are saved, so frequently used models are easier to reach next time.
- **Auto/default choices:** These appear when offered by the current composer. They follow the app's selection rules rather than selecting a named configuration explicitly. See [Model Selection & Tool Policy](model-selection-tool-policy.html).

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

Chat model choices and overrides are saved for the project conversation. In All projects Chat, the model, reasoning effort, and Fast mode preferences are saved separately for each user. Existing task threads save their own model settings. Effort and Fast mode overrides are tracked per model, so switching models can restore the corresponding saved choices. These conversation controls do not rewrite the shared model configuration in Settings.

If settings or favorites cannot be loaded or saved, the picker displays an error. Follow its retry instruction rather than assuming the choice was saved.
