// Local music, countdown, scroll reveal, petals and confetti
(() => {
  const $ = (id) => document.getElementById(id);
  const song = $("song"), vinyl = $("vinylDisc"), btn = $("spinToggleBtn"), card = $("vinylPlayerCard");
  song.volume = 0.6;
  const seek = $("vpSeek"), curEl = $("vpCurrentTime"), durEl = $("vpDuration");
  const restartBtn = $("vpRestartBtn"), muteBtn = $("vpMuteBtn");
  const fmt = (s) => {
    if (!isFinite(s) || s < 0) return "0:00";
    const m = Math.floor(s / 60), sec = Math.floor(s % 60);
    return `${m}:${sec < 10 ? "0" : ""}${sec}`;
  };
  const PLAY_SVG = `<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`;
  const PAUSE_SVG = `<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;
  const VOL_SVG = `<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>`;
  const MUTE_SVG = `<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z"/></svg>`;

  const syncArt = () => {
    const art = $("amAlbumArt"), heroImg = $("img-hero-1");
    if (art && heroImg && heroImg.src) art.src = heroImg.src;
  };
  setTimeout(syncArt, 50);

  const toggle = () => (song.paused ? song.play().catch(() => {}) : song.pause());
  const sync = () => {
    const playing = !song.paused;
    if (vinyl) vinyl.classList.toggle("is-spinning", playing);
    if (card) card.classList.toggle("is-playing", playing);
    btn.innerHTML = playing ? PAUSE_SVG : PLAY_SVG;
  };
  const syncTime = () => {
    if (curEl) curEl.textContent = fmt(song.currentTime);
    if (durEl) durEl.textContent = fmt(song.duration);
    if (seek && song.duration) {
      const pct = (song.currentTime / song.duration) * 100;
      seek.value = String(pct);
      seek.style.background = `linear-gradient(to right, #fff ${pct}%, rgba(255,255,255,0.22) ${pct}%)`;
    }
  };
  const TARGET_VOL = 0.6;
  let fadeRaf = null;
  const fadeIn = () => {
    if (fadeRaf) cancelAnimationFrame(fadeRaf);
    const start = performance.now();
    const dur = 1800;
    song.volume = 0.05;
    const step = (now) => {
      if (song.paused) {
        song.volume = TARGET_VOL;
        return;
      }
      const p = Math.min(1, (now - start) / dur);
      song.volume = 0.05 + (TARGET_VOL - 0.05) * p;
      if (p < 1) fadeRaf = requestAnimationFrame(step);
    };
    fadeRaf = requestAnimationFrame(step);
  };
  song.addEventListener("playing", fadeIn);
  song.addEventListener("play", sync);
  song.addEventListener("pause", sync);
  song.addEventListener("timeupdate", syncTime);
  song.addEventListener("loadedmetadata", syncTime);
  if (seek) seek.addEventListener("input", () => {
    if (song.duration) song.currentTime = (Number(seek.value) / 100) * song.duration;
  });
  if (restartBtn) restartBtn.addEventListener("click", () => {
    song.currentTime = 0;
    song.play().catch(() => {});
  });
  if (muteBtn) muteBtn.addEventListener("click", () => {
    song.muted = !song.muted;
    muteBtn.innerHTML = song.muted ? MUTE_SVG : VOL_SVG;
  });
  btn.addEventListener("click", toggle);
  if (vinyl) vinyl.addEventListener("click", toggle);

  // The chosen song is kept in this browser (IndexedDB)
  const store = (mode, run) => {
    try {
      const open = indexedDB.open("wrapup2026", 1);
      open.onupgradeneeded = () => open.result.createObjectStore("s");
      open.onsuccess = () => run(open.result.transaction("s", mode).objectStore("s"));
    } catch {}
  };
  if ($("img-hero-1")) {
    new MutationObserver(syncArt).observe($("img-hero-1"), { attributes: true, attributeFilter: ["src"] });
  }
  const use = (file) => {
    song.src = URL.createObjectURL(file);
    $("songName").textContent = file.name.replace(/\.[^.]+$/, "");
    if ($("songArtist")) $("songArtist").textContent = "Custom Soundtrack";
  };
  store("readonly", (s) => (s.get("song").onsuccess = (e) => e.target.result && use(e.target.result)));
  $("songFile").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    use(file);
    song.play().catch(() => {});
    store("readwrite", (s) => s.put(file, "song"));
  });
  if ($("resetBtn")) {
    $("resetBtn").addEventListener("click", () => {
      store("readwrite", (s) => (s.delete("song").onsuccess = () => location.reload()));
    });
  }

  const tick = () => {
    const t = Math.floor((new Date(2027, 0, 1) - new Date()) / 1000);
    $("countdown").textContent = t > 0
      ? `2027 in ${Math.floor(t / 86400)}d ${Math.floor(t / 3600) % 24}h ${Math.floor(t / 60) % 60}m ${t % 60}s`
      : "Happy 2027! 🎉";
  };
  tick();
  setInterval(tick, 1000);

  const seen = new IntersectionObserver(
    (list) => list.forEach((e) => e.isIntersecting && e.target.classList.add("seen")),
    { threshold: 0.12 }
  );
  const observeRows = () => document.querySelectorAll(".month-row").forEach((row) => seen.observe(row));
  observeRows();

  const canvas = $("fx"), g = canvas.getContext("2d"), bits = [];
  const size = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
  size();
  addEventListener("resize", size);

  // Slow, gentle winter snow rain + 3 gentle heart waves (GPU-friendly)
  const flakes = Array.from({ length: 42 }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: 1.5 + Math.random() * 2.5,
    vy: 0.35 + Math.random() * 0.55,
    vx: (Math.random() - 0.5) * 0.3,
    a: 0.45 + Math.random() * 0.45
  }));

  // Pre-render heart emojis to tiny offscreen canvases for lag-free drawing
  const heartSprites = ["❤️", "💜", "💗"].map((emoji) => {
    const c = document.createElement("canvas");
    c.width = 28;
    c.height = 28;
    const cg = c.getContext("2d");
    cg.font = "20px serif";
    cg.textAlign = "center";
    cg.textBaseline = "middle";
    cg.fillText(emoji, 14, 15);
    return c;
  });

  const hearts = [];
  const dropHeartWave = (count = 18) => {
    for (let i = 0; i < count; i++) {
      hearts.push({
        x: Math.random() * innerWidth,
        y: -24 - Math.random() * 140,
        vy: 0.7 + Math.random() * 0.7,
        vx: (Math.random() - 0.5) * 0.4,
        sprite: heartSprites[i % heartSprites.length],
        size: 18 + Math.random() * 8
      });
    }
  };
  const triggerThreeHeartWaves = () => {
    dropHeartWave(18);
    setTimeout(() => dropHeartWave(16), 4000);
    setTimeout(() => dropHeartWave(18), 8000);
  };
  triggerThreeHeartWaves();

  $("openSurpriseBtn").addEventListener("click", () => {
    if (!song.currentSrc.includes("demo-tune") && song.readyState >= 1) {
      if (song.currentTime < 40 || song.currentTime >= 120) song.currentTime = 40;
    }
    song.play().catch(() => {});
    document.querySelectorAll(".month-row").forEach((r) => r.classList.remove("seen"));
    observeRows();
    triggerThreeHeartWaves();
  });

  (function draw() {
    if (!document.hidden) {
      g.clearRect(0, 0, canvas.width, canvas.height);
      for (const f of flakes) {
        f.x += f.vx;
        f.y += f.vy;
        if (f.y > canvas.height + 8) {
          f.y = -8;
          f.x = Math.random() * canvas.width;
        }
        if (f.x < -8) f.x = canvas.width + 8;
        if (f.x > canvas.width + 8) f.x = -8;
        g.beginPath();
        g.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        g.fillStyle = `rgba(247, 236, 255, ${f.a})`;
        g.fill();
      }
      for (let i = hearts.length - 1; i >= 0; i--) {
        const h = hearts[i];
        h.x += h.vx;
        h.y += h.vy;
        g.drawImage(h.sprite, h.x, h.y, h.size, h.size);
        if (h.y > canvas.height + 30) hearts.splice(i, 1);
      }
    }
    requestAnimationFrame(draw);
  })();
})();

// Song plays 0:40 to 2:00, pauses 0.2s, then loops 0:40 to 2:00 at 60% volume
(() => {
  const START = 40;
  const END = 120;
  const PAUSE_MS = 200;
  const song = document.getElementById("song");
  let loopTimer = null;
  let isLoopPausing = false;

  song.volume = 0.6;
  const cue = () => {
    if (!song.currentSrc.includes("demo-tune") && song.duration > START) {
      if (song.currentTime < START || song.currentTime >= END) {
        song.currentTime = START;
      }
    }
  };
  song.addEventListener("loadedmetadata", cue);
  song.addEventListener("canplay", cue);
  song.addEventListener("playing", cue);
  song.addEventListener("play", () => {
    if (loopTimer) { clearTimeout(loopTimer); loopTimer = null; }
    isLoopPausing = false;
    cue();
  });
  if (song.readyState) cue();

  const triggerLoop = () => {
    if (isLoopPausing) return;
    isLoopPausing = true;
    song.pause();
    loopTimer = setTimeout(() => {
      loopTimer = null;
      isLoopPausing = false;
      song.currentTime = START;
      song.play().catch(() => {});
    }, PAUSE_MS);
  };

  song.addEventListener("timeupdate", () => {
    if (!song.currentSrc.includes("demo-tune") && !song.paused && song.currentTime >= END) {
      triggerLoop();
    }
  });
  song.addEventListener("ended", triggerLoop);
})();
