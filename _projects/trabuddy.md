---
title: Trabuddy
year: 2025
order: 12
category: Apps
cover: [trabuddy, trabuddy-trip, trabuddy-dates]
summary: "A mobile travel companion that keeps packing lists, conversation history and local recommendations close at hand."
role: UI and UX design, front-end development
github: https://github.com/Solution-Challenge-2025-Team2/Trabuddy_FE
stack: [React Native, Expo, React Navigation, AsyncStorage]
---
{% include project-shot.html images="trabuddy,trabuddy-trip,trabuddy-dates" alt="Trabuddy home with four travel services|Preparation screen for a trip to Korea|Calendar for selecting the trip dates" caption="The home screen, trip form and date picker. These React Native screens were rendered locally on the web with sample trip dates." %}

## Before leaving home

We built Trabuddy for the 2025 Google Solution Challenge. The app gives travelers two ways to begin. They can open a specific service, such as trip preparation, or ask a question in the conversation at the bottom of the screen.

The preparation form collects a destination and date range. Its calendar keeps an in-progress selection separate from the confirmed itinerary. A traveler can reopen the picker to compare dates and cancel without changing the trip.

## Making a chat answer useful later

The preparation screen can receive a list from a conversation. A traveler can filter the result by category, open an item for details and switch between saved lists. When a new response arrives, a notification offers a way to open it while keeping the earlier list available.

{% include project-shot.html images="trabuddy-guide,trabuddy-chat,trabuddy-history" alt="Guide to the travel shortcuts and message composer|Onboarding prompt showing how to ask about a place|Onboarding guide to an individual history and culture entry" caption="The app’s illustrated onboarding sequence introduces the shortcuts, conversation and saved place information." %}

## Returning to a place

A conversation about a landmark can lead to a dedicated history and culture view with an image and summary. Saved content carries an identifier and timestamp so a newer recommendation can appear separately from an earlier one.

The shared frame keeps the header and message composer available across services. React Context coordinates chat state and navigation, while AsyncStorage holds saved results and onboarding progress on the device.
