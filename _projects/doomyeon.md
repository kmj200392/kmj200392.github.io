---
title: Doomyeon
year: 2026
order: 1
category: Apps
cover: [doomyeon]
summary: "Draw a floor plan, try furniture in 3D and check the fit and cost before buying."
website: https://doomyeon.minjaek.im/
stack: [React, Three.js, SVG, IndexedDB, Cloudflare Workers, D1]
---
{% include project-shot.html images="doomyeon" alt="A furnished apartment in the Doomyeon 3D editor with its walls lowered" caption="A two-room example in 두면. Lowering the walls reveals the sofa, dining area and bedroom without moving any furniture." %}

## Will the chair still fit?

A table can fit the width of a room and still leave too little space to pull out a chair. Doomyeon lets you work through that question with the dimensions of a particular home and the furniture you’re considering.

Start with a blank canvas or import a plan from an image or PDF. Mark the endpoints of a known distance, enter its length in millimeters and trace the rooms over the scaled drawing. Doors and windows attach to walls. A window needs both enough horizontal space and enough height above its sill.

{% include project-shot.html images="doomyeon-plan" alt="Top-down plan with two rooms, a round table, chairs, a sofa and a double bed" caption="The same apartment from above. The plan makes it easier to judge the path from the front door to the bedroom." %}

## One model for two views

The floor plan and the orthographic 3D view read the same measurements. In the plan, a straightened piece of furniture can snap to a nearby wall or to an object that overlaps its height. The editor also accepts an exact gap, which makes it possible to center a desk between two bookshelves.

Rooms can share a boundary. Joining them hides the dividing wall and its openings in both views, and removes those items from the cost calculation. Separating the rooms restores the original boundary and doors.

## From a product link to a shopping list

Paste a product link and choose an option, or supply a specification sheet when the listing is hard to read. The editor distinguishes dimensions supplied by the seller from measurements inferred from an image. You can correct the dimensions or keep a candidate in the catalog without adding it to the bill.

{% include project-shot.html images="doomyeon-budget" alt="Area and itemized cost dialog for the example apartment" caption="The sofa (₩759,000), coffee table (₩125,000) and bed (₩679,000) total ₩1,563,000 for this 43.08 m² home. The other 28 items have no price yet." %}

The area calculation uses the inside faces of walls and counts overlapping floor regions once. The shopping list counts placed instances, so a set of four chairs adds four units. A missing price stays distinct from a free item in the editor. Export the list as CSV, save a view as PNG or keep an editable project file.
