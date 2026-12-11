# Penrite endurance race — Taj's stint (33 laps)

An interactive debrief of a ~20-minute stint in an endurance kart race at Penrite Raceway
(Le Mans Entertainment, Melbourne). Helmet-camera footage is synced against engine audio to
produce speed, throttle/braking, corner-by-corner analysis, overtake clips and coaching notes.

**Live dashboard:** https://toaster496.github.io/gokart-endurance/dashboard.html
(the site root redirects there automatically)

## What's in the dashboard

- **Stint overview** — 33 laps, typical lap ~36.0 s, best clean lap 34.8 s (lap 28), finished ~3rd
- **Onboard video** — four 540p camera segments plus the post-race segment, with a live speed/throttle
  trace that follows the playback position
- **Race timeline** — pit-out, four clean passes (laps 13, 25, 32 and 33), the blue-flag lapped traffic
- **Corner analysis** — entry/apex/exit speed and yaw per corner, best-vs-median comparisons
- **Coaching clips** — 11 short cuts in `clips/` with labels in `clips/clips.csv`
- **Charts** — lap-time distribution and fatigue trend, speed traces, yaw profiles, model validation

## How to open it

- **Online:** open https://toaster496.github.io/gokart-endurance/
- **Locally:** keep the folder structure and open `dashboard.html` directly in a browser
  (`file://` works — the page picks `../video_display/` etc. when loaded from disk).

## Files

```
index.html          redirect to dashboard.html
dashboard.html      the dashboard page
dashboard.js        rendering + playback sync logic
data.js             telemetry, lap table, timeline and coaching text
style.css           styling
video_display/      1409_1..4.mp4 (stint), 1412_1.mp4 (post-race) — 540p web copies
clips/              11 coaching clips + clips.csv (start offsets, labels)
figs/               chart images embedded in the page
```

The camera files are 540p proxies for the web. Local 720p originals are not in this repo.
All videos carry a `-180` display-rotation matrix (the GoPro was mounted upside down); the pixels
are untouched and the browser applies the rotation.

## Caveats — read these before quoting numbers

- **No GPS.** The kart had no position or speed sensor. Speed is inferred from engine audio
  (revs → gear ratio → speed), so treat it as a good estimate, not a measurement.
- **Corner shapes are approximate.** Absolute corner speeds are accurate to roughly ±2–3 km/h;
  use the shapes and relative comparisons (best vs median lap), not the exact digits.
- **Lap timing is video-matched, ±1 s.** Lap boundaries come from matching video markers to
  continuous engine audio. Two laps in the raw marker sheet (9 and 24) show impossible 33 s
  splits caused by whole-second snapping — the clean 34.8 s best lap (lap 28) is the audio-timed value.
- **Pit-stop positions are not on camera.** The camera faced the driver's suit during the handover,
  so "pitted from 4th, rejoined 7th" is the team's account, not something the footage proves.
  On-track passes and lap times are visible and verified.
- The best lap (28, 34.82 s) was audio-timed while the camera was blocked; the fastest lap with
  usable pictures is lap 33 (35.02 s), which is the one shown in the comparison clips.
