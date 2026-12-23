# Model Providers

Connect accounts in **Settings → Providers**. Each connection provides a model catalog and per-model settings.

For API-key versus subscription sign-in, local inference setup, and the built-in agent runtime, see [Bring Your Own Model Access](models.html#bring-your-own-model-access).

## Choose A Connection

Connect the account or inference server you intend to use, then select from its discovered models. Availability and supported settings depend on the account and provider. Set a default in the connection’s **Models** tab.

## Provider Matrix

| Connection | Setup |
|---|---|
| OpenVibely | Guest access or account sign-in for managed models and account credit. |
| OpenAI, Anthropic | OAuth or an API key. Models depend on the connected account. |
| Google Gemini | API key or Google sign-in with a Personal or Business account. |
| Ollama | Server URL; the default is `http://localhost:11434`. |
| LM Studio, vLLM, SGLang, LiteLLM | Server URL and an optional API key. |
| Custom endpoint | An OpenAI-compatible server URL and optional API key. |

## OpenAI-Compatible Providers

Choose **LM Studio**, **vLLM**, **SGLang**, **LiteLLM**, or **Custom endpoint** in **Add provider**. Enter the server URL and an API key if the server requires one, then save to discover models. The endpoint must provide a compatible model list; this form does not offer manual model-ID entry.

Use HTTPS for public endpoints. Localhost and private-network endpoints can use HTTP. On a remote installation, the endpoint must be reachable from the server running OpenVibely.

The 0.17.0 provider form does not expose the old hosted-provider preset list, custom auth headers, extra request bodies, or model-list URL controls. Existing configurations may retain those settings; they are not options in the new connection form.

### Built-In Presets

The connection choices above replace the old preset picker. Older saved connections may appear as **Existing connection**. See [provider setup](models.html#connect-a-provider).

## Google Gemini

In **Settings → Providers**, choose **Google Gemini**, then use an API key or OAuth. For Google sign-in, select **Personal** or **Business**. Administrators can set `GOOGLE_CLOUD_PROJECT` when a business account requires a Google Cloud project. Finish sign-in and wait for account setup to complete before using the model.

Compatible model configurations share the saved Google connection and refreshed credentials. Model access depends on the connected account. Gemini 4 through business Code Assist sign-in is not yet verified.

Gemini supports image attachments, tools, conversation compaction, and Google-backed web search with source links. The bundled Gemini catalog defaults to `gemini-4-neon` with `high` effort. Carbon, Hydrogen, and Argon default to `medium`; temperature is not configurable for these Gemini 4 models. Account discovery determines which models are available.

| Model | Reasoning effort | Authentication |
|---|---|---|
| `claude-sonnet-5-5` | low / medium / high (default: medium) | OAuth only |
| `claude-opus-5-5` | low / medium / high (default: medium) | OAuth only |
| `claude-sonnet-5-5-low` | No separate effort dropdown | OAuth only |
| `claude-sonnet-5-5-medium` | No separate effort dropdown | OAuth only |
| `claude-sonnet-5-5-high` | No separate effort dropdown | OAuth only |
| `claude-opus-5-5-low` | No separate effort dropdown | OAuth only |
| `claude-opus-5-5-medium` | No separate effort dropdown | OAuth only |
| `claude-opus-5-5-high` | No separate effort dropdown | OAuth only |
| `gpt-oss-120b-medium` | No separate effort dropdown | OAuth only |
| `gemini-4-carbon` | low / medium / high | API key or OAuth |
| `gemini-4-neon` | low / medium / high / xhigh | API key or OAuth |
| `gemini-4-hydrogen` | low / medium / high / xhigh | API key or OAuth |
| `gemini-4-argon` | low / medium / high | API key or OAuth |
| `gemini-3.8-flash` | No separate effort dropdown | API key or OAuth |
| `gemini-3.6-flash` | No separate effort dropdown | API key or OAuth |
| `gemini-3.5-flash` | No separate effort dropdown | API key or OAuth |
| `gemini-3-flash` | No separate effort dropdown | API key or OAuth |
| `gemini-3.5-flash-lite` | No separate effort dropdown | API key or OAuth |
| `gemini-3.1-flash-lite` | No separate effort dropdown | API key or OAuth |
| `gemini-3.1-pro-preview` | No separate effort dropdown | API key or OAuth |
| `gemini-3-flash-preview` | No separate effort dropdown | API key or OAuth |

The Google-hosted Claude base entries expose a reasoning-effort selector. Older entries ending in `-low`, `-medium`, or `-high` encode effort in the model ID. Google-hosted Claude and GPT-OSS require OAuth and do not enable Google-backed web search. These are Google-provider configurations, separate from direct Anthropic or OpenAI connections.

## OAuth Variables

Hosted OAuth can use provider-specific client IDs, client secrets, authorization URLs, token URLs, and scopes. `APP_BASE_URL` controls public callback origins, and `OAUTH_REDIRECT_MODE` controls hosted vs localhost/manual behavior.

OAuth provider accounts are saved as reusable connections that compatible model configurations can share. OpenVibely refreshes eligible credentials before expiry, persists the rotated credentials, isolates refresh cooldowns and usage by connection, and marks only the affected connection when reauthentication is required. Provider cards show account identities, and the composer groups model choices by provider connection.

## Reasoning Effort

When a model supports reasoning modes, the provider editor’s **Models** tab shows **Reasoning effort**. Models without reasoning support do not show the dropdown.

**Codex (OpenAI) models**

| Model | Effort levels |
|---|---|
| `gpt-6.3-astra` | low · medium (default) · high · xhigh · **max** |
| `gpt-6.2-astra` | low · medium · high · xhigh · **max** |
| `gpt-6.2-sol` | low · medium · high · xhigh · **max** |
| `gpt-6-astra` | low · medium · high · xhigh · **max** |
| `gpt-6.1-sol` | low · medium · high · xhigh · **max** |
| `gpt-6.1-terra` | none · low · medium · high · xhigh · **max** |
| `gpt-6-sol` | none · low · medium · high · xhigh · **max** |
| `gpt-6-luna` | none · low · medium · high · xhigh · **max** |
| `gpt-5.6-sol` | none · low · medium · high · xhigh · **max** |
| `gpt-5.6-terra` | none · low · medium · high · xhigh · **max** |
| `gpt-5.6-luna` | none · low · medium · high · xhigh · **max** |
| `gpt-5.5` | low · medium · high · **xhigh** |
| `gpt-5.5-pro` | low · medium · high · **xhigh** |
| `gpt-5.4` | low · medium · high · **xhigh** |
| `gpt-5.3-codex` | low · medium · high · **xhigh** |
| `gpt-5.4-mini` | low · medium · high · **xhigh** |

The default effort is model-dependent. GPT-6.2 Astra/Sol, GPT-6.1 Sol/Terra, and GPT-5.6 Sol default to `low`. GPT-6 Astra/Sol/Luna, GPT-5.6 Terra/Luna, GPT-5.5, and GPT-5.4 variants default to `medium`; GPT-5.3 Codex defaults to `high`. GPT-6.2 Astra/Sol, GPT-6 Astra, and GPT-6.1 Sol do not support `none` or configurable temperature, while GPT-6 Sol/Luna and GPT-6.1 Terra support `none`. The environment variable `OPENVIBELY_CODEX_REASONING_EFFORT` sets the configured-effort fallback when the model config does not specify one; unsupported values are normalized to a level the selected model accepts.

**Anthropic (Claude) models**

| Model | Effort levels |
|---|---|
| Claude Opus 5.6 | low · medium (default) · high · xhigh · **max** |
| Claude Opus 5.5 | low · medium · high · xhigh · **max** |
| Claude Sonnet 5.5 | low · medium · high · xhigh · **max** |
| Claude Haiku 5.5 | low · medium · high · xhigh · **max** |
| Claude Opus 5 | low · medium · high · xhigh · **max** |
| Claude Sonnet 5 | low · medium · high · xhigh · **max** |
| Claude Opus 4.8 | low · medium · high · xhigh · **max** |
| Claude Opus 4.7 | low · medium · high · xhigh · **max** |
| Claude Fable 5.2 | low · medium · high · xhigh · **max** |
| Claude Mythos 5.2 | low · medium · high · xhigh · **max** |
| Claude Fable 5.1 | low · medium · high · xhigh · **max** |
| Claude Mythos 5.1 | low · medium · high · xhigh · **max** |
| Claude Fable 5 | low · medium · high · xhigh · **max** |
| Claude Mythos 5 | low · medium · high · xhigh · **max** |
| Claude Opus 4.6 | low · medium · high · **max** |
| Claude Sonnet 4.6 | low · medium · high · **max** |
| Claude Haiku 4.5 | *(no effort — reasoning not supported)* |

`xhigh` and `max` are distinct effort choices on models that support both. Claude Haiku 5.5 defaults to `medium` and supports API key or OAuth authentication; it does not support configurable temperature.

Claude Opus 5.5 and 5.6 use a 128K default and maximum output-token allowance in the Anthropic runtime.

If a configured effort level is not supported by the selected model, OpenVibely falls back to the nearest supported level automatically.

Recent preset support includes Qwen4-Max, Mistral Large 4, GigaChat 4, GLM-5.4 vision, and StepFun Step 5. Reasoning controls and token defaults depend on the selected model. Direct Anthropic Sonnet 4.5 is retired; select an available model when editing an older configuration.
