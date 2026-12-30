---
title: KU Agent Lab
year: 2026
order: 8
category: Campus
cover: [agent-lab]
summary: "An interactive workshop where students follow a lecture, edit Python agents and inspect tool calls in the browser."
website: https://lectures.minjaek.im/agents
github: https://github.com/kmj200392/ku-agent-workshop
stack: [Next.js, TypeScript, Python, Pyodide, Turso]
---
{% include project-shot.html images="agent-lab" alt="KU Agent Lab course introduction and workshop navigation" caption="The two-day GDGoC Korea University workshop pairs a guided lecture with a hands-on coding challenge." %}

## From a slide to a running example

A diagram of an agent loop can hide the most important moment in the process. After a model asks to call a tool, a program has to run it and pass the observation back. KU Agent Lab puts that sequence beside the relevant lesson. Students can step through a saved example or run a new demonstration with their own model connection.

{% include project-shot.html images="agent-demo" alt="Lesson comparing one model call with an agent system alongside a recorded execution" caption="A saved trace in the second lesson. Switching between the material and the demonstration preserves the result." %}

The [lecture catalog](https://lectures.minjaek.im/) opens the workshop in its own course space. The lecture viewer remembers the last page and layout. Keyboard navigation, a table of contents and fullscreen controls let an instructor move between explanation and demonstration without leaving the site.

## Building a travel agent

{% include project-shot.html images="agent-workspace" alt="Workshop workspace with a travel-booking challenge, Python editor and results panel" caption="The coding workspace keeps the task, agent.py and evaluation results together. The original event has ended." %}

The challenge asks students to handle a conversation across multiple turns. A traveler might ask for a fare in a different currency and then change the itinerary. The practice set includes variants with missing information and missing tools, so the program needs to decide when to ask for clarification.

## What runs on the student’s device

Pyodide runs the Python code, the BFCL travel tools and the grader in the browser. Model calls go directly to the selected provider using a key held in page memory. The server stores participant records, code versions and compact score summaries. Practice and final runs have separate standings. Because the browser reports the results, the leaderboard is intended for classroom feedback.
