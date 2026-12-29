# GitHub

GitHub connects OpenVibely to repositories, issues, pull requests, and review feedback. Use it to create projects from GitHub repositories, let agents work with issues, and publish reviewed task changes as linked pull requests.

## What Users Do In The App

Open `Channels`, choose GitHub, and follow the connection flow for your instance. After GitHub is connected, users can import or resolve repositories during project setup and create pull requests from task changes after reviewing the diff.

## What GitHub Enables

| Capability | User Impact |
|---|---|
| Project setup | Choose or clone a GitHub repository as the source for a project. |
| Task review | Inspect generated changes in the task detail view before sending anything upstream. |
| Pull requests | Publish a task worktree branch through the GitHub API and open or reuse its linked pull request. |
| Issue actions | Authorized Chat, task, and scheduled agents can read, create, comment on, label, and list issues. |
| Assigned-issue discovery | Agents can list open issues assigned to the connected PAT owner or a configured GitHub Authorized User. |
| Review feedback | Comments and reviews from GitHub Authorized Users can be forwarded into linked task threads for follow-up work. |
| Automation handoffs | Visual Automation graphs can create issues, wait for human assignment, discover assigned issues, open or reuse pull requests, and observe human review state. |
| Repository maintenance | Re-clone or resolve repository metadata when a project source changes. |

## Recommended Workflow

1. Connect GitHub from `Channels`.
2. Create or update a project with the intended repository source.
3. Run a task against that project.
4. Open the task detail view and review the thread, changed files, and review comments.
5. Create a pull request only after the generated changes look ready for repository review.

## Authorize Users

Add trusted GitHub logins under GitHub Runtime Settings -> `Authorized Users`. This list is used by GitHub runtime authorization checks, assigned-issue discovery for GitHub App or custom inbox setups, and pull request feedback forwarding.

GitHub Authorized Users are not the same as Slack, Telegram, Discord, or Email inbound authorization. They do not control who can send Chat messages to OpenVibely. With a PAT connection, assigned-issue discovery can use the PAT owner; GitHub App and custom inbox setups need a configured Authorized User because an organization installation account is not an issue assignee.

Authorization checks deny by default when the list is empty. API credentials establish repository access, but do not by themselves mark issue assignees or reviewers as trusted.

## Automation Safety

GitHub-backed Automations use the same repository authentication and authorization boundaries as other runtime actions. They can create issues and open or reuse linked pull requests, then observe assignment or review state. Assignment, pull request review, merge, release, and deployment remain human-controlled in GitHub.

Topologies that discover assigned issues or observe trusted actors require the applicable GitHub Authorized Users configuration. See [Automations](automations.html) for the visual graph workflow.

## Pull Request Safety

To open a PR automatically when a task succeeds or reaches its goal, [configure Create PR](tasks.html#auto-merge-triggers) on the task. Follow-ups update the same open PR.

Routine publication opens or reuses the task's linked pull request and updates the persisted task, issue, and pull request relationship. Replacing pull request branch history is a separate destructive capability intended only for explicitly approved cleanup. It requires confirmation and the exact current remote head SHA as a force-with-lease guard; use normal publication for ordinary revisions.

Publication reconciles the persisted pull request with the current task branch, including after startup synchronization or a confirmed branch replacement. Reused pull requests keep their existing body unless OpenVibely has an explicit update to apply, and task branches preserve their ancestry instead of introducing unnecessary merge commits.

When guarded automatic merging reaches a conflict, OpenVibely can resume a restricted conflict-recovery turn. The resolver is limited to the conflicted worktree and conflict-oriented tools and cannot broaden its file access. Unresolved conflicts remain visible on the task instead of being forced through. If GitHub rejects a completion policy, the failure is written into the task thread so review can continue from the actual external result.

## Configuration Notes

Operators can preconfigure GitHub App settings with `GITHUB_APP_ID`, `GITHUB_APP_SLUG`, and `GITHUB_APP_PRIVATE_KEY`. Users should not need to understand environment values during normal project or task work.

## Personal GitHub Identity

Signed-in users can save their own GitHub token, **Commit author**, and **Commit email** in the GitHub channel settings. **Look up GitHub identity** fills identity details from GitHub. Personal credentials are kept separate from other users' credentials.

## Pull Requests Through Forks

Use the Changes action controls to select the repository and target branch for a pull request. When direct pushes are unavailable, eligible personal-token workflows can publish through a personal fork. Fork publication preserves local commit history and links the pull request to the task. Open pull requests have a distinct task-status icon.

See [Review Workflows](review-workflows.html) for merge and pull request controls.

## Related Pages

| Page | Why It Matters |
|---|---|
| [Automations](automations.html) | Connect supported issue, assignment, inbox, pull request, and human review handoffs. |
| [Review Workflows](review-workflows.html) | Review changes before publication and understand feedback continuation. |
| [Runtime Capabilities](runtime-capabilities.html) | Explains GitHub issue and pull request actions available to agents. |
| [Projects](projects.html) | GitHub repositories can become project sources. |
| [Git Worktrees & Merge Safety](git-worktrees.html) | Task changes are isolated before merge or pull request actions. |
| [Tasks](tasks.html) | Pull request actions live in task review flows. |
