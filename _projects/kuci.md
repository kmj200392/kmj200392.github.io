---
title: College of Informatics Student Council Website
year: 2025
order: 11
category: Campus
cover: [kuci]
summary: "A student portal for campus events, club discovery, room reservations and locker applications at Korea University."
role: Chair of the student council website development task force
github: https://github.com/kmj200392/kuci_front
stack: [Next.js, React, JavaScript, CSS Modules]
---
{% include project-shot.html images="kuci" alt="College of Informatics student council home screen and college shield" caption="The student-facing home screen for Ieum, the ninth student council of the College of Informatics." %}

## Exploring the college

A new student looking for a club and a class representative booking a room have very different reasons to open the same website. Our front end gives the first visitor a visual introduction to the college and provides direct routes to the services a returning student needs.

The landing page moves through full-height sections. A gallery pairs each event with its own artwork and a short explanation. The subjects range from a curriculum briefing to the NE:XT software contest. Students can browse the sequence without opening a separate page for every event.

{% include project-shot.html images="kuci-events" alt="Event carousel showing the curriculum briefing, freshman orientation, clothing order and club fair" caption="The year in events, with the original posters alongside their titles." %}

## From a club logo to a field of interest

{% include project-shot.html images="kuci-clubs" alt="Club directory displaying AIKU, ALPS, CAT&DOG and GDGoC KU" caption="The club directory pairs familiar marks with a short description of each group’s focus." %}

The directory reuses the browsing pattern from the event gallery. Club names alone rarely tell a first-year student which group works on algorithms, games or artificial intelligence. Short subject labels make that comparison possible at a glance.

## Reservations and locker requests

The booking interface loads a week of reservations and distinguishes pending requests from confirmed bookings. Selecting slots opens a form for the start time, end time and purpose of the reservation.

Lockers use a spatial grid grouped by location. The interface tracks the selected locker, asks for confirmation and handles the case where someone else claimed it first. Separate administration views let council staff review bookings and manage assignments. These screens document the front end developed for the council.
