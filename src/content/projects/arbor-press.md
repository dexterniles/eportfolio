---
title: Arbor Press
kind: Assembly
summary: A rack-and-pinion hand press modeled in SolidWorks, with 15 part numbers and 26 pieces.
order: 1
cover: ./images/arbor-press.png
facts:
  - { label: Tools, value: "SolidWorks" }
  - { label: I modeled, value: "8 parts (A1002 to A1009)" }
  - { label: Supplied, value: "Frame from the instructor; hardware from McMaster-Carr" }
  - { label: Size, value: "227 × 333 × 144 mm (8.9 × 13.1 × 5.7 in)" }
parts: arbor-press
model: /models/a1000.glb
coverAlt: Exploded 3D view of an arbor press, with the rack pulled up out of the frame, the pinion and handle out the back, and the face plate, gibb plates, cap screws, set screws, and jam nuts pulled out to the side
view: { theta: 60, phi: 72 }
explode:
  A1002: [0, 0.75, 0]
  A1005: [0, 0.15, 0]
  A1011: [0, 0.07, 0]
  A1003: [0, 0, -0.5]
  A1006: [0, 0, -0.9]
  "A1008#1": [0, -0.25, -0.9]
  "A1008#2": [0, 0.25, -0.9]
  A1010: [0, 0, -1.2]
  A1007: [0, 0, 0.4]
  A1014: [0, 0.15, 0.4]
  "A1009#1": [0, 0, 0.25]
  "A1009#2": [0.3, 0, 0]
  A1004: [0.6, 0, 0]
  A1012: [0.85, 0, 0]
  "A1013#1": [0.75, 0, 0]
  "A1013#2": [0, 0, 0.45]
  "A1013#3": [0, 0, 0.45]
  "A1013#4": [0.75, 0, 0]
  "A1015#1": [1, 0, 0]
  "A1015#2": [0, 0, 0.65]
  "A1015#3": [1, 0, 0]
  "A1015#4": [0, 0, 0.65]
---

## How it works
Turning the lever arm rotates the pinion shaft. Its teeth mesh with the rack on the ram and drive the ram down toward the press plate. The face plate and two gibb plates hold the ram in its slot, and set screws with jam nuts take up any play.

## What I did
- Modeled the eight moving and guiding parts, including the gear teeth on the pinion and the matching rack
- Mated them to the supplied frame with concentric, coincident, distance, and rack-and-pinion mates
- Added purchased screws, nuts, and a dowel pin from McMaster-Carr
