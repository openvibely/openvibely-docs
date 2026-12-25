# Task Diffs & Review

Task diffs are how OpenVibely makes generated code reviewable. A task can produce file changes in an isolated worktree, preserve execution diff output, stream live diff snapshots during follow-up work, and expose review comments before merge or pull request actions.

## Where To Find Diffs

In a task thread, click the change summary at the top of the composer to open the task’s **Changes** view. You can also press **Command/Ctrl+Shift+D**. This is the diff surface for generated work. On wide layouts, the left task list becomes a changed-file explorer. Choose **Back** in that explorer to return to the task thread and restore the task list.

| Surface | Use It For |
|---|---|
| Composer change summary | Open Changes to inspect file changes for the selected task. |
| Sidebar file explorer | Browse changed files and jump to a file in the diff. |
| File cards | Review each changed file with status, hunks, line numbers, and binary or rename metadata where available. |
| Inline or split view | Change how textual diffs are displayed when loading a file. |
| Review comments | Attach feedback to lines and submit the review back to the task. |
| Worktree actions | Rebase stale task branches, merge locally, resolve conflicts, clean up, or create a pull request when supported. |

The action control beside the summary provides merge and pull request actions. Use its dropdown to choose the available method and destination; opening the diff through the summary does not merge or publish anything. See [Review Workflows](review-workflows.html).

## What The Diff Includes

For worktree-backed tasks, OpenVibely prefers the live worktree diff while the task is running, queued, or otherwise unmerged. That can include committed branch changes and uncommitted changes from the task worktree.

After merge, or when a worktree is no longer available, the UI falls back to preserved execution diff output so the task still has a reviewable history.

For non-worktree tasks, the Changes tab uses the latest non-empty execution diff captured for that task.

Saved changes remain available during reruns and page reloads while a new diff is being prepared.

The viewer displays up to 300 files, 1 MiB of diff text, and 20,000 lines in total. A single file’s diff is limited to 500 KiB and 20,000 lines. Look for **diff too large to display** or an omitted file count. Review the full changes in the worktree before merging.

## Live Diff Snapshots

During task follow-up execution, OpenVibely can broadcast periodic `diff_snapshot` events. The task Changes view can refresh from those snapshots so reviewers see current file changes while work is still in progress instead of waiting for completion.

This is especially useful when a user sends a follow-up into a task thread and wants to watch how the agent changes the worktree.

## File-Level Loading

Large diffs can be expensive to render all at once. The diff viewer parses unified git diff output into file cards, recognizes added, deleted, modified, renamed, copied, and binary changes, and supports per-file lazy loading.

Use the sidebar file explorer to jump to a changed file. Scroll toward the bottom to load more files automatically; expanded folders and keyboard focus are preserved as the list grows. Diff content loads as needed, and offscreen content is unloaded to keep large reviews responsive and reduce memory use. Oversized files may show a placeholder instead of their full diff.

Sticky headers keep the current file controls visible. Switching diff layouts and receiving live updates preserve your reading position; review drafts and comments remain available as file content loads or refreshes.

## Review Comments

Review comments let users leave targeted feedback on generated changes. The review toolbar can submit accumulated comments back to the AI agent, reactivating the task so it can respond to the requested changes.

Choose **Edit** on a saved line comment to revise it before submitting the review. Open views update the comments and review count as changes arrive.

Use review comments when the task is close but needs specific edits. Use a normal task follow-up when the feedback is broader and not tied to a line or file.

## Finish From The Board

For eligible task cards, use the `Local` menu to choose **Merge commit**, **Fast-forward only**, **Rebase**, or **Squash merge**. Select the method that matches the repository's history policy. A conflict or stale branch stops the action and keeps the task reviewable; resolve it, inspect the refreshed Changes tab, and retry only when the result is safe.

The card's `GitHub` menu opens a pull request for the task branch when one is not linked, or opens the existing pull request. Publishing a pull request does not replace local diff review.

## Recommended Review Flow

1. Open the task detail page.
2. Click the composer’s change summary to open **Changes**.
3. Scan changed files and load large file cards only when needed.
4. Add line comments for specific corrections.
5. Submit the review if the agent should revise the work.
6. Re-check the updated diff after the follow-up run completes.
7. Rebase onto the merge target first if the task branch is stale and the Changes tab offers that action.
8. Merge locally, clean up the worktree, or create a pull request when the result is ready.

## Related Pages

| Page | Why It Matters |
|---|---|
| [Tasks](tasks.html) | The board and task detail workflow around generated work. |
| [Review Workflows](review-workflows.html) | The broader merge, cleanup, and PR decision path. |
| [Git Worktrees & Merge Safety](git-worktrees.html) | Why generated changes are isolated from the main checkout. |
| [Task Lifecycle](task-lifecycle.html) | How task status affects when diffs are live, preserved, or ready for review. |
| [GitHub](github.html) | How reviewed changes can become pull requests. |
