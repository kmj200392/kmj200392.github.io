---
title: Piece Room
year: 2026
order: 2
category: Games
cover: [piece-room]
summary: "Assemble a jigsaw with friends on a shared table, from a guided 24-piece puzzle to 2,000 pieces."
website: https://peaceroom.minjaek.im/
stack: [TypeScript, WebGL, WebSockets, Cloudflare Durable Objects, D1]
---
{% include project-shot.html images="piece-room" alt="The Great Wave puzzle with one loose piece on the welcome table" caption="The first interaction in 조각방 is a single missing piece. You can drag, click or use the keyboard to put it in place." %}

## A table that teaches the controls

The opening puzzle leaves one piece of Hokusai’s Great Wave on the table. Placing it introduces the snap behavior before the player has to sort anything. The next board has 24 pieces arranged in rows, no initial rotation and an optional guide under the puzzle.

The reference and the board have matching dimensions. Pressing Tab moves between the same spot on each, preserving zoom and carrying a held piece along. To check a patch of sea against the print, hold a piece over the reference, where it becomes translucent, then return to the board.

{% include project-shot.html images="piece-starter" alt="A 24-piece jigsaw with the print, outlined board and two rows of pieces" caption="The starter table uses a more forgiving snap distance. Only correctly oriented neighbors can join." %}

## Cutting a different puzzle for each picture

The generator picks a grid with the exact requested piece count and an aspect ratio close to the image. It varies the necks, shoulders and offsets of the tabs. Each interior edge is generated once and traversed in reverse by the neighboring piece. The two contours therefore meet exactly.

{% include project-shot.html images="piece-table" alt="A 500-piece board with a Van Gogh landscape, nine sorting trays and scattered pieces" caption="Wheat Field with Cypresses on the 500-piece table. Both artworks shown here come from The Metropolitan Museum of Art’s open-access collection." %}

## Sharing pieces without sharing a camera

Players can pan independently while working on the same puzzle. One person can resize a tray for the sky while another works on the border at high zoom. A room accepts the owner and up to seven collaborators.

A Durable Object coordinates each room. Picking up a piece reserves it until it is released, and the room persists an accepted move before acknowledging it. Undo checks whether another person has changed the affected pieces. This lets players work on neighboring sections without undoing each other’s progress.
