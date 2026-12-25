# Attachments As Context

Attachments add file context to chat messages and tasks. They are contextual inputs for a conversation or execution, not a general-purpose project file store and not automatically durable project memory.

Use attachments when the prompt needs something that is easier to provide as a file: screenshots, logs, specs, code snippets, generated reports, PDFs, or sample data.

## Where Users Add Attachments

| Surface | What Attachments Do |
|---|---|
| Chat | Give the project conversation extra context while planning, asking questions, or orchestrating work. |
| Queued Chat input | Attachments can stay associated with a queued prompt while an active turn finishes. |
| Tasks | Give task execution extra files to consider alongside the prompt and project context. |
| Follow-ups | Help explain review feedback, errors, screenshots, or additional instructions for the same task. |
| Slack, Telegram, Discord, and Email | Add channel-uploaded files to the shared Chat/task context, including supported images for vision-capable models. |

Chat and task follow-ups accept up to three files per message. Files on the [selected checklist item](task-threads-followups.html#collect-follow-ups) share that limit. If the item has two files, you can attach one more in the composer.

If an upload fails, choose **Retry** on the failed upload. You can keep files that already uploaded successfully.

## What The UI Shows

The server storing the video generates and caches a thumbnail on first request. Install FFmpeg there for video previews in Chat and Files. Docker includes it, and macOS and Windows can also use native thumbnail tools. Without a thumbnail, you can still play formats your browser supports. Open the attachment to play it in the shared viewer.

Attachment components include file lists, image previews, download links, delete controls, and file-size formatting. The task workspace supports multiple files with a max-size hint. Repeated drag-and-drop or file-picker additions accumulate instead of replacing earlier selections.

Open a file to use the shared viewer. Previews support PDF, Word documents, spreadsheets, images/SVG, video/audio, text, JSON, HTML, and Markdown. The viewer supports fullscreen viewing and downloads; desktop downloads can use the native Save As dialog. In image views, Left and Right move between images, plus and minus change zoom, 0 resets zoom, and Escape closes the viewer. Sent task attachments remain available in the Details panel's `Files` view.

Links to conversation attachments inside HTML previews open the shared file viewer. The image gallery includes images and SVGs elsewhere in the conversation, including items outside the currently visible thread. Use the gallery navigation to move between them.

Built-in **openvibely-paperworks** skills can read, create, or edit Word documents, PDFs, spreadsheets, and presentations. See [Documents With Paperworks](documents.html) for a walkthrough and example requests. If a required tool is missing, OpenVibely asks for installation approval. Generated files remain available for later download; not every downloadable format has an inline preview.

Chat files are stored within the project, and task attachments remain associated with their task. Changes to attachment context are carried into follow-ups and steering; removing a file does not silently leave stale file context in a new turn.

Composer attachments survive live-stream reconnects. When Chat creates a task from attached files, OpenVibely converts the attachment set before auto-starting the task; only a successfully converted task is activated, avoiding a run with partial context.

For Chat API-style flows, attachment URLs can be returned so clients can reference the uploaded files associated with the accepted message.

## File Gallery And Previews

Click an attachment, a published file link, or an image in a Chat conversation or task thread to open the shared file viewer. This is where you inspect and download conversation files without leaving the thread.

For images and SVGs, the gallery collects images from the conversation, including older messages outside the currently visible portion of the thread. Use the side arrows or Left/Right keys to browse them. Zoom with the plus/minus controls, drag to pan a zoomed image, and use **Fit image** or **0** to reset the view. Download the image from the toolbar; close the viewer with its close button or Escape.

Other file types open the appropriate preview in the same viewer. HTML has **Preview** and **Source** controls and a **Download original** link. Formats without a preview can still be downloaded. The right-hand task panel's **Files** tab holds task attachments; generated outputs are also available from their links in the conversation.

## Create SVGs And HTML Previews

You can ask the AI to create visual outputs directly in a task thread or Chat, then refine them through follow-ups.

| Request | What To Expect |
|---|---|
| “Draw our request flow as an SVG diagram, with labeled services and arrows.” | An SVG drawing rendered in the conversation. Click it to open the image gallery, choose **Download SVG** to save it, or expand **SVG source** to inspect the markup. |
| “Create a self-contained HTML cost calculator with editable inputs and publish it here so I can try it.” | A downloadable HTML file with an interactive preview in the conversation. Use **Expand** for a larger view and **Preview** / **Source** in the file viewer to inspect the result. |
| “Make the SVG labels larger and change the arrows to blue.” | A revised drawing in the same thread. |
| “Add a monthly/yearly switch to the HTML calculator and publish the updated file.” | A revised HTML output to preview and download. |

SVG previews appear when the response includes valid SVG in an SVG code block; incomplete or invalid SVG remains readable as source. You can also ask for a named `.svg` file to download. For HTML, ask the AI to create and publish an `.html` file: a code sample alone is not a published interactive preview.

HTML previews run in an isolated frame that supports scripts, so they are useful for interactive mockups, calculators, and visual explanations. Previewing a file does not deploy a website. Links to conversation attachments inside the preview open the shared file viewer.

After inspecting an output, send a follow-up describing the changes and identifying the version or filename you mean. Download the version you want to keep or share.

## How Attachments Become Context

| File Type | Typical Handling |
|---|---|
| Text/code files | Useful as inline context for prompts and review. |
| Images/screenshots | Useful for visual bugs, UI review, error dialogs, and design references. |
| PDFs/documents | Useful for specs, reports, migration notes, or external instructions. |
| Logs/output | Useful for failures, tests, deployment issues, and debugging requests. |

Attachments should support the prompt. If a file contains important durable project knowledge, ask OpenVibely to extract and preserve the durable lesson through normal memory behavior instead of assuming the attachment itself becomes memory.

New image attachments sent to OpenAI, Anthropic, and Gemini models are automatically resized to the selected model’s image limits. Use [task computer transfers](project-computers.html#using-a-task-computer) when an agent needs a file inside its desktop environment.

## Good Attachment Use Cases

- Add a design note or issue description to a task.
- Attach a screenshot or sample output to explain a bug.
- Provide a spec or migration note during chat planning.
- Add logs from a failed deployment or test run.
- Include a small diff or patch for review discussion.
- Provide temporary context that should not become project memory.

## Boundaries

- Attachments are scoped to the chat message, queued input, task, or follow-up that uses them.
- Attachments do not replace repository files or project settings.
- Attachments do not automatically become durable managed memory.
- Attachments should not be used for secrets that should never be persisted.
- Large or ambiguous attachments still need clear prompting so the model knows what to inspect.

## Examples

| Use Case | Attachment Pattern |
|---|---|
| "Plan how to implement this API from the spec." | Attach the spec in Chat `Plan`. |
| "Fix this UI bug." | Attach a screenshot and describe the expected behavior. |
| "Continue the task using these failing test logs." | Attach logs to a task follow-up. |
| "Create implementation tasks from this product brief." | Attach the brief in Chat `Orchestrate`. |
| "Remember this architecture decision permanently." | Ask in a task or task-thread follow-up to save the durable lesson to project memory, with memory writes enabled. |

## Related Pages

| Page | Why It Matters |
|---|---|
| [Discord](discord.html) | Discord messages can include files and vision images. |
| [Email](email.html) | Email supports attachment-only intake and provider-specific limits. |
| [Slack](slack.html) | Slack app mentions and file-share events can carry attachments. |
| [Telegram](telegram.html) | Telegram messages can include photos, documents, and other supported attachment types. |
| [Chat](chat.html) | Chat messages can include attachments. |
| [Prompt Queue & Steering](prompt-queue-steering.html) | Queued prompts can preserve associated attachment context. |
| [Tasks](tasks.html) | Tasks can include attachments at creation and in detail flows. |
| [Task Threads & Follow-Ups](task-threads-followups.html) | Follow-ups can use attachments to continue one task. |
| [Memory](memory.html) | Memory is durable project knowledge; attachments are contextual inputs. |
