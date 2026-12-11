(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Splash: show once per browser session
  const splash = document.getElementById("splash");
  if (splash) {
    const seen = sessionStorage.getItem("splashSeen");
    const hide = () => { splash.classList.add("done"); setTimeout(() => splash.remove(), 700); };
    if (seen || reduced) { splash.remove(); }
    else {
      sessionStorage.setItem("splashSeen", "1");
      setTimeout(hide, 1500);
      splash.addEventListener("click", hide);
    }
  }

  // Theme toggle (remember choice)
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved; // default is dark
  document.getElementById("themeToggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  });

  // Mobile menu
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }));

  // Typing roles
  const roles = ["Support Engineer @ Webster Bank", "Cloud & Distributed Systems", "Root Cause Analysis & Reliability", "SnowPro Advanced: Data Engineer", "AI/ML & GenAI"];
  const typed = document.getElementById("typed");
  if (reduced) typed.textContent = roles[0];
  else {
    let r = 0, i = 0, deleting = false;
    const tick = () => {
      const word = roles[r];
      typed.textContent = word.slice(0, i);
      if (!deleting && i < word.length) { i++; setTimeout(tick, 70); }
      else if (!deleting) { deleting = true; setTimeout(tick, 1600); }
      else if (i > 0) { i--; setTimeout(tick, 35); }
      else { deleting = false; r = (r + 1) % roles.length; setTimeout(tick, 300); }
    };
    setTimeout(tick, 1700);
  }

  // Duplicate marquee items for a seamless loop
  const track = document.querySelector(".marquee-track");
  if (track) track.innerHTML += track.innerHTML.replace(/<li>/g, '<li aria-hidden="true">');

  // Reveal on scroll + count-up stats
  const countUp = el => {
    const end = +el.dataset.count, suffix = el.dataset.suffix || ""; let n = 0;
    const step = () => { n += Math.max(1, Math.ceil(end / 30)); el.textContent = Math.min(n, end) + suffix; if (n < end) requestAnimationFrame(step); };
    step();
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      e.target.querySelectorAll("[data-count]").forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  // Active nav link
  const links = [...navLinks.querySelectorAll('a[href^="#"]')];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section[id]").forEach(s => spy.observe(s));

  // Show more / less
  document.querySelectorAll(".more-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const more = btn.previousElementSibling;
      more.hidden = !more.hidden;
      btn.textContent = more.hidden ? "Show more" : "Show less";
    });
  });

  // Contact form → opens the visitor's mail app with the message prefilled
  const form = document.getElementById("contactForm");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const from = form.email.value.trim();
    const msg = form.message.value.trim();
    const subject = encodeURIComponent("Hello from your website");
    const body = encodeURIComponent(`${msg}\n\n— ${from}`);
    window.location.href = `mailto:qadeermohammed776@gmail.com?subject=${subject}&body=${body}`;
    document.getElementById("formNote").textContent = "Opening your email app…";
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
