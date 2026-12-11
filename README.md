# Penrite endurance race — your stint (44 laps)

Your personal debrief of a 27.5-minute, 44-lap stint in an endurance kart race at Penrite Raceway
(Le Mans Entertainment, Melbourne). Your helmet-camera footage is synced against your engine audio
to produce speed, throttle/braking, corner-by-corner analysis, overtake clips and coaching notes —
all on the corrected, driver-anchored 44-lap timeline.

**Live dashboard:** https://toaster496.github.io/gokart-endurance/dashboard.html
(the site root redirects there automatically)

## What's in the dashboard

- **Stint overview** — your 44 laps, typical lap ~36.6 s, best 35.37 s (lap 31, fully on camera),
  model finish ~P4 from a 7th-place rejoin (you remember P3 — the honest maths is in the caveats)
- **Play-through onboard player** — press play and it runs your whole stint: one global scrubber,
  automatic seamless switches between the four camera files (the next file preloads in a hidden
  second player), lap counter and traces advance silently as you cross each S/F line.
  A "MOUNT DOWN · engine audio only" chip explains the dark neck-view windows (laps 2–11, 40–41).
  Optional "loop lap" toggle, default off.
- **Race timeline** — your track join (ch1 2:00), three position passes (laps 25, 37 and 44),
  the blue-flag lapped traffic, and the end-of-race yellow flag on lap 44 (ch4 2:28) with the
  kart #1 pass right after it
- **Corner analysis** — entry/apex/exit speed and yaw per corner, best-vs-median comparisons
- **Coaching clips** — 11 short cuts in `clips/` (unchanged files, labels on the new numbering)
- **Charts** — lap-time trend, speed traces, yaw profiles, T8–T12 deep dive

## How to open it

- **Online:** open https://toaster496.github.io/gokart-endurance/
- **Locally:** keep the folder structure and open `dashboard.html` directly in a browser
  (`file://` works — the page picks `../video_display/` etc. when loaded from disk).

## Files

```
index.html          redirect to dashboard.html
dashboard.html      the dashboard page
dashboard.js        rendering + play-through stint player
data.js             telemetry, lap table, timeline and coaching text (44-lap re-anchored)
style.css           styling
video_display/      1409_1..4.mp4 (your stint), 1412_1.mp4 (post-race) — 540p web copies
clips/              11 coaching clips + clips.csv (start offsets, labels)
figs/               chart images embedded in the page
```

The camera files are 540p proxies for the web. Local 720p originals are not in this repo.
All videos carry a `-180` display-rotation matrix (your GoPro was mounted upside down); the pixels
are untouched and the browser applies the rotation.

## Caveats — read these before quoting numbers

- **No GPS.** Your camera's GPS never locked indoors. Speed is inferred from your engine audio
  (revs → gear ratio → speed), calibrated against the 505.5 m lap length — a good estimate,
  not a direct measurement.
- **Corner shapes are approximate.** Absolute corner speeds are accurate to roughly ±2–3 km/h;
  use the shapes and relative comparisons (your best vs median lap), not the exact digits.
- **Lap timing is driver-anchored.** Boundaries are the audio distance integral pinned to the four
  S/F crossings you measured yourself (laps 27–30); audio-only laps carry ±0.2 s integral uncertainty.
- **Your mount drooped twice.** Laps 2–11 and 40–41 are timed from engine sound only (no pictures);
  your head-turn sensor independently confirmed every 360-degree lap.
- **Pit-stop positions are not on camera.** Your camera faced your race suit before the track join,
  so "pitted from 4th, rejoined 7th" is the team's account. Three genuine position passes on camera
  (#30 lap 25, dark kart lap 37, #1 lap 44) give ~P4 at the flag; if your rejoin was actually 6th,
  your 3rd-place podium memory stands.
- Your best lap (31, 35.37 s) is fully on camera. The old "best lap 28 / audio-only" cut in the clip
  index actually shows the neck-view window of laps 40–41 and is labelled accordingly.
