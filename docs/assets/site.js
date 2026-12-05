/* CutGuild · subtle motion layer
   Motion supports hierarchy; it never blocks content. */
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasIO = "IntersectionObserver" in window;

  /* Header compresses slightly after the hero starts scrolling. */
  const header = document.querySelector("header");
  if (header) {
    const syncHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 18);
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
  }

  /* Scrollspy for in-page navigation. */
  if (hasIO && header) {
    const links = [...header.querySelectorAll('nav a[href^="#"]')];
    const sections = links
      .map(a => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);
    if (sections.length) {
      let active = "";
      const spy = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) active = entry.target.id;
        for (const a of links) a.classList.toggle("is-current", a.getAttribute("href") === "#" + active);
      }, { rootMargin: "-30% 0px -55% 0px", threshold: [0, .2] });
      sections.forEach(s => spy.observe(s));
    }
  }

  /* Cards and secondary surfaces: a soft light follows the pointer. */
  if (finePointer && !reduce) {
    const surfaces = document.querySelectorAll(".card, .plan, .step-card");
    for (const el of surfaces) {
      let raf = 0;
      el.addEventListener("pointermove", event => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const r = el.getBoundingClientRect();
          el.style.setProperty("--mx", ((event.clientX - r.left) / r.width * 100).toFixed(2) + "%");
          el.style.setProperty("--my", ((event.clientY - r.top) / r.height * 100).toFixed(2) + "%");
        });
      }, { passive: true });
      el.addEventListener("pointerleave", () => {
        el.style.setProperty("--mx", "50%");
        el.style.setProperty("--my", "50%");
      });
    }

    /* The app stage gets a very small pointer parallax, not a full tilt. */
    const hero = document.querySelector(".hero-center");
    const stage = document.querySelector(".hero-stage");
    if (hero && stage) {
      let raf = 0;
      hero.addEventListener("pointermove", event => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const r = hero.getBoundingClientRect();
          const nx = (event.clientX - r.left) / r.width - .5;
          const ny = (event.clientY - r.top) / r.height - .5;
          stage.style.setProperty("--tilt-x", (ny * -9.0).toFixed(2) + "deg");
          stage.style.setProperty("--tilt-y", (nx * 12.0).toFixed(2) + "deg");
          stage.style.setProperty("--shift-x", (nx * 42).toFixed(2) + "px");
          stage.style.setProperty("--shift-y", (ny * 30).toFixed(2) + "px");
        });
      }, { passive: true });
      hero.addEventListener("pointerleave", () => {
        for (const p of ["--tilt-x", "--tilt-y", "--shift-x", "--shift-y"]) stage.style.removeProperty(p);
      });
    }
  }

  /* Gentle entrance for content as it enters the viewport. */
  if (hasIO && !reduce && document.querySelectorAll) {
    const targets = [...document.querySelectorAll(
      ".card, .plan, .step-card, .note, section > h2, section > .section-lead"
    )];
    if (targets.length) {
      const io = new IntersectionObserver((entries, observer) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          observer.unobserve(el);
          el.animate(
            [
              { opacity: 0, transform: "translateY(220px)" },
              { opacity: 1, transform: "translateY(0)" }
            ],
            { duration: 2800, easing: "cubic-bezier(.2,.8,.2,1)", fill: "none" }
          );
        }
      }, { threshold: .12, rootMargin: "0px 0px -8% 0px" });
      targets.forEach(el => io.observe(el));
    }
  }
})();
