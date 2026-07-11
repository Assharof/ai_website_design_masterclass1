/* =========================================================
   AI WEB DESIGN MASTERCLASS — INTERACTIONS
   ========================================================= */
(() => {
  "use strict";

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Sticky nav background on scroll
  const nav = document.getElementById("nav");
  if (nav) {
    const onScroll = () => {
      if (window.scrollY > 20) nav.classList.add("nav--scrolled");
      else nav.classList.remove("nav--scrolled");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // FAQ accordion — only one open at a time
  const faqItems = document.querySelectorAll(".faq__item");
  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (item.open) {
        faqItems.forEach((other) => {
          if (other !== item && other.open) other.open = false;
        });
      }
    });
  });

  // Reveal on scroll
  const revealEls = document.querySelectorAll(
    "section, .lesson, .stack-card, .testimonial, .stat, .who__col, .faq__item, .receipt"
  );
  revealEls.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Hide sticky mobile CTA while hero CTA is visible
  const heroCta = document.getElementById("hero-cta");
  const mobileCta = document.querySelector(".mobile-cta");
  if (heroCta && mobileCta && "IntersectionObserver" in window) {
    const heroIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          mobileCta.style.transform = entry.isIntersecting ? "translateY(120%)" : "translateY(0)";
          mobileCta.style.transition = "transform .3s ease";
        });
      },
      { threshold: 0.1 }
    );
    heroIo.observe(heroCta);
  }

  // Smooth scroll for in-page anchor links (respecting sticky nav)
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = (nav ? nav.offsetHeight : 0) + 8;
      const y = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    });
  });
})();
