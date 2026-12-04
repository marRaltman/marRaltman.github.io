# Recording the voiceover

Line 01 ("Introducing… AI.") is the computer voice on purpose. Lines 02–08 are yours.

**Recorded December 3, 2026.** All seven lines were recorded in one take (`New Recording 25.m4a`) and split at the pauses into `02.wav`–`08.wav`. To re-record a line, replace its file and re-render. A line with no file falls back to the placeholder computer voice in `placeholder/`.

## Lines

| File | Line | How to say it |
| --- | --- | --- |
| `02` | "Not that kind of AI." | Warm, a little smug. Like you're letting the viewer in on the joke. |
| `03` | "Half-finished projects. Supplies you bought twice." | Knowing, a small pause between the two sentences. |
| `04` | "And weeks where you don't make anything at all." | Softer, honest. |
| `05` | "It plans your projects: what you have, what you need, and how long it'll really take." | Brighter. This is the turn. |
| `06` | "Saw a craft online? Share it, and it turns into steps you can actually follow." | Quick and easy, like telling a friend. |
| `07` | "And every day, something small to make. Five minutes, or a whole weekend. You pick." | Upbeat, land on "You pick." |
| `08` | "Artistic Intelligence. The only AI that makes you an artist." | Slow down for the name. Smile on the last line. |

## How

1. Use your phone's voice memo app in a quiet room (a closet full of clothes works great). Hold the phone about a hand's width from your mouth.
2. Record each line as its own file. Do 2–3 takes and keep the best one.
3. Name them `02.m4a`, `03.m4a`, … `08.m4a` (`.mp3` or `.wav` also work) and put them in this `voice/` folder, next to this file.
4. From the `module4-app` folder, run:
   ```
   node video/render.mjs
   ```
   It finds your recordings, trims the silence at the start and end, re-times the scenes and captions to fit your pacing, and saves a new `video/artistic-intelligence-ad.mp4`.

You don't have to record all of them at once. Any line without a recording keeps the placeholder.

Keep each line close to the length you'd naturally say it. If the whole thing runs much over 30 seconds, try reading a little faster.
