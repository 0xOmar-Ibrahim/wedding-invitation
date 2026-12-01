/* ═══════════════════════════════════════════
   Abdelrahman & Shahd — Wedding Invitation
   ═══════════════════════════════════════════ */

/* ── Event data (edit here if anything changes) ── */
const EVENTS = {
  henna: {
    title: "ليلة حنة عبدالرحمن وشهد",
    date: new Date(2027, 0, 6, 18, 0, 0), // الأربعاء 6 يناير 2027 — من 6 إلى 10 مساءً
    ymd: "20270106",
    from: "180000",
    to: "220000",
    location: "قاعة أفراح لمار (بجانب قسم شرطة الجيزة) - https://maps.app.goo.gl/X29Mmg6xoLqBL9TVA",
  },
  wedding: {
    title: "فرح عبدالرحمن وشهد 💍",
    date: new Date(2027, 0, 8, 19, 0, 0), // الجمعة 8 يناير 2027 — من 7 إلى 11 مساءً
    ymd: "20270108",
    from: "190000",
    to: "230000",
    location: "قاعة أفراح لمار (بجانب قسم شرطة الجيزة) - https://maps.app.goo.gl/X29Mmg6xoLqBL9TVA",
  },
};
const VENUE_LINK = "https://maps.app.goo.gl/X29Mmg6xoLqBL9TVA";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isNarrow = () => window.innerWidth < 720;
const rnd = (a, b) => a + Math.random() * (b - a);

/* ═══════════ MUSIC ═══════════ */
const audio = document.getElementById("bg-audio");
const audioBtn = document.getElementById("audio-btn");
let userPaused = false;

function playMusic() {
  if (!audio || userPaused) return;
  audio.volume = 1;
  const p = audio.play();
  if (p && typeof p.catch === "function") p.catch(() => {});
}

function syncAudioBtn() {
  const playing = audio && !audio.paused && !audio.ended;
  audioBtn.classList.toggle("playing", !!playing);
}

if (audio) {
  ["play", "playing", "pause", "ended", "error"].forEach((ev) =>
    audio.addEventListener(ev, syncAudioBtn),
  );

  /* 1) Try to start immediately when the page loads (works on most desktops). */
  playMusic();
  window.addEventListener("load", playMusic);

  /* 2) Browsers (especially phones) block sound until the first touch, so the
        very first tap anywhere — usually on the doors — starts the music. */
  const unlock = () => {
    if (audio.paused) playMusic();
    ["pointerdown", "touchstart", "keydown"].forEach((ev) =>
      window.removeEventListener(ev, unlock, true),
    );
  };
  ["pointerdown", "touchstart", "keydown"].forEach((ev) =>
    window.addEventListener(ev, unlock, { capture: true, passive: true }),
  );

  /* pause when the tab is hidden, resume when back */
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) audio.pause();
    else if (gateOpened) playMusic();
  });
}

audioBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  if (audio.paused) {
    userPaused = false;
    playMusic();
  } else {
    userPaused = true;
    audio.pause();
  }
});

/* ═══════════ NIGHT SKY ═══════════ */
(function sky() {
  const cv = document.getElementById("sky");
  const ctx = cv.getContext("2d");
  let w, h, dpr, stars, shooting = null, nextShoot = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = cv.width = window.innerWidth * dpr;
    h = cv.height = window.innerHeight * dpr;
    const count = Math.round((window.innerWidth * window.innerHeight) / 5200);
    stars = Array.from({ length: Math.min(count, 260) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: rnd(0.3, 1.4) * dpr,
      a: rnd(0.2, 1),
      s: rnd(0.4, 1.6),
      p: Math.random() * Math.PI * 2,
      gold: Math.random() < 0.18,
    }));
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    for (const st of stars) {
      const tw = reduceMotion ? 0.8 : 0.55 + 0.45 * Math.sin(t * 0.001 * st.s + st.p);
      ctx.globalAlpha = st.a * tw;
      ctx.fillStyle = st.gold ? "#f6e3a6" : "#ffffff";
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reduceMotion) {
      if (!shooting && t > nextShoot) {
        shooting = {
          x: rnd(w * 0.2, w),
          y: rnd(0, h * 0.4),
          vx: -rnd(7, 11) * dpr,
          vy: rnd(3, 5) * dpr,
          life: 0,
        };
        nextShoot = t + rnd(3500, 8000);
      }
      if (shooting) {
        const s = shooting;
        s.life++;
        s.x += s.vx;
        s.y += s.vy;
        const g = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 12, s.y - s.vy * 12);
        g.addColorStop(0, "rgba(255,245,210,0.95)");
        g.addColorStop(1, "rgba(255,245,210,0)");
        ctx.globalAlpha = Math.max(0, 1 - s.life / 70);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6 * dpr;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 12, s.y - s.vy * 12);
        ctx.stroke();
        if (s.life > 70 || s.x < -100 || s.y > h + 100) shooting = null;
      }
    }
    ctx.globalAlpha = 1;
    if (!reduceMotion) requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(draw);
})();

/* ═══════════ PETALS / CONFETTI ═══════════ */
const fx = document.getElementById("fx-layer");

function petalShower(count) {
  if (reduceMotion) return;
  const types = ["petal--gold", "petal--gold", "petal--rose", "petal--white"];
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const p = document.createElement("i");
    p.className = "petal " + types[(Math.random() * types.length) | 0];
    p.style.cssText = [
      `left:${rnd(-5, 100).toFixed(1)}%`,
      `--w:${rnd(7, 15).toFixed(1)}px`,
      `--dur:${rnd(3.8, 7).toFixed(2)}s`,
      `--delay:${rnd(0, 1.8).toFixed(2)}s`,
      `--dx:${rnd(-120, 120).toFixed(0)}px`,
      `--r0:${rnd(0, 360).toFixed(0)}deg`,
      `--r1:${rnd(360, 1080).toFixed(0)}deg`,
      `--op:${rnd(0.7, 1).toFixed(2)}`,
    ].join(";");
    p.addEventListener("animationend", () => p.remove());
    frag.appendChild(p);
  }
  fx.appendChild(frag);
}

/* gold sparkles where you tap */
let lastSpark = 0;
document.addEventListener(
  "click",
  (e) => {
    if (reduceMotion || !gateOpened) return;
    const now = performance.now();
    if (now - lastSpark < 90) return;
    lastSpark = now;
    const n = isNarrow() ? 6 : 8;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rnd(-0.3, 0.3);
      const d = rnd(28, 64);
      const s = document.createElement("i");
      s.className = "spark";
      s.style.cssText = [
        `left:${e.clientX}px`,
        `top:${e.clientY}px`,
        `--s:${rnd(8, 16).toFixed(1)}px`,
        `--tx:${(Math.cos(a) * d).toFixed(1)}px`,
        `--ty:${(Math.sin(a) * d).toFixed(1)}px`,
        `--dur:${Math.round(rnd(600, 950))}ms`,
      ].join(";");
      s.addEventListener("animationend", () => s.remove());
      fx.appendChild(s);
    }
  },
  { passive: true },
);

/* ═══════════ GATE ═══════════ */
const gate = document.getElementById("gate");
const invitation = document.getElementById("invitation");
let gateOpened = false;

function openGate() {
  if (gateOpened) return;
  gateOpened = true;

  /* sound starts right on the tap — no waiting for the animation */
  userPaused = false;
  playMusic();

  gate.classList.add("open");
  audioBtn.classList.add("show");

  setTimeout(() => {
    invitation.classList.add("visible");
    document.body.classList.remove("locked");
    petalShower(isNarrow() ? 36 : 60);
    initReveal();
  }, 1100);

  setTimeout(showDetailsHint, 2600);
  setTimeout(() => gate.classList.add("fade"), 1700);
  setTimeout(() => gate.classList.add("gone"), 2700);
}

gate.addEventListener("click", openGate);
gate.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openGate();
  }
});

/* ═══════════ SCROLL REVEAL ═══════════ */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("revealed"));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("revealed");
          obs.unobserve(en.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
  );
  els.forEach((el) => obs.observe(el));
}

/* gentle parallax on the hero arch */
const arch = document.querySelector(".arch-inner");
window.addEventListener(
  "scroll",
  () => {
    if (reduceMotion || !arch) return;
    const y = window.scrollY;
    if (y < window.innerHeight) arch.style.transform = `translateY(${y * 0.12}px)`;
  },
  { passive: true },
);

/* ═══════════ CALENDAR LINKS ═══════════ */
function calLink(ev) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: ev.title,
    dates: `${ev.ymd}T${ev.from}/${ev.ymd}T${ev.to}`,
    ctz: "Africa/Cairo",
    details: "مستنيينكم تنوّرونا 🤍",
  });
  if (ev.location) params.set("location", ev.location);
  return "https://calendar.google.com/calendar/render?" + params.toString();
}

document.getElementById("cal-henna").href = calLink(EVENTS.henna);
document.getElementById("cal-wedding").href = calLink(EVENTS.wedding);

/* ═══════════ COUNTDOWN ═══════════ */
const toArabicDigits = (s) => String(s).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
const cdEls = {
  d: document.getElementById("cd-d"),
  h: document.getElementById("cd-h"),
  m: document.getElementById("cd-m"),
  s: document.getElementById("cd-s"),
};
const cdWrap = document.getElementById("countdown");
const cdDone = document.getElementById("cd-done");
const tabs = document.querySelectorAll(".cd-tab");

let activeEvent = new Date() < EVENTS.henna.date ? "henna" : "wedding";

function setTab(key) {
  activeEvent = key;
  tabs.forEach((t) => t.classList.toggle("active", t.dataset.event === key));
  tabs.forEach((t) => t.setAttribute("aria-selected", t.dataset.event === key));
  updateCountdown(true);
}

tabs.forEach((t) => t.addEventListener("click", () => setTab(t.dataset.event)));

function setNum(el, val, force) {
  const str = toArabicDigits(String(val).padStart(2, "0"));
  if (el.textContent === str && !force) return;
  el.textContent = str;
  if (!reduceMotion) {
    el.classList.remove("tick");
    void el.offsetWidth;
    el.classList.add("tick");
  }
}

function updateCountdown(force) {
  const target = EVENTS[activeEvent].date;
  const diff = target - new Date();

  if (diff <= 0) {
    cdWrap.hidden = true;
    cdDone.hidden = false;
    const dayEnd = new Date(target);
    dayEnd.setHours(23, 59, 59);
    cdDone.textContent =
      new Date() <= dayEnd
        ? activeEvent === "henna"
          ? "النهارده الحنة! 🎉"
          : "النهارده الفرح! ألف مبروك 💍"
        : "ألف مبروك للعرسان 🤍";
    return;
  }

  cdWrap.hidden = false;
  cdDone.hidden = true;
  setNum(cdEls.d, Math.floor(diff / 864e5), force);
  setNum(cdEls.h, Math.floor((diff % 864e5) / 36e5), force);
  setNum(cdEls.m, Math.floor((diff % 36e5) / 6e4), force);
  setNum(cdEls.s, Math.floor((diff % 6e4) / 1e3), force);
}

setTab(activeEvent);
setInterval(updateCountdown, 1000);

/* ═══════════ SHARE ═══════════ */
(function share() {
  const btn = document.getElementById("share-btn");
  const status = document.getElementById("share-status");
  const pageUrl = location.href.split("#")[0];
  const title = "دعوة فرح عبدالرحمن & شهد 💍";
  const text = [
    "💍 عبدالرحمن & شهد",
    "يشرفنا دعوتكم لمشاركتنا فرحتنا",
    "🌿 الحنة: الأربعاء ٦ يناير ٢٠٢٧ — من ٦ إلى ١٠ مساءً",
    "💒 الفرح: الجمعة ٨ يناير ٢٠٢٧ — من ٧ إلى ١١ مساءً",
    `📍 الحنة والفرح في قاعة أفراح لمار (بجانب قسم شرطة الجيزة): ${VENUE_LINK}`,
  ].join("\n");

  let timer;
  function say(msg, link) {
    clearTimeout(timer);
    status.textContent = msg;
    if (link) {
      status.appendChild(document.createElement("br"));
      const a = document.createElement("a");
      a.href = link;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = link;
      status.appendChild(a);
    }
    status.classList.add("show");
    timer = setTimeout(() => status.classList.remove("show"), 6000);
  }

  async function copy(str) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(str);
        return true;
      } catch (e) {}
    }
    const ta = document.createElement("textarea");
    ta.value = str;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {}
    ta.remove();
    return ok;
  }

  btn.addEventListener("click", async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url: pageUrl });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    const ok = await copy(`${text}\n\n${pageUrl}`);
    say(ok ? "✅ تم نسخ الدعوة — ابعتها لحبايبك" : "⚠️ تعذّر النسخ، انسخ الرابط ده:", ok ? null : pageUrl);
  });
})();

/* ═══════════ "SEE DETAILS" HINT ═══════════ */
/* Many guests never scroll past the names, so a clear button invites them
   down to the dates & venue, and goes away as soon as they start scrolling. */
const detailsHint = document.getElementById("details-hint");
let hintDone = false;

function hideDetailsHint() {
  if (hintDone) return;
  hintDone = true;
  detailsHint.classList.remove("show");
  window.removeEventListener("scroll", onHintScroll);
}

function onHintScroll() {
  if (window.scrollY > 140) hideDetailsHint();
}

function showDetailsHint() {
  if (hintDone || window.scrollY > 140) return;
  detailsHint.classList.add("show");
  window.addEventListener("scroll", onHintScroll, { passive: true });
}

detailsHint.addEventListener("click", (e) => {
  e.stopPropagation();
  const target = document.getElementById("events");
  if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  hideDetailsHint();
});
