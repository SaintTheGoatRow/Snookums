/* =====================================================================
   SITE_CONFIG — EASY EDIT ZONE!
   To deploy with real photos & music (e.g., on GitHub Pages or Vercel):
   1. Put her photos in a folder like  photos/1.jpg, photos/2.jpg
   2. Put your song file next to index.html as  song.mp3
   3. Update the entries below and commit/upload!
===================================================================== */
const SITE_CONFIG = {
  coverName: "For My Love",
  salutation: "My Dearest Love,",
  signature: "Dinda",
  heroSubtitle:
    "Before the clock crosses into 2027, I wanted to slow time down for a moment and put into words how deeply loved and appreciated you are.",

  letterTop: [
    "Another whole year is slipping softly into the past, and if I could choose just one thing to carry out of 2026 and straight into every tomorrow waiting for us, it would still be you. You have a quiet magic about the way you turn ordinary days into my favorite memories and make heavy weeks feel lighter just by being near.",
    "I hope you pause tonight and truly see yourself the way I see you, gentle, radiant, smart, caring, and endlessly worth celebrating. Watching you grow, laugh, chase your dreams, and keep a warm heart through everything this year brought has been one of the greatest privileges of my life."
  ],

  secretNote:
    "If I ever forget to say it loudly enough on busy days: I am so proud of you. Not just for the big wins, but for every quiet morning you kept going, every laugh you shared with me, and the soft way you love. You are my favorite place to return to.",

  letterBottom: [
    "Looking at those photos makes my heart full in a way words can barely hold. Every smile, every shared joke, every late-night conversation, and every small moment where you reached for my hand reminded me how lucky I am to walk beside you.",
    "As 2027 arrives tonight, here is my promise to you: I will keep showing up for you, celebrating you, listening to you, and loving you with intention and tenderness. Happy New Year’s Eve, my love. Thank you for being the loveliest part of my 2026."
  ],

  /* Replace src with paths like "photos/1.jpg" once you add real photos */
  photos: [
    { src: "Gallery/pretty.jpg", caption: "My favorite Person", theme: 0 },
    { src: "Gallery/smile.jpg", caption: "Your favorite smile", theme: 1 },
    { src: "Gallery/SunKissed.jpg", caption: "I'd Never need anybody else", theme: 2 },
    { src: "Gallery/More_memories_1920x1080.jpg", caption: "Here’s to many more memories", theme: 2 }
  ],

  /* Set to "song.mp3" when you place an MP3 file in the same folder */
  customAudioUrl: "Our.mp3",
  customAudioTitle: "Our Song",

  blooms: [
    {
      name: "Peony",
      trait: "Your Warmth",
      reason:
        "The way you make everyone around you feel safe, heard, and genuinely cared for, every single day."
    },
    {
      name: "Garden Rose",
      trait: "Your Heart",
      reason:
        "Soft when the world needs kindness, steady when life gets loud. I admire how deeply and faithfully you love."
    },
    {
      name: "Camellia",
      trait: "Your Grace",
      reason:
        "Even on the toughest days, you carry yourself with quiet strength, patience, and beauty that never feels forced."
    },
    {
      name: "Daisy",
      trait: "Your Laughter",
      reason:
        "One laugh from you can reset my whole mood. It is easily my favourite sound of the year."
    },
    {
      name: "Tulip",
      trait: "Your Ambition",
      reason:
        "I love watching you dream boldly and work toward what matters to you. Cheering for you is my favorite job."
    },
    {
      name: "Lavender",
      trait: "Your Peace",
      reason:
        "With you, silence is never empty—it feels calm, warm, and like home."
    }
  ],

  timeline: [
    {
      season: "Early 2026",
      title: "Starting the Year Side by Side",
      text: "Stepping into fresh plans and busy seasons, knowing my favorite person was right there cheering me on."
    },
    {
      season: "Mid-Year",
      title: "Sweetest Everyday Moments",
      text: "Shared meals, little surprises, jokes nobody else would understand, and turning plain days into amazing memories."
    },
    {
      season: "Growing Stronger",
      title: "Showing Up for Each Other",
      text: "Learning, forgiving, celebrating the wins, and holding steady together whenever the road felt steep."
    },
    {
      season: "December 31, 2026",
      title: "Closing the Year With Gratitude",
      text: "Right here, right now—still amazed by you, still deeply in love with you, and excited for 2027."
    }
  ],

  wishes: [
    "May 2027 wrap you in soft mornings, answered prayers, and endless reasons to smile.",
    "To more laughter, bigger dreams, calmer nights, and every adventure waiting for us.",
    "No matter where 2027 takes us, my favorite view will always be you."
  ]
};

/* =====================================================================
   STATE & HELPERS
===================================================================== */
const STORAGE_KEY = "nye_2026_love_letter_state_v1";

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function createPlaceholderArt(index, caption) {
  const palettes = [
    ["#fcecef", "#f6d7df", "#c76f83", "#6b846d"],
    ["#fbf2e6", "#f2dcc0", "#b89152", "#8c374c"],
    ["#ebf2eb", "#d4e3d4", "#5f7a63", "#c76f83"],
    ["#f6edf4", "#e7d2e4", "#9e6282", "#b89152"]
  ];
  const [bg1, bg2, accent, leaf] = palettes[index % palettes.length];
  const safeCap = escapeHtml(caption || "Replace with your favorite photo");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="640" height="480" fill="url(#g)"/>
      <rect x="24" y="24" width="592" height="432" rx="12" fill="none" stroke="${accent}" stroke-opacity="0.32" stroke-width="1.5" stroke-dasharray="6 5"/>
      <g transform="translate(320,205)">
        <path d="M-95,38 Q0,74 95,38" stroke="${leaf}" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0.72"/>
        <path d="M-56,42 C-74,16 -52,-4 -36,16 C-34,30 -44,40 -56,42 Z" fill="${leaf}" opacity="0.58"/>
        <path d="M56,42 C74,16 52,-4 36,16 C34,30 44,40 56,42 Z" fill="${leaf}" opacity="0.58"/>
        <circle cx="-26" cy="-4" r="28" fill="${accent}" opacity="0.28"/>
        <circle cx="26" cy="-4" r="28" fill="${accent}" opacity="0.28"/>
        <circle cx="0" cy="-24" r="28" fill="#fffdf9" opacity="0.88"/>
        <circle cx="-16" cy="14" r="24" fill="#fffdf9" opacity="0.82"/>
        <circle cx="16" cy="14" r="24" fill="#fffdf9" opacity="0.82"/>
        <circle cx="0" cy="-2" r="22" fill="${accent}" opacity="0.78"/>
        <circle cx="0" cy="-2" r="6" fill="#f3d88e"/>
      </g>
      <text x="320" y="330" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="24" fill="#441d28">${safeCap}</text>
      <text x="320" y="364" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" letter-spacing="2" fill="#6f5159">TAP PENCIL BUTTON TO ADD HER PHOTO</text>
    </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function cloneDefaultState() {
  return JSON.parse(JSON.stringify(SITE_CONFIG));
}

function loadState() {
  const base = cloneDefaultState();
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...base, ...parsed };
    }
  } catch (e) {}
  return base;
}

let state = loadState();
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // Large uploaded photos may exceed localStorage quota; keep active in memory for preview
  }
}

/* =====================================================================
   RENDER CONTENT
===================================================================== */
function renderParagraphs(el, list) {
  el.innerHTML = (list || [])
    .filter((p) => String(p).trim().length > 0)
    .map((p) => `<p>${escapeHtml(p).replace(/\n/g, "<br>")}</p>`)
    .join("");
}

function renderText() {
  document.getElementById("coverCardName").textContent = state.coverName || "For My Love";
  document.getElementById("letterSalutation").textContent = state.salutation || "My Dearest Love,";
  document.getElementById("letterSignature").textContent = state.signature || "Dinda";
  document.getElementById("heroSubtitle").textContent = state.heroSubtitle;
  document.getElementById("secretNoteText").innerHTML = escapeHtml(state.secretNote).replace(/\n/g, "<br>");
  renderParagraphs(document.getElementById("letterBodyTop"), state.letterTop);
  renderParagraphs(document.getElementById("letterBodyBottom"), state.letterBottom);
}

function renderTimeline() {
  const list = document.getElementById("timelineList");
  list.innerHTML = state.timeline
    .map(
      (item) => `
      <div class="t-item">
        <span class="t-dot" aria-hidden="true"></span>
        <div class="t-card">
          <span class="t-season">${escapeHtml(item.season)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.text)}</p>
        </div>
      </div>`
    )
    .join("");
}

/* =====================================================================
   SLIDESHOW INSIDE THE LETTER
===================================================================== */
let currentSlide = 0;
let autoplayTimer = null;
let autoplayOn = true;

function getSlideSrc(photo, idx) {
  return photo.src ? photo.src : createPlaceholderArt(photo.theme ?? idx, photo.caption);
}

function renderSlideshow() {
  const track = document.getElementById("slidesTrack");
  const dots = document.getElementById("slideDots");
  if (!state.photos.length) {
    state.photos = cloneDefaultState().photos;
  }
  if (currentSlide >= state.photos.length) currentSlide = 0;

  track.innerHTML = state.photos
    .map(
      (p, i) => `
      <div class="slide-item ${i === currentSlide ? "active" : ""}" data-idx="${i}">
        <img src="${escapeHtml(getSlideSrc(p, i))}" alt="${escapeHtml(p.caption || "Photo")}" loading="lazy" />
      </div>`
    )
    .join("");

  dots.innerHTML = state.photos
    .map(
      (_, i) =>
        `<button type="button" class="slide-dot ${i === currentSlide ? "active" : ""}" aria-label="Slide ${i + 1}" data-dot="${i}"></button>`
    )
    .join("");

  dots.querySelectorAll(".slide-dot").forEach((btn) => {
    btn.addEventListener("click", () => goToSlide(Number(btn.dataset.dot)));
  });

  updateSlideMeta();
  renderThumbnails();
}

function updateSlideMeta() {
  const active = state.photos[currentSlide];
  document.getElementById("slideCounter").textContent = `${currentSlide + 1} / ${state.photos.length}`;
  document.getElementById("slideCaption").textContent = active ? active.caption : "";
  document.querySelectorAll(".slide-item").forEach((el, idx) => {
    el.classList.toggle("active", idx === currentSlide);
  });
  document.querySelectorAll(".slide-dot").forEach((el, idx) => {
    el.classList.toggle("active", idx === currentSlide);
  });
}

function goToSlide(index) {
  currentSlide = (index + state.photos.length) % state.photos.length;
  updateSlideMeta();
  restartAutoplay();
}

function restartAutoplay() {
  clearInterval(autoplayTimer);
  if (autoplayOn && state.photos.length > 1) {
    autoplayTimer = setInterval(() => {
      currentSlide = (currentSlide + 1) % state.photos.length;
      updateSlideMeta();
    }, 4500);
  }
}

document.getElementById("prevSlide").addEventListener("click", (e) => {
  e.stopPropagation();
  goToSlide(currentSlide - 1);
});

document.getElementById("nextSlide").addEventListener("click", (e) => {
  e.stopPropagation();
  goToSlide(currentSlide + 1);
});

document.getElementById("autoplayBtn").addEventListener("click", (e) => {
  autoplayOn = !autoplayOn;
  e.target.textContent = autoplayOn ? "Pause" : "Auto";
  restartAutoplay();
});

// Touch swipe support inside the letter slideshow
const slideViewport = document.getElementById("slideViewport");
let touchStartX = 0;

slideViewport.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.changedTouches[0].screenX;
  },
  { passive: true }
);

slideViewport.addEventListener(
  "touchend",
  (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 40) {
      goToSlide(dx < 0 ? currentSlide + 1 : currentSlide - 1);
    }
  },
  { passive: true }
);

// Pause autoplay on hover & open lightbox on click
slideViewport.addEventListener("mouseenter", () => clearInterval(autoplayTimer));
slideViewport.addEventListener("mouseleave", restartAutoplay);
slideViewport.addEventListener("click", (e) => {
  if (e.target.closest(".slide-arrow")) return;
  const photo = state.photos[currentSlide];
  document.getElementById("lightboxImg").src = getSlideSrc(photo, currentSlide);
  document.getElementById("lightboxCaption").textContent = photo.caption || "";
  document.getElementById("lightbox").classList.add("open");
});

document.getElementById("lightboxClose").addEventListener("click", () => {
  document.getElementById("lightbox").classList.remove("open");
});

document.getElementById("lightbox").addEventListener("click", (e) => {
  if (e.target.id === "lightbox") e.target.classList.remove("open");
});

/* =====================================================================
   SECRET NOTE UNFOLD INSIDE THE LETTER
===================================================================== */
const secretWrap = document.getElementById("secretNoteWrap");
const secretBtn = document.getElementById("secretNoteBtn");

secretBtn.addEventListener("click", () => {
  const isOpen = secretWrap.classList.toggle("open");
  secretBtn.setAttribute("aria-expanded", String(isOpen));
  secretBtn.querySelector(".secret-note-hint").textContent = isOpen
    ? "Tap to fold back"
    : "Tap to unfold";
  if (isOpen) launchBurst(window.innerWidth / 2, window.innerHeight * 0.45, 22);
});

/* =====================================================================
   INTERACTIVE BOUQUET
===================================================================== */
const pickedBlooms = new Set([0]);
let activeBloom = 0;

function renderBouquetUI() {
  const b = state.blooms[activeBloom];
  document.getElementById("bloomKicker").textContent = `Bloom ${activeBloom + 1} of ${state.blooms.length}`;
  document.getElementById("bloomName").textContent = `${b.name} · ${b.trait}`;
  document.getElementById("bloomReason").textContent = `“${b.reason}”`;

  document.querySelectorAll(".bloom-node").forEach((node) => {
    const idx = Number(node.dataset.idx);
    node.classList.toggle("selected", idx === activeBloom);
    node.classList.toggle("picked", pickedBlooms.has(idx));
  });

  const chips = document.getElementById("bloomChips");
  chips.innerHTML = state.blooms
    .map(
      (item, idx) =>
        `<button type="button" class="bloom-chip ${pickedBlooms.has(idx) ? "picked" : ""} ${idx === activeBloom ? "active" : ""}" data-chip="${idx}">${escapeHtml(item.name)}</button>`
    )
    .join("");

  chips.querySelectorAll(".bloom-chip").forEach((chip) => {
    chip.addEventListener("click", () => selectBloom(Number(chip.dataset.chip)));
  });

  document.getElementById("bloomProgress").textContent =
    pickedBlooms.size === state.blooms.length
      ? "All 6 blooms collected — every single one reminds me of you."
      : `${pickedBlooms.size} of ${state.blooms.length} blooms opened`;
}

function selectBloom(idx) {
  activeBloom = idx;
  pickedBlooms.add(idx);
  renderBouquetUI();
}

document.querySelectorAll(".bloom-node").forEach((node) => {
  node.addEventListener("click", () => selectBloom(Number(node.dataset.idx)));
});

/* =====================================================================
   COUNTDOWN TO JANUARY 1, 2027
===================================================================== */
const targetMidnight = new Date("2027-01-01T00:00:00").getTime();
let midnightCelebrated = false;

function tickCountdown() {
  const diff = targetMidnight - Date.now();
  if (diff <= 0) {
    document.getElementById("timerGrid").style.display = "none";
    document.getElementById("midnightBanner").classList.add("active");
    if (!midnightCelebrated) {
      midnightCelebrated = true;
      launchBurst(window.innerWidth / 2, window.innerHeight * 0.35, 90);
    }
    return;
  }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById("cdDays").textContent = String(d).padStart(2, "0");
  document.getElementById("cdHours").textContent = String(h).padStart(2, "0");
  document.getElementById("cdMins").textContent = String(m).padStart(2, "0");
  document.getElementById("cdSecs").textContent = String(s).padStart(2, "0");
}
tickCountdown();
setInterval(tickCountdown, 1000);

/* =====================================================================
   MIDNIGHT WISH BURST
===================================================================== */
let wishIdx = 0;
document.getElementById("wishBtn").addEventListener("click", (e) => {
  const rect = e.target.getBoundingClientRect();
  launchBurst(rect.left + rect.width / 2, rect.top, 85);
  const msg = document.getElementById("wishMessage");
  msg.classList.remove("show");
  setTimeout(() => {
    msg.textContent = state.wishes[wishIdx % state.wishes.length];
    wishIdx++;
    msg.classList.add("show");
  }, 140);
});

/* =====================================================================
   MUSIC PLAYER (Built-in Music Box Synth + Optional Custom MP3)
===================================================================== */
const customAudio = document.getElementById("customAudio");
const musicPill = document.getElementById("musicPill");
const musicToggleBtn = document.getElementById("musicToggleBtn");
const musicTrackName = document.getElementById("musicTrackName");
const musicStatus = document.getElementById("musicStatus");

let audioCtx = null;
let synthTimer = null;
let isPlaying = false;
let usingCustomAudio = false;
let customAudioName = state.customAudioTitle || "Our Song";

if (state.customAudioUrl) {
  customAudio.src = state.customAudioUrl;
  usingCustomAudio = true;
  musicTrackName.textContent = customAudioName;
}

// Sweet original Fmaj7 -> Dm7 -> Bbmaj7 -> C music-box & felt-piano arpeggio (Hz)
const melodyPattern = [
  { f: 174.61, d: 1.8, v: 0.08 }, { f: 261.63, d: 1.2, v: 0.06 }, { f: 329.63, d: 1.4, v: 0.07 },
  { f: 440.00, d: 1.6, v: 0.08 }, { f: 523.25, d: 1.5, v: 0.075 }, { f: 440.00, d: 1.1, v: 0.05 },
  { f: 146.83, d: 1.8, v: 0.08 }, { f: 220.00, d: 1.2, v: 0.06 }, { f: 261.63, d: 1.4, v: 0.065 },
  { f: 392.00, d: 1.6, v: 0.08 }, { f: 440.00, d: 1.5, v: 0.075 }, { f: 349.23, d: 1.1, v: 0.055 },
  { f: 116.54, d: 1.8, v: 0.085 }, { f: 233.08, d: 1.2, v: 0.06 }, { f: 293.66, d: 1.4, v: 0.07 },
  { f: 349.23, d: 1.5, v: 0.075 }, { f: 440.00, d: 1.5, v: 0.075 }, { f: 392.00, d: 1.1, v: 0.055 },
  { f: 130.81, d: 1.8, v: 0.085 }, { f: 196.00, d: 1.2, v: 0.06 }, { f: 261.63, d: 1.4, v: 0.07 },
  { f: 349.23, d: 1.1, v: 0.07 }, { f: 329.63, d: 1.8, v: 0.08 }, { f: 392.00, d: 1.2, v: 0.06 }
];
let noteStep = 0;

function playChimeNote(freq, dur, vol) {
  if (!audioCtx || audioCtx.state !== "running") return;
  const now = audioCtx.currentTime;

  const osc1 = audioCtx.createOscillator();
  const osc2 = audioCtx.createOscillator();
  const filter = audioCtx.createBiquadFilter();
  const gain = audioCtx.createGain();

  osc1.type = "sine";
  osc2.type = "triangle";
  osc1.frequency.setValueAtTime(freq, now);
  osc2.frequency.setValueAtTime(freq * 2, now);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1600, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(vol, now + 0.035);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  const g2 = audioCtx.createGain();
  g2.gain.value = 0.22;

  osc1.connect(filter);
  osc2.connect(g2);
  g2.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + dur + 0.08);
  osc2.stop(now + dur + 0.08);
}

function startSynth() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  if (!audioCtx) audioCtx = new AudioCtx();
  if (audioCtx.state === "suspended") audioCtx.resume();
  clearInterval(synthTimer);
  const fire = () => {
    const n = melodyPattern[noteStep % melodyPattern.length];
    playChimeNote(n.f, n.d, n.v);
    noteStep++;
  };
  fire();
  synthTimer = setInterval(fire, 560);
}

function stopSynth() {
  clearInterval(synthTimer);
  synthTimer = null;
}

function setMusicUI(playing) {
  isPlaying = playing;
  musicPill.classList.toggle("playing", playing);
  musicToggleBtn.innerHTML = playing ? "&#10074;&#10074;" : "&#9654;";
  musicTrackName.textContent = usingCustomAudio ? customAudioName : "Music Box Lullaby";
  musicStatus.textContent = playing ? "Playing gently" : "Paused";
}

function startMusic() {
  if (usingCustomAudio && customAudio.src) {
    stopSynth();
    customAudio.volume = 0.65;
    customAudio
      .play()
      .then(() => setMusicUI(true))
      .catch(() => {
        usingCustomAudio = false;
        startSynth();
        setMusicUI(true);
      });
  } else {
    customAudio.pause();
    startSynth();
    setMusicUI(true);
  }
}

function pauseMusic() {
  stopSynth();
  customAudio.pause();
  setMusicUI(false);
}

musicToggleBtn.addEventListener("click", () => {
  if (isPlaying) pauseMusic();
  else startMusic();
});

/* =====================================================================
   ENVELOPE OPENING FLOW
===================================================================== */
const overlay = document.getElementById("envelopeOverlay");
const stage = document.getElementById("envelopeStage");
let envelopeOpened = false;

function openEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;
  stage.classList.add("opening");
  startMusic();
  launchBurst(window.innerWidth / 2, window.innerHeight * 0.48, 48);
  setTimeout(() => {
    overlay.classList.add("hidden");
    document.body.classList.remove("locked");
  }, 1250);
}

document.getElementById("openEnvelopeBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  openEnvelope();
});

stage.addEventListener("click", openEnvelope);
stage.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openEnvelope();
  }
});

document.getElementById("replayEnvelopeBtn").addEventListener("click", () => {
  envelopeOpened = false;
  stage.classList.remove("opening");
  overlay.classList.remove("hidden");
  document.body.classList.add("locked");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* =====================================================================
   DRIFTING PETALS & CELEBRATION BURST CANVASES
===================================================================== */
const pCanvas = document.getElementById("petalCanvas");
const pCtx = pCanvas.getContext("2d");
const bCanvas = document.getElementById("burstCanvas");
const bCtx = bCanvas.getContext("2d");

function resizeCanvases() {
  pCanvas.width = bCanvas.width = window.innerWidth;
  pCanvas.height = bCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvases);
resizeCanvases();

const petalColors = ["#f4cfd7", "#eab9c5", "#fae3e8", "#e2b2be", "#f0dec9"];
const petals = Array.from({ length: 24 }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  r: 5 + Math.random() * 6,
  vx: -0.35 + Math.random() * 0.7,
  vy: 0.45 + Math.random() * 0.75,
  rot: Math.random() * Math.PI * 2,
  vrot: (Math.random() - 0.5) * 0.02,
  wobble: Math.random() * 100,
  color: petalColors[Math.floor(Math.random() * petalColors.length)]
}));

function drawPetal(ctx, x, y, r, rot, color, alpha = 0.78) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.bezierCurveTo(r * 1.1, -r * 0.5, r * 1.0, r * 0.85, 0, r);
  ctx.bezierCurveTo(-r * 1.0, r * 0.85, -r * 1.1, -r * 0.5, 0, -r);
  ctx.fill();
  ctx.restore();
}

function animateAmbient() {
  pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
  for (const p of petals) {
    p.wobble += 0.02;
    p.x += p.vx + Math.sin(p.wobble) * 0.35;
    p.y += p.vy;
    p.rot += p.vrot;
    if (p.y > pCanvas.height + 20) {
      p.y = -20;
      p.x = Math.random() * pCanvas.width;
    }
    if (p.x > pCanvas.width + 20) p.x = -20;
    if (p.x < -20) p.x = pCanvas.width + 20;
    drawPetal(pCtx, p.x, p.y, p.r, p.rot, p.color, 0.65);
  }
  requestAnimationFrame(animateAmbient);
}
animateAmbient();

let bursts = [];
function launchBurst(x, y, count = 40) {
  const colors = ["#d98095", "#f3cbd4", "#e5c27b", "#fff5f7", "#b89152", "#9ab39d"];
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2.2 + Math.random() * 6.5;
    bursts.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.6,
      r: 4 + Math.random() * 5,
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 0.14,
      life: 1,
      decay: 0.008 + Math.random() * 0.008,
      isGold: Math.random() < 0.35,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

function animateBursts() {
  bCtx.clearRect(0, 0, bCanvas.width, bCanvas.height);
  bursts = bursts.filter((b) => b.life > 0);
  for (const b of bursts) {
    b.x += b.vx;
    b.y += b.vy;
    b.vy += 0.085;
    b.vx *= 0.99;
    b.rot += b.vrot;
    b.life -= b.decay;
    if (b.isGold) {
      bCtx.save();
      bCtx.globalAlpha = Math.max(0, b.life);
      bCtx.fillStyle = b.color;
      bCtx.translate(b.x, b.y);
      bCtx.rotate(b.rot);
      bCtx.fillRect(-b.r * 0.5, -b.r * 0.5, b.r, b.r);
      bCtx.restore();
    } else {
      drawPetal(bCtx, b.x, b.y, b.r, b.rot, b.color, Math.max(0, b.life));
    }
  }
  requestAnimationFrame(animateBursts);
}
animateBursts();

/* =====================================================================
   SCROLL REVEAL
===================================================================== */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* =====================================================================
   LIVE CUSTOMIZER DRAWER
===================================================================== */
const drawer = document.getElementById("editorDrawer");
const backdrop = document.getElementById("drawerBackdrop");

function openDrawer() {
  document.getElementById("inpHerName").value = state.salutation.replace(/,$/, "");
  document.getElementById("inpSignature").value = state.signature;
  document.getElementById("inpLetterTop").value = (state.letterTop || []).join("\n\n");
  document.getElementById("inpSecretNote").value = state.secretNote || "";
  document.getElementById("inpLetterBottom").value = (state.letterBottom || []).join("\n\n");
  renderThumbnails();
  drawer.classList.add("open");
  backdrop.classList.add("open");
}

function closeDrawer() {
  drawer.classList.remove("open");
  backdrop.classList.remove("open");
}

document.getElementById("editorFab").addEventListener("click", openDrawer);
document.getElementById("drawerClose").addEventListener("click", closeDrawer);
backdrop.addEventListener("click", closeDrawer);

document.getElementById("inpHerName").addEventListener("input", (e) => {
  const val = e.target.value.trim() || "My Dearest Love";
  state.salutation = val.endsWith(",") ? val : val + ",";
  state.coverName = "For " + val.replace(/,$/, "").replace(/^My\s+Dearest\s+/i, "");
  renderText();
  saveState();
});

document.getElementById("inpSignature").addEventListener("input", (e) => {
  state.signature = e.target.value;
  renderText();
  saveState();
});

document.getElementById("inpLetterTop").addEventListener("input", (e) => {
  state.letterTop = e.target.value.split(/\n{2,}/);
  renderText();
  saveState();
});

document.getElementById("inpSecretNote").addEventListener("input", (e) => {
  state.secretNote = e.target.value;
  renderText();
  saveState();
});

document.getElementById("inpLetterBottom").addEventListener("input", (e) => {
  state.letterBottom = e.target.value.split(/\n{2,}/);
  renderText();
  saveState();
});

function renderThumbnails() {
  const box = document.getElementById("thumbList");
  box.innerHTML = state.photos
    .map(
      (p, i) => `
      <div class="thumb-row">
        <img src="${escapeHtml(getSlideSrc(p, i))}" alt="" />
        <input type="text" data-cap="${i}" value="${escapeHtml(p.caption || "")}" placeholder="Caption" />
        <button type="button" class="thumb-del" data-del="${i}" title="Remove photo">&times;</button>
      </div>`
    )
    .join("");

  box.querySelectorAll("input[data-cap]").forEach((inp) => {
    inp.addEventListener("input", (e) => {
      const i = Number(e.target.dataset.cap);
      state.photos[i].caption = e.target.value;
      if (i === currentSlide) {
        document.getElementById("slideCaption").textContent = e.target.value;
      }
      saveState();
    });
  });

  box.querySelectorAll("button[data-del]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const i = Number(e.target.dataset.del);
      state.photos.splice(i, 1);
      renderSlideshow();
      saveState();
    });
  });
}

document.getElementById("inpPhotos").addEventListener("change", (e) => {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;
  if (state.photos.every((p) => !p.src)) state.photos = [];
  files.forEach((file) => {
    const reader = new FileReader();
    reader.onload = () => {
      state.photos.push({
        src: reader.result,
        caption: file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ")
      });
      currentSlide = state.photos.length - 1;
      renderSlideshow();
      saveState();
    };
    reader.readAsDataURL(file);
  });
  e.target.value = "";
});

document.getElementById("inpAudio").addEventListener("change", (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const objUrl = URL.createObjectURL(file);
  customAudio.src = objUrl;
  usingCustomAudio = true;
  customAudioName = file.name.replace(/\.[^/.]+$/, "");
  startMusic();
  e.target.value = "";
});

document.getElementById("resetAudioBtn").addEventListener("click", () => {
  usingCustomAudio = false;
  customAudio.pause();
  customAudio.removeAttribute("src");
  if (isPlaying) startMusic();
  else setMusicUI(false);
});

document.getElementById("copyConfigBtn").addEventListener("click", (e) => {
  const exportObj = {
    ...state,
    photos: state.photos.map((p, i) => ({
      src: p.src && p.src.startsWith("data:") ? `photos/${i + 1}.jpg` : p.src,
      caption: p.caption
    }))
  };
  const jsonText = JSON.stringify(exportObj, null, 2);
  const old = e.target.textContent;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(jsonText)
      .then(() => {
        e.target.textContent = "Copied! Paste into SITE_CONFIG";
        setTimeout(() => (e.target.textContent = old), 2200);
      })
      .catch(() => {
        prompt("Copy your SITE_CONFIG JSON:", jsonText);
      });
  } else {
    prompt("Copy your SITE_CONFIG JSON:", jsonText);
  }
});

document.getElementById("resetAllBtn").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  state = cloneDefaultState();
  currentSlide = 0;
  renderText();
  renderSlideshow();
  renderTimeline();
  renderBouquetUI();
});

/* Initial Boot */
renderText();
renderSlideshow();
renderTimeline();
renderBouquetUI();
restartAutoplay();
