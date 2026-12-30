---
title: Curveport
year: 2026
order: 3
category: Tools
cover: [curveport]
summary: "A Python SDK and web dashboard for comparing training runs, reading logs and tracking machine health."
website: https://curveport.minjaek.im/
stack: [Python, TypeScript, React, Vite, Cloudflare Workers, D1]
---
{% include project-shot.html images="curveport" alt="Two example runs with overlaid curves for training loss and validation accuracy" caption="The built-in demo compares two example runs on the same axes. The curves are illustrative." %}

## What changed between two runs?

When a training curve flattens, the first question might be whether the learning rate changed. The second might be whether the machine stopped feeding the GPU. Curveport puts run configuration, scalar metrics, terminal output and hardware measurements in the same workspace.

Select up to four runs and align their curves by step, elapsed time or epoch. The configuration view can hide matching fields. In this example, both runs use AdamW and the same batch size, but their learning rates differ by a factor of two.

{% include project-shot.html images="curveport-config" alt="Configuration comparison with only the learning rate row visible" caption="With matching fields hidden, the comparison narrows to a learning rate of 0.0001 versus 0.00005." %}

## Recording work where it runs

The Python client runs alongside a job on a laptop, a remote machine or a notebook. A command-line wrapper forwards terminal output and samples available system metrics. The training loop explicitly logs values such as loss with their optimizer step. A GPU sample has its own timestamp, so collecting more samples cannot advance the training curve.

{% include project-shot.html images="curveport-setup" alt="Connection guide with installation, login and logging instructions for the SDK" caption="The connection guide walks through a first run. The client sends measurements over HTTPS and can authenticate from a terminal without a local browser." %}

## Recovering from a dropped connection

The client writes pending events to a local queue. Each event keeps the same ID during retries, so replaying a batch after a broken connection does not double the points. A missed heartbeat is reported separately from a training failure.

For long histories, the chart uses a bounded number of buckets. Rendering both minimum and maximum values alongside the averages keeps a brief loss spike visible. CSV export pages through the original points for closer inspection.
