---
title: Pixel Arcade
year: 2026
order: 4
category: Games
cover: [pixel-arcade]
summary: "Three browser games built around drifting, five-a-side football and one-on-one pixel combat."
website: https://arcade.minjaek.im/
stack: [TypeScript, React, Three.js, Canvas, Hono, Cloudflare Durable Objects, D1]
---
{% include project-shot.html images="pixel-arcade" alt="A red coupe accelerating past another car on the Sunset Coast circuit" caption="Pixel Rally Circuit, seconds into a six-car race. The map and checkpoint timing follow the same track as the road." %}

## Pixel Rally Circuit

Three tracks offer different ways to earn speed. Drivers can race five opponents or chase a clean lap in a solo time attack. The car starts with a full boost tank. To refill it, the driver has to carry a controlled slide through a corner and release the drift before accelerating out.

A fixed 120 Hz simulation updates the race. Track geometry supplies both the visible road and the sequence of checkpoints used to validate a lap. Running off the pavement or colliding cancels unbanked drift charge. The opponents use the same vehicle physics as the player.

## Pixel Football

{% include project-shot.html images="pixel-football" alt="A five-a-side match viewed from above the stands in Sunset Park" caption="A single-player match at Sunset Park. Each side has four outfield players and a goalkeeper." %}

The tricky part of a pass is the instant control moves from the passer to the receiver. Simply applying the last held direction can send the receiver away from the ball. Here the receiving player predicts a reachable point on the trajectory using friction, curve and bounce, then times the approach.

A short first touch gives the player time to redirect the ball. An interception or a manual switch cancels the assistance. Teammates spread out to offer passing lanes, and one stays behind the ball to cover a turnover.

## Pixel Rivals

{% include project-shot.html images="pixel-roster" alt="Jin selected from a six-character roster alongside the three available arenas" caption="Six fighters have distinct weapons and move sets. The same selection screen leads to training, CPU matches and local two-player play." %}

A single sword, a bow and a hammer all need different ranges and recovery windows. Rivals pairs basic and signature attacks with rising, low and airborne variants. Players build a meter toward an ultimate while watching the opponent’s distance and timing.

{% include project-shot.html images="pixel-rivals" alt="Jin and Volt in a duel on Neon Rooftop, with health and special meters above them" caption="Jin against Volt on Neon Rooftop. This capture is from a local CPU match." %}

In online rooms the server resolves hits, health and the winner. The shared simulation runs at 60 Hz and the room sends snapshots at 30 Hz. The client predicts a few frames for display. Each game loads its own engine on entry so visitors can browse the lobby without starting three renderers.
