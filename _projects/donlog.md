---
title: Donlog
year: 2026
order: 5
category: Apps
cover: [donlog]
summary: "A personal and shared ledger for splitting bills, tracking investments and planning the next month of spending."
website: https://donlog.minjaek.im/
stack: [TypeScript, React, Capacitor, Cloudflare Workers, D1]
---
{% include project-shot.html images="donlog" alt="Donlog dashboard with monthly income and spending, a category breakdown and recent changes" caption="The spending dashboard in 돈로그. All amounts in this walkthrough come from a sample ledger created for these screenshots." %}

## One receipt, two useful totals

Suppose you pay ₩50,000 for dinner with two friends. Your bank account immediately loses ₩50,000, but charging the entire meal to your own food budget would overstate your spending. Donlog keeps the payment and the participants’ shares separate. The report can show either the gross amount or your personal share.

For an even split, two people owe ₩16,667 and one owes ₩16,666. The allocation code uses integer arithmetic and distributes the leftover won in a stable order. Equal, weighted and percentage splits all have to add back up to the original bill.

{% include project-shot.html images="donlog-ledger,donlog-dinner,donlog-split" alt="Mobile dashboard of an example ledger|A draft expense of 50,000 won for dinner with two friends|Equal split with 33,333 won to collect and 16,667 won in personal spending" caption="The mobile web view follows the dinner from a new expense to a three-way split. The two friends owe ₩33,333 together. The remaining ₩16,667 goes toward the payer’s food budget." %}

## Planning for a low balance

{% include project-shot.html images="donlog-cash" alt="An example cash balance and a descending 30-day forecast beside the monthly budget" caption="The cash forecast starts at ₩9,106,000 and includes ₩453,200 of scheduled outflows over the next 30 days." %}

A transfer between two checking accounts cancels out in the combined forecast. The source account can still run short on rent day. Donlog calculates each account’s closing balance separately, using future transactions, recurring payments and installment schedules.

An investment has a different timeline. Editing a past stock purchase recalculates the funding account, shares held and average cost. Selling the final share removes the position from current holdings while preserving the trades.

## A dashboard for each ledger

{% include project-shot.html images="donlog-layout" alt="Dashboard editor with draggable widgets, automatic layout and a spending preset" caption="The layout editor previews changes with the selected ledger’s figures. Widget placement can change independently of the transactions." %}

Desktop users can resize panels and snap them to neighboring edges. Phones display the selected widgets in a single column. A save queue applies edits in order and checks the ledger revision before writing. If another device has changed a different entry, the pending edit can be reapplied. Overlapping changes require review.
