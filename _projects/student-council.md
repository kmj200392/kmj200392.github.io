---
title: Student Leadership Archive
year: 2026
order: 10
category: Campus
cover: [council]
summary: "A bilingual timeline connecting four years of student leadership with original campaign books and event posters."
website: https://student-council.minjaek.im/
github: https://github.com/kmj200392/student-council
stack: [Next.js, React, JavaScript, PDF.js, CSS]
---
{% include project-shot.html images="council" alt="Korean timeline with the Paran logo and the freshman orientation poster on either side of the 2026 entries" caption="In the 2026 section, the blue Paran mark sits opposite the cover for freshman orientation." %}

## Giving each document a place in time

I wanted a reader to be able to scan my student government work at Korea University and then open the original material behind a particular role. The archive covers 35 entries from 2023 through 2026 on a single page. The first entry in time is a class representative position. Later entries cover the College of Informatics student council and the Aegineung Club Association.

The central column carries the chronology. Four leadership roles appear in bold. Posters and campaign marks sit beside the year they belong to, so opening an InThon poster starts from the year I chaired its organizing task force.

{% include project-shot.html images="council-english" alt="English version of the 2025 timeline flanked by the InThon poster and the Ieum logo" caption="Switching to English changes the role descriptions and controls while preserving the year, artwork and links." %}

## One timeline in two languages

Each entry holds its Korean and English text together with a shared emphasis flag. The language control selects a translation and updates the document language for screen readers. A single record determines where the policy book opens, so both languages point to the same original.

## Reading the campaign books in place

{% include project-shot.html images="council-pdf" alt="Cover of the Ieum policy book in an inline PDF viewer" caption="The Ieum policy book opens directly from the 2025 presidency. Both books retain their original Korean typography and artwork." %}

The PDF reader loads on demand. It renders the selected page to a canvas at the viewer width and accounts for screen density. The larger Paran file is distributed in two parts and reassembled in the browser. Closing the reader cancels outstanding work and returns the visitor to the timeline.
