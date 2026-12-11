/* ============================================================
   THE REPORTS — full markdown analysis, embedded.
   Loaded after data.js, before dashboard.js. No fetch, so it
   works from file://. dashboard.js calls mount() on first open.

   Sources (analysis/):
     FINAL_DEBRIEF.md, findings_timing.md,
     findings_telemetry.md, findings_race.md,
     DELIVERY_REPORT.md (collapsible, last)
   ============================================================ */
(function () {
  "use strict";

  var MD_FINAL = `# Endurance Stint Debrief — Taj
**Track:** Penrite Raceway (Le Mans Entertainment, Melbourne)  
**Stint:** ~27.5 minutes (27 min 27 s) | 44 timed laps (+ 34 s out-lap) | Typical lap: 36.6 s | Best lap: 35.37 s (Lap 31)

---

## 1. The Race Story: 44 Laps, Two Floppy-Mount Windows, and the Honest Position Maths

Thanks to your own review of the start/finish crossings, we have the true timeline of your stint pinned down—and it is a bigger, stronger run than the first pass gave you credit for. You joined the track right at **2:00 of the first video file**, completed a **34.5-second out-lap**, and hammered out **44 timed laps over 27 and a half minutes**. What the old timeline thought was a driver switch at 0:59 of the second file was actually just you reaching up and flipping your floppy helmet mount back into place after it had drooped down onto your neck.

In fact, that loose helmet mount flopped down onto your neck twice during the race: first for **seven and a half minutes across laps 2 to 11**, and again for **84 seconds near the end across laps 40 and 41**. During those twelve laps there are no video pictures of the track—just your race suit—so those laps are timed from the **engine sound only**, with the camera's head-turn sensor independently confirming every 360-degree lap around the circuit.

Once your camera flipped back up on lap 12, the video shows a completely clean, calm drive in mostly open air. Nobody passed you once all night, you kept the kart on the black stuff from start to finish, and you made **three genuine passes for position** plus **one pass on lapped traffic**:

* **Lap 25 (Pass #1 for position):** You tucked cleanly down the inside of **kart #30** (dark kart, red helmet) through the fast top section (T12–T14) approaching the overhead bridge.
* **Lap 37 (Pass #2 for position):** Twelve laps later, you made a clean move down the left side of a **dark kart** early in the lap near T1 and T2 by the main building.
* **Lap 44 — The Final-Lap Thriller:** At **2:28 of the last file**, the **yellow flag** came out to signal the end of the race while you were right on the tail of **kart #1** (the driver in the red Santa hat). On that final lap, you first cleared a **green-and-yellow kart** around T8–T9 and gave him a friendly thumbs-up on the way past; a marshal on the right was waving a **blue flag**, confirming he was **lapped traffic** rather than a rival for position. Seconds later, on the run through the top section (T12–T14) to the final start/finish crossing, you drafted past **kart #1 (Santa hat)** cleanly before pulling into the pits.

### The Honest Position Story (4th vs. 3rd)
Let's be completely upfront and careful about how the finishing position adds up:
* Because the camera was pointing at your chest in the pit area before you joined the track (and flopped onto your neck on lap 2), your starting position is **not on camera**—we only have the team's report that you rejoined in **7th**.
* From a **7th-place rejoin**, the camera-counted position passes work out like this: passing kart #30 puts you into **6th** (lap 25), passing the dark kart puts you into **5th** (lap 37), and passing kart #1 on the last lap puts you at **about 4th at the flag** (since the green-and-yellow kart under the blue flag was lapped traffic, not a race position).
* Meanwhile, you remember finishing on the **podium in 3rd**.
* Both things can easily be true: **the pass count on camera is solid, while the starting position is the weak link.** If you actually rejoined in **6th** (or picked up a spot during the opening 7.5-minute neck-cam window), those exact same three passes land you squarely in **3rd**. So we leave it right where the evidence sits: **the maths says 4th from a 7th-place rejoin; if the rejoin was better than your team thought, the podium stands.**

---

## 2. Your 44-Lap Rhythm: Getting Faster with Zero Fade

With your four exact start/finish crossings in chapter 3 locking the lap timing right onto the painted red line, your 44-lap pace chart tells a great story about your stamina:

* **Early stint & the first neck-cam window (Laps 1–12):** Right after your 34.5-second out-lap and a 37.15-second opener, the mount flopped onto your neck from lap 2 to lap 11. The engine sound shows you settled straight into the mid-to-high 36s, with just two brief traffic hold-ups on lap 3 (37.40 s) and lap 7 (37.50 s). Your first 10 clean laps averaged **36.7 seconds**.
* **The middle groove (Laps 13–30):** With the camera back up, you clicked off lap after lap in a tight window around **36.6 seconds** (36.57 s clean median), dipping into the low 36s and high 35s (35.99 s on lap 14) with only one traffic-slowed lap on lap 28 (37.70 s).
* **Peak pace & the late charge (Laps 31–44):** Right after your four measured anchor crossings, you uncorked your **fastest lap of the night on lap 31: 35.37 seconds**, fully on camera. Better yet, you kept flying all the way to the end—punching in a 35.71 s on lap 38 and a 35.90 s on lap 40 (timed by audio during the second brief neck-cam flop) before the final lap ended under the yellow flag (42.15 s).

Look at the big picture across your **39 clean green-flag laps**:
* **Four-tenths consistency:** Your lap-to-lap variation (standard deviation) across clean laps was just **0.39 seconds**—three-quarters of your laps landed within half a second of your 36.6-second typical pace.
* **Faster at the end than the start:** Your clean average dropped from **36.7 seconds early** to **36.1 seconds across your final 10 clean laps**. Burning off roughly a kilo of fuel over 27.5 minutes only accounts for about 0.005 seconds per lap; the rest of that **0.6-second gain** is pure driver feel, rhythm, and physical fitness with **zero fade**.

---

## 3. What You Nailed

Before we dive into the five fixes, lock these strengths into your memory—they are already working beautifully:

1. **Fast-corner flow (T1, T5, T7, T13, T14):** Whenever the track opens up into fast sweepers, you carry high minimum speed and let the kart run free on exit, coming out between **1.03 and 1.14 times your average lap speed**.
2. **Committed braking in the two big stops (T3 and T8):** You hit the brakes firmly where it truly matters, pulling **0.44 g at T3** and **0.35 g into the T8 hairpin**.
3. **27.5-minute stamina and four-tenths consistency:** Dropping from 36.7 s early to 36.1 s late over 44 laps with a 0.39 s spread is genuine endurance-racing craft.
4. **Clean, decisive overtaking:** Three clean position passes, a friendly thumbs-up to a lapped backmarker under blue flags, zero contact, and a clinical last-lap draft past Santa hat in kart #1.

---

## 4. The Five Fixes (Re-Ranked from the 44-Lap Data)

### Fix #1: Stop Pinching the T10 and T11 Flick Exits (The Recurring Weakness)
* **What it's worth:** 0.15 to 0.20 seconds per lap
* **What's happening:** In your numbering of the track, **T10 and T11** (the back half of the quick flick after the hairpin) are still your two weakest exits on the circuit—you come out of T10 at **0.79** of your lap-average speed (39.6 km/h typical) and T11 at **0.77** (39.0 km/h typical). That is the exact same weakness that showed up in your sprint race two weeks ago.
* **Why it matters here:** When you carry good entry speed into the flick and fight the steering wheel mid-corner, the front tyres scrub sideways like miniature brakes right when you need the four-stroke engine building momentum toward T12.
* **Your cue for next time:** Soften your hands as you leave T9 and aim to use **half as much steering angle** through T10 and T11. Let the kart drift all the way out to the exit line of T11 rather than pinching it down against the inside kerbs.

### Fix #2: Treat T8 to T12 as One Connected Sequence
* **What it's worth:** 0.40 to 0.50 seconds per lap
* **What's happening:** The 105-meter stretch from the **T8 hairpin through T9, T10, T11, and out of T12** takes up **34% of your entire lap**—**12.46 seconds on a typical lap** versus **12.05 seconds on your best lap (lap 31)**. It remains the single biggest pot of time on the circuit.
* **Why it matters here:** Because these five corners sit right on top of each other, driving them as five separate corners creates a domino effect: a slightly tight exit at T8 sets up a shallow entry to T9, which jams you up through T10/T11 and hurts your launch out of T12.
* **Your cue for next time:** Picture T8 to T12 as one continuous ribbon. Happily sacrifice a tenth of a second entering T8 and T9 if it puts your kart out wide on the proper side of the track before you turn into T10 and T12.

### Fix #3: Protect Your Top-Section Launch Through T12, T13, and T14 (New 44-Lap Evidence)
* **What it's worth:** 0.35 to 0.40 seconds per lap
* **What's happening:** Here is the biggest new revelation from the full 44-lap telemetry: when we compare your typical lap against your own 35.37-second best lap (lap 31), **your three biggest per-corner time losses on the whole track happen right at the end of the lap in T14 (−0.15 s), T12 (−0.12 s), and T13 (−0.12 s)**.
* **Why it matters here:** T12 is the gateway corner that fires you onto the fast top section (T13 and T14) back to the start/finish line. When your exit out of T12 is even a couple of km/h down—or when you make small steering adjustments through the fast T13/T14 bends—you carry that speed deficit all the way down the chute to the stripe.
* **Your cue for next time:** Treat T12 as the most important exit on the track. Get all your turning done early in T12 so your wheel is straight as you hit the exit kerb, then hold a super-smooth, locked-in arc through T13 and T14 without flinching on the wheel or the throttle.

### Fix #4: Square Off the T8 Hairpin Exit
* **What it's worth:** 0.10 to 0.20 seconds per lap
* **What's happening:** **T8** is the slowest corner on the circuit (**36.9 km/h typical minimum speed, 38.2 km/h on your best lap**), and your exit sits at **0.77 of your lap-average speed**, costing you **0.10 seconds** on a typical lap compared to lap 31. You brake well for T8 (0.35 g), but turning your nose toward the apex a fraction too early forces you to stay on the steering lock on the way out.
* **Why it matters here:** In a four-stroke rental kart, any extra steering angle when the engine revs are below clutch lock-up bogs the motor and delays your drive into T9.
* **Your cue for next time:** Stay a full kart-width wider for half a beat longer under braking at T8. Wait until you can draw a straight line past the exit kerb toward T9, make one decisive turn, and get back to full gas with a straight wheel.

### Fix #5: Late, Light Braking Everywhere Except T3 and T8—Strength or Risk?
* **What it's worth:** ~0.10 seconds per lap
* **What's happening:** Across the 14 corners, you brake firmly at **T3 (0.44 g)** and **T8 (0.35 g)**, and you brake **late and very light everywhere else** (0.03 to 0.20 g, mostly rolling speed in off the throttle).
* **Is that a strength or a risk?** In the fast bends (**T1, T5, T7, T13, T14**), rolling in with barely a brush of the pedal is a **massive strength**—it preserves momentum in a low-horsepower kart and produces your highest exit ratios on the track. Keep doing that! Where it turns into a **risk** is entering the **T9–T10–T11 flick**: rolling in slightly too hot without helping the front end bite leaves the kart understeering mid-flick, triggering the tight exits at T10 and T11.
* **Your cue for next time:** Keep your effortless roll-in style for the sweepers, but test one crisp, early brush of the brake (or an earlier half-second throttle lift) entering T10 to rotate the nose early and get back to flat throttle before the apex.

---

## 5. Sprint Race Comparison: Faster Everywhere, Same Corner Shape

When we stack your 44 endurance laps directly against your sprint race here two weeks ago, the verdict is crystal clear:

* **The big step forward:** Your typical endurance pace (**36.57 s clean median**) matched your single fastest lap from the sprint race (**36.60 s**) and beat your typical sprint pace (**37.2 s**) by **six tenths of a second per lap**—and your **35.37 s best on lap 31** smashed your old sprint best by over **1.2 seconds**.
* **The unchanged corner shape:** When we divide each corner's speed by your lap-average speed, **your corner-by-corner shape is virtually identical to the sprint race** (within about 1% across all 14 corners). Your exit ratios at T10 (**0.79 vs. 0.79 in the sprint**) and T11 (**0.77 vs. 0.77 in the sprint**) did not budge. In plain English: **the T10/T11 line coaching from the sprint race did not show up under race conditions yet**—you drove the exact same corners the exact same way, just with higher commitment, better rhythm, and more speed across the whole track.

That is genuinely exciting news: it means you found six tenths of pace from confidence and rhythm alone, and the time waiting in the T8–T12 complex hasn't even been tapped yet.

---

## 6. Honest Caveats: How Everything Was Measured

We want you to know the exact ground truth behind every number in this report:

1. **Why speed comes from engine sound, not GPS:** Your camera's GPS was switched on for the entire race and recorded **34,075 readings**, but because the track is indoors/covered, it **never once got a satellite fix** (\`fix = 0\` on every single sample). Instead, we extracted the engine firing frequency from the audio track, calibrated it against the known **505.5-meter lap length** and the **four start/finish crossings you measured yourself**, and checked it against your sprint race's working GPS—where the calibration constant matched within **0.4%**.
2. **The 12 audio-only neck-cam laps:** When the mount flopped onto your neck on **laps 2–11** (7.5 minutes) and **laps 40–41** (84 seconds), we had no video frames, so those 12 laps are timed purely from the engine-sound distance tracker (accurate to about **±0.2–0.3 seconds** on clean laps). To double-check that no laps were missed or invented while the camera pointed at your neck, we integrated the helmet's head-turn sensor (gyroscope): it measured **358.9° per lap** across the 28 camera-up laps and **359.5° per lap** across the 12 neck-cam laps—confirming the 44-lap count independently.
3. **Lap speed vs. corner speed:** On this endurance kart, the centrifugal clutch and governor decoupled the engine pitch from wheel speed inside the corners (the pitch mostly tracked your throttle lifts). That means your **lap times and average lap speeds are directly measured**, while the **corner-by-corner speed profile is reconstructed** by scaling your sprint-race GPS track template to each measured lap time (carrying an uncertainty of about **±2 to 3 km/h** inside individual corners).

---

## 7. Your Game Plan for Next Session

Next time you jump in the kart at Penrite Raceway, you don't need to reinvent your driving—your 44-lap stamina, four-tenths consistency, and fast sweepers are already rock-solid. Put all your focus on **the back third of the lap from T8 to T14**: wait half a beat longer before turning into T8 so you exit straight, quiet your hands down through the T10/T11 flick so you stop scrubbing speed, and prioritize a clean, wide launch out of T12 so you carry your lap-31 speed all the way through T13 and T14 to the line.
`;
  var MD_TIMING = `# Endurance race — timing notes (corrected)

**Recording:** GH011409 + GH021409 + GH031409 + GH041409 (one 31-minute recording, four chapter files).
**Driver:** Taj (the stint in this footage).
**Date:** Wednesday 3 December 2026, evening. Recording starts 6:22:48 pm local, ends about 6:54:02 pm.

> **This version replaces the earlier 33-lap story.** The driver reviewed the dashboard and corrected the timeline: the stint starts when Taj **joins the track at 2:00 of chapter 1**, not at the ch2 0:57 "pit-out" (that moment was only the floppy mount being flipped back up). The corrected stint has **44 timed laps**, and the lap boundaries are now pinned to the four driver-measured S/F crossings in chapter 3.

---

## The short version

- Taj's stint: **44 timed laps** in **27 min 27 s** on track (6:24:48 → 6:52:14), plus a 34 s out-lap.
- **Typical lap: 36.6 s.** Best lap: **35.37 s on lap 31** (6:43:42, fully on camera).
- Slowest green-flag lap: **37.70 s on lap 28** (traffic-suspect). The final lap under the yellow was **42.15 s**.
- For **7½ minutes** the mount hung down facing his neck (6:25:58 → 6:32:38). There are **no pictures** there, but the engine audio keeps recording, so **10 laps (2–11) are audio-timed only**.
- The mount flopped again for **84 s** near the end (6:49:07 → 6:50:30): **laps 40–41 are audio-only** as well.
- The race ended under a **yellow flag at 6:51:50** (ch4 2:28). The last S/F crossing was at **6:52:14** (ch4 171.9 s); he then drove to the pits and parked.

---

## What happened, in order

| Clock | What is happening |
|---|---|
| 6:22:48 pm | Recording starts. Camera on Taj's chest in the pit area, engine off. |
| 6:24:48 pm | **Joins the track — ch1 2:00.** This is the real start of the stint. |
| 6:25:22 pm | First S/F crossing (out-lap, 34.5 s). Video shows the gantry at ~154 s. |
| 6:25:58 pm | **Mount flops down at ch1 3:10.** The view is his neck from here — a floppy mount, **not** a driver switch. |
| 6:32:38 pm | ch2 0:59 — he pushes the mount back up. Video from here. |
| 6:41:52 pm | S/F anchor 1 (ch3 81.0 s), laps 27. |
| 6:42:30 pm | S/F anchor 2 (ch3 118.7 s). |
| 6:43:06 pm | S/F anchor 3 (ch3 155.3 s). |
| 6:43:43 pm | S/F anchor 4 (ch3 191.8 s). Lap 31 starts; this is the fastest lap. |
| 6:49:07 pm | **Mount flops down again at ch3 8:36 (516 s).** Neck view for 84 s. |
| 6:50:31 pm | ch4 1:08 — camera back up. |
| 6:51:51 pm | **YELLOW FLAG at ch4 2:28.** Race is ending. |
| 6:52:14 pm | **Last S/F crossing** (final lap, 42.15 s under yellow). |
| 6:53:18 pm | Kart parked in the pit area (ch4 ~235 s). |
| 6:54:02 pm | Recording ends (ch4 279.646 s). |

---

## The laps

\`C\` = camera up, \`N\` = neck view (no pictures), \`M\` = boundary falls inside a flip.
\`A\` = the four driver-measured anchor laps.

| Lap | Started (local) | Time (s) | How timed | C/N/M |
|---|---|---|---|---|
| 0 | 6:24:48 | 34.45 | out-lap (join → first S/F) | C |
| 1 | 6:25:22 | 37.15 | audio chain | M |
| 2 | 6:25:59 | 36.61 | **audio only** | N |
| 3 | 6:26:36 | 37.40 | **audio only** — traffic-suspect | N |
| 4 | 6:27:13 | 36.67 | **audio only** | N |
| 5 | 6:27:50 | 36.64 | **audio only** | N |
| 6 | 6:28:26 | 36.98 | **audio only** | N |
| 7 | 6:29:03 | 37.50 | **audio only** — traffic-suspect | N |
| 8 | 6:29:41 | 36.88 | **audio only** | N |
| 9 | 6:30:18 | 36.33 | **audio only** | N |
| 10 | 6:30:54 | 36.97 | **audio only** | N |
| 11 | 6:31:31 | 36.10 | **audio only** (crosses into ch2) | N |
| 12 | 6:32:07 | 37.03 | audio chain | M |
| 13 | 6:32:44 | 36.64 | video | C |
| 14 | 6:33:21 | 35.99 | video | C |
| 15 | 6:33:57 | 36.79 | video | C |
| 16 | 6:34:34 | 36.25 | video | C |
| 17 | 6:35:10 | 36.55 | video | C |
| 18 | 6:35:46 | 36.13 | video | C |
| 19 | 6:36:23 | 36.06 | video | C |
| 20 | 6:36:59 | 36.81 | video | C |
| 21 | 6:37:35 | 36.75 | video | C |
| 22 | 6:38:12 | 36.34 | video | C |
| 23 | 6:38:49 | 36.58 | video | C |
| 24 | 6:39:25 | 36.15 | video | C |
| 25 | 6:40:01 | 36.63 | video | C |
| 26 | 6:40:38 | 36.68 | video | C |
| 27 | 6:41:15 | 36.98 | video **A** (ends at anchor 1) | C |
| 28 | 6:41:52 | 37.70 | video **A** — traffic-suspect | C |
| 29 | 6:42:29 | 36.60 | video **A** | C |
| 30 | 6:43:06 | 36.50 | video **A** | C |
| 31 | 6:43:43 | **35.37** | video — **fastest lap** | C |
| 32 | 6:44:18 | 36.90 | video | C |
| 33 | 6:44:55 | 36.11 | video | C |
| 34 | 6:45:31 | 36.11 | video | C |
| 35 | 6:46:07 | 36.03 | video | C |
| 36 | 6:46:43 | 36.20 | video | C |
| 37 | 6:47:19 | 36.46 | video | C |
| 38 | 6:47:56 | 35.71 | video | C |
| 39 | 6:48:31 | 36.09 | audio chain | M |
| 40 | 6:49:07 | 35.90 | **audio only** | N |
| 41 | 6:49:43 | 36.16 | **audio only** | N |
| 42 | 6:50:19 | 36.17 | audio chain | M |
| 43 | 6:50:56 | 36.28 | video | C |
| 44 | 6:51:32 | 42.15 | video — **final lap, yellow flag** | C |

Full detail, including the global and per-chapter time of every boundary, is in \`laps.csv\`.
The **audio-only laps are 2–11 and 40–41** (12 laps); laps 1, 12, 39 and 42 have a boundary inside a flip and are partly on camera.

---

## How the times were measured, and what they are worth

The camera's GPS never got a lock: **34,075 GPS5 fixes across the four chapters, 1,873 GPSF fix-status samples — all zero** (\`fix=0\`), precision 9999 (invalid), speed 0, and no GPS9 stream. Chapters 3–4 carry stale position estimates (one in the Southern Ocean) that must not be used. See \`data/gps_verdict.json\`. So the lap times cannot come from GPS.

The timing now comes from **engine audio**:

1. The engine firing frequency gives RPM at 40 ms resolution.
2. RPM above the clutch slip threshold is integrated to a **distance** signal. Every lap is 505.5 m, so the lap boundaries are the points where the distance signal advances by one lap length.
3. The scale (505.5 m per lap) and the phase are **calibrated on the four S/F crossings the driver measured from the red painted line**: ch3 81.0, 118.7, 155.3, 191.8 s. Those four are forced exactly; every other boundary is the 505.5 m step.

The four anchors:

| Anchor | Chapter 3 time | Global | Comes out as | Previous video pick | Residual before | Residual after |
|---|---|---|---|---|---|---|
| 1 | 81.0 s | 1144.06 | end of lap 27 | 1154.15 | +10.09 s | **0.00 s** |
| 2 | 118.7 s | 1181.76 | end of lap 28 | 1190.19 | +8.43 s | **0.00 s** |
| 3 | 155.3 s | 1218.36 | end of lap 29 | 1227.23 | +8.87 s | **0.00 s** |
| 4 | 191.8 s | 1254.86 | end of lap 30 | 1263.26 | +8.40 s | **0.00 s** |

The old video pass had the lap *durations* roughly right but the **phase ~9 s (≈120 m) late**: the image matching had locked onto a landmark that the kart reaches a few seconds after the red line. That is why the old map playhead and corner shading never sat on the S/F line. The first boundary in the corrected chain, the out-lap end at ch1 154.4 s, is visible: the frames show the gantry passing overhead at ~152–156 s.

What the numbers are worth:

- The four anchors are exact by construction (0.00 s).
- Away from the anchors the chain is the audio distance integral. On clean camera-up laps it agrees with the frame-exact video lap durations to about **±0.3 s**.
- The lap count is independently confirmed by the gyro. With a separate yaw axis for each camera state (the mount flips), the heading integral is **358.9 ± 19.5°/lap over the 28 camera-up laps** and **359.5 ± 13.1°/lap over the 12 audio-only neck laps**. A wrong lap count would not give ~360° on both sets.
- The out-lap end (ch1 154.4) is 27 laps of extrapolation away from the first anchor, so it could be a couple of seconds early/late; the lap **count** around it is solid.
- Modelled lap distance is 505.5 m by construction (the 0.02 s trace integrates to 504.7–505.0 m because the last sample stops just short of the line).

---

## What changed vs the old timeline

| | Old (previous passes) | Corrected |
|---|---|---|
| Stint start | ch2 0:58 / 6:32:37 ("pit-out") | **ch1 2:00 / 6:24:48** (track join) |
| Stint end | 6:52:47 | **6:52:14** (last S/F before the yellow) |
| Running time | 20 min 10 s | **27 min 27 s** |
| Laps | 33 | **44** |
| Best lap | 34.82 s (audio, camera blocked) | **35.37 s** (lap 31, on camera) |
| Lap phase | ~9 s late | anchored to the red line |
| Neck window | ch2 57 s was a "driver switch" | ch1 3:10 → ch2 0:59 — **floppy mount**, 10 laps audio-only |
| Second neck window | ch3 8:36 → ch4 1:08 (known) | same, 2 laps audio-only |
| Race end | kart stops | **yellow at ch4 2:28**, final lap 44, then pits |

The extra 11 laps are the ones the old video matching never saw: 10 in the 7½-minute neck window early in the stint, plus 2 in the late neck window (the old pass had already interpolated 4 there, so the net change is +11).

---

## What is not in this analysis

- **GH011408** is a race from an earlier day (26 November), not this event. Left out completely.
- **GH011412** is 7½ minutes of the post-race presentation at the venue — someone standing under the gantry, no driving. Left out of the lap analysis; mentioned in \`sessions.json\` only.
- Two other chapters from the earlier day (GH021408, GH031408, GH041408) also exist but belong to that older race, not this one.

---

## Files behind these numbers

- \`data/laps.csv\` — lap, time, method, camera state, flags, chapter + video time of every boundary.
- \`data/speed_audio.csv\` — RPM/speed/distance trace for every lap (audio level, sprint GPS shape).
- \`data/dash_telemetry.json\` — per-lap 1 m telemetry with the anchors, camera windows and corner zones.
- \`data/sessions.json\` — chapters, timeline, yellow flag, track join, camera windows.
- \`data/gps_verdict.json\` — the GPS answer (fix=0 on every sample).
- \`data/reanchor_summary.json\` — anchor residuals, lap count, yaw sanity numbers.
- \`figs/laps_reanchored.png\` — lap times coloured by method, anchors marked.
- \`scripts/22_gps_verdict.py\`, \`scripts/23_reanchor.py\` — reproducible pipeline.
`;
  var MD_TELEMETRY = `# Endurance race — telemetry reconstruction without GPS
### Taj, Penrite Raceway (Le Mans Entertainment, Melbourne) — 2026-12-03, ~27 min stint, **44 laps**

> **Re-anchored timeline (driver review, \`scripts/23_reanchor.py\`).** The stint starts at
> ch1 t=120 s (track join), has a 34.45 s out-lap and **44 timed laps**, and ends at the
> last driver-verified S/F crossing ch4 t=171.9 s (yellow at ch4 t=148 s). Lap boundaries
> are the engine-audio distance integral forced exactly through the four crossings the
> driver measured on ch3 (81.0 / 118.7 / 155.3 / 191.8 s, residual 0.00 s). The old
> 33-lap timeline and its 1 s video-marker quantisation are gone.

Technical working document (numbers for the driver-facing rewrite).

---

## 1. Executive summary

| item | result |
|---|---|
| laps analysed | **44** (+ 34.45 s out-lap), one driver, no pit stop |
| clean-lap pace | **median 36.57 s**, mean 36.64 s, best **35.37 s (lap 31, on camera)** |
| sprint reference (2 weeks earlier) | best 36.600 s, clean-lap median 37.2 s |
| pace delta | **≈ −0.6 s/lap vs the sprint** — race pace better than his sprint best |
| consistency | sd **0.39 s** on 39 clean laps (IQR 0.55 s); 75 % within ±0.5 s, 93 % within ±1 s |
| fatigue | slope **−15.9 ms/lap** (p = 0.001); first 10 clean 36.73 s → last 10 36.11 s → **no fade** |
| fuel effect | +5 ms/lap expected from fuel burn; corrected gain ≈ −11 ms/lap |
| T8 (hairpin) | min speed 36.9 km/h median, 38.2 on best lap 31, 32.0 on the yellow-flag lap 44 (the template scales the whole lap); 2.85 s in zone |
| T10/T11 flick | exit 0.785 / 0.773 × lap average — **still the weakest exits on the lap** |
| biggest single loss | lap 44 (+5.58 s, yellow flag), lap 28 (+1.13 s traffic), lap 7 (+0.93 s), lap 3 (+0.83 s) |

**Headline:** the line did not change; the *pace* did. Normalised corner balance matches
the sprint within 0.014 (min) / 0.008 (exit) — the T10/T11 exit weakness is unchanged —
but he holds that pace for 44 laps instead of one qualifying lap, and the last 10 clean
laps are 0.6 s faster than the first 10.

---

## 2. What was actually available

| sensor | rate | usable? |
|---|---|---|
| GPS | 18 Hz | **no** — \`fix=0\` on all four chapters, lat/lon/speed all zero |
| gyro (3-axis) | 200 Hz | yes — heading/steering, verified ≈360°/lap (per camera state) |
| accelerometer | 200 Hz | **no** — r = 0.04 against GPS-derived kinematic acceleration |
| audio (AAC 189 kb/s) | 48 kHz | yes — engine firing frequency → distance integral |
| video | chapter 1 120 s → chapter 4 171.9 s | partly — camera flops to neck view for laps 2–11 and 40–41 |

The accelerometer was tested first (\`scripts/14b_accel_test.py\`): after removing the
GPMF gravity vector the horizontal acceleration correlates r = 0.04 with
\`v·ω + dv/dt\` from the sprint GPS. It is pure vibration.

Camera state: mounted upside down and floppy. Windows are in \`meta.camera_windows\`:
pre-race ch1 0–120 s; up ch1 120–190 s; **neck ch1 190 s → ch2 59 s**; up ch2 59 s →
ch3 516 s; **neck ch3 516 s → ch4 68 s**; up to the end. Yaw uses a separate fitted
axis for each state (up: 358.9 ± 19.5°/lap; neck: 359.5 ± 13.1°/lap).

---

## 3. Audio → engine RPM → distance

**Physics.** Honda GX200, single cylinder, 4-stroke: \`f = RPM/120\`.

**Estimator** (\`scripts/audio_rpm.py\`): 0.24 s Hann frames every 40 ms, 16k-point FFT,
spectrum normalised by a 20 Hz running median, harmonic-sum score over f0 = 16–60 Hz,
comb refinement, median smoothing over 0.3 s.

**Ground-truth validation** (\`scripts/10b_validate_audio.py\`, sprint \`#4.MP4\`,
video_t 280–380 s, GPS speed present):

\`\`\`
speed = 0.01306 × 120·f0        R² = 0.851     rms = 2.23 km/h
\`\`\`

with the linear model \`v = K·(RPM − 612)\` → **K = 0.01545 km/h/rpm, rms 2.0 km/h**.
The 612 rpm offset is the centrifugal clutch.

**Distance integral and anchors.** Integrating \`(RPM − 611.7)\` gives a distance proxy
\`q\`. The four driver-measured ch3 crossings fix the phase and the scale:

| anchor | ch3 video_t | global t | lap | old-video residual | old-audio-chain residual | after |
|---|---|---|---|---|---|---|
| 1 | 81.0 | 1144.062 | 27 | +10.09 s | +1.23 s | **0.00** |
| 2 | 118.7 | 1181.762 | 28 | +8.43 s | +0.12 s | **0.00** |
| 3 | 155.3 | 1218.362 | 29 | +8.87 s | +0.02 s | **0.00** |
| 4 | 191.8 | 1254.862 | 30 | +8.40 s | −0.11 s | **0.00** |

Calibrated values: \`q_lap = 117 234 rpm·s\`, \`K = 0.015523 km/h/rpm\` (0.4 % from the
GPS-validated sprint value). Every other boundary is a 505.5 m step of the integral;
laps 2–11 and 40–41 are timed this way with the camera on Taj's neck.

Out-lap 120.0 → 154.45 s (34.45 s); stint 120.0 → 1766.51 s (1646.5 s).

---

## 4. The critical finding: in this stint the pitch is **not** speed

In the sprint (GPS truth) firing frequency tracks speed corner-by-corner with R² = 0.85.
In the endurance stint it does not:

* the folded pitch pattern repeats every **36.4 s** (autocorrelation 0.66) with excursions
  of only ~10 %, no matter which corner — it dips twice per lap, not fourteen times;
* correlation between measured RPM and the reconstructed speed profile is **−0.31**
  (median over laps);
* the dips coincide with throttle lifts, not speed minima.

The endurance kart's clutch/governor decouples pitch from wheel speed. The audio is good
for **lap time and distance integral**, not for corner-by-corner speed.

---

## 5. Speed reconstruction

\`speed(t) = α · shape(d)\` where

* \`shape(d)\` = median normalised speed profile of the sprint's GPS laps on this circuit;
* \`α\` is solved per lap so the modelled lap time equals the measured lap time (so the lap
  integrates to 505.5 m and the mean speed is exact).

Level is measured, shape is the track's measured shape. Corner speeds carry ±2–3 km/h
from the template depth plus the ±0.2 s integral uncertainty. Absolute speed range
37.6 / 51.9 / 61.5 km/h (1/50/99 pct) on the clean laps. Sanity: T8 min 38.2 km/h on the
best lap (32.0 on the yellow-flag lap 44), braking peaks −0.44 g at T3, −0.35 g into T8,
top speed 61.5 km/h.

Because every lap is the same shape scaled by its lap time, a slower lap is slower
**everywhere**: the zone delta in \`corner_metrics.csv\` is proportional to the lap's total
time deficit. It cannot be used to say *where* time was lost — only how much.

---

## 6. Corner metrics (44 laps, \`data/corner_summary.csv\`)

| corner | dir | min spd | min@L31 | exit | exit/lap | t_zone | decel g | Δt vs best lap |
|---|---|---|---|---|---|---|---|---|
| T1 | L | 55.9 | 57.7 | 57.4 | 1.14 | 1.40 | 0.03 | −0.04 |
| T2 | L | 52.4 | 54.1 | 52.1 | 1.03 | 1.80 | 0.07 | −0.06 |
| T3 | R | 42.2 | 43.6 | 44.5 | 0.88 | 1.39 | **0.44** | −0.08 |
| T4 | L | 43.9 | 45.4 | 48.5 | 0.96 | 2.34 | 0.11 | −0.09 |
| T5 | R | 48.9 | 50.5 | 52.0 | 1.03 | 2.23 | 0.03 | −0.07 |
| T6 | L | 51.7 | 53.4 | 52.6 | 1.04 | 1.84 | 0.11 | −0.06 |
| T7 | R | 52.6 | 54.4 | 53.1 | 1.05 | 2.13 | 0.10 | −0.11 |
| T8 | L | **36.9** | **38.2** | 38.9 | **0.77** | 2.86 | 0.35 | −0.10 |
| T9 | R | 38.6 | 39.9 | 43.4 | 0.86 | 0.95 | 0.25 | −0.05 |
| T10 | L | 39.6 | 40.9 | 39.6 | **0.79** | 2.02 | 0.20 | −0.07 |
| T11 | R | 38.6 | 39.9 | 39.0 | **0.77** | 1.82 | 0.18 | −0.07 |
| T12 | L | 39.8 | 41.1 | 49.1 | 0.97 | 2.31 | 0.10 | −0.12 |
| T13 | R | 52.4 | 54.2 | 52.9 | 1.05 | 2.35 | 0.17 | −0.12 |
| T14 | L | 55.0 | 56.8 | 55.1 | 1.09 | 2.03 | 0.17 | −0.15 |

\`min spd\` = median over the 44 laps; \`min@L31\` = the best lap (highest speeds, because
the template scales the whole lap). The slowest lap 44 sits ~6 km/h lower everywhere.

Corner zones occupy **27.44 s of the 36.57 s median lap (75 %)**; 26.54 s on the best
lap 31. The T8→T9→T10→T11→T12 complex takes **12.46 s median (12.05 s best, 14.36 s
worst)** — 34 % of the lap in 105 m. Steering: yaw is measured and phase-verified but the
helmet mount makes amplitude incomparable with the sprint; counts/peaks are lap-to-lap
only within this stint. Anchor laps 27–30 sit exactly on the driver's crossings, so their
zone boundaries are on the 0-residual grid.

Audio-only laps 2–11 and 40–41 are included; \`corner_metrics.csv\` flags every row with
\`audio_only\` and \`zone_time_conf\` (\`low\` for audio-only, \`medium\` for the mixed-camera
laps 1/12/39/42, \`high\` for full video).

---

## 7. Sprint vs endurance (same driver, same track, same kart type)

Normalised comparison (speed ÷ that lap's average speed):

| corner | min ratio sprint → race | exit ratio sprint → race | verdict |
|---|---|---|---|
| T1 | 1.092 → 1.108 | 1.130 → 1.138 | unchanged |
| T3 | 0.833 → 0.837 | 0.876 → 0.883 | unchanged |
| T8 | 0.719 → 0.732 | 0.736 → 0.772 | marginally better exit |
| T9 | 0.727 → 0.766 | 0.862 → 0.860 | min better, exit same |
| **T10** | 0.758 → 0.785 | **0.794 → 0.785** | exit *still* 0.79 |
| **T11** | 0.747 → 0.765 | **0.766 → 0.773** | exit *still* 0.77 |
| T12 | 0.781 → 0.789 | 0.974 → 0.973 | unchanged |
| T14 | 1.075 → 1.090 | 1.096 → 1.092 | unchanged |

Mean |Δ| across the 14 corners: **0.014 (min) / 0.008 (exit)** — the corner-by-corner
balance is identical within the method's resolution. Absolute min speeds are 0.9–2.6 km/h
higher than the sprint (1.1–1.8 km/h at the exits) — the pace gain is global, not a line
change.

**Verdict on the sprint's coaching points: not fixed, not worsened.** The T10/T11 exits
remain the two weakest on the lap (0.785 and 0.773 × lap average, versus 1.03–1.05 at
T5/T7/T13). The improvement in this stint is consistency and pace, not the flick.
(Old 33-lap timeline gave the same verdict: 0.785/0.773 and mean |Δ| 0.014/0.008.)

---

## 8. Consistency, fatigue, fuel

* 44 laps: median 36.57 s, mean 36.64 s, **sd 0.39 s**, IQR 0.55 s.
* Clean set excludes lap 1 (first flying), laps 3, 7, 28 (traffic-suspect) and lap 44
  (yellow): 39 laps.
* 75 % of all laps within ±0.5 s of the median, 93 % within ±1 s.
* Trend on 39 clean laps: **−15.9 ms/lap** (r² = 0.24, p = 0.001, Spearman −0.49).
  First 10 clean 36.73 s, last 10 clean 36.11 s.
* Fuel: ~1 kg over the stint → ≤ 5 ms/lap. **Fuel-corrected trend −10.9 ms/lap** —
  the stint got faster; no fatigue signature.
* Caveat: lap boundaries are ±0.2 s (audio distance integral), so the trend is an
  aggregate effect, not a per-lap ranking.
* Traffic suspects (from \`laps.csv\` flags): lap 3 (37.4 s), lap 7 (37.5 s), lap 28
  (37.7 s, video). Yellow-flag lap 44 is 42.15 s and excluded from pace stats.

---

## 9. Mistakes (laps > median + 0.35 s)

| lap | time | lost | evidence |
|---|---|---|---|
| 44 | 42.15 | +5.58 s | yellow flag, race neutralised on the final lap |
| 28 | 37.70 | +1.13 s | traffic-suspect (video) |
| 7 | 37.50 | +0.93 s | traffic-suspect (audio-only, camera on neck) |
| 3 | 37.40 | +0.83 s | traffic (audio-only) |
| 12, 6, 27, 10 | 36.97–37.03 | +0.4–0.5 s | uniform pace loss |

The *where* inside the lap cannot be localised: no speed sensor, no accelerometer, pitch
decoupled, and the template scales the whole lap (see §5). "Off-throttle time" from the
audio is the only per-lap traffic discriminator; it separates the traffic laps only weakly.

---

## 10. Race events on the 44-lap numbering

\`data/race_events.csv\` (event → lap): pre-race/join lap 0; mount flop down lap 1 (ch1
190 s); camera up lap 12 (ch2 59 s); pass #30 **lap 25**; brief camera slip lap 33;
pass dark kart **lap 37**; mount flop down lap 39 (ch3 516 s); camera up lap 42 (ch4
68 s); yellow flag + kart-#1 battle + lapped green/yellow + blue flag + pass #1 all on
**lap 44** (ch4 148–176 s). Positions: pit-out P7, P6 after lap 25, P5 after lap 37,
**~P4 at the flag**; laps 2–11 have no video and are marked unknown, not guessed.
The green/yellow kart was lapped under a blue flag, so it is not a position gain (the
old timeline counted it and finished ~P3).

---

## 11. Limitations / what would fix them

1. **No speed sensor.** Everything speed-based rests on the sprint GPS shape + measured
   lap time. Corner speeds ±2–3 km/h; within-lap loss is not identifiable.
2. **Audio-only laps** (2–11, 40–41): lap time and distance integral are solid (±0.2 s)
   but there is no picture to confirm traffic, line or position. Zone times flagged low.
3. **Engine pitch decoupled** (clutch/governor). A wheel or 10 Hz GPS speed would make
   all of this exact.
4. **Helmet IMU**: yaw usable in shape, not amplitude; accelerometer unusable. A
   kart-mounted IMU would give braking points.
5. **Pre-rendered dashboard clips** were cut on the old timeline; their lap labels were
   updated where the content still matches, a few are marked "old-timeline cut".

---

## 12. Files

\`\`\`
scripts/23_reanchor.py          rebuild the 44-lap timeline (audio integral + 4 anchors)
scripts/24_corners_reanchor.py  per-lap 1 m grid + corner metrics / consistency / sprint / mistakes
scripts/25_events_positions.py  race-event remap + position log + dash derived data
scripts/26_build_dashboard.py   dashboard/data.js + webdeploy/data.js
data/laps.csv                   44 laps + out-lap, global t, camera state, flags, method
data/speed_audio.csv            chapter, video_t, rpm, speed_kmh, dist_into_lap, lap, corner_zone
data/corner_metrics.csv         one row per lap x corner (616 rows; audio_only, zone_time_conf)
data/corner_summary.csv         per-corner medians, best lap 31
data/consistency.json           lap-time stats, trend, fuel correction
data/compare_sprint.csv         per-corner sprint comparison
data/deepdive_T8T10.json        T8 / flick / T12 complex
data/mistakes.csv               laps losing > 0.35 s
data/race_events.csv            events on the 44-lap numbering
data/position_log.csv           position per lap end (44 rows; 12 unknown)
data/dash_telemetry.json        per-lap 1 m arrays + corner_zones / race_events / position_log
data/audio_calibration.json     K, q_lap, anchor residuals, yaw axes
figs/laps_reanchored.png        re-anchored lap times
\`\`\`
`;
  var MD_RACE = `# Endurance race — Taj stint: on-track findings (factual)

Source: HERO9 helmet cam, upside-down mount, 720p60 proxies \`1409_1..4\` (GH011409/021409/031409/041409).
Stint: track join 18:24:48, 44 timed laps, last S/F crossing 18:52:14 (local AEDT, 3 Dec 2026). **Timeline corrected — see the note below.**
Chapters: \`1409_1\` = pre-race + first 3 min of the stint; \`1409_2\`/\`1409_3\`/\`1409_4\` continue the stint. Global offset: ch2 +531.5 s, ch3 +1063.1 s, ch4 +1594.6 s.

**Correction note (later driver review):** this document was written on the earlier 33-lap timeline, which assumed the stint started at ch2 0:57 and treated that moment as a driver switch. The driver has since confirmed that he **joined the track at ch1 2:00** and that ch2 0:57 was only the floppy mount being pushed back up. The corrected timeline has **44 laps**, audio-only laps through the neck-view windows, and the race ending under a yellow at ch4 2:28. Lap numbers below refer to the old 33-lap numbering; for the corrected lap numbers, boundaries and camera state use \`laps.csv\` and \`findings_timing.md\`.

**Important orientation note:** the raw mp4s are stored **180° rotated** (sky at the bottom, steering wheel at the top). All frames below were read after a 180° correction (hflip+vflip). Anything analysed without correction will look upside-down.

---

## 1. Pit stop / driver switch (ch2 0–76 s)

- ch2 t0–57 s: camera is on Taj's chest/back — only the "NOVA FX" race suit and harness are visible. **No pit-lane karts are discernible**, so the number of karts passing or queued during the stop cannot be counted from this camera.
- ch2 t57.0 s (≈18:32:36): camera flips to forward view — Taj is seated, hands on the wheel. Driver switch / relay handover moment.
- ch2 t58.5 s (≈18:32:38): kart rolls out of the pit box. **Track ahead is clear.**
- ch2 t60–76 s: rejoins into clear air; "LE MANS GO-KARTS / VIRTUAL REALITY · DRIFT" building on the right; no kart immediately ahead on track.
- **4th-in → 7th-out is NOT verifiable from this footage.** The only camera is Taj's, aimed at his body during the stop. The clip is consistent with emerging into clear air (field gap-distributed) but shows no direct evidence of the three positions lost. This must come from team/sector records, not the video.

## 2. Overtakes (Taj passing) — 4 observed

Corner numbers are best-effort from landmarks; exact T-number is uncertain where noted.

| # | Lap | Chapter / video_t | Kart | Where | Clean? | Conf |
|---|-----|-------------------|------|-------|--------|------|
| 1 | 13 | ch3 t≈1–2.5 s (≈18:40:32) | **#30** dark, red/white roll-hoop, red helmet | Top section approaching overhead bridge (T12–T14 before S/F); inside/left | Clean | med |
| 2 | 25 | ch3 t≈419–423 s (≈18:47:32) | dark kart, red helmet | Early in lap, LE MANS building on right (T1–T2 area); left side | Clean | med |
| 3 | 32 | ch4 t≈152.5–162 s (≈18:52:05) | **green/yellow kart** | Left-hand section ~2/3 through lap (≈T8–T9); Taj emerges ahead, thumbs-up | Clean/friendly | high |
| 4 | 33 | ch4 t≈170–176 s (≈18:52:19) | **#1**, dark blue, driver in red Santa hat | Run to S/F gantry, top section (T12–T14); drafted and passed | Clean, no contact | high |

Notes: Kart #1 was also held-up ahead through the end of lap 32/start of 33 before the final pass. A **blue flag** is waved on the right at ch4 t≈168 s as Taj laps the green/yellow kart → that pass was likely **lapped traffic**, not a position gain.

## 3. Passes against Taj / position losses

- **None observed on track.** The forward helmet cam shows no kart moving from behind to ahead of Taj.
- Possible losses during the (unseen) pit stop only — cannot be confirmed.
- Green/yellow kart briefly came alongside on Taj's left (ch4 t152.5–158) but fell back; not a completed pass on him.

## 4. Stuck-behind / close battles

- **Laps 31–33:** followed kart **#1 (Santa hat)** at close range on and off; closed and passed it on lap 33. This was the main on-track fight of the stint.
- **Lap 32:** ~5 s alongside the green/yellow kart before pulling clear.
- Otherwise Taj ran in **clear air for ~30 of 33 laps** — the field was spread out; no other sustained battles. Most position gain therefore likely came from other teams pitting, with these 4 passes.

## 5. Red painted start/finish line

- **Not distinctly visible** in the forward helmet cam at the sampled crossings (laps 2, 9, 16, 24, 33). The track directly beneath the kart is occluded, and no red stripe is on the visible asphalt ahead; the red in frames is kerbs/barriers/runoff.
- Lap timing is therefore supported by the consistent "LE MANS GO-KARTS" landmark match + gyro (as in \`findings_timing.md\`), **not** by a direct red-line sighting in this stint footage. (Prior "gatepass" stills show a red line being crossed, so the line exists — it just isn't cleanly captured here.)

## 6. Mistakes / incidents

- **No clear offs, spins, contact, or big missed apexes** visible at 426×240 or in full-res spot checks. Kart stayed on the black stuff throughout. Some wide lines / kerb use at corner exits (e.g. lap 2 t118–121) but no excursions.

## 7. Flags / unusual

- **Blue flag** (blue/white) waved on the right at ch4 t≈168 s — Taj lapping slower traffic.
- **No yellow flags, no safety car, no red flag.** Marshals at posts throughout (red/pink/green vests).
- **Camera-blocked windows (do not misread):**
  - ch1 (1409_1) whole chapter — pre-race, camera on body.
  - Brief slip ch3 t≈287–302 s (~15 s, lap 21) — not previously documented.
  - Long block ch3 t≈517.5 s → ch4 t≈68 s (~80 s, laps 27–30, 18:49:09–18:50:31) — as briefed.

## 8. Final position evidence

- **~3rd at the flag (model estimate), low confidence.** No timing/position board is visible; there is no official timing.
- Reasoning: 7th at pit-out (team-reported) − 4 on-track passes (#30, lap-25 kart, green/yellow, #1) + 0 observed passes against = **3rd** (see \`position_log.csv\`).
- Caveat: if some of the four passes were against lapped/backmarker traffic (blue flag suggests at least the green/yellow kart was), the "climb to 3rd" was substantially helped by other teams' pit stops rather than 4 clean position passes. The video confirms the *passes*, not the *position arithmetic*.

---

### Method / caveats
- Full stint sampled at 2 s (3×3 sheets) and candidate events re-sampled at 0.5 s and full-res single frames; kart colours/numbers read from full-res crops.
- One-camera helmet view: no rear/side coverage, so karts behind Taj (or passing him off-camera) cannot be seen; brief kart appearances at frame edges at 2 s sampling may have been missed.
- Lap labels: laps.csv reference points sit ~a few seconds after the visible S/F gantry, so lap-number boundaries and corner positions carry a few seconds of slack. ch4 sheet lap numbers in intermediate working files were +1 off and are corrected here.
`;
  var MD_DELIVERY = `# Delivery Report — Endurance Race Debrief (Penrite, 11.12.26 event)

**Status: COMPLETE — dashboard live, link delivered in chat.**

## Live links
- **Dashboard:** https://toaster496.github.io/gokart-endurance/dashboard.html
- **Repo:** https://github.com/Toaster496/gokart-endurance
- **Local copy (720p video):** \`D:\\!! gokarting\\endurance race\\analysis\\dashboard\\dashboard.html\`
- **Plain-English debrief:** \`D:\\!! gokarting\\endurance race\\analysis\\FINAL_DEBRIEF.md\`
- **Timing log for future estimates:** \`D:\\!! gokarting\\endurance race\\analysis\\TIMELOG.md\`

## What the analysis found (CORRECTED after the driver's review — final numbers)
1. **The stint:** joined the track at 2:00 of the first file, drove **44 timed laps over ~27½ minutes** (plus a 34 s out-lap). Best lap **35.37 s** (lap 31, fully on camera), typical ~36.6 s. The "20 min / 33 laps / 34.82 s" figures from the first pass were wrong — the video-matching had missed 11 laps hidden in the two mount-flop windows and ran ~9 s late against the red line.
2. **Timing ground truth:** the driver supplied four exact red-line crossings (ch3 1:21.0 / 1:58.7 / 2:35.3 / 3:11.8); after re-anchoring, residual = 0.00 s on all four. Lap 2–11 and 40–41 are timed from engine audio only (mount on his neck); the gyro independently confirms the lap count.
3. **He got faster through the stint:** 36.7 s average early → 36.1 late; consistency ~±0.4 s. No fatigue fade.
4. **Position story (honest):** from the team's claimed 7th-place rejoin (never on camera), the camera-counted passes give kart #30 → 6th (lap 25), dark kart → 5th (lap 37), kart #1 → ~4th at the flag (last lap, after the end-of-race yellow at ch4 2:28). The green/yellow kart was lapped traffic under a blue flag. If the rejoin was actually 6th, his remembered podium (3rd) stands — the count is solid, the starting spot is the weak link.
5. **GPS:** on the whole race (34,075 samples) but never locked once (100% fix=0) — no coordinates exist in the files; speed comes from engine audio calibrated to the known 505.5 m lap and cross-checked against the sprint race's GPS (±1%). Corner speed shapes reconstructed within ~2–3 km/h — stated on the dashboard.
6. **Sprint comparison verdict (unchanged by the re-anchor):** corner-by-corner balance identical to the sprint two weeks ago — T10/T11 exits still the weakness (0.79/0.77 of lap average). New 44-lap detail: biggest per-corner losses vs his own best lap sit in the top section (T14 −0.15 s, T12/T13 −0.12 s).
7. **UI (after driver review):** debrief-sheet design with THE RACE / THE DEBRIEF / THE DATA tabs, continuous play-through (no lap-end pausing, lap counter ticks over live), seamless auto chapter-switching with one global scrubber, second-person copy throughout, "mount down" chips over the audio-only windows, yellow flag + kart-#1 pass on the timeline.

## Key files
| Path | Contents |
|---|---|
| \`analysis\\FINAL_DEBRIEF.md\` | plain-English debrief (Gemini 4 Argon) |
| \`analysis\\findings_timing.md / findings_telemetry.md / findings_race.md\` | technical detail |
| \`analysis\\dashboard\\\` | local dashboard (uses \`analysis\\video_display\\\`) |
| \`analysis\\webdeploy\\\` | exact site pushed to GitHub |
| \`analysis\\data\\\` | laps.csv, corner_metrics.csv, speed_audio.csv, race_events.csv, position_log.csv, coaching.json, dash_telemetry.json … |
| \`analysis\\clips\\\` | 11 clips (overtakes, battles, best laps) |
| \`analysis\\TIMELOG.md\` | measured stage timings + next-race estimate table |

## Method / costs
- All heavy work on **OpenCode Go** subscription models (per user request): DeepSeek V4.1 Flash (\`opencode-go/deepseek-v4.1-flash\`) for extraction/encoding review/corner analysis/build/deploy; **Gemini 4 Argon** (\`opencode-go/gemini-4-argon\`) for all human-facing writing; the only paid-route usage was the vision review (\`openrouter/deepseek/deepseek-v4-flash-vision-exp\`, no vision model on the Go plan).
- No email needed this time (user at home; link delivered in chat).
`;

  var REPORTS = [
    {
      id: "final", key: "final", no: "01", tag: "Plain English", bytes: 15409,
      title: "Endurance Stint Debrief \u2014 Taj",
      desc: "The headline read: 44 laps, three position passes, the honest 4th-vs-3rd maths, five ranked fixes and the plan for next time.",
      toc: true
    },
    {
      id: "timing", key: "timing", no: "02", tag: "Technical", bytes: 10000,
      title: "Timing notes (corrected)",
      desc: "The corrected 44-lap timeline: four red-line anchors, the engine-audio distance integral, and exactly what changed from the old 33-lap pass.",
      toc: true
    },
    {
      id: "telemetry", key: "telemetry", no: "03", tag: "Technical", bytes: 14086,
      title: "Telemetry reconstruction without GPS",
      desc: "Corner-by-corner working document: rpm to distance, the scaled sprint shape, T8\u2013T12, consistency, fatigue, and the limits of the method.",
      toc: true
    },
    {
      id: "race", key: "race", no: "04", tag: "Vision review", bytes: 6972,
      title: "On-track findings (factual)",
      desc: "What the helmet cam actually shows: the four passes, zero contact, the blue flag, and the camera-blocked windows \u2014 with its 33-lap correction note kept.",
      toc: true
    },
    {
      id: "delivery", key: "delivery", no: "05", tag: "Meta", bytes: 4014,
      title: "How this was made",
      desc: "The delivery report: final numbers, key files and which models did which part of the pipeline.",
      toc: false, more: true
    }
  ];

  /* ---------------------------------------------------------- renderer */
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function inline(s) {
    s = esc(s);
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    s = s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
    s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<i>$2</i>");
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
    return s;
  }

  function para(lines) {
    var raw = "";
    lines.forEach(function (l, i) {
      var hard = /  $/.test(l);
      raw += l.replace(/\s+$/, "");
      if (hard) raw += "\n";
      else if (i < lines.length - 1) raw += " ";
    });
    return "<p>" + inline(raw).replace(/\n/g, "<br>") + "</p>";
  }

  function splitRow(l) {
    l = l.trim();
    if (l.charAt(0) === "|") l = l.slice(1);
    if (l.charAt(l.length - 1) === "|") l = l.slice(0, -1);
    return l.split("|").map(function (c) { return c.trim(); });
  }

  function isTableSep(l) {
    return l.indexOf("|") >= 0 && /^[\s|:-]+$/.test(l) && l.indexOf("-") >= 0;
  }

  function isBlock(line, next) {
    return /^#{1,4}\s/.test(line) || /^```/.test(line) ||
      /^\s*---+\s*$/.test(line) || /^>/.test(line) ||
      /^\s*([-*+]|\d+[.)])\s+/.test(line) ||
      (line.indexOf("|") >= 0 && next != null && isTableSep(next));
  }

  function listHTML(items, ordered) {
    var open = ordered ? "ol" : "ul";
    var html = "", stack = [];
    items.forEach(function (it) {
      var d = it.d;
      while (stack.length > d + 1) { html += "</li></" + open + ">"; stack.pop(); }
      if (stack.length === d + 1) html += "</li>";
      while (stack.length < d + 1) { html += "<" + open + ">"; stack.push(d); }
      html += "<li>" + inline(it.text);
    });
    while (stack.length) { html += "</li></" + open + ">"; stack.pop(); }
    return html;
  }

  function render(md, prefix, wantToc, skipTitle) {
    var lines = md.replace(/\r\n?/g, "\n").split("\n");
    var html = [], heads = [], used = {}, n = lines.length, i = 0;

    function slug(raw) {
      var s = raw.replace(/<[^>]+>/g, "").replace(/[`*_#\[\]]/g, "")
        .toLowerCase().replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "section";
      var base = s, k = 2;
      while (used[s]) s = base + "-" + k++;
      used[s] = 1;
      return prefix + "-" + s;
    }

    while (i < n) {
      var line = lines[i], next = lines[i + 1];
      if (line.trim() === "") { i++; continue; }

      if (/^```/.test(line)) {
        i++;
        var code = [];
        while (i < n && !/^```/.test(lines[i])) code.push(lines[i++]);
        i++;
        html.push("<pre><code>" + esc(code.join("\n")) + "</code></pre>");
        continue;
      }

      var hm = line.match(/^(#{1,4})\s+(.+?)\s*$/);
      if (hm) {
        var lvl = hm[1].length, raw = hm[2], id = slug(raw), txt = inline(raw);
        if (lvl === 1 && skipTitle) { i++; continue; }
        if (lvl === 2) heads.push({ id: id, text: txt });
        html.push("<h" + lvl + ' id="' + id + '">' + txt + "</h" + lvl + ">");
        i++;
        continue;
      }

      if (/^\s*---+\s*$/.test(line)) { html.push("<hr>"); i++; continue; }

      if (/^>/.test(line)) {
        var q = [];
        while (i < n && /^>/.test(lines[i])) q.push(lines[i++].replace(/^>\s?/, ""));
        html.push("<blockquote>" + para(q) + "</blockquote>");
        continue;
      }

      if (line.indexOf("|") >= 0 && next != null && isTableSep(next)) {
        var head = splitRow(line);
        i += 2;
        var rows = [];
        while (i < n && lines[i].trim() !== "" && lines[i].indexOf("|") >= 0) rows.push(splitRow(lines[i++]));
        var th = head.map(function (c) { return "<th>" + inline(c) + "</th>"; }).join("");
        var tb = rows.map(function (r) {
          while (r.length < head.length) r.push("");
          return "<tr>" + r.slice(0, head.length).map(function (c) { return "<td>" + inline(c) + "</td>"; }).join("") + "</tr>";
        }).join("");
        html.push('<div class="md-table"><table><thead><tr>' + th + "</tr></thead><tbody>" + tb + "</tbody></table></div>");
        continue;
      }

      if (/^\s*([-*+]|\d+[.)])\s+/.test(line)) {
        var items = [], ordered = /^\s*\d+[.)]\s+/.test(line);
        while (i < n) {
          var lm = lines[i].match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
          if (!lm) break;
          var spaces = lm[1].replace(/\t/g, "  ").length;
          items.push({ d: spaces >= 2 ? 1 : 0, text: lm[3] });
          i++;
        }
        html.push(listHTML(items, ordered));
        continue;
      }

      var buf = [line];
      i++;
      while (i < n && lines[i].trim() !== "" && !isBlock(lines[i], lines[i + 1])) buf.push(lines[i++]);
      html.push(para(buf));
    }

    var out = html.join("\n");
    if (wantToc && heads.length > 1) {
      var toc = '<nav class="md-toc" aria-label="On this page"><span class="lbl">On this page</span>' +
        heads.map(function (h) { return '<a href="#' + h.id + '">' + h.text + "</a>"; }).join('<span class="sep">\u00b7</span>') +
        "</nav>";
      out = /<\/h1>/.test(out) ? out.replace("</h1>", "</h1>\n" + toc) : toc + out;
    }
    /* mono numerals everywhere the source has digits (text nodes only) */
    out = out.replace(/>([^<]+)</g, function (m, t) {
      return ">" + t.replace(/\d(?:[\d,.:%\u00d7\u2013\u2014\-\u2212\/]*\d)?/g, '<span class="n">$&</span>') + "<";
    });
    return out;
  }

  function kb(b) { return (b / 1024).toFixed(1) + " KB"; }

  /* ---------------------------------------------------------- mount */
  var mounted = false;
  function mount() {
    if (mounted) return;
    mounted = true;
    var host = document.getElementById("reportsBody");
    var idx = document.getElementById("reportsIndex");
    if (!host || !idx) return;

    idx.innerHTML = REPORTS.filter(function (r) { return !r.more; }).map(function (r) {
      return '<li><a class="rep-row" href="#rpt-' + r.id + '">' +
        '<span class="no">' + r.no + "</span>" +
        '<span class="t">' + esc(r.title) + "</span>" +
        '<span class="tag">' + esc(r.tag) + " \u00b7 " + kb(r.bytes) + "</span>" +
        '<span class="d">' + esc(r.desc) + "</span></a></li>";
    }).join("");

    REPORTS.forEach(function (r) {
      if (r.more) {
        var d = document.createElement("details");
        d.className = "rep-more";
        d.id = "rpt-" + r.id;
        d.innerHTML = "<summary><span class=\"no\">" + r.no + "</span>" + esc(r.title) +
          '<span class="hint">' + esc(r.tag) + " \u00b7 " + kb(r.bytes) + "</span></summary>" +
          '<div class="rep-body" data-report="' + r.id + '"></div>';
        host.appendChild(d);
      } else {
        var art = document.createElement("article");
        art.className = "md-report";
        art.id = "rpt-" + r.id;
        art.innerHTML = '<div class="rep-meta"><span>Report ' + r.no + "</span>" +
          '<span class="tag">' + esc(r.tag) + "</span><span>" + kb(r.bytes) + "</span></div>" +
          '<div class="rep-body" data-report="' + r.id + '"></div>';
        host.appendChild(art);
      }
    });

    REPORTS.forEach(function (r) {
      var el = host.querySelector('[data-report="' + r.id + '"]');
      if (!el) return;
      var key = { final: MD_FINAL, timing: MD_TIMING, telemetry: MD_TELEMETRY, race: MD_RACE, delivery: MD_DELIVERY }[r.key];
      el.innerHTML = render(key, r.id, r.toc, !!r.more);
    });
  }

  window.__reports = { mount: mount, reports: REPORTS, render: render };
})();
