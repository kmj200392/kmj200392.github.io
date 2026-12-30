---
title: ReaLton
year: 2024
order: 14
category: Tools
cover: [realton]
summary: "A visual prompt builder for designing wheelchair spoke guards with color swatches, art styles and a short description."
stack: [React, JavaScript, React Router, Gemini, DALL·E 3]
---
{% include project-shot.html images="realton" alt="Charcoal, colored pencil, digital art and cinematic lighting options with colored pencil selected" caption="A detail of the prototype’s style picker. The green outline marks the selected colored-pencil treatment." %}

## A design brief in three choices

A wheelchair spoke guard covers the spokes of a wheel and gives its owner a visible surface to personalize. ReaLton explores how someone could describe an image for that surface without needing to know the vocabulary of illustration or write a long generation prompt.

The interface separates three decisions. The palette sets the colors, a reference image suggests the medium, and a short sentence describes the subject. A person can recognize the texture of a pencil drawing from a picture even if the name of the technique is unfamiliar.

{% include project-shot.html images="realton-palette" alt="Seven swatches with orange and blue selected" caption="The color control allows several choices. Tapping an active swatch again removes it from the palette." %}

## Changing the medium without losing the subject

The style selector holds one choice at a time. Switching from charcoal to colored pencil leaves both the palette and written description intact. In this example the subject is a sailboat on a blue lake with peach clouds reflected in the water.

{% include project-shot.html images="realton-prompt" alt="The sailboat description in the prompt field above the Generate button" caption="The short scene description is the final input. This is a capture of the editor before generation." %}

## From a sketch of an idea to an image

The prototype combines these inputs into a request for a more detailed description. The results view receives the expanded text, requests an image and offers controls for another attempt or a download. The output is a visual concept for the guard. Wheel measurements, cutouts and print preparation are outside the prototype’s scope.
