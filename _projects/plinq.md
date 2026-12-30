---
title: plinq
year: 2026
order: 9
category: Tools
cover: [plinq]
summary: "A team workspace that turns meeting transcripts into decisions and editable task proposals."
role: Team representative, product planning and development
github: https://github.com/kmj200392/2026_NE-XT_plinq
stack: [Electron, Next.js, TypeScript, LiveKit, FastAPI, Supabase]
---
{% include project-shot.html images="plinq" alt="Meeting discussion topics and a suggested database design task in the desktop app" caption="The desktop client under its earlier name, Plow. The meeting view separates an agreed deadline from an unresolved permissions question." %}

## What did we actually agree to do?

Our team built plinq for the 2026 NE:XT Contest at Korea University. We focused on the gap between agreeing to something in a meeting and giving it a place on the project board.

Consider the database discussion above. The team agrees to finish an entity relationship diagram by the following week. It still needs to decide who can change workspace permissions. Recording both statements as assignments would make a question look like a commitment.

## Keeping decisions separate from open questions

{% include project-shot.html images="plinq-minutes" alt="Meeting minutes with a summary, decisions, assigned actions, follow-ups and unresolved questions" caption="The meeting-minutes component rendered with a sample release discussion. The transcript remains available below the structured notes." %}

LiveKit calls and in-person recordings feed the same transcription pipeline. A Python service transcribes the audio, extracts decisions and suggests follow-up work. The client reads progress as a stream of newline-delimited JSON, so participants can follow the analysis while it runs.

The assistant can propose several changes together. A team member can edit a due date, select just one assignment and leave a tentative idea out. The review step matters especially when a proposed change affects tasks that already have owners.

## Following the work across views

{% include project-shot.html images="plinq-workspace" alt="Product preview with project progress, pending tasks and suggested follow-ups" caption="The product site’s interactive example groups outstanding work and proposed follow-ups across several projects." %}

The board, backlog and calendar read the same task records. Editing an assignment invalidates the relevant cached queries so the change reaches each view. Supabase handles permissions and realtime messages. On desktop, a custom URL scheme brings the member back to the Electron client after signing in through the browser.
