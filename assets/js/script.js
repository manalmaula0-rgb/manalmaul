document.addEventListener("DOMContentLoaded", () => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const links = document.getElementById("navMenu");
  const btn = document.getElementById("menuBtn");
  if (btn && links) {
    btn.onclick = () => {
      const o = links.classList.toggle("open");
      btn.setAttribute("aria-expanded", o);
    };
    links.querySelectorAll("a").forEach((a) => (a.onclick = () => links.classList.remove("open")));
  }
  const root = document.documentElement, tb = document.getElementById("themeBtn");
  const setTheme = (t) => {
    root.dataset.theme = t;
    if (tb) tb.innerHTML = t === "dark" ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    try { localStorage.setItem("theme", t); } catch (e) {}
  };
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  if (tb) tb.onclick = () => setTheme(root.dataset.theme === "dark" ? "light" : "dark");

  const typed = document.getElementById("typed");
  if (typed && !still) {
    const w = ["Dev Lover", "AI Enthusiast", "Computer Vision"];
    let i = 0, c = 0, d = false;
    const tick = () => {
      const s = w[i];
      typed.textContent = s.slice(0, c);
      if (!d && c === s.length) { d = true; return setTimeout(tick, 1400); }
      if (d && c === 0) { d = false; i = (i + 1) % w.length; }
      c += d ? -1 : 1;
      setTimeout(tick, d ? 45 : 90);
    };
    tick();
  }
  const els = document.querySelectorAll(".reveal");
  if (!still && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    els.forEach((e) => io.observe(e));
  } else els.forEach((e) => e.classList.add("show"));

  const f = document.getElementById("mailForm");
  if (f) f.onsubmit = (e) => {
    e.preventDefault();
    const n = f.name.value, m = f.msg.value;
    location.href = "mailto:manalmaula0@gmail.com?subject=" + encodeURIComponent("Pesan dari " + n) + "&body=" + encodeURIComponent(m);
  };
});
