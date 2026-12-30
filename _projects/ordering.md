---
title: Student Council Ordering
year: 2025
order: 13
category: Campus
cover: [ordering]
summary: "A mobile menu and table-based ordering system for a joint Informatics and Nursing student event."
website: https://ordering-fe.vercel.app/
github: https://github.com/kmj200392/Ordering_FE
stack: [Next.js, React, JavaScript, CSS Modules]
---
{% include project-shot.html images="order-splash,order-items,order-basket" alt="Neon heart on the Informatics and Nursing event splash screen|Menu with two items selected and a total of 35,000 won|Order review showing the same two dishes and their quantities" caption="The September 2025 event. One ₩17,000 dish and one ₩18,000 dish move from the menu into a ₩35,000 cart. This walkthrough stops before submission." %}

## Keeping the table number with the order

At a busy student event, a group can spend several minutes choosing dishes and then forget which table number to enter at checkout. Each table has a dedicated URL. Opening the menu through that route carries the table number into the order without asking a guest to type it again.

The event’s neon heart appears on the opening screen. Once the menu loads, guests adjust quantities next to each dish. The running total stays available while the group moves between food and drinks.

## One quantity per item

The menu and cart share quantities keyed by item ID. Incrementing a dish in the cart also changes the quantity shown on the menu. Removing the line sets it to zero. The total price and item count are derived from those quantities, so the group can go back for another dish without starting over.

## Sending and reviewing an order

A submission takes a snapshot of the selected lines. The front end strips the display formatting from long menu names and sends the table number, names and quantities through a Next.js route. The cart clears after a successful response. If the request fails, the selected items remain available.

The order history view looks up earlier orders for that table and matches the returned names to the menu. It includes served dishes so a group can check what it already ordered before placing another round.
