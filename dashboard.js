/* ============================================================
   Penrite endurance race — your stint
   Plain script (no modules) so it runs from file://
   Play-through stint player: one global timeline, automatic
   chapter swaps via a preloaded hidden second <video>.
   ============================================================ */
(function () {
  "use strict";

  var D = window.DATA;
  if (!D) { return; }

  /* ---------------------------------------------------------- helpers */
  var LEN = D.meta.lap_len_m;
  var LAPS = D.laps;
  var BY = {};
  LAPS.forEach(function (l) { BY[l.label] = l; });
  var CORNERS = D.corners;
  var REF = BY[D.meta.ref_lap] || BY["E-31"];
  var BEST_LAP = D.meta.best_lap;
  var BEST_T = D.meta.best;

  var ASSET_BASE = (function () {
    if (location.protocol === "file:") return "../";
    if (/\/dashboard\/?$/i.test(location.pathname)) return "../";
    return "";
  })();
  var VIDEO_SRC = function (ch) { return ASSET_BASE + "video_display/1409_" + ch + ".mp4"; };
  var CEREMONY_SRC = ASSET_BASE + "video_display/1412_1.mp4";
  var CLIP_SRC = function (file) { return ASSET_BASE + "clips/" + file; };

  /* Any <video> that fails to load gets one retry with the other prefix. */
  document.addEventListener("error", function (e) {
    var v = e.target;
    if (!v || v.tagName !== "VIDEO" || v.dataset.assetTried) return;
    var s = v.getAttribute("src");
    if (!s || /^(https?:|data:|blob:)/i.test(s)) return;
    v.dataset.assetTried = "1";
    v.src = s.indexOf("../") === 0 ? s.slice(3) : "../" + s;
  }, true);

  var CLIPMAP = {};
  D.clips.forEach(function (c) { CLIPMAP[c.clip_id] = c; });
  var MET = {};
  D.metrics.forEach(function (m) { MET[m.label + "|" + m.corner] = m; });

  function $(s) { return document.querySelector(s); }
  function $all(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function el(t, c, txt) { var n = document.createElement(t); if (c) n.className = c; if (txt != null) n.textContent = txt; return n; }
  function isNum(v) { return typeof v === "number" && isFinite(v); }
  function fmtT(s, dp) {
    if (!isNum(s)) return "—";
    dp = dp == null ? 3 : dp;
    return s.toFixed(dp);
  }
  function signed(v, dp) { v = Number(v); return (v > 0 ? "+" : "") + v.toFixed(dp == null ? 2 : dp); }
  function fmtDelta(v) { return (v > 0 ? "+" : "") + v.toFixed(2); }
  function clock(s) {
    s = Math.max(0, s || 0);
    var m = Math.floor(s / 60), ss = Math.floor(s % 60);
    return m + ":" + (ss < 10 ? "0" : "") + ss;
  }

  function lapClass(l) {
    if (l.lap === BEST_LAP) return "c-best";
    var diff = l.official - BEST_T;
    if (diff <= 0.35) return "c-fast";
    if (diff <= 0.8) return "c-mid";
    if (diff <= 1.6) return "c-slow";
    return "c-bad";
  }
  function lapTag(l) {
    if (l.lap === BEST_LAP) return "BEST";
    if (l.lap === 3) return "TRAFFIC";
    if (l.audio_only) return "CAM";
    if (l.lap >= 43) return "#1";
    return "";
  }
  function cornerAt(d) {
    for (var i = 0; i < CORNERS.length; i++) {
      var c = CORNERS[i];
      if (d >= c.start && d < c.end) return c;
    }
    return null;
  }

  /* ---------------------------------------------------------- global stint time
     Global time g = seconds from the start of camera file 1409_1.
     Chapter ch covers [(ch-1)*CHLEN, ch*CHLEN); the per-lap chap/vt
     sample arrays map any g onto (chapter file, video_t) and distance. */
  var CHLEN = D.meta.chapter_len_s;
  var NCH = D.meta.chapter_files.length;
  var JOIN_G = D.meta.stint_start_s;                       /* track join, ch1 2:00 */
  LAPS.forEach(function (l) {
    l._gt = l.chap.map(function (c, i) { return (c - 1) * CHLEN + l.vt[i]; });
    l._g0 = l._gt[0];
    l._g1 = l._gt[l._gt.length - 1];
  });
  var END_G = LAPS[LAPS.length - 1]._g1;                   /* final S/F crossing */
  var G0 = LAPS.map(function (l) { return l._g0; });
  var YELLOW_G = isNum(D.meta.yellow_flag_s) ? D.meta.yellow_flag_s : null;

  function gToCh(g) { return clamp(Math.floor(g / CHLEN) + 1, 1, NCH); }
  function gToVt(g) { return g - (gToCh(g) - 1) * CHLEN; }
  function lapIdxAt(g) {
    if (g < G0[0]) return -1;                              /* pre-race / out-lap */
    var lo = 0, hi = G0.length - 1;
    while (lo < hi) { var mid = (lo + hi + 1) >> 1; if (G0[mid] <= g) lo = mid; else hi = mid - 1; }
    return lo;
  }
  function sampleIdxAt(lap, g) {
    var a = lap._gt, lo = 0, hi = a.length - 1;
    if (g <= a[0]) return 0;
    if (g >= a[hi]) return hi;
    while (lo < hi) { var mid = (lo + hi) >> 1; if (a[mid] < g) lo = mid + 1; else hi = mid; }
    if (lo > 0 && Math.abs(a[lo - 1] - g) < Math.abs(a[lo] - g)) return lo - 1;
    return lo;
  }

  /* camera-state windows (for the "mount down" chip) */
  var CAMWIN = (D.meta.camera_windows || []).map(function (w) {
    return { a: w.global_t[0], b: w.global_t[1], state: w.state };
  });
  (function () {                                           /* brief lap-33 slip */
    var slip = null;
    D.events.forEach(function (e) { if (e.type === "camera_blocked") slip = e; });
    if (slip) {
      var ch = parseInt(String(slip.chapter).replace("1409_", ""), 10);
      var g = (ch - 1) * CHLEN + Number(slip.t);
      CAMWIN.push({ a: g, b: g + 15, state: "slip" });
    }
  })();
  function camStateAt(g) {
    for (var i = 0; i < CAMWIN.length; i++) {
      var w = CAMWIN[i];
      if (g >= w.a && g < w.b) return w.state;
    }
    return "up";
  }

  /* ---------------------------------------------------------- state */
  var ST = {
    lapIdx: -1,
    label: LAPS[0].label,
    lap: LAPS[0],
    d: 0,
    metric: "t",
    lastD: -1,
    _rafSeek: false,
    loopLap: false,          /* play-through is the default; loop is opt-in */
    muted: false,
    scrubbing: false,
    wantPlay: false,
    pending: null,           /* seek awaiting metadata on the active video */
    resumeAfterClip: false
  };

  var modal = $("#modal");
  var clipVid = $("#clipVid");

  /* ---------------------------------------------------------- dual-video player */
  var vids = [$("#vid"), $("#vidB")];
  var A = 0;
  function active() { return vids[A]; }
  function standby() { return vids[1 - A]; }
  function chOf(v) { return Number(v.dataset.ch) || 1; }
  function curG() { var v = active(); return (chOf(v) - 1) * CHLEN + (v.currentTime || 0); }

  function playActive() { var p = active().play(); if (p && p.catch) p.catch(function () {}); }
  function updatePlayBtn() {
    var b = $("#btnPlay");
    if (!b) return;
    var playing = !active().paused && !active().ended;
    b.textContent = playing ? "❚❚" : "▶";
    b.setAttribute("aria-label", playing ? "Pause" : "Play");
    b.setAttribute("aria-pressed", playing ? "true" : "false");
  }
  function setPlaying(on) {
    ST.wantPlay = on;
    if (on) {
      if (curG() >= END_G - 0.05) { seekGlobal(JOIN_G, true); return; }
      playActive();
    } else { active().pause(); }
    updatePlayBtn();
  }
  function togglePlay() { setPlaying(active().paused || active().ended); }

  /* Preload the NEXT chapter in the hidden video, pre-seeked to its start,
     so the boundary swap is a pause/play handover with the smallest gap. */
  function preloadNext() {
    var ch = chOf(active()), sb = standby();
    if (ch >= NCH) {
      if (sb.getAttribute("src")) { sb.removeAttribute("src"); sb.dataset.ch = ""; sb.load(); }
      return;
    }
    var nx = ch + 1;
    if (Number(sb.dataset.ch) !== nx || !sb.getAttribute("src")) {
      sb.dataset.ch = String(nx);
      sb.preload = "auto";
      sb.src = VIDEO_SRC(nx);
      sb.load();
    } else if (sb.readyState >= 1) {
      try { if (Math.abs(sb.currentTime) > 0.05) sb.currentTime = 0; } catch (e) {}
    }
  }

  /* Hand playback over to the preloaded standby video. */
  function doSwap(play, targetVt) {
    var old = active(), nw = standby();
    if (!nw.dataset.ch || nw.readyState < 1) return false;
    old.pause();
    old.muted = true;
    if (targetVt != null) { try { nw.currentTime = targetVt; } catch (e) {} }
    old.classList.add("standby");
    old.setAttribute("aria-hidden", "true");
    nw.classList.remove("standby");
    nw.removeAttribute("aria-hidden");
    nw.muted = ST.muted;
    A = 1 - A;
    preloadNext();
    if (play) { ST.wantPlay = true; playActive(); }
    updatePlayBtn();
    paintHero();
    onVideoTime(true);
    return true;
  }

  function loadActiveChapter(ch, vt, play) {
    var v = active();
    if (play != null) ST.wantPlay = play;
    v.dataset.ch = String(ch);
    ST.pending = { ch: ch, t: vt };
    v.src = VIDEO_SRC(ch);
    v.load();
    preloadNext();
  }

  /* One seek entry point for the whole stint: scrubber, lap strip, traces,
     map, corner jumps, events. Never pauses unless asked to. */
  function seekGlobal(g, play) {
    g = clamp(g, 0, END_G);
    var ch = gToCh(g), vt = gToVt(g);
    var v = active();
    var keep = play == null ? ST.wantPlay : play;
    if (ch === chOf(v) && v.getAttribute("src")) {
      if (v.readyState >= 1) { try { v.currentTime = vt; } catch (e) {} ST.pending = null; }
      else { ST.pending = { ch: ch, t: vt }; }
      ST.wantPlay = keep;
      if (keep) playActive();
    } else if (ch === Number(standby().dataset.ch) && standby().readyState >= 1) {
      doSwap(keep, vt);
    } else {
      loadActiveChapter(ch, vt, keep);
    }
    syncUI(g);
  }

  /* ---------------------------------------------------------- video events */
  function bindVideo(v) {
    v.addEventListener("loadedmetadata", function () {
      if (v === active()) {
        if (ST.pending && ST.pending.ch === chOf(v)) {
          try { v.currentTime = ST.pending.t; } catch (e) {}
          ST.pending = null;
        }
        if (ST.wantPlay) playActive();
        paintHero();
        onVideoTime(true);
      } else if (v === standby()) {
        try { v.currentTime = 0; } catch (e) {}
      }
    });
    v.addEventListener("canplay", function () {
      if (v === standby() && v.readyState >= 1) {
        try { if (Math.abs(v.currentTime) > 0.05) v.currentTime = 0; } catch (e) {}
      }
    });
    v.addEventListener("timeupdate", function () { if (v === active()) onVideoTime(false); });
    v.addEventListener("seeked", function () { if (v === active()) onVideoTime(true); });
    v.addEventListener("ended", function () {
      if (v !== active()) return;
      if (chOf(v) < NCH) {
        if (!doSwap(true, 0)) loadActiveChapter(chOf(v) + 1, 0, true);
      } else {
        ST.wantPlay = false;
        updatePlayBtn();
      }
    });
    v.addEventListener("play", function () { if (v === active()) updatePlayBtn(); });
    v.addEventListener("pause", function () { if (v === active()) updatePlayBtn(); });
    v.addEventListener("click", function () { if (v === active()) togglePlay(); });
  }

  /* ---------------------------------------------------------- play-through core */
  function setLapIdx(idx) {
    ST.lapIdx = idx;
    var lap = idx >= 0 ? LAPS[idx] : LAPS[0];
    ST.lap = lap;
    ST.label = lap.label;
    ST.lastD = -1;
    mapBaseW = 0;
    updateLapActive();
    markHeatActive();
    markTimeline(idx >= 0 ? String(lap.lap) : "");
    updateHeroMeta();
    updateReadout();
    drawCharts();
    drawMap();
  }

  function onVideoTime(force) {
    var v = active();
    var g = curG();
    var ch = chOf(v);

    /* seamless chapter boundary: hand over to the preloaded file */
    if (ch < NCH && (g >= ch * CHLEN - 0.06 || (v.duration && v.currentTime >= v.duration - 0.06))) {
      if (doSwap(ST.wantPlay || !v.paused, 0)) return;
      if (v.ended || g >= ch * CHLEN - 0.02) { loadActiveChapter(ch + 1, 0, ST.wantPlay || !v.paused); return; }
    }

    /* end of stint: stop at your final crossing (no auto-replay) */
    if (g >= END_G - 0.03) {
      g = END_G;
      if (!v.paused) v.pause();
      ST.wantPlay = false;
      updatePlayBtn();
    }

    var idx = lapIdxAt(g);

    /* optional "loop this lap" (default OFF): only on a natural crossing */
    if (ST.loopLap && ST.lapIdx >= 0 && idx === ST.lapIdx + 1 && g < LAPS[ST.lapIdx]._g1 + 1.0) {
      seekGlobal(LAPS[ST.lapIdx]._g0, true);
      return;
    }

    /* PLAY-THROUGH: cross lap boundaries silently — no pause, no seek */
    if (idx !== ST.lapIdx) setLapIdx(idx);

    var lap = ST.lap;
    var i = sampleIdxAt(lap, g);
    ST.d = lap.d[i];
    if (force || Math.abs(ST.d - ST.lastD) > 0.15) {
      ST.lastD = ST.d;
      updateReadout();
      drawCharts();
      drawMap();
    }
    paintHero(g);
    paintScrub(g);
    paintCamChip(g);
  }

  function syncUI(g) {
    var idx = lapIdxAt(g);
    if (idx !== ST.lapIdx) setLapIdx(idx);
    var i = sampleIdxAt(ST.lap, g);
    ST.d = ST.lap.d[i];
    ST.lastD = ST.d;
    updateReadout();
    drawCharts();
    drawMap();
    paintHero(g);
    paintScrub(g);
    paintCamChip(g);
  }

  /* ---------------------------------------------------------- hero / transport paint */
  function paintHero(g) {
    if (g == null) g = curG();
    var lap = ST.lap;
    if (ST.lapIdx < 0) {
      var pre = g < JOIN_G;
      $("#heroLap").textContent = pre ? "pre-race" : "out-lap · 34.45 s to the line";
      $("#vmLap").textContent = pre ? "PRE" : "OUT";
      $("#mapLap").textContent = pre ? "pre-race" : "out-lap";
    } else {
      $("#heroLap").textContent = "lap " + lap.lap + " · " + fmtT(lap.official, 2) + " s";
      $("#vmLap").textContent = "L" + lap.lap;
      $("#mapLap").textContent = "lap " + lap.lap + " · speed";
    }
    $("#heroFile").textContent = "camera 1409_" + chOf(active()) + " · auto";
    $("#heroTime").textContent = "t " + clock(g);
    $("#vmTime").textContent = clock(g) + " / " + clock(END_G);
  }

  function paintScrub(g) {
    var s = $("#scrub");
    if (s && !ST.scrubbing) s.value = String(g);
    var tt = $("#tTime");
    if (tt) tt.textContent = clock(g) + " / " + clock(END_G);
  }

  function paintCamChip(g) {
    var chip = $("#camChip");
    if (!chip) return;
    var st = camStateAt(g == null ? curG() : g);
    if (st === "neck") { chip.textContent = "MOUNT DOWN · engine audio only"; chip.hidden = false; }
    else if (st === "slip") { chip.textContent = "MOUNT SLIP · ~15 s"; chip.hidden = false; }
    else if (st === "pre") { chip.textContent = "PRE-RACE · camera on your suit"; chip.hidden = false; }
    else chip.hidden = true;
  }

  function buildScrubTicks() {
    var box = $("#scrubTicks");
    if (!box) return;
    var frag = document.createDocumentFragment();
    function tick(g, cls, title) {
      var i = el("i", cls || "");
      i.style.left = (g / END_G * 100).toFixed(3) + "%";
      if (title) i.title = title;
      frag.appendChild(i);
    }
    tick(JOIN_G, "join", "Track join · ch1 2:00");
    for (var k = 1; k < G0.length; k++) tick(G0[k], "", "Lap " + (k + 1) + " start");
    if (YELLOW_G != null) tick(YELLOW_G, "yf", "Yellow flag · lap 44 · ch4 2:28");
    box.innerHTML = "";
    box.appendChild(frag);
  }

  /* ---------------------------------------------------------- lap loading (click-to-seek) */
  function loadLap(label) {
    var lap = BY[label];
    if (!lap) return false;
    seekGlobal(lap._g0, null);
    return true;
  }

  function updateHeroMeta() {
    var lap = ST.lap;
    $("#heroLap").title = "Lap " + lap.lap + ": " + lap.official.toFixed(2) + " s · chapters " +
      lap.chap[0] + "–" + lap.chap[lap.chap.length - 1] + " · " + lap.d.length + " samples";
    $("#heatSession").textContent = D.meta.laps + " laps";
  }

  function seekToDistance(d) {
    var lap = ST.lap;
    var i = clamp(Math.round(d), 0, lap.d.length - 1);
    seekGlobal(lap._gt[i], null);
  }

  function jumpToCorner(id) {
    var c = CORNERS.filter(function (x) { return x.id === id; })[0];
    if (!c) return;
    seekToDistance(Math.max(0, c.apex - 12));
  }

  /* ---------------------------------------------------------- lap strip */
  function renderLapstrip() {
    var strip = $("#lapstrip");
    var frag = document.createDocumentFragment();
    LAPS.forEach(function (l) {
      var b = el("button", "lapbtn " + lapClass(l));
      b.type = "button";
      b.dataset.label = l.label;
      b.setAttribute("aria-label", "Lap " + l.lap + ", " + l.official.toFixed(2) + " seconds");
      b.title = "Lap " + l.lap + " · " + l.official.toFixed(2) + " s" +
        (l.lap === BEST_LAP ? " · your true best (on camera)" : "") +
        (l.audio_only ? " · audio-only (mount down)" : "");
      var tag = lapTag(l);
      b.innerHTML = '<span class="num">' + l.lap + '</span><span class="tm">' +
        l.official.toFixed(2) + '</span><span class="tag">' + (tag || "&nbsp;") + "</span>";
      b.addEventListener("click", function () { loadLap(l.label); });
      frag.appendChild(b);
    });
    strip.innerHTML = "";
    strip.appendChild(frag);
    updateLapActive();
  }
  function updateLapActive() {
    var strip = $("#lapstrip");
    $all(".lapbtn").forEach(function (b) {
      var on = ST.lapIdx >= 0 && b.dataset.label === ST.label;
      b.classList.toggle("is-active", on);
      if (on) {
        b.setAttribute("aria-current", "true");
        var br = b.getBoundingClientRect(), sr = strip.getBoundingClientRect();
        if (br.left < sr.left + 8 || br.right > sr.right - 8) {
          strip.scrollLeft += (br.left - sr.left) - (sr.width - br.width) / 2;
        }
      } else {
        b.removeAttribute("aria-current");
      }
    });
  }

  /* ---------------------------------------------------------- corner facts */
  function renderCornerFacts() {
    var tb = $("#cornerFacts tbody");
    var frag = document.createDocumentFragment();
    D.cornerSummary.forEach(function (c) {
      var tr = el("tr");
      var loss = Number(c.loss);
      tr.innerHTML = "<td><b>" + c.corner + "</b> <span class='dn'>" + c.direction + "</span></td>" +
        "<td>" + Number(c.min_speed).toFixed(0) + "</td>" +
        "<td>" + Number(c.exit).toFixed(0) + "</td>" +
        "<td class='" + (loss > 0.02 ? "delta-pos" : (loss < -0.02 ? "delta-neg" : "dn")) + "'>" + signed(loss, 2) + "</td>";
      tr.title = c.corner + ": median min " + c.min_speed + " km/h, exit " + c.exit + " km/h, loss " + signed(loss, 2) + " s";
      tr.addEventListener("click", function () { jumpToCorner(c.corner); });
      frag.appendChild(tr);
    });
    tb.innerHTML = "";
    tb.appendChild(frag);
  }

  /* ---------------------------------------------------------- canvases */
  function fit(cv) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.max(1, cv.clientWidth), h = Math.max(1, cv.clientHeight);
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
    }
    var ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h, dpr: dpr };
  }

  var CHARTS = [
    { id: "ch-speed", key: "v", min: 0, max: 65, color: "#ffb000", label: "SPEED km/h · ENGINE AUDIO", grid: [0, 20, 40, 60], top: 23, ghost: true },
    { id: "ch-yaw", key: "yaw_s", min: -90, max: 90, color: "#9aa5ad", label: "YAW °/s · HEAD TURNS SMOOTHED", grid: [-60, 0, 60], top: 16, ghost: false },
    { id: "ch-brake", key: "brake", min: 0, max: 0.5, color: "#d0604a", label: "BRAKING g", grid: [0, 0.25, 0.5], top: 16, ghost: false },
    { id: "ch-delta", key: "delta", min: -1.2, max: 2.4, color: "#d9d4c8", label: "Δ VS YOUR BEST LAP " + BEST_LAP + " (s)", grid: [-1, 0, 1, 2], top: 16, ghost: false }
  ];

  function drawCharts() {
    for (var i = 0; i < CHARTS.length; i++) drawChart(CHARTS[i]);
  }

  function drawChart(cfg) {
    var cv = document.getElementById(cfg.id);
    if (!cv) return;
    var g = fit(cv), ctx = g.ctx, w = g.w, h = g.h;
    var pad = { l: 42, r: 9, t: cfg.top || 8, b: cfg.id === "ch-delta" ? 15 : 5 };
    var plotW = Math.max(1, w - pad.l - pad.r), plotH = Math.max(1, h - pad.t - pad.b);
    var X = function (d) { return pad.l + clamp(d / LEN, 0, 1) * plotW; };
    var Y = function (v) { return pad.t + (cfg.max - clamp(v, cfg.min, cfg.max)) / (cfg.max - cfg.min) * plotH; };

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#0c0c0d";
    ctx.fillRect(0, 0, w, h);

    var active = ST.lapIdx >= 0 ? cornerAt(ST.d) : null;
    var lap = ST.lap;

    if (ST.lapIdx < 0 && curG() < JOIN_G) {
      ctx.fillStyle = "#5c5a54";
      ctx.font = "10px ui-monospace, Consolas, monospace";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("Pre-race — your camera was on your suit. Press play: your stint starts at the track join.", w / 2, h / 2);
      return;
    }

    /* corner bands */
    for (var ci = 0; ci < CORNERS.length; ci++) {
      var c = CORNERS[ci];
      var x1 = X(c.start), x2 = X(c.end);
      if (active && active.id === c.id) ctx.fillStyle = "rgba(255,176,0,.10)";
      else if (ci % 2 === 0) ctx.fillStyle = "rgba(255,255,255,.022)";
      else ctx.fillStyle = "rgba(255,255,255,.008)";
      ctx.fillRect(x1, pad.t, Math.max(1, x2 - x1), plotH + pad.b);
      ctx.strokeStyle = "rgba(255,255,255,.055)";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x1 + .5, pad.t); ctx.lineTo(x1 + .5, h - pad.b); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.10)";
      ctx.setLineDash([2, 3]);
      var xa = X(c.apex);
      ctx.beginPath(); ctx.moveTo(xa, pad.t); ctx.lineTo(xa, h - pad.b); ctx.stroke();
      ctx.setLineDash([]);
    }

    /* grid */
    ctx.font = "9px ui-monospace, Consolas, monospace";
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    for (var gi = 0; gi < cfg.grid.length; gi++) {
      var gv = cfg.grid[gi], gy = Y(gv);
      ctx.strokeStyle = gv === 0 ? "rgba(255,255,255,.16)" : "rgba(255,255,255,.06)";
      ctx.beginPath(); ctx.moveTo(pad.l, gy + .5); ctx.lineTo(w - pad.r, gy + .5); ctx.stroke();
      ctx.fillStyle = "#7a776f";
      ctx.fillText(String(gv), pad.l - 6, gy);
    }
    ctx.textAlign = "center";
    ctx.fillStyle = "#5c5a54";
    for (var xd = 0; xd <= 500; xd += 100) {
      var gx = X(xd);
      ctx.strokeStyle = "rgba(255,255,255,.03)";
      ctx.beginPath(); ctx.moveTo(gx + .5, pad.t); ctx.lineTo(gx + .5, h - pad.b); ctx.stroke();
      if (cfg.id === "ch-delta") ctx.fillText(xd + " m", gx, h - 6);
    }

    /* ghost reference (speed only) */
    if (cfg.ghost) {
      ctx.strokeStyle = "rgba(233,238,243,.20)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      var st = false;
      for (var i = 0; i < REF.d.length; i++) {
        var v = REF[cfg.key][i];
        if (!isNum(v)) continue;
        var px = X(REF.d[i]), py = Y(v);
        if (!st) { ctx.moveTo(px, py); st = true; } else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }

    if (cfg.key === "delta") {
      ctx.beginPath();
      ctx.moveTo(X(lap.d[0]), Y(0));
      for (var j = 0; j < lap.d.length; j++) ctx.lineTo(X(lap.d[j]), Y(lap.delta[j]));
      ctx.lineTo(X(lap.d[lap.d.length - 1]), Y(0));
      ctx.closePath();
      ctx.fillStyle = "rgba(255,255,255,.05)";
      ctx.fill();
    }

    if (cfg.key === "v") {
      var grad = ctx.createLinearGradient(0, pad.t, 0, h);
      grad.addColorStop(0, "rgba(255,176,0,.14)");
      grad.addColorStop(1, "rgba(255,176,0,0)");
      ctx.beginPath();
      ctx.moveTo(X(lap.d[0]), Y(cfg.min));
      for (var k = 0; k < lap.d.length; k++) ctx.lineTo(X(lap.d[k]), Y(lap.v[k]));
      ctx.lineTo(X(lap.d[lap.d.length - 1]), Y(cfg.min));
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
    }

    ctx.strokeStyle = cfg.color;
    ctx.lineWidth = 1.6;
    ctx.lineJoin = "round";
    ctx.beginPath();
    var started = false;
    for (var m = 0; m < lap.d.length; m++) {
      var val = lap[cfg.key][m];
      if (!isNum(val)) { started = false; continue; }
      if (cfg.key === "yaw_s" && Math.abs(val) > 100) { started = false; continue; }
      var xx = X(lap.d[m]), yy = Y(val);
      if (!started) { ctx.moveTo(xx, yy); started = true; } else ctx.lineTo(xx, yy);
    }
    ctx.stroke();

    /* playhead */
    var hx = X(ST.d);
    ctx.strokeStyle = "rgba(255,255,255,.85)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(hx + .5, pad.t - 2); ctx.lineTo(hx + .5, h - pad.b); ctx.stroke();
    var idx = clamp(Math.round(ST.d), 0, lap.d.length - 1);
    var hv = lap[cfg.key][idx];
    if (isNum(hv)) {
      ctx.fillStyle = cfg.color;
      ctx.beginPath(); ctx.arc(hx, Y(hv), 2.6, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 1; ctx.stroke();
    }
    ctx.fillStyle = cfg.color;
    ctx.beginPath(); ctx.moveTo(hx - 3.5, pad.t - 2); ctx.lineTo(hx + 3.5, pad.t - 2); ctx.lineTo(hx, pad.t + 3); ctx.closePath(); ctx.fill();

    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.font = "600 8.5px ui-monospace, Consolas, monospace";
    ctx.fillStyle = "#8a877e";
    ctx.fillText(cfg.label, 5, 3);
    if (isNum(hv)) {
      ctx.fillStyle = cfg.color;
      ctx.textAlign = "right";
      var tstr = cfg.key === "delta" ? fmtDelta(hv) : (cfg.key === "v" ? hv.toFixed(0) : (cfg.key === "brake" ? hv.toFixed(2) : hv.toFixed(0)));
      ctx.fillText(tstr, w - 7, 3);
    }

    if (cfg.key === "v") {
      ctx.textAlign = "center"; ctx.textBaseline = "bottom";
      ctx.font = "600 9px ui-monospace, Consolas, monospace";
      for (var q = 0; q < CORNERS.length; q++) {
        var cc = CORNERS[q];
        var cx = (X(cc.start) + X(cc.end)) / 2;
        if (X(cc.end) - X(cc.start) < 15) continue;
        ctx.fillStyle = (active && active.id === cc.id) ? "#ffb000" : "#8a877e";
        ctx.fillText(cc.id, cx, pad.t - 4);
      }
    }
  }

  /* ---------------------------------------------------------- map */
  var mapBase = document.createElement("canvas");
  var mapBaseW = 0, mapBaseH = 0;
  var MAPFIT = null;

  function mapFit(w, h) {
    var T = D.track;
    var xmin = Infinity, xmax = -Infinity, ymin = Infinity, ymax = -Infinity;
    for (var i = 0; i < T.x.length; i++) {
      xmin = Math.min(xmin, T.x[i]); xmax = Math.max(xmax, T.x[i]);
      ymin = Math.min(ymin, T.y[i]); ymax = Math.max(ymax, T.y[i]);
    }
    var pad = 30;
    var s = Math.min((w - 2 * pad) / (xmax - xmin), (h - 2 * pad) / (ymax - ymin));
    var ox = (w - (xmax - xmin) * s) / 2, oy = (h - (ymax - ymin) * s) / 2;
    MAPFIT = { xmin: xmin, ymin: ymin, ymax: ymax, s: s, ox: ox, oy: oy };
    return MAPFIT;
  }
  function project(x, y) {
    var f = MAPFIT;
    return [f.ox + (x - f.xmin) * f.s, f.oy + (f.ymax - y) * f.s];
  }
  function speedColor(v) {
    /* single-hue amber scale: dim = slow, bright = fast */
    var t = clamp((v - 30) / (62 - 30), 0, 1);
    return "hsl(42,92%," + (26 + 32 * t).toFixed(0) + "%)";
  }
  function trackIndexAt(d) {
    var t = D.track.d, lo = 0, hi = t.length - 1;
    if (d <= t[0]) return 0;
    if (d >= t[hi]) return hi;
    while (lo < hi) {
      var mid = (lo + hi) >> 1;
      if (t[mid] < d) lo = mid + 1; else hi = mid;
    }
    return lo;
  }
  function drawMap() {
    var cv = $("#map");
    if (!cv) return;
    var g = fit(cv), ctx = g.ctx, w = g.w, h = g.h;
    mapFit(w, h);
    if (mapBaseW !== w || mapBaseH !== h || mapBaseW === 0) renderMapBase(w, h);
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(mapBase, 0, 0, w, h);
    var i = trackIndexAt(ST.d);
    var p = project(D.track.x[i], D.track.y[i]);
    ctx.fillStyle = "rgba(255,255,255,.18)";
    ctx.beginPath(); ctx.arc(p[0], p[1], 9, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.beginPath(); ctx.arc(p[0], p[1], 4.2, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = "#ffb000"; ctx.lineWidth = 1.6; ctx.stroke();
  }

  function renderMapBase(w, h) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    mapBase.width = Math.round(w * dpr);
    mapBase.height = Math.round(h * dpr);
    mapBaseW = w; mapBaseH = h;
    var ctx = mapBase.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#0c0c0d";
    ctx.fillRect(0, 0, w, h);

    mapFit(w, h);
    var T = D.track, lap = ST.lap, n = T.d.length;

    ctx.strokeStyle = "rgba(255,255,255,.06)";
    ctx.lineWidth = 11; ctx.lineJoin = "round"; ctx.lineCap = "round";
    ctx.beginPath();
    for (var i = 0; i < n; i++) {
      var p = project(T.x[i], T.y[i]);
      if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
    }
    ctx.stroke();

    ctx.lineWidth = 4.2;
    for (var k = 0; k < n - 1; k++) {
      var p1 = project(T.x[k], T.y[k]);
      var p2 = project(T.x[k + 1], T.y[k + 1]);
      var li = clamp(Math.round(T.d[k]), 0, lap.v.length - 1);
      ctx.strokeStyle = speedColor(lap.v[li]);
      ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
    }

    /* S/F line marker — the re-anchored lap boundaries cross exactly here */
    var s0 = project(T.x[0], T.y[0]);
    ctx.strokeStyle = "rgba(255,255,255,.55)";
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(s0[0], s0[1], 3, 0, 6.2832); ctx.stroke();

    ctx.font = "600 9px ui-monospace, Consolas, monospace";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    for (var c = 0; c < CORNERS.length; c++) {
      var cc = CORNERS[c];
      var q = project(cc.apex_x, cc.apex_y);
      ctx.beginPath(); ctx.arc(q[0], q[1], 3.4, 0, 6.2832);
      ctx.fillStyle = "#0b0f13"; ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.lineWidth = 1.2; ctx.stroke();
      var ox = 0, oy = -11;
      if (cc.id === "T1") { ox = 4; oy = 12; }
      if (cc.id === "T9") { ox = 14; oy = 2; }
      if (cc.id === "T11") { ox = -14; oy = 0; }
      ctx.lineWidth = 3; ctx.strokeStyle = "#0c0c0d";
      ctx.strokeText(cc.id, q[0] + ox, q[1] + oy);
      ctx.fillStyle = "#d6d3cc";
      ctx.fillText(cc.id, q[0] + ox, q[1] + oy);
    }
  }

  /* ---------------------------------------------------------- heat grid */
  var HEAT = {
    t: { key: "t", label: "zone time", dp: 2, better: "low" },
    exit: { key: "exit", label: "exit speed", dp: 1, better: "high" },
    min: { key: "min", label: "min speed", dp: 1, better: "high" }
  };

  function renderHeat() {
    var table = $("#heat");
    var cfg = HEAT[ST.metric];
    var laps = LAPS;
    var head = "<thead><tr><th class='rh' scope='col'>Cnr</th>";
    laps.forEach(function (l) {
      head += "<th scope='col' title='" + l.official.toFixed(2) + " s'>" + l.lap + "</th>";
    });
    head += "</tr></thead>";
    var body = "<tbody>";
    CORNERS.forEach(function (c) {
      var vals = [], cells = [];
      laps.forEach(function (l) {
        var m = MET[l.label + "|" + c.id];
        var v = m ? m[cfg.key] : null;
        vals.push(isNum(v) ? v : null);
      });
      var real = vals.filter(isNum);
      if (!real.length) { return; }
      var best = cfg.better === "low" ? Math.min.apply(null, real) : Math.max.apply(null, real);
      var worst = cfg.better === "low" ? Math.max.apply(null, real) : Math.min.apply(null, real);
      body += "<tr><th class='rh' scope='row'>" + c.id + "</th>";
      vals.forEach(function (v, i) {
        if (!isNum(v)) {
          body += "<td class='empty' title='no data'>–</td>";
          return;
        }
        var t = (worst === best) ? 0 : (cfg.better === "low" ? (v - best) : (best - v)) / Math.abs(worst - best);
        t = clamp(t, 0, 1);
        /* meaning only: green at row best -> neutral -> red at row worst */
        var r, g, b;
        if (t < 0.5) { var u = t / 0.5; r = 88 + (185 - 88) * u; g = 184 + (180 - 184) * u; b = 120 + (169 - 120) * u; }
        else { var u2 = (t - 0.5) / 0.5; r = 185 + (208 - 185) * u2; g = 180 + (96 - 180) * u2; b = 169 + (74 - 169) * u2; }
        var col = "rgb(" + r.toFixed(0) + "," + g.toFixed(0) + "," + b.toFixed(0) + ")";
        var bg = "rgba(" + r.toFixed(0) + "," + g.toFixed(0) + "," + b.toFixed(0) + "," + (0.04 + 0.07 * t).toFixed(2) + ")";
        var sel = (ST.lapIdx >= 0 && ST.label === laps[i].label) ? " is-sel" : "";
        var txt = v.toFixed(cfg.dp);
        body += "<td class='" + sel.trim() + "' style='background:" + bg + ";color:" + col + "' data-label='" + laps[i].label +
          "' data-corner='" + c.id + "' title='Lap " + laps[i].lap + " " + c.id + ": " + txt +
          " (" + cfg.label + ")'>" + txt + "</td>";
      });
      body += "</tr>";
    });
    body += "</tbody>";
    table.innerHTML = "<caption class='sr'>Corner " + cfg.label + " by lap; green is best in row</caption>" + head + body;

    $all("#heat td[data-label]").forEach(function (td) {
      td.addEventListener("click", function () {
        var lab = td.dataset.label, cid = td.dataset.corner;
        var c = CORNERS.filter(function (x) { return x.id === cid; })[0];
        if (ST.label !== lab) loadLap(lab);
        setTimeout(function () { seekToDistance(Math.max(0, c.apex - 12)); }, 30);
        showTab("race");
        document.getElementById("hero").scrollIntoView({ block: "start" });
      });
    });
    $("#heatHint").textContent = cfg.label + " · green = best in row";
    $("#heatSession").textContent = D.meta.laps + " laps";
  }

  function markHeatActive() {
    $all("#heat td[data-label]").forEach(function (td) {
      td.classList.toggle("is-sel", ST.lapIdx >= 0 && td.dataset.label === ST.label);
    });
  }

  function renderConsistency() {
    var box = $("#consistencyBars");
    var rows = D.cornerSummary.slice().sort(function (a, b) { return b.loss_sd - a.loss_sd; });
    var max = Math.max.apply(null, rows.map(function (c) { return Number(c.loss_sd); }));
    var frag = document.createDocumentFragment();
    rows.forEach(function (c) {
      var sd = Number(c.loss_sd);
      var row = el("div", "cbar");
      row.title = c.corner + " sd " + sd.toFixed(3) + " s · best lap " + c.best_lap;
      row.innerHTML = "<span class='name'>" + c.corner + "</span><span class='trackline'><i class='fill' style='width:" +
        (sd / max * 100).toFixed(1) + "%'></i></span><span class='val'>" + sd.toFixed(3) + "</span>";
      frag.appendChild(row);
    });
    box.innerHTML = "";
    box.appendChild(frag);
  }

  /* ---------------------------------------------------------- deep dive overlay */
  function drawDive() {
    var cv = $("#diveOverlay");
    if (!cv) return;
    var g = fit(cv), ctx = g.ctx, w = g.w, h = g.h;
    var pad = { l: 38, r: 10, t: 12, b: 18 };
    var d0 = 225, d1 = 378, vmin = 28, vmax = 60;
    var X = function (d) { return pad.l + (d - d0) / (d1 - d0) * (w - pad.l - pad.r); };
    var Y = function (v) { return pad.t + (vmax - v) / (vmax - vmin) * (h - pad.t - pad.b); };

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#0c0c0d"; ctx.fillRect(0, 0, w, h);

    var zones = [["T8", 225, 262], ["T9", 262, 281], ["T10", 281, 305], ["T11", 305, 329], ["T12", 329, 378]];
    zones.forEach(function (z, i) {
      ctx.fillStyle = i % 2 ? "rgba(255,255,255,.012)" : "rgba(255,255,255,.035)";
      ctx.fillRect(X(z[1]), pad.t, X(z[2]) - X(z[1]), h - pad.t - pad.b);
      ctx.strokeStyle = "rgba(255,255,255,.08)";
      ctx.beginPath(); ctx.moveTo(X(z[1]) + .5, pad.t); ctx.lineTo(X(z[1]) + .5, h - pad.b); ctx.stroke();
      ctx.fillStyle = "#8a877e";
      ctx.font = "600 9px ui-monospace, Consolas, monospace";
      ctx.textAlign = "center"; ctx.textBaseline = "bottom";
      ctx.fillText(z[0], (X(z[1]) + X(z[2])) / 2, pad.t - 1);
    });

    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.font = "9px ui-monospace, Consolas, monospace";
    [30, 40, 50].forEach(function (v) {
      ctx.strokeStyle = "rgba(255,255,255,.06)";
      ctx.beginPath(); ctx.moveTo(pad.l, Y(v) + .5); ctx.lineTo(w - pad.r, Y(v) + .5); ctx.stroke();
      ctx.fillStyle = "#7a776f"; ctx.fillText(String(v), pad.l - 5, Y(v));
    });
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    [225, 262, 281, 305, 329, 378].forEach(function (d) {
      ctx.fillStyle = "#5c5a54"; ctx.fillText(d + " m", X(d), h - 13);
    });

    var sets = [["E-" + BEST_LAP, "#ffb000"], ["E-1", "#9aa5ad"], ["E-3", "#d0604a"]];
    sets.forEach(function (s) {
      var lap = BY[s[0]];
      if (!lap) return;
      ctx.strokeStyle = s[1]; ctx.lineWidth = 1.8; ctx.lineJoin = "round";
      ctx.beginPath();
      var started = false;
      for (var i = 0; i < lap.d.length; i++) {
        var d = lap.d[i];
        if (d < d0 || d > d1) continue;
        var x = X(d), y = Y(lap.v[i]);
        if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });
  }

  /* ---------------------------------------------------------- timeline */
  var EVTXT = {
    grid_formation: "GRID", race_start: "START", following: "#1", alongside: "SIDE",
    overtake: "PASS", camera_blocked: "CAM", flag_blue: "BLUE", pit_out: "PIT OUT",
    driver_switch: "SWAP", pit_stop_visibility: "PIT", pre_race_camera_blocked: "CAM",
    pit_lane_order: "LANE", lap1_start: "L1", stint_end: "END",
    position_estimate: "~P4", red_line_check: "LINE",
    yellow_flag: "YELLOW", camera_flop_down: "CAM DOWN", camera_flop_up: "CAM UP"
  };
  var EVCLASS = {
    overtake: "overtake", following: "battle", alongside: "battle",
    camera_blocked: "blocked", pre_race_camera_blocked: "blocked",
    camera_flop_down: "blocked", camera_flop_up: "blocked",
    flag_blue: "flag", yellow_flag: "yellow", pit_out: "pit",
    driver_switch: "pit", pit_stop_visibility: "pit"
  };
  function overtakeTag(e) {
    if (e.clip === "ovt_lap13") return "#30";
    if (e.clip === "ovt_lap25") return "DARK";
    if (e.clip === "ovt_lap32_lapped") return "LAPPED";
    if (e.clip === "ovt_lap33_kart1") return "#1";
    return "PASS";
  }

  function renderTimeline() {
    var wrap = $("#tltrack");
    var frag = document.createDocumentFragment();
    LAPS.forEach(function (l) {
      var cell = el("div", "tlcell");
      cell.setAttribute("role", "listitem");
      cell.tabIndex = 0;
      var t = l.official;
      var hgt = clamp((t - 34.5) / (40.5 - 34.5), 0.1, 1) * 30 + 5;
      var isSlow = t > 37.4;
      var blocked = !!l.audio_only;
      var behind = l.lap >= 38;                 /* closing on kart #1 (position log) */
      cell.classList.toggle("warn", !!isSlow);
      cell.classList.toggle("cam", blocked);
      cell.classList.toggle("behind", behind);
      cell.innerHTML = "<span class='n'>" + l.lap + "</span><span class='t'>" +
        t.toFixed(1) + "</span><span class='bar' style='height:" + hgt.toFixed(0) + "px'></span><span class='evs'></span>";

      var evs = cell.querySelector(".evs");
      D.events.forEach(function (e) {
        if (String(e.lap) !== String(l.lap)) return;
        if (e.type === "stint_end" || e.type === "position_estimate") return;
        var tagTxt = EVTXT[e.type] || e.type;
        if (e.type === "overtake") tagTxt = overtakeTag(e);
        var tag = el("span", "evtag " + (EVCLASS[e.type] || ""), tagTxt);
        tag.title = String(e.detail);
        tag.addEventListener("click", function (ev) {
          ev.stopPropagation();
          eventJump(e);
        });
        evs.appendChild(tag);
      });
      if (l.lap === 1) {
        var po = el("span", "evtag pit", "PIT OUT");
        po.title = "You joined the track at 1409_1 120.0 s; 34.45 s out-lap to your first S/F crossing";
        po.addEventListener("click", function (ev) {
          ev.stopPropagation();
          eventJump({ lap: "0", chapter: "1409_1", t: 120 });
        });
        evs.appendChild(po);
      }
      if (l.lap >= 43 && l.lap <= 44) {
        var bh = el("span", "evtag behind", "BEHIND #1");
        bh.title = "You're stalking the Santa-hat kart #1; the pass comes on your final lap";
        evs.appendChild(bh);
      }

      function activate() {
        loadLap(l.label);
        document.getElementById("hero").scrollIntoView({ block: "start" });
      }
      cell.addEventListener("click", activate);
      cell.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(); } });
      cell.dataset.key = String(l.lap);
      frag.appendChild(cell);
    });
    wrap.innerHTML = "";
    wrap.appendChild(frag);
    markTimeline(ST.lapIdx >= 0 ? String(ST.lap.lap) : "");
  }

  function markTimeline(key) {
    $all(".tlcell").forEach(function (c) { c.classList.toggle("is-active", c.dataset.key === String(key)); });
  }

  function renderEventList() {
    var box = $("#eventList");
    var frag = document.createDocumentFragment();
    D.events.forEach(function (e) {
      var n = parseInt(e.lap, 10);
      if (n === 0 && e.type !== "pit_out") return;
      if (e.type === "position_estimate") return;
      var row = el("div", "evrow");
      row.innerHTML = "<span class='lap'>" + (n === 0 ? "PRE" : "L" + n) + "</span><span class='ty'>" +
        (EVTXT[e.type] || e.type) + "</span><span class='de'>" + String(e.detail) +
        " <span style='color:#5c5a54'>· " + e.chapter + " " + Number(e.t).toFixed(1) + "s</span></span>";
      var b = el("button", "btn", e.clip ? "▶ Watch" : "▶ Jump");
      b.type = "button";
      b.addEventListener("click", function () { eventJump(e); });
      row.appendChild(b);
      frag.appendChild(row);
    });
    box.innerHTML = "";
    box.appendChild(frag);
  }

  function eventJump(e) {
    if (e.clip && CLIPMAP[e.clip]) { openClip(e.clip); return; }
    var ch = parseInt(String(e.chapter).replace("1409_", ""), 10);
    if (!isNaN(ch) && ch >= 1 && ch <= NCH) {
      seekGlobal((ch - 1) * CHLEN + Number(e.t), null);
    }
    document.getElementById("hero").scrollIntoView({ block: "start" });
  }

  function renderBlocks() {
    var box = $("#blockList");
    var frag = document.createDocumentFragment();
    var items = [
      { lap: "0", chapter: "1409_1", t: 0, title: "Pre-race", why: "Your camera pointed at your race suit in the pits — engine off, no track view. You drove the whole 44-lap stint: what looked like a driver switch at ch2 0:57 was you flipping the mount back up." },
      { lap: "2–11", chapter: "1409_1", t: 190, title: "Laps 2–11", why: "Your mount flops down at ch1 3:10 and rests on your neck until ch2 0:59. No pictures for 10 full laps — your lap times and corner zones come from the engine audio + head-turn sensor (low-confidence zone times)." },
      { lap: "33", chapter: "1409_3", t: 287, title: "Lap 33", why: "Brief camera slip (~15 s) onto your race suit; no track view." },
      { lap: "40–41", chapter: "1409_3", t: 516, title: "Laps 40–41", why: "Your mount flops down again at ch3 8:36 until ch4 1:08 — two audio-only laps on the run-in to the yellow flag." }
    ];
    items.forEach(function (it) {
      var row = el("div", "evrow");
      row.innerHTML = "<span class='lap'>" + it.lap + "</span><span class='ty'>CAM</span><span class='de'>" +
        "<b>" + it.title + "</b> — " + it.why + "</span>";
      var b = el("button", "btn", "▶ Jump");
      b.type = "button";
      b.addEventListener("click", function () { eventJump(it); });
      row.appendChild(b);
      frag.appendChild(row);
    });
    box.innerHTML = "";
    box.appendChild(frag);
  }

  function renderPositions() {
    var box = $("#posRow");
    var steps = [];
    var last = null;
    D.positions.forEach(function (p) {
      if (p.pos !== last) { steps.push({ lap: p.lap, pos: p.pos }); last = p.pos; }
    });
    var frag = document.createDocumentFragment();
    steps.forEach(function (s, i) {
      if (i) frag.appendChild(el("span", "arrow", "→"));
      var n = el("span", "step");
      if (s.pos === null) {
        n.innerHTML = "lap " + s.lap + " <b>P?</b>";
        n.title = "No video — your mount was down (audio-only); position not observable";
      } else {
        n.innerHTML = (s.lap === 1 ? "pit-out " : "lap " + s.lap + " ") + "<b>P" + s.pos + "</b>";
        n.title = "Estimated position; see position_log confidence";
        n.addEventListener("click", function () { var l = BY["E-" + Math.min(D.meta.laps, s.lap)]; if (l) loadLap(l.label); });
      }
      frag.appendChild(n);
    });
    var fin = el("span", "step");
    fin.innerHTML = "flag <b>~P" + (D.meta.position_finish_estimate || 4) + "</b>";
    fin.title = "Model estimate from a 7th-place rejoin; your P3 podium memory stands if the rejoin was actually 6th";
    frag.appendChild(el("span", "arrow", "→"));
    frag.appendChild(fin);
    box.innerHTML = "";
    box.appendChild(frag);
  }

  function renderMistakes() {
    var tb = $("#mistakeTable tbody");
    var rows = D.mistakes.slice().sort(function (a, b) { return b.loss - a.loss; }).slice(0, 8);
    var frag = document.createDocumentFragment();
    rows.forEach(function (m) {
      var tr = el("tr");
      tr.innerHTML = "<td class='l'>" + m.lap + "</td><td class='delta-pos'>+" + m.loss.toFixed(2) + "</td>" +
        "<td class='l' style='text-align:left'><span class='mini'>" + m.why + "</span></td>";
      tr.title = m.corner + " — " + m.why;
      tr.addEventListener("click", function () {
        var l = BY["E-" + m.lap];
        if (l) { loadLap(l.label); document.getElementById("hero").scrollIntoView({ block: "start" }); }
      });
      frag.appendChild(tr);
    });
    tb.innerHTML = "";
    tb.appendChild(frag);
  }

  /* ---------------------------------------------------------- coaching */
  function renderCoaching() {
    var C = D.coaching;
    var story = $("#raceStory");
    story.innerHTML = "";
    String(C.race_story || "").split(/\n\s*\n/).forEach(function (p) {
      story.appendChild(el("p", null, p.trim()));
    });

    var cards = $("#fixCards");
    var frag = document.createDocumentFragment();
    (C.top_fixes || []).forEach(function (f, i) {
      var a = el("article", "fix");
      var num = el("div", "num", "0" + (f.rank || (i + 1)));
      var h = el("h3", null, f.title);
      var big = el("div", "big", f.time_value || "");
      var p = el("p", null, f.body);
      a.appendChild(num); a.appendChild(h); a.appendChild(big); a.appendChild(p);
      frag.appendChild(a);
    });
    cards.innerHTML = "";
    cards.appendChild(frag);

    var nice = $("#niceBits");
    nice.innerHTML = "";
    (C.nice_bits || []).forEach(function (t) { nice.appendChild(el("li", null, t)); });

    $("#sprintCompare").textContent = C.sprint_comparison || "";
    $("#cmpFig").src = ASSET_BASE + "figs/compare_sprint.png";

    var coachCaveats = $("#coachCaveats");
    coachCaveats.innerHTML = "";
    (C.honest_caveats || []).forEach(function (t) {
      coachCaveats.appendChild(el("li", null, t));
    });
  }

  /* full clip index — every clip opens in the modal */
  function renderClipIndex() {
    var tb = $("#clipIndex tbody");
    if (!tb) return;
    var frag = document.createDocumentFragment();
    D.clips.forEach(function (c) {
      var tr = el("tr");
      tr.innerHTML = "<td class='l'><b>" + c.label + "</b></td>" +
        "<td>" + c.chapter + " · " + Number(c.start).toFixed(1) + " s</td>" +
        "<td>" + Number(c.dur).toFixed(0) + " s</td>" +
        "<td class='l'><span class='mini note'>" + c.note + "</span></td>";
      var td = el("td");
      var b = el("button", "btn", "Watch");
      b.type = "button";
      b.dataset.clip = c.clip_id;
      td.appendChild(b);
      tr.appendChild(td);
      frag.appendChild(tr);
    });
    tb.innerHTML = "";
    tb.appendChild(frag);
  }

  /* ---------------------------------------------------------- fatigue chart */
  function drawFatigue() {
    var cv = $("#fatigueChart");
    if (!cv) return;
    var g = fit(cv), ctx = g.ctx, w = g.w, h = g.h;
    var pad = { l: 44, r: 14, t: 14, b: 26 };
    var ymin = 34.2, ymax = 40.8;
    var LAST = D.meta.laps;
    var XR = function (n) { return pad.l + (n - 1) / (LAST - 1) * (w - pad.l - pad.r); };
    var Y = function (t) { return pad.t + (ymax - t) / (ymax - ymin) * (h - pad.t - pad.b); };

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#0c0c0d"; ctx.fillRect(0, 0, w, h);

    /* camera-block bands */
    ctx.fillStyle = "rgba(255,176,0,.05)";
    D.camBlocks.forEach(function (b) {
      ctx.fillRect(XR(b.from), pad.t, XR(b.to + 1) - XR(b.from), h - pad.t - pad.b);
    });

    ctx.font = "9px ui-monospace, Consolas, monospace";
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    [35, 36, 37, 38, 39, 40].forEach(function (t) {
      ctx.strokeStyle = "rgba(255,255,255,.055)";
      ctx.beginPath(); ctx.moveTo(pad.l, Y(t) + .5); ctx.lineTo(w - pad.r, Y(t) + .5); ctx.stroke();
      ctx.fillStyle = "#7a776f"; ctx.fillText(String(t), pad.l - 6, Y(t));
    });
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    [1, 5, 10, 15, 20, 25, 30, 35, 40, 44].forEach(function (n) {
      if (n > LAST) return;
      ctx.fillStyle = "#5c5a54"; ctx.fillText("L" + n, XR(n), h - 15);
    });
    ctx.fillStyle = "#8a877e";
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("LAP TIME (s)", 5, 3);
    ctx.fillStyle = "#7a6a3a";
    ctx.textAlign = "right";
    ctx.fillText("mount down", w - 8, 3);

    /* trend line */
    var tr = D.consistency.trend;
    var midT = D.consistency.median;
    var slope = tr.slope_s_per_lap;
    ctx.strokeStyle = "rgba(233,230,222,.55)";
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(XR(1), Y(midT + slope * (1 - (LAST + 1) / 2)));
    ctx.lineTo(XR(LAST), Y(midT + slope * (LAST - (LAST + 1) / 2)));
    ctx.stroke();
    ctx.setLineDash([]);

    /* lap dots */
    LAPS.forEach(function (l) {
      var x = XR(l.lap), y = Y(l.official);
      var c = l.lap === BEST_LAP ? "#ffb000" : (l.official > 37.4 ? "#d0604a" : (l.official <= BEST_T + 0.35 ? "#58b878" : "#b9b4a9"));
      ctx.fillStyle = c;
      ctx.beginPath(); ctx.arc(x, y, l.lap === BEST_LAP ? 4 : 2.8, 0, 6.2832); ctx.fill();
      if (l.lap === BEST_LAP) {
        ctx.strokeStyle = "#fff"; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = "#ffd98a";
        ctx.font = "600 9px ui-monospace, Consolas, monospace";
        ctx.textAlign = "center"; ctx.textBaseline = "bottom";
        ctx.fillText("best " + BEST_T.toFixed(2), x, y - 6);
      }
    });

    /* tiles */
    var tiles = [
      [BEST_T.toFixed(2), "best lap (" + BEST_LAP + ")", "accent"],
      [D.consistency.median.toFixed(2), "median", ""],
      [D.consistency.trend.first10_mean.toFixed(2), "first 10 clean", ""],
      [D.consistency.trend.last10_mean.toFixed(2), "last 10", "good"],
      [(D.consistency.trend.slope_s_per_lap < 0 ? "−" : "+") + Math.abs(D.consistency.trend.slope_s_per_lap).toFixed(3), "s per lap trend", "accent"],
      [D.consistency.sd.toFixed(2), "sd (s)", ""]
    ];
    var box = $("#fatigueTiles");
    var frag = document.createDocumentFragment();
    tiles.forEach(function (t) {
      var d = el("div", "tile " + t[2]);
      d.innerHTML = "<div class='v'>" + t[0] + "</div><div class='k'>" + t[1] + "</div>";
      frag.appendChild(d);
    });
    box.innerHTML = "";
    box.appendChild(frag);
  }

  /* ---------------------------------------------------------- readout */
  function updateReadout() {
    var rd = $("#readout");
    if (ST.lapIdx < 0) {
      var pre = curG() < JOIN_G;
      rd.innerHTML = "<span class='rd'><span>camera</span><b>1409_" + chOf(active()) + "</b></span>" +
        "<span class='rd'><span>status</span><b>" + (pre ? "pre-race · no track view" : "out-lap · 34.45 s to the line") + "</b></span>";
      return;
    }
    var lap = ST.lap;
    var i = clamp(Math.round(ST.d), 0, lap.d.length - 1);
    var c = cornerAt(lap.d[i]);
    function item(k, v, cls) {
      return "<span class='rd'><span>" + k + "</span><b" + (cls ? " class='" + cls + "'" : "") + ">" + v + "</b></span>";
    }
    rd.innerHTML =
      item("dist", lap.d[i].toFixed(0) + " m") +
      item("speed", lap.v[i].toFixed(0) + " km/h") +
      item("yaw", lap.yaw_s[i].toFixed(0) + "°/s") +
      item("brake", lap.brake[i].toFixed(2) + " g") +
      item("delta", fmtDelta(lap.delta[i]) + " s", lap.delta[i] > 0 ? "delta-pos" : "delta-neg") +
      item("zone", c ? c.id + " " + c.direction : "—");
  }

  /* ---------------------------------------------------------- clips */
  function openClip(id) {
    var c = CLIPMAP[id];
    if (!c) return;
    ST.resumeAfterClip = !active().paused;
    active().pause();
    $("#modalTitle").textContent = c.label;
    $("#modalSub").textContent = c.chapter + " · start " + Number(c.start).toFixed(1) + " s · " +
      Number(c.dur).toFixed(0) + "s · " + c.note;
    clipVid.src = CLIP_SRC(c.clip_file);
    modal.hidden = false;
    $("#modalClose").focus();
    var p = clipVid.play();
    if (p && p.catch) p.catch(function () {});
  }
  function openCeremony() {
    ST.resumeAfterClip = !active().paused;
    active().pause();
    $("#modalTitle").textContent = "Post-race ceremony — 1412_1";
    $("#modalSub").textContent = "optional footer footage · not part of your stint";
    clipVid.src = CEREMONY_SRC;
    modal.hidden = false;
    $("#modalClose").focus();
    var p = clipVid.play();
    if (p && p.catch) p.catch(function () {});
  }
  function closeClip() {
    clipVid.pause();
    clipVid.removeAttribute("src");
    clipVid.load();
    modal.hidden = true;
    if (ST.resumeAfterClip) { ST.resumeAfterClip = false; setPlaying(true); }
  }
  $("#modalClose").addEventListener("click", closeClip);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeClip(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeClip();
  });

  /* ---------------------------------------------------------- wiring */
  function wire() {
    vids.forEach(bindVideo);

    $("#btnPlay").addEventListener("click", togglePlay);
    $("#btnLoop").addEventListener("click", function () {
      ST.loopLap = !ST.loopLap;
      this.setAttribute("aria-pressed", ST.loopLap ? "true" : "false");
      this.title = ST.loopLap ? "Looping the current lap — click to play through the whole stint" : "Repeat the current lap instead of playing through";
    });
    $("#btnMute").addEventListener("click", function () {
      ST.muted = !ST.muted;
      active().muted = ST.muted;
      this.setAttribute("aria-pressed", ST.muted ? "true" : "false");
      this.classList.toggle("is-off", ST.muted);
      this.setAttribute("aria-label", ST.muted ? "Unmute engine audio" : "Mute engine audio");
    });

    var scrub = $("#scrub");
    scrub.max = String(END_G);
    scrub.addEventListener("pointerdown", function () { ST.scrubbing = true; });
    scrub.addEventListener("pointerup", function () { ST.scrubbing = false; paintScrub(curG()); });
    scrub.addEventListener("input", function () {
      if (ST._rafSeek) return;
      ST._rafSeek = true;
      var val = Number(scrub.value);
      requestAnimationFrame(function () { ST._rafSeek = false; seekGlobal(val, null); });
    });
    scrub.addEventListener("change", function () { ST.scrubbing = false; seekGlobal(Number(scrub.value), null); });

    $all(".tgl[data-metric]").forEach(function (b) {
      b.addEventListener("click", function () {
        ST.metric = b.dataset.metric;
        $all(".tgl[data-metric]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        renderHeat();
      });
    });
    $all(".jump[data-corner]").forEach(function (b) {
      b.addEventListener("click", function () { jumpToCorner(b.dataset.corner); });
    });
    $("#btnLapStart").addEventListener("click", function () { seekToDistance(0); });

    document.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-clip]") : null;
      if (t) { openClip(t.dataset.clip); return; }
      var s = e.target.closest ? e.target.closest("[data-seek-lap]") : null;
      if (s) {
        loadLap("E-" + s.dataset.seekLap);
        showTab("race");
        document.getElementById("hero").scrollIntoView({ block: "start" });
      }
    });
    $("#ceremonyBtn").addEventListener("click", openCeremony);

    document.addEventListener("keydown", function (e) {
      if (e.key === " " && (e.target === document.body || e.target === active())) {
        e.preventDefault();
        togglePlay();
      }
    });

    CHARTS.forEach(function (cfg) {
      var cv = document.getElementById(cfg.id);
      var dragging = false;
      function fracOf(ev) {
        var r = cv.getBoundingClientRect();
        var padL = 42, padR = 9;
        return (clamp(ev.clientX - r.left, padL, r.width - padR) - padL) / (r.width - padL - padR);
      }
      function seekAtFraction(frac) { seekToDistance(clamp(frac, 0, 1) * LEN); }
      cv.addEventListener("pointerdown", function (ev) {
        dragging = true;
        if (cv.setPointerCapture) { try { cv.setPointerCapture(ev.pointerId); } catch (e) {} }
        seekAtFraction(fracOf(ev));
        ev.preventDefault();
      });
      cv.addEventListener("pointermove", function (ev) {
        if (!dragging || ST._rafSeek) return;
        ST._rafSeek = true;
        var frac = fracOf(ev);
        requestAnimationFrame(function () { ST._rafSeek = false; seekAtFraction(frac); });
      });
      function stop(ev) { dragging = false; if (cv.releasePointerCapture && ev.pointerId != null) { try { cv.releasePointerCapture(ev.pointerId); } catch (e) {} } }
      cv.addEventListener("pointerup", stop);
      cv.addEventListener("pointercancel", stop);
      cv.addEventListener("keydown", function (ev) {
        if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") {
          ev.preventDefault();
          seekToDistance(clamp(ST.d + (ev.key === "ArrowRight" ? 5 : -5), 0, LEN));
        }
      });
    });

    var map = $("#map");
    map.addEventListener("pointerdown", function (ev) {
      var r = map.getBoundingClientRect();
      var mx = ev.clientX - r.left, my = ev.clientY - r.top;
      mapFit(r.width, r.height);
      var best = 1e9, bi = 0;
      for (var i = 0; i < D.track.x.length; i++) {
        var p = project(D.track.x[i], D.track.y[i]);
        var dx = p[0] - mx, dy = p[1] - my;
        var dd = dx * dx + dy * dy;
        if (dd < best) { best = dd; bi = i; }
      }
      seekToDistance(D.track.d[bi]);
    });

    window.addEventListener("resize", function () {
      clearTimeout(ST._rz);
      ST._rz = setTimeout(function () {
        drawCharts(); drawMap(); drawDive(); drawFatigue();
      }, 140);
    });

    var lastTs = 0;
    function tick(ts) {
      if (!active().paused && ts - lastTs > 32) {
        lastTs = ts;
        onVideoTime(false);
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------------------------------------------------------- tabs */
  var TABS = ["race", "debrief", "data", "reports"];
  function redrawAll() { drawCharts(); drawMap(); drawDive(); drawFatigue(); }
  function showTab(name) {
    if (TABS.indexOf(name) < 0) name = "race";
    TABS.forEach(function (t) {
      var panel = document.getElementById("tab-" + t);
      var btn = document.getElementById("tabbtn-" + t);
      var on = t === name;
      panel.hidden = !on;
      btn.setAttribute("aria-selected", on ? "true" : "false");
      btn.tabIndex = on ? 0 : -1;
    });
    /* the reports are long: render them once, only when the tab first opens */
    if (name === "reports" && window.__reports) window.__reports.mount();
    try { history.replaceState(null, "", "#" + name); } catch (e) {}
    /* canvases in a just-shown panel need a layout pass before drawing */
    setTimeout(redrawAll, 40);
  }
  function wireTabs() {
    TABS.forEach(function (t) {
      document.getElementById("tabbtn-" + t).addEventListener("click", function () { showTab(t); });
    });
    var bar = $(".tabbar");
    bar.addEventListener("keydown", function (e) {
      var i = TABS.indexOf(document.activeElement.id.replace("tabbtn-", ""));
      if (i < 0) return;
      var nx = null;
      if (e.key === "ArrowRight") nx = (i + 1) % TABS.length;
      else if (e.key === "ArrowLeft") nx = (i + TABS.length - 1) % TABS.length;
      else if (e.key === "Home") nx = 0;
      else if (e.key === "End") nx = TABS.length - 1;
      if (nx == null) return;
      e.preventDefault();
      showTab(TABS[nx]);
      document.getElementById("tabbtn-" + TABS[nx]).focus();
    });
  }

  /* ---------------------------------------------------------- init */
  function init() {
    renderLapstrip();
    renderCornerFacts();
    renderConsistency();
    renderHeat();
    renderTimeline();
    renderEventList();
    renderBlocks();
    renderPositions();
    renderMistakes();
    renderCoaching();
    renderClipIndex();
    drawDive();
    drawFatigue();
    wire();
    wireTabs();
    buildScrubTicks();
    var h = String(location.hash || "").replace("#", "");
    showTab(TABS.indexOf(h) >= 0 ? h : "race");
    /* open at the track join, paused, ready to play through all 44 laps */
    active().dataset.ch = "1";
    active().muted = ST.muted;
    standby().muted = true;
    seekGlobal(JOIN_G, false);
    preloadNext();
    updatePlayBtn();
    setTimeout(redrawAll, 60);
  }

  /* small debug/test hook (harmless in production) */
  window.__debrief = {
    ST: ST, seek: seekGlobal, g: curG, active: active, standby: standby,
    swap: doSwap, lapIdxAt: lapIdxAt, setPlaying: setPlaying,
    END_G: END_G, JOIN_G: JOIN_G, CHLEN: CHLEN
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
