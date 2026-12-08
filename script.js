/* ===== DATA (edit di sini kalau mau ganti isi) ===== */
const skills = {
  Programming: ["Python", "Java", "C++"],
  "Web Development": ["HTML", "CSS", "JavaScript", "Responsive Design"],
  Database: ["SQL", "MySQL"],
  Design: ["UI/UX Design", "Canva", "CapCut"],
  "Tools & Office": ["Visual Studio", "Microsoft Office", "Google Workspace"]
};

const projects = [
  {
    title: "PintarBeasiswa",
    short: "Info beasiswa yang jelas, terpercaya, dan untuk semua.",
    role: "UI/UX Designer (proyek tim)",
    tech: ["HTML", "CSS"],
    about: "Platform digital yang membantu siswa SMA dan mahasiswa menemukan informasi beasiswa dengan jelas dan terpercaya, dengan fokus pemerataan akses pendidikan untuk pelajar dari daerah 3T. Aku merancang UI dan UX websitenya, dan tim kami mempresentasikannya di sebuah technology expo.",
    live: "https://lunah97.github.io/NexTri",
    code: "https://github.com/lunah97/NexTri"
  },
  {
    title: "Tepat Donasi (Inovara)",
    short: "Donasi yang sampai ke tangan yang tepat.",
    role: "UI Designer & Web Developer (proyek tim)",
    tech: ["HTML", "CSS", "JavaScript"],
    about: "Aplikasi donasi mobile (APK) dari proyek Inovara yang membantu pengguna menemukan panti asuhan terdekat dan mengetahui kebutuhan mereka. Aku mendesain antarmuka aplikasinya dan membangun landing page tempat aplikasi ini dipresentasikan.",
    live: "https://lunah97.github.io/InovaraProject",
    code: "https://github.com/lunah97/InovaraProject"
  },
  {
    title: "Responsive Website",
    short: "Website tiga halaman yang menyesuaikan semua ukuran layar.",
    role: "Web Developer",
    tech: ["HTML", "CSS", "JavaScript"],
    about: "Website responsif tiga halaman yang tampil mulus di berbagai ukuran layar. Semua halaman aku bangun sendiri sebagai latihan HTML, CSS, dan JavaScript."
  },
  {
    title: "2D Platformer Game",
    short: "Game platformer 2D, proyek kelompok.",
    role: "UI/UX Designer (proyek tim)",
    tech: ["UI/UX", "Game"],
    about: "Game platformer 2D yang dibuat sebagai proyek kelompok. Aku menangani UI/UX: tampilan game dan cara pemain berinteraksi dengannya."
  }
];

const experience = [
  ["2026", "Panitia LKMMTD (Humas) · Volunteer Persulungan (Kabim) · Volunteer Baktikuu (MC)", "Kepanitiaan dan kegiatan volunteer di tahun 2026."],
  ["2024 – 2026", "UKM Paduan Suara Gita Pracalita", "Bertanggung jawab atas pengelolaan inventaris alat paduan suara, aktif di kegiatan dalam dan luar kampus."],
  ["2024 – sekarang", "Institut Teknologi PLN, Teknik Informatika", "Fakultas Telematika Energi, Jakarta Barat."],
  ["2022 – 2024", "Anggota OSIS & Jurnalis Muda, SMAK Syuradikara", "Terlibat aktif di kegiatan sekolah, meliput dan menulis informasi kegiatan sekolah."]
];

const certs = [
  "LKMM (Latihan Keterampilan Manajemen Mahasiswa), 2024",
  "LDKM (Latihan Dasar Kepemimpinan Mahasiswa), 2025",
  "Basic English Education Standardization (BEES) ITPLN, 2025",
  "International Guest Lecture (AI & Machine Learning) ITPLN, 2025",
  "Workshop Building Stellar Portfolio with Tailwind CSS and Golang, 2025",
  "Workshop Blockchain with Geth & Metamask, 2025",
  "Uji Kemahiran Berbahasa Indonesia (UKBI) Kemendikbud, 2025"
];

/* ===== HELPERS ===== */
const $ = (s) => document.querySelector(s);
const root = document.documentElement;

/* ===== THEME ===== */
try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch (e) {}
$("#themeBtn").addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
});

/* ===== MOBILE MENU ===== */
$("#burger").addEventListener("click", () => $("#menu").classList.toggle("open"));
$("#menu").addEventListener("click", () => $("#menu").classList.remove("open"));

/* ===== TYPING EFFECT ===== */
const roles = ["Web Developer", "UI/UX Designer", "Informatics Student"];
let ri = 0, ci = 0, del = false;
(function type() {
  const word = roles[ri];
  ci += del ? -1 : 1;
  $("#typed").textContent = word.slice(0, ci);
  let delay = del ? 45 : 90;
  if (!del && ci === word.length) { del = true; delay = 1400; }
  else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; delay = 350; }
  setTimeout(type, delay);
})();

/* ===== STARS CANVAS (interaktif ke kursor) ===== */
const cv = $("#stars"), ctx = cv.getContext("2d");
let stars = [], mouse = { x: -999, y: -999 };
function resize() {
  cv.width = cv.offsetWidth; cv.height = cv.offsetHeight;
  const n = Math.min(110, Math.floor(cv.width * cv.height / 14000));
  stars = Array.from({ length: n }, () => ({
    x: Math.random() * cv.width, y: Math.random() * cv.height,
    vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() * 1.6 + .6
  }));
}
cv.parentElement.addEventListener("mousemove", (e) => {
  const b = cv.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top;
});
cv.parentElement.addEventListener("mouseleave", () => { mouse.x = mouse.y = -999; });
window.addEventListener("resize", resize);
resize();
(function draw() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  const light = root.dataset.theme === "light";
  const col = light ? "43,20,87" : "188,217,255";
  for (const s of stars) {
    s.x += s.vx; s.y += s.vy;
    if (s.x < 0 || s.x > cv.width) s.vx *= -1;
    if (s.y < 0 || s.y > cv.height) s.vy *= -1;
    const d = Math.hypot(s.x - mouse.x, s.y - mouse.y);
    if (d < 140) {
      ctx.strokeStyle = `rgba(${col},${1 - d / 140})`;
      ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
    }
    ctx.fillStyle = `rgba(${col},${d < 140 ? 1 : .6})`;
    ctx.beginPath(); ctx.arc(s.x, s.y, d < 140 ? s.r + 1 : s.r, 0, 6.283); ctx.fill();
  }
  requestAnimationFrame(draw);
})();

/* ===== STAT COUNTERS ===== */
const counter = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count, t0 = performance.now();
    (function tick(t) {
      const p = Math.min((t - t0) / 1200, 1);
      el.textContent = Math.round(end * p);
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
    counter.unobserve(el);
  });
}, { threshold: .6 });
document.querySelectorAll("[data-count]").forEach((el) => counter.observe(el));

/* ===== SKILLS TABS ===== */
const tabs = $("#skillTabs"), list = $("#skillList");
function showSkills(cat) {
  tabs.querySelectorAll(".tab").forEach((b) => b.classList.toggle("on", b.dataset.cat === cat));
  list.innerHTML = skills[cat].map((s) => `<span class="chip">${s}</span>`).join("");
}
Object.keys(skills).forEach((c) => {
  const b = document.createElement("button");
  b.className = "tab"; b.textContent = c; b.dataset.cat = c;
  b.addEventListener("click", () => showSkills(c));
  tabs.appendChild(b);
});
showSkills("Programming");

/* ===== PROJECTS + MODAL ===== */
$("#projectGrid").innerHTML = projects.map((p, i) => `
  <button class="card" data-i="${i}">
    <h3>${p.title}</h3><p>${p.short}</p>
    <div class="tags">${p.tech.map((t) => `<span>${t}</span>`).join("")}</div>
  </button>`).join("");

const modal = $("#modal");
$("#projectGrid").addEventListener("click", (e) => {
  const card = e.target.closest(".card"); if (!card) return;
  const p = projects[card.dataset.i];
  $("#modalBody").innerHTML = `
    <h3>${p.title}</h3>
    <dl><dt>Peranku</dt><dd>${p.role}</dd><dt>Teknologi</dt><dd>${p.tech.join(", ")}</dd><dt>Tentang proyek</dt><dd>${p.about}</dd></dl>
    <div class="links">
      ${p.live ? `<a class="btn primary" href="${p.live}" target="_blank" rel="noopener">Buka live site</a>` : ""}
      ${p.code ? `<a class="btn" href="${p.code}" target="_blank" rel="noopener">Lihat kode</a>` : ""}
    </div>`;
  modal.showModal();
});
$("#closeModal").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

/* ===== TIMELINE & CERTS ===== */
$("#timeline").innerHTML = experience.map(([d, t, p]) => `<li><time>${d}</time><h4>${t}</h4><p>${p}</p></li>`).join("");
$("#certs").innerHTML = certs.map((c) => `<li>${c}</li>`).join("");

/* ===== NAV ACTIVE LINK ===== */
const links = [...document.querySelectorAll("#menu a")];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section").forEach((s) => spy.observe(s));

/* ===== CONTACT FORM (buka aplikasi email) ===== */
$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const subject = encodeURIComponent("Halo dari portofolio, " + f.get("name"));
  const body = encodeURIComponent(f.get("msg"));
  location.href = `mailto:eugeniawanguwsio68@gmail.com?subject=${subject}&body=${body}`;
});

/* ===== PEMISAH GELOMBANG ANTAR SECTION ===== */
const waveSVG = `<svg viewBox="0 0 1440 60" preserveAspectRatio="none"><path class="w1" pathLength="1" d="M0 30C180 60 360 0 600 28S1000 58 1200 24 1380 20 1440 30"/><path class="w2" pathLength="1" d="M0 40C240 10 480 60 760 36S1180 10 1440 42"/></svg>`;
document.querySelectorAll("main section:not(:first-child)").forEach((s) => {
  const d = document.createElement("div");
  d.className = "sep"; d.setAttribute("aria-hidden", "true"); d.innerHTML = waveSVG;
  s.before(d);
});

/* ===== MUNCUL PELAN PAS DI-SCROLL ===== */
const rev = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); rev.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll(".sep, .wrap h2, .wrap h3, .stats div, .tabs, .card, .timeline li, .certs li, .contact > *").forEach((el) => {
  el.classList.add("reveal"); rev.observe(el);
});

/* ===== FOTO: TILT MENGIKUTI KURSOR + KLIK = "HALO!" ===== */
const hero = $(".hero"), pw = $("#photoWrap");
hero.addEventListener("mousemove", (e) => {
  const b = pw.getBoundingClientRect();
  const x = (e.clientX - b.left - b.width / 2) / innerWidth;
  const y = (e.clientY - b.top - b.height / 2) / innerHeight;
  pw.style.transform = `perspective(700px) rotateY(${x * 25}deg) rotateX(${-y * 25}deg)`;
});
hero.addEventListener("mouseleave", () => { pw.style.transform = ""; });
pw.addEventListener("click", () => {
  pw.classList.add("hi");
  setTimeout(() => pw.classList.remove("hi"), 1800);
});

/* ===== KLIK HERO = BINTANG BARU MELEDAK ===== */
hero.addEventListener("click", (e) => {
  if (e.target.closest("a, .photo-wrap")) return;
  const b = cv.getBoundingClientRect();
  for (let i = 0; i < 8; i++) {
    const a = Math.random() * 6.283, v = Math.random() * 1.5 + .5;
    stars.push({ x: e.clientX - b.left, y: e.clientY - b.top, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 2 + 1 });
  }
  if (stars.length > 220) stars.splice(0, stars.length - 220);
});

/* ===== KARTU PROYEK: TILT 3D ===== */
document.querySelectorAll(".card").forEach((c) => {
  c.addEventListener("mousemove", (e) => {
    const b = c.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
    c.style.transform = `perspective(700px) rotateX(${-y * 10}deg) rotateY(${x * 12}deg) translateY(-4px)`;
  });
  c.addEventListener("mouseleave", () => { c.style.transform = ""; });
});

/* ===== CURSOR GLOW, PROGRESS BAR, TOMBOL KE ATAS ===== */
const glow = document.createElement("div"); glow.id = "glow"; document.body.appendChild(glow);
addEventListener("mousemove", (e) => { glow.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`; });

const bar = document.createElement("div"); bar.id = "progress"; document.body.appendChild(bar);
const up = document.createElement("button");
up.id = "toTop"; up.textContent = "↑"; up.setAttribute("aria-label", "Ke atas");
up.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
document.body.appendChild(up);
addEventListener("scroll", () => {
  const h = document.documentElement.scrollHeight - innerHeight;
  bar.style.width = (scrollY / h * 100) + "%";
  up.classList.toggle("show", scrollY > 500);
});