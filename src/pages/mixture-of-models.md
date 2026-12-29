# Mixture Of Models

A Mixture of Models is a virtual model config that asks one or more reference models for private advice, then gives that advice to an aggregator model that produces the visible response.

Use a mixture when a task benefits from multiple model perspectives and the extra calls, latency, and cost are justified.

## Using Existing Mixtures

The Providers page does not offer mixture creation or editing. The former **Add Model** dialog is no longer available. This guide describes existing mixture configurations and their runtime behavior.

A mixture uses one or more non-mixture reference models and one non-mixture aggregator. Its saved settings include reference timeout and separate reference and aggregator temperatures.

## Execution Flow

| Phase | What Happens |
|---|---|
| References | Advisory calls run concurrently with runtime tools disabled. |
| Context assembly | Successful reference outputs are added to private context for the aggregator. |
| Aggregator | The acting model streams the visible response and may use supported OpenVibely runtime capabilities. |

Reference outputs do not appear as separate Chat or task messages. The final response, task updates, attachments, and channel replies behave like output from the configured aggregator.

## Cost And Capacity

Each turn calls every reference model and then the aggregator. For example, three references mean four provider calls per turn.

Reference calls fan out concurrently, but they still consume provider capacity and may encounter provider rate limits. The mixture's effective tool support comes from the aggregator, while actual task execution remains subject to global, project, and model worker limits.

## Failure And Timeout Behavior

A slow reference is bounded by the Reference Timeout. Reference advice is best-effort context; inspect the final response rather than assuming every configured reference contributed successfully.

For routine work, select a single model to avoid the additional calls and latency.

## Model Dependencies

Existing mixtures refer to saved model configurations. Changing an underlying model affects mixtures that use it. Model deletion can be blocked while a mixture depends on it; the Providers page does not provide an editor for changing those references.

## Tool Policy

References are advisory and cannot mutate tasks, schedules, repositories, channels, or GitHub. Only the aggregator acts as the runtime model. If its provider or selected agent does not support a capability, adding a reference that supports it does not make that capability available.

## Related Pages

| Page | Why It Matters |
|---|---|
| [Models Overview](models.html) | Connect providers and choose model defaults. |
| [Model Selection & Tool Policy](model-selection-tool-policy.html) | Tool availability follows the aggregator. |
| [Model Providers](model-providers.html) | Configure the underlying provider models. |
| [Worker Capacity & Dispatch](workers.html) | Task execution still respects capacity controls. |
