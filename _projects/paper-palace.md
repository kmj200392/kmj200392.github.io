---
title: Paper Palace
year: 2026
order: 7
category: Tools
cover: [paper-palace]
summary: "A PDF reader that links notes and explanations to source passages and connects papers on a personal map."
website: https://paperpalace.minjaek.im/
github: https://github.com/kmj200392/paper-palace
stack: [Next.js, React, TypeScript, PDF.js, KaTeX, GitHub Apps, Cloudflare Workers]
---
{% include project-shot.html images="paper-palace" alt="A knowledge map with six papers connected by directed arrows over a library interior" caption="The sample library links papers by idea. Suggested connections stay dashed until the reader accepts them." %}

## Finding the sentence behind a note

A summary can be useful while reading and difficult to verify a month later. Paper Palace keeps the original PDF and a companion panel together. A reader can move from an explanation to its evidence and then jump back to the previous page position.

{% include project-shot.html images="paper-reader" alt="A highlighted passage in the Mem0 PDF next to a Korean explanation" caption="The sample reading desk opens a source passage beside the explanation. The divider adjusts to give either side more room." %}

The reader matches short quotations against the text on the PDF page. It accounts for line breaks, hyphenation and ligatures, which can make a copied sentence look different from its printed form. If it cannot locate an exact highlight, it shows the verified text block so the reader can inspect the surrounding passage.

## Asking about a figure

{% include project-shot.html images="paper-chat" alt="A diagram selected from the PDF and attached to a question in the side panel" caption="A question about Figure 1 includes the selected region and its page in the example conversation." %}

A reader can attach a passage, draw a rectangle around a figure or include a whole page. The composer previews the selection locally. Sending a follow-up leaves earlier images out of the request. The conversation lasts for the open paper, and a reader can explicitly append a useful answer to their notes.

## Keeping the library portable

{% include project-shot.html images="paper-related" alt="The reader recommending MemGPT alongside the paper currently open" caption="In the discovery panel, a recommendation includes a reason to read the paper alongside the current one." %}

The recommendation view starts from a paper and its direct neighbors. A reader can look for background material, compare alternatives or follow newer work. Tags, reading status, notes and directed links sync to a private GitHub repository selected by the reader. JSON import and export provide a second way to move the collection.
