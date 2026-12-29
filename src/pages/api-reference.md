# API Reference

OpenVibely exposes a REST API and Swagger UI. The app registers Swagger at `/swagger/*`, and the README documents the local Swagger URL as `http://localhost:3001/swagger/index.html` when using `./start.sh`.

## Important API Areas

| Area | Example Routes |
|---|---|
| Projects | `GET /api/projects` |
| Chat | `POST /api/chat/message`, `GET /api/chat/message/:id` |
| Analytics | `/api/analytics/*` |
| Capacity | `/api/capacity/*` |
| Lifecycle | `/api/tasks/:id/lifecycle-executions`, `/api/lifecycle-executions/:id/events` |
| Memory | Project memory setup, lifecycle recall/update, and scheduled consolidation are wired through Memory Curator and task lifecycle infrastructure. |
| Agent skills | `/agents/:id/skills`, `/agents/:id/lifecycle-hooks` |

## Task Git Automation

When creating or editing a task, use these fields to configure [automatic Git actions](tasks.html#auto-merge-triggers).

| Field | Values |
|---|---|
| `git_auto_action` | `off` disables automation, `merge` merges locally, and `create_pr` opens or updates a GitHub pull request. |
| `git_auto_trigger` | `completion` runs the action after a successful run. `goal_achieved` waits until the task reaches its goal. |
| `merge_target_branch` | The local target branch. For `create_pr`, the branch must also exist on GitHub. |

The API still accepts `auto_merge` and `auto_merge_on_goal_achieved`. If both are true, the task merges on successful completion.

Use `GET /api/tasks/git-branches?project_id=<project_id>` to list local branches for `merge_target_branch`. The response is a JSON array of branch names. Projects without a local repository return `[]`.

If an automatic merge or pull request fails, check `git_auto_error` in the task response for the error message.

## Task Model Selection

The `model_selection` field in a task response shows how the task chooses its model.

| Value | Behavior |
|---|---|
| `default` | Follows the project or provider default. |
| `auto` | Uses automatic model routing. |
| `explicit` | Uses the specific model configuration identified by `agent_id`. |

## Example Chat API Call

```bash
curl -X POST http://localhost:3001/api/chat/message \
  -F "message=Summarize the current task board" \
  -F "project_id=default"
```

## Lifecycle And Skills APIs

Lifecycle APIs expose execution traces for configured task hooks, including goal evaluation and optional Skill Curator learning. Main models handle skill and memory selection directly. Agent skill routes manage on-disk agent-owned skills and lifecycle hook configuration used by the web UI.

## Swagger Source

The repository contains generated Swagger artifacts under `docs/swagger.yaml` and `docs/swagger.json`, and runtime Swagger UI is served from the app.
