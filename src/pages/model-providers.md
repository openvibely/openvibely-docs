# Model Providers

Model providers are configured through the Models UI and stored as `LLMConfig` records.

For API-key versus subscription sign-in, local inference setup, and the built-in agent runtime, see [Bring Your Own Model Access](models.html#bring-your-own-model-access).

## Recommended Setup

Start with one provider and model that fits your team's quality, latency, and cost requirements, then add specialized configs only when needed. For a straightforward Codex setup, choose `gpt-5.6-sol`. When a GPT-5.6 model config does not specify a reasoning effort, the runtime uses `medium`.

Use higher reasoning effort for difficult implementation or review work when the additional latency is justified. Avoid assuming that a model name alone determines capability: runtime tools also depend on provider support, Chat mode, agent permissions, and configured integrations.

Claude Opus and Sonnet configs are alternatives for teams using Anthropic. Local Ollama and OpenAI-compatible configs are useful when data location, custom gateways, or local capacity matter.

## Provider Matrix

| Provider | Code Value | Key Details |
|---|---|---|
| Anthropic | `anthropic` | OAuth, API key; Anthropic API key can also serve as vision fallback when no vision-capable model is configured |
| OpenAI | `openai` | OAuth, API key; OAuth includes account/workspace tracking |
| Google Gemini | `gemini` | API key or Google sign-in; personal and business account types, shared OAuth connections, and quota tracking |
| Ollama | `ollama` | Local provider with configurable base URL and default `http://localhost:11434` |
| OpenAI-compatible | `openai_compatible` plus preset-specific values | OpenAI-style Chat Completions providers, gateways, and local endpoints with base URL, optional auth header settings, optional extra headers/body, and model discovery when supported |
| Mixture of Models | `mixture` | Virtual config composed from existing non-mixture reference and aggregator model configs; no separate provider credential |

## OpenAI-Compatible Providers

OpenAI-compatible configs are for providers and gateways that expose an OpenAI-style Chat Completions API. The Models UI includes built-in presets for common hosted providers, inference gateways, and local runtimes, plus a custom option for anything else.

Use a preset when available so OpenVibely can fill the expected endpoint pattern and attempt model discovery. Use `Custom OpenAI-Compatible` when you need to supply your own base URL, model list URL, auth header name or prefix, extra headers, or extra request body fields. If discovery returns no usable model list, enter the model ID manually.

Public OpenAI-compatible endpoints should use HTTPS. Plain HTTP base URLs are accepted for localhost and private network hosts so local gateways can be used without public TLS.

### Built-In Presets

OpenVibely ships presets for these OpenAI-compatible providers:

| Category | Presets |
|---|---|
| Hosted gateways and provider routers | OpenRouter, NVIDIA NIM, DeepInfra, Fireworks, Groq, Mistral, Cerebras, Together, Hugging Face Router, DeepSeek, Moonshot, NovitaAI, Venice, Kilo Code, Arcee AI, GMI Cloud, Chutes |
| Regional and platform providers | Qwen / DashScope, Qwen / DashScope Intl, Alibaba Coding Plan, Z.AI / GLM, Z.AI Coding Plan, Qianfan, StepFun, StepFun Step Plan, Tencent TokenHub, Tencent TokenHub Intl, Xiaomi MiMo |
| Local and self-hosted runtimes | Local vLLM, LM Studio, SGLang, LiteLLM, Inferrs Local, ds4 Local |

These presets are convenience defaults, not separate provider types. They all save as OpenAI-compatible model configs with preset-specific base URLs and discovery behavior.

## Google Gemini

In **Settings → Models**, choose **Google Gemini**, then use an API key or OAuth. For Google sign-in, select **Personal (Google AI subscription)** or **Business (Google Cloud)**. Supply the optional Google Cloud project for business accounts when required; `GOOGLE_CLOUD_PROJECT` supplies the fallback. Finish sign-in and wait for account setup to complete before using the model.

Compatible model configurations share the saved Google connection and refreshed credentials. Model access depends on the connected account. Gemini 4 through business Code Assist sign-in is not yet verified.

Gemini supports image attachments, tools, conversation compaction, and Google-backed web search with source links. Gemini 4 models provide the effort choices below and default to `medium`; temperature is not configurable for them. The default Gemini preset is `gemini-3.8-flash`.

| Model | Reasoning effort | Authentication |
|---|---|---|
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

The Google-hosted Claude entries encode effort in the model selection. Google-hosted Claude and GPT-OSS require OAuth and do not enable Google-backed web search. These are Google-provider configurations, separate from direct Anthropic or OpenAI connections.

## OAuth Variables

Hosted OAuth can use provider-specific client IDs, client secrets, authorization URLs, token URLs, and scopes. `APP_BASE_URL` controls public callback origins, and `OAUTH_REDIRECT_MODE` controls hosted vs localhost/manual behavior.

OAuth provider accounts are saved as reusable connections that compatible model configurations can share. OpenVibely refreshes eligible credentials before expiry, persists the rotated credentials, isolates refresh cooldowns and usage by connection, and marks only the affected connection when reauthentication is required. Search on the Models page includes provider-account labels, making it easier to find every configuration linked to an account.

## Reasoning Effort

When a model supports reasoning modes, the model config UI shows an **Effort** dropdown. Models without reasoning support do not show the dropdown.

**Codex (OpenAI) models**

| Model | Effort levels |
|---|---|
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

The default effort is model-dependent. GPT-6.2 Astra/Sol and GPT-6.1 Sol/Terra default to `low`. GPT-6 Astra/Sol/Luna, GPT-5.6, GPT-5.5, and GPT-5.4 variants default to `medium`; GPT-5.3 Codex defaults to `high`. GPT-6.2 Astra/Sol, GPT-6 Astra, and GPT-6.1 Sol do not support `none` or configurable temperature, while GPT-6 Sol/Luna and GPT-6.1 Terra support `none`. The environment variable `OPENVIBELY_CODEX_REASONING_EFFORT` sets the configured-effort fallback when the model config does not specify one; unsupported values are normalized to a level the selected model accepts.

**Anthropic (Claude) models**

| Model | Effort levels |
|---|---|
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
| Claude Sonnet 4.5 | *(no effort — reasoning not supported)* |
| Claude Haiku 4.5 | *(no effort — reasoning not supported)* |

`xhigh` and `max` are distinct effort choices on models that support both. Claude Haiku 5.5 defaults to `medium` and supports API key or OAuth authentication; it does not support configurable temperature.

Claude Opus 5.5 uses a 128K default and maximum output-token allowance in the Anthropic runtime.

If a configured effort level is not supported by the selected model, OpenVibely falls back to the nearest supported level automatically.

Recent preset support includes Qwen4-Max, Mistral Large 4, GigaChat 4, GLM-5.4 vision, and StepFun Step 5. Reasoning controls and token defaults depend on the selected model. Direct Anthropic Sonnet 4.5 is retired; select an available model when editing an older configuration.
