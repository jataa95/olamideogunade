// ---------- Works ----------
// Titles, media, sizes and texts come from the artist's own Instagram captions.
// To add a work: drop the image in /images and add an entry here.
const WORKS = [
  {
    title: "Ada In Blue",
    year: "2024",
    medium: "Charcoal and acrylic on canvas",
    size: "3 × 3 ft",
    image: "images/ada-in-blue.jpg",
    alt: "A woman in a deep blue dress seated among pink peonies on a teal ground, with painted bubbles",
    text: "Softness is not weakness. She sits in stillness, surrounded by bloom and breath, carrying a quiet kind of power that refuses to disappear.",
  },
  {
    title: "Sister’s Love",
    year: "2024",
    medium: "Charcoal and acrylic on canvas",
    size: "36 × 36 in",
    image: "images/sisters-love.jpg",
    alt: "Two women in pale yellow and peach dresses, heads bowed, before a green rose-patterned wall",
    text: "Some bonds exist beyond words. Sister’s Love explores the quiet tenderness, protection, and emotional connection found within family. Through the figures, flowers, and floating bubbles, I reflect on the fragility of shared moments. Shortlisted in South Africa, 2026.",
  },
  {
    title: "The Presence of Silence",
    year: "2025",
    medium: "Charcoal and acrylic on canvas",
    size: "30 × 30 cm",
    image: "images/the-presence-of-silence.jpg",
    alt: "A figure with a full afro in a red jacket and tie, hand to chin, seated beside a lace-covered table with flowers",
    text: "Not every story needs to be told. Some are quietly lived, deeply felt, and understood only in moments of stillness. Through this composition, I explore the quiet language of introspection, memory and presence, where silence becomes an expression of its own. Perhaps the loudest conversations are the ones we have within ourselves.",
  },
  {
    title: "Held by Hope",
    year: "2026",
    medium: "Charcoal and acrylic on canvas",
    size: "57 × 45 cm",
    image: "images/held-by-hope.jpg",
    alt: "Portrait of a woman in an orange leather cap and blue vest against a magenta room with a radio",
    text: "Even in moments of uncertainty, hope has a way of keeping us grounded. Held by Hope explores the delicate relationship between vulnerability and strength, reminding us that sometimes, hope is the only thing holding everything together.",
  },
  {
    title: "The Floral Rhythms",
    year: "2025",
    medium: "Charcoal and acrylic on canvas",
    size: "30 × 30 in",
    image: "images/the-floral-rhythms.jpg",
    alt: "A man in glasses and a floral tracksuit jacket seated in a cane chair before floral wallpaper",
    text: "An exploration of rhythm beyond sound: identity rendered through colour and restraint, where colour carries the weight of silence.",
  },
  {
    title: "Velvet Embrace",
    year: "2025",
    medium: "Charcoal and acrylic on canvas",
    size: "30 × 30 in",
    image: "images/velvet-embrace.jpg",
    alt: "A woman in a floral dress on a green velvet sofa beside a sleeping ginger cat",
    text: "A contemplative interior charged with memory, stillness, and the invisible weight of experience, where intimacy becomes both refuge and tension.",
  },
  {
    title: "In His Embrace × Big Sister",
    year: "",
    medium: "Charcoal and acrylic on canvas · diptych",
    size: "",
    image: "images/in-his-embrace-big-sister.jpg",
    alt: "A diptych: two men embracing against an orange wall, and two women in green and blue dresses",
    text: "These works explore the quiet dialogue between presence and pressure: moments that exist beneath composed exteriors. The figures remain still, yet the atmosphere around them is in constant tension. The bubbles, as always, reflect fragile states (emotions, expectations, identities), suspended but never permanent.",
  },
];

// ---------- Render grid ----------
const grid = document.getElementById("grid");
grid.innerHTML = WORKS.map((w, i) => `
  <button class="card reveal" data-index="${i}" aria-label="View ${w.title}">
    <div class="card__frame"><img src="${w.image}" alt="${w.alt}" loading="lazy" /></div>
    <div class="card__info">
      <span class="card__title">${w.title}</span>
      <span class="card__year">${w.year}</span>
    </div>
    <p class="card__medium">${[w.medium, w.size].filter(Boolean).join(" · ")}</p>
  </button>`).join("");

// ---------- Lightbox ----------
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbTitle = document.getElementById("lb-title");
const lbMeta = document.getElementById("lb-meta");
const lbDesc = document.getElementById("lb-desc");
const lbCount = document.getElementById("lb-count");
let current = 0;
let lastFocus = null;

function show(i) {
  current = (i + WORKS.length) % WORKS.length;
  const w = WORKS[current];
  lbImg.src = w.image;
  lbImg.alt = w.alt;
  lbTitle.textContent = w.title;
  lbMeta.textContent = [w.medium, w.size, w.year].filter(Boolean).join(" · ");
  lbDesc.textContent = w.text;
  lbCount.textContent = `${String(current + 1).padStart(2, "0")} / ${String(WORKS.length).padStart(2, "0")}`;
}
function open(i) {
  lastFocus = document.activeElement;
  show(i);
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  lb.querySelector(".lightbox__close").focus();
}
function close() {
  lb.hidden = true;
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
grid.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (card) open(Number(card.dataset.index));
});
lb.querySelector(".lightbox__close").addEventListener("click", close);
lb.querySelector(".lightbox__nav--prev").addEventListener("click", () => show(current - 1));
lb.querySelector(".lightbox__nav--next").addEventListener("click", () => show(current + 1));
lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") close();
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key === "ArrowRight") show(current + 1);
});

// ---------- Nav ----------
const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav__toggle");
const links = document.getElementById("nav-links");
toggle.addEventListener("click", () => {
  const openState = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!openState));
  links.classList.toggle("is-open", !openState);
});
links.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    toggle.setAttribute("aria-expanded", "false");
    links.classList.remove("is-open");
  }
});
window.addEventListener("scroll", () => nav.classList.toggle("is-scrolled", window.scrollY > 10), { passive: true });

// ---------- Reveal on scroll ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ---------- Floating bubbles ----------
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduce) {
  const layer = document.querySelector(".bubbles");
  const count = window.innerWidth < 640 ? 7 : 14;
  for (let i = 0; i < count; i++) {
    const b = document.createElement("span");
    b.className = "bubble";
    const size = 14 + Math.random() * 46;
    b.style.width = b.style.height = `${size}px`;
    b.style.left = `${Math.random() * 100}%`;
    b.style.animationDuration = `${18 + Math.random() * 22}s`;
    b.style.animationDelay = `${-Math.random() * 30}s`;
    b.style.setProperty("--drift", `${(Math.random() - 0.5) * 80}px`);
    layer.appendChild(b);
  }
}

document.getElementById("year").textContent = new Date().getFullYear();
