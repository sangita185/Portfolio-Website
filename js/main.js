/* =====================  EDIT YOUR CONTENT HERE  ===================== */
const ICON = (n) => `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${n}/${n}-original.svg`;

const SKILLS = [
  { id: "javascript", name: "JavaScript", icon: ICON("javascript") },
  { id: "node",       name: "Node.js",    icon: ICON("nodejs") },
  { id: "react",      name: "React.js",   icon: ICON("react") },
  { id: "express",    name: "Express.js", icon: ICON("express") },
  { id: "mongodb",    name: "MongoDB",    icon: ICON("mongodb") },
  { id: "git",        name: "Git",        icon: ICON("git") },
  { id: "github",     name: "GitHub",     icon: ICON("github") },
  { id: "vercel",     name: "Vercel",     icon: ICON("vercel") },
  { id: "html",       name: "HTML5",      icon: ICON("html5") },
  { id: "css",        name: "CSS",        icon: ICON("css3") },
  { id: "uiux",       name: "UI/UX Design", icon: ICON("figma") }
];

/* url: "" means "not deployed yet". Paste the Vercel link there later.
   skills: ids from the SKILLS list above; they drive the skill filter. */
const PROJECTS = [
  { name: "Delicious Bakery", emoji: "🧁", c1: "#ff8a5c", c2: "#ff5d8f",
    desc: "A full-stack MERN web app for a bakery, built end to end with React, Express, Node.js and MongoDB.",
    url: "https://delicious-bakery-mern-sg53.vercel.app/",
    skills: ["javascript", "node", "react", "express", "mongodb", "css", "git", "github", "vercel", "uiux"] },
  { name: "ID Card Generator", emoji: "🪪", c1: "#35c6a4", c2: "#3b82f6",
    desc: "Enter your details and get a ready-made ID card in seconds.",
    url: "https://get-id-card-green.vercel.app/",
    skills: ["html", "css", "javascript", "git", "github", "vercel", "uiux"] },
  { name: "Smart Calculator", emoji: "🧮", c1: "#7c5cff", c2: "#38bdf8",
    desc: "A clean, responsive calculator for everyday calculations.",
    url: "https://smart-calculator-tan.vercel.app/",
    skills: ["html", "css", "javascript", "git", "github", "vercel", "uiux"] },
  { name: "Tic Tac Toe", emoji: "⭕", c1: "#f59e0b", c2: "#ef4444",
    desc: "The classic game of Xs and Os, playable right in your browser.",
    url: "https://tic-tac-toe-nu-three-13.vercel.app/",
    skills: ["javascript", "react", "css", "git", "github", "vercel"] },
  { name: "Rock Paper Scissors", emoji: "✊", c1: "#8ecae6", c2: "#b69cff",
    desc: "Play against the computer with animated hands, score tracking and match modes.",
    url: "", /* <-- add your Vercel link here once deployed */
    skills: ["html", "css", "javascript", "git", "github", "uiux"] }
];

const ROLES = ["B.Tech student", "Software developer", "Web development enthusiast", "AI innovation explorer"];
/* ==================================================================== */

const $ = (s, r = document) => r.querySelector(s);
const skillById = Object.fromEntries(SKILLS.map((s) => [s.id, s]));
let activeSkill = null;

/* ---------- Skills ---------- */
const skillsGrid = $("#skills-grid");
skillsGrid.innerHTML = SKILLS.map((s) => {
  const n = PROJECTS.filter((p) => p.skills.includes(s.id)).length;
  return `<button class="skill" data-id="${s.id}" aria-pressed="false">
    <span class="logo"><img src="${s.icon}" alt="" loading="lazy" onerror="this.replaceWith(document.createTextNode('${s.name[0]}'))"></span>
    <b>${s.name}</b><small>${n} project${n === 1 ? "" : "s"}</small></button>`;
}).join("");

skillsGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".skill");
  if (!btn) return;
  setFilter(activeSkill === btn.dataset.id ? null : btn.dataset.id, true);
});

/* ---------- Projects ---------- */
const grid = $("#projects-grid");
grid.innerHTML = PROJECTS.map((p, i) => `
  <a class="card" data-i="${i}" href="${p.url || "#projects"}" ${p.url ? 'target="_blank" rel="noopener"' : ""} style="--c1:${p.c1};--c2:${p.c2}">
    <div class="cover"><span>${p.emoji}</span><em class="tag ${p.url ? "" : "soon"}" style="font-style:normal">${p.url ? "Live" : "Coming soon"}</em></div>
    <div class="card-body">
      <h3>${p.name}</h3><p>${p.desc}</p>
      <div class="tech">${p.skills.slice(0, 5).map((id) => `<i>${skillById[id].name}</i>`).join("")}${p.skills.length > 5 ? `<i>+${p.skills.length - 5}</i>` : ""}</div>
      <span class="open">${p.url ? "Open project" : "Link coming soon"}</span>
    </div>
  </a>`).join("") + `<p class="empty" id="empty" hidden>No projects use this skill yet.</p>`;

function setFilter(id, scroll) {
  activeSkill = id;
  document.querySelectorAll(".skill").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.id === id)));
  let shown = 0;
  document.querySelectorAll(".card").forEach((c) => {
    const ok = !id || PROJECTS[c.dataset.i].skills.includes(id);
    c.hidden = !ok;
    if (ok) { shown++; c.style.animation = "none"; void c.offsetWidth; c.style.animation = `cardIn .45s ${shown * 0.07}s both`; }
  });
  $("#empty").hidden = shown > 0;
  const bar = $("#filterbar");
  bar.innerHTML = id
    ? `<span>Showing ${shown} project${shown === 1 ? "" : "s"} built with</span><button class="chip" id="clear">${skillById[id].name}<span aria-hidden="true">✕</span></button>`
    : `<span>Showing all ${PROJECTS.length} projects. Pick a skill above to filter.</span>`;
  if (id) $("#clear").addEventListener("click", () => setFilter(null));
  if (scroll) $("#projects").scrollIntoView({ behavior: "smooth" });
}
setFilter(null);

/* ---------- Launch animation, then open in a new tab ---------- */
const launch = $("#launch"), blob = $("#blob"), fb = $("#launch-fallback");
let busy = false;

grid.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;
  e.preventDefault();
  if (busy) return;
  const p = PROJECTS[card.dataset.i];
  if (!p.url) return toast("Rock Paper Scissors link is coming soon!");
  if (e.metaKey || e.ctrlKey) return window.open(p.url, "_blank", "noopener");

  busy = true;
  const tab = window.open("about:blank", "_blank");     // opened now so pop-up blockers allow it
  if (tab) tab.opener = null;
  const r = card.getBoundingClientRect();
  launch.style.setProperty("--c1", p.c1); launch.style.setProperty("--c2", p.c2);
  blob.style.setProperty("--x", e.clientX || r.left + r.width / 2 + "px");
  blob.style.setProperty("--y", e.clientY || r.top + r.height / 2 + "px");
  blob.style.left = (e.clientX || r.left + r.width / 2) + "px";
  blob.style.top = (e.clientY || r.top + r.height / 2) + "px";
  $("#launch-title").textContent = `Opening ${p.name}…`;
  fb.hidden = true; fb.href = p.url;
  launch.classList.remove("closing"); launch.hidden = false;
  blob.style.animation = "none"; void blob.offsetWidth; blob.style.animation = "";

  setTimeout(() => {
    if (tab) { tab.location.href = p.url; $("#launch-title").textContent = "Opened in a new tab"; }
    else { $("#launch-title").textContent = "Your browser blocked the pop-up"; fb.hidden = false; }
    setTimeout(closeLaunch, tab ? 700 : 4000);
  }, 1600);
});

function closeLaunch() {
  launch.classList.add("closing");
  setTimeout(() => { launch.hidden = true; busy = false; }, 400);
}
launch.addEventListener("click", (e) => { if (e.target.id === "launch-fallback" || e.target === launch) setTimeout(closeLaunch, 100); });

/* card tilt */
if (matchMedia("(hover: hover)").matches) {
  grid.addEventListener("mousemove", (e) => {
    const c = e.target.closest(".card"); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 8 + "deg");
    c.style.setProperty("--rx", (.5 - (e.clientY - r.top) / r.height) * 8 + "deg");
  });
  grid.addEventListener("mouseout", (e) => {
    const c = e.target.closest(".card"); if (!c) return;
    c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg");
  });
}

/* ---------- Hero: floating logos with mouse parallax ---------- */
const art = $("#heroArt");
const spots = [["javascript", 2, 6], ["react", 74, 2], ["node", 86, 46], ["mongodb", 68, 84], ["html", 4, 70], ["css", -6, 38]];
spots.forEach(([id, x, y], i) => {
  const s = skillById[id];
  const f = document.createElement("div");
  f.className = "float"; f.dataset.depth = 14 + (i % 3) * 8;
  f.style.cssText = `left:${x}%;top:${y}%`;
  f.innerHTML = `<div style="animation-delay:${-i * 0.8}s"><img src="${s.icon}" alt=""></div>`;
  art.appendChild(f);
});
document.addEventListener("mousemove", (e) => {
  const dx = e.clientX / innerWidth - .5, dy = e.clientY / innerHeight - .5;
  art.querySelectorAll(".float").forEach((f) => {
    const d = +f.dataset.depth;
    f.style.transform = `translate(${dx * d}px, ${dy * d}px)`;
  });
});

/* ---------- Typewriter ---------- */
const typed = $("#typed");
if (matchMedia("(prefers-reduced-motion: reduce)").matches) typed.textContent = ROLES[0];
else {
  let ri = 0, ci = 0, del = false;
  (function tick() {
    const word = ROLES[ri];
    typed.textContent = word.slice(0, ci += del ? -1 : 1);
    let wait = del ? 35 : 80;
    if (!del && ci === word.length) { del = true; wait = 1400; }
    else if (del && ci === 0) { del = false; ri = (ri + 1) % ROLES.length; wait = 350; }
    setTimeout(tick, wait);
  })();
}

/* ---------- Nav: mobile menu + active section ---------- */
const burger = $("#burger"), menu = $("#menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", String(open));
});
menu.addEventListener("click", () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); });

const links = [...menu.querySelectorAll("a")];
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));

/* ---------- Copy email + toast ---------- */
let tt;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200);
}
$("#copyEmail").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText("groy6779@gmail.com"); toast("Email copied!"); }
  catch { toast("groy6779@gmail.com"); }
});
$("#year").textContent = new Date().getFullYear();
