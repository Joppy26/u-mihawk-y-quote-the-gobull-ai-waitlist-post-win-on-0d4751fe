# Image creative notes

## Decision

A dark 1600x900 poster: a geometric bull head built from flat shapes
(gold crescent horns and muzzle, faceted green forehead and cheeks, gold
forehead diamond, angled eye slits, cream nose ring) over subtle diagonal
bands inside a thin gold frame. Headline "EARLY IS A STRATEGY" in large
cream capitals, subline "GoBull.ai waitlist is open", and a green pill
carrying "gobull.ai".

Why it should earn engagement:

- The gold/green bull on near-black stops the scroll and stays legible at
  thumbnail size in a quote-post card.
- "Early is a strategy" is a stance people can agree with in one tap
  (like) or pass on as their own signal (repost).
- The post text ends with a question ("Are you early, or waiting for
  proof?"), which gives readers a reason to quote with their own answer.
- No fake profit claims and no token pitch, so it reads as a genuine
  waitlist shout rather than an ad people scroll past.

## Render notes

- Rendered in-session with Python Pillow 10.2.0 (`render.py` in the work
  directory beside this repo); fonts are DejaVu Sans / DejaVu Sans Bold
  from `/usr/share/fonts/truetype/dejavu/`. No downloaded assets.
- Output: `gobull.png`, 1600x900 PNG. The binary is attached to the X post
  itself and is not committed to this repository.
- Revision pass after viewing the first render: the horns crossed the top
  frame and their tip polygons read as arrows, the ear triangles floated
  detached, and the forehead was too flat and wide. Horns were shrunk
  inside the frame, tip polygons removed, ears moved to overlap the head
  sides, forehead narrowed, and the text block shifted so the nose ring
  clears the headline and the domain pill stays inside the frame.
