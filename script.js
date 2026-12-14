/* =========================================================
   Works: titles, media, sizes and texts are taken from the
   artist's own Instagram captions. `tint` is a deep tone drawn
   from each painting: the page takes it on as you view the work.
   To add a work, drop the image in /images and add an entry.
   ========================================================= */
const WORKS = [
  {
    title: "Ada In Blue", year: "2024", medium: "Charcoal and acrylic on canvas", size: "3 × 3 ft",
    image: "images/ada-in-blue.jpg", tint: "#0c2b35",
    alt: "A woman in a deep blue dress seated among pink peonies on a teal ground, with painted bubbles",
    text: "Softness is not weakness. She sits in stillness, surrounded by bloom and breath, carrying a quiet kind of power that refuses to disappear.",
  },
  {
    title: "Sister’s Love", year: "2024", medium: "Charcoal and acrylic on canvas", size: "36 × 36 in",
    image: "images/sisters-love.jpg", tint: "#16301f",
    alt: "Two women in pale yellow and peach dresses, heads bowed, before a green rose-patterned wall",
    text: "Some bonds exist beyond words. Sister’s Love explores the quiet tenderness, protection, and emotional connection found within family, and the fragility of shared moments. Shortlisted in South Africa, 2026.",
  },
  {
    title: "The Presence of Silence", year: "2025", medium: "Charcoal and acrylic on canvas", size: "30 × 30 cm",
    image: "images/the-presence-of-silence.jpg", tint: "#371510",
    alt: "A figure with a full afro in a red jacket and tie, hand to chin, beside a lace-covered table with flowers",
    text: "Not every story needs to be told. Some are quietly lived, deeply felt, and understood only in moments of stillness. Perhaps the loudest conversations are the ones we have within ourselves.",
  },
  {
    title: "Held by Hope", year: "2026", medium: "Charcoal and acrylic on canvas", size: "57 × 45 cm",
    image: "images/held-by-hope.jpg", tint: "#33112b",
    alt: "Portrait of a woman in an orange leather cap and blue vest against a magenta room with a radio",
    text: "Even in moments of uncertainty, hope has a way of keeping us grounded. Held by Hope explores the delicate relationship between vulnerability and strength.",
  },
  {
    title: "The Floral Rhythms", year: "2025", medium: "Charcoal and acrylic on canvas", size: "30 × 30 in",
    image: "images/the-floral-rhythms.jpg", tint: "#2c170c",
    alt: "A man in glasses and a floral tracksuit jacket seated in a cane chair before floral wallpaper",
    text: "An exploration of rhythm beyond sound: identity rendered through colour and restraint, where colour carries the weight of silence.",
  },
  {
    title: "Velvet Embrace", year: "2025", medium: "Charcoal and acrylic on canvas", size: "30 × 30 in",
    image: "images/velvet-embrace.jpg", tint: "#262a10",
    alt: "A woman in a floral dress on a green velvet sofa beside a sleeping ginger cat",
    text: "A contemplative interior charged with memory, stillness, and the invisible weight of experience, where intimacy becomes both refuge and tension.",
  },
  {
    title: "In His Embrace × Big Sister", year: "", medium: "Charcoal and acrylic on canvas, diptych", size: "",
    image: "images/in-his-embrace-big-sister.jpg", tint: "#36220e",
    alt: "A diptych: two men embracing against an orange wall, and two women in green and blue dresses",
    text: "The quiet dialogue between presence and pressure. The figures remain still, yet the atmosphere around them is in constant tension. The bubbles, as always, reflect fragile states, suspended but never permanent.",
  },
];

const $ = (s, el = document) => el.querySelector(s);
const pad = (n) => String(n).padStart(2, "0");
const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const desktop = window.matchMedia("(min-width: 1001px)");
const root = document.documentElement;

/* ---------- Loader ---------- */
window.addEventListener("load", () => {
  setTimeout(() => {
    document.body.classList.add("is-loaded");
    document.body.classList.remove("is-loading");
  }, reduceMotion ? 0 : 1500);
});

/* ---------- Render exhibition plates ---------- */
const track = $("#track");
track.insertAdjacentHTML("beforeend", WORKS.map((w, i) => `
  <article class="plate" data-index="${i}">
    <button class="plate__btn" data-open="${i}" aria-label="Open ${w.title}">
      <img src="${w.image}" alt="${w.alt}" loading="lazy" />
    </button>
    <div class="plate__label">
      <span class="plate__no">Plate ${roman[i]}</span>
      <h3>${w.title}</h3>
      <p>${[w.year, w.medium, w.size].filter(Boolean).join("<br />")}</p>
    </div>
  </article>`).join("") + `
  <div class="exhibit__end"><p class="eyebrow">Continue</p><a href="#index">The full<br /><em>index</em> ↓</a></div>`);
$("#ex-total").textContent = pad(WORKS.length);

/* ---------- Render index ---------- */
const list = $("#index-list");
list.innerHTML = WORKS.map((w, i) => `
  <button class="row" role="listitem" data-open="${i}" data-img="${w.image}">
    <span class="row__no">${pad(i + 1)}</span>
    <span class="row__title">${w.title}</span>
    <span class="row__year">${w.year || "—"}</span>
    <span class="row__medium">${w.medium}</span>
    <span class="row__size">${w.size || "—"}</span>
  </button>`).join("");

/* ---------- Statement: words light up as you scroll ---------- */
const statement = $("[data-words]");
const words = statement.textContent.trim().split(/\s+/);
statement.innerHTML = words.map((w, i) => `<span class="w${i >= words.length - 3 ? " accent" : ""}">${w}</span>`).join(" ");
const wordEls = [...statement.querySelectorAll(".w")];

/* ---------- Bubbles ---------- */
if (!reduceMotion) {
  const layer = $(".hero__bubbles");
  const n = window.innerWidth < 640 ? 6 : 11;
  for (let i = 0; i < n; i++) {
    const b = document.createElement("span");
    b.className = "bubble";
    const s = 14 + Math.random() * 60;
    Object.assign(b.style, { width: `${s}px`, height: `${s}px`, left: `${Math.random() * 96}%`, top: `${8 + Math.random() * 80}%` });
    b.style.setProperty("--d", `${10 + Math.random() * 12}s`);
    b.style.setProperty("--x", `${(Math.random() - 0.5) * 60}px`);
    b.style.setProperty("--y", `${-20 - Math.random() * 60}px`);
    layer.appendChild(b);
  }
}

/* ---------- Scroll-driven effects ---------- */
const exhibit = $("#works");
const bar = $("#ex-bar");
const current = $("#ex-current");
const heroImg = $(".hero__plate img");
const artistImg = $(".artist__img img");
const plates = () => [...track.querySelectorAll(".plate")];
let active = -1;

function setActive(i) {
  if (i === active) return;
  active = i;
  current.textContent = pad(i + 1);
  exhibit.style.setProperty("--tint", WORKS[i].tint);
}

function sizeExhibit() {
  if (desktop.matches) {
    const distance = track.scrollWidth - window.innerWidth;
    exhibit.style.height = `${window.innerHeight + Math.max(distance, 0)}px`;
  } else {
    exhibit.style.height = "";
  }
}

function onScroll() {
  const vh = window.innerHeight;

  // Horizontal exhibition wall (desktop)
  if (desktop.matches) {
    const r = exhibit.getBoundingClientRect();
    const total = exhibit.offsetHeight - vh;
    const p = Math.min(Math.max(-r.top / total, 0), 1);
    const distance = track.scrollWidth - window.innerWidth;
    track.style.transform = `translate3d(${-p * distance}px, 0, 0)`;
    bar.style.transform = `scaleX(${p})`;
    // the plate nearest the centre of the screen sets the tint
    let best = 0, bestD = Infinity;
    plates().forEach((pl, i) => {
      const b = pl.getBoundingClientRect();
      const d = Math.abs(b.left + b.width / 2 - window.innerWidth / 2);
      if (d < bestD) { bestD = d; best = i; }
    });
    setActive(best);
  }

  // Statement words
  const sr = statement.getBoundingClientRect();
  const sp = Math.min(Math.max((vh * 0.85 - sr.top) / (sr.height + vh * 0.35), 0), 1);
  const lit = Math.round(sp * wordEls.length);
  wordEls.forEach((w, i) => w.classList.toggle("on", i < lit));

  // Parallax
  if (!reduceMotion) {
    const y = window.scrollY;
    if (desktop.matches && y < vh * 1.2) heroImg.style.transform = `translateY(${y * 0.12}px)`;
    const ar = artistImg.getBoundingClientRect();
    if (ar.bottom > 0 && ar.top < vh) {
      const t = (ar.top + ar.height / 2 - vh / 2) / vh;
      artistImg.style.transform = `scale(1.12) translateY(${t * -40}px)`;
    }
  }
}

// Mobile: tint follows the plate in view
const plateObserver = new IntersectionObserver((entries) => {
  if (desktop.matches) return;
  entries.forEach((e) => { if (e.isIntersecting) setActive(Number(e.target.dataset.index)); });
}, { rootMargin: "-45% 0px -45% 0px" });
plates().forEach((p) => plateObserver.observe(p));

let ticking = false;
window.addEventListener("scroll", () => {
  if (!ticking) { requestAnimationFrame(() => { onScroll(); ticking = false; }); ticking = true; }
}, { passive: true });
window.addEventListener("resize", () => { sizeExhibit(); onScroll(); });
window.addEventListener("load", () => { sizeExhibit(); onScroll(); });
track.querySelectorAll("img").forEach((img) => img.addEventListener("load", sizeExhibit));
sizeExhibit(); setActive(0); onScroll();

/* ---------- Reveal on scroll ---------- */
const revealTargets = ".artist__body > *, .index__head, .row, .insitu__head > *, .insitu__grid figure, .contact > *";
document.querySelectorAll(revealTargets).forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- Index: image follows the cursor ---------- */
const preview = $("#index-preview");
let px = 0, py = 0, tx = 0, ty = 0, raf = null;
function follow() {
  px += (tx - px) * 0.14; py += (ty - py) * 0.14;
  preview.style.left = `${px}px`; preview.style.top = `${py}px`;
  raf = Math.abs(tx - px) + Math.abs(ty - py) > 0.5 ? requestAnimationFrame(follow) : null;
}
list.addEventListener("mousemove", (e) => {
  tx = e.clientX + 170; ty = e.clientY;
  if (!raf) raf = requestAnimationFrame(follow);
});
list.querySelectorAll(".row").forEach((row) => {
  row.addEventListener("mouseenter", (e) => {
    if (!preview.classList.contains("is-on")) { px = tx = e.clientX + 170; py = ty = e.clientY; }
    preview.src = row.dataset.img;
    preview.classList.add("is-on");
  });
});
list.addEventListener("mouseleave", () => preview.classList.remove("is-on"));

/* ---------- Viewing room ---------- */
const viewer = $("#viewer");
const vImg = $("#v-img");
let vIndex = 0, lastFocus = null;

function render(i) {
  vIndex = (i + WORKS.length) % WORKS.length;
  const w = WORKS[vIndex];
  viewer.style.setProperty("--tint", w.tint);
  vImg.style.animation = "none"; void vImg.offsetWidth; vImg.style.animation = "";
  vImg.src = w.image; vImg.alt = w.alt;
  $("#v-no").textContent = `Plate ${roman[vIndex]} — ${pad(vIndex + 1)} / ${pad(WORKS.length)}`;
  $("#v-title").textContent = w.title;
  $("#v-meta").innerHTML = [["Year", w.year], ["Medium", w.medium], ["Size", w.size]]
    .filter(([, v]) => v).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  $("#v-text").textContent = w.text;
}
function openViewer(i) {
  lastFocus = document.activeElement;
  render(i);
  viewer.hidden = false;
  document.body.classList.add("is-locked");
  $(".viewer__close").focus();
}
function closeViewer() {
  viewer.hidden = true;
  document.body.classList.remove("is-locked");
  preview.classList.remove("is-on");
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-open]");
  if (t) openViewer(Number(t.dataset.open));
});
$(".viewer__close").addEventListener("click", closeViewer);
$(".viewer__prev").addEventListener("click", () => render(vIndex - 1));
$(".viewer__next").addEventListener("click", () => render(vIndex + 1));
document.addEventListener("keydown", (e) => {
  if (viewer.hidden) return;
  if (e.key === "Escape") closeViewer();
  if (e.key === "ArrowLeft") render(vIndex - 1);
  if (e.key === "ArrowRight") render(vIndex + 1);
});

/* ---------- Menu (mobile) ---------- */
const menuBtn = $(".frame__menu");
const overlay = $("#overlay");
function setMenu(open) {
  menuBtn.setAttribute("aria-expanded", String(open));
  $(".frame__menu-label").textContent = open ? "Close" : "Menu";
  document.body.classList.toggle("is-locked", open);
  if (open) { overlay.hidden = false; requestAnimationFrame(() => overlay.classList.add("is-open")); }
  else { overlay.classList.remove("is-open"); setTimeout(() => { if (!overlay.classList.contains("is-open")) overlay.hidden = true; }, 800); }
}
menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
overlay.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

$("#year").textContent = new Date().getFullYear();
