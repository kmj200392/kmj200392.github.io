---
title: Pawtrip
year: 2026
order: 6
category: Apps
cover: [pawtrip]
summary: "Take a pet photo for a walk by steering through a scene generated from the starting image."
website: https://pawtrip.minjaek.im/
stack: [JavaScript, WebGL 2, Canvas, Cloudflare Workers, Hugging Face Spaces]
---
{% include project-shot.html images="pawtrip" alt="Pawtrip start screen with a corgi in a park" caption="Bori’s afternoon walk plays as a recorded preview before a visitor starts a session." %}

## Starting from a still photo

Pawtrip gives a pet photo a direction to go. Choose a sample or frame an uploaded picture, adjust the crop and describe the setting. The image supplies the starting view. Movement controls tell the model where to travel, while a separate set of controls turns the camera.

{% include project-shot.html images="pawtrip-scene" alt="A retriever on a sunlit trail selected from four sample scenes" caption="Selecting a different starting image changes the scene before any generation begins." %}

## Starting a live session

The client uses the ABot-World Interactive model hosted on Hugging Face Spaces. The browser uploads the image to the model service and exchanges control messages and video frames directly. A Cloudflare Worker coordinates session startup. The live experience depends on model availability and GPU capacity.

## Making a turn feel immediate

A short key press can begin and end between generated frames. Pawtrip estimates the interval between arrivals and briefly holds a tap so that the next update has a chance to reflect it. Reversing direction cancels the previous command.

{% include project-shot.html images="pawtrip-controls" alt="Recorded walking scene with movement keys, camera controls and separate frame counters" caption="The built-in playback comparison uses a recorded clip. The counters distinguish incoming frames from frames drawn by the browser." %}

The renderer estimates local motion between consecutive images and blends the transition with WebGL. During a turn, a small camera preview responds before a new scene arrives. Users can disable interpolation to inspect the source frames. Saving a picture uses the most recent generated frame, excluding the temporary camera movement and controls.
