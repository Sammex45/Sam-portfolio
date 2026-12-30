document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile nav ---------- */
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");

  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Page fade-in ---------- */
  requestAnimationFrame(() => document.body.classList.add("page-ready"));

  /* ---------- Hero typewriter sequence ---------- */
  const NAME_TEXT = "Hi, I'm Samuel Thomas.";
  const LEDE_TEXT =
    "I'm a technical writer and software engineer focused on cloud and DevOps. Through DevRel and developer education, I turn complex tools into practical documentation, tutorials, and clear guidance.";

  const nameEl = document.getElementById("typewriterName");
  const ledeEl = document.getElementById("typewriterLede");
  const nameCaret = document.getElementById("nameCaret");
  const ledeCaret = document.getElementById("ledeCaret");

  function typewrite(el, text, speed) {
    return new Promise((resolve) => {
      if (reducedMotion) {
        el.textContent = text;
        resolve();
        return;
      }
      let i = 0;
      el.textContent = "";
      (function step() {
        if (i <= text.length) {
          el.textContent = text.slice(0, i);
          i++;
          setTimeout(step, speed);
        } else {
          resolve();
        }
      })();
    });
  }

  function revealStage(el, delay) {
    setTimeout(() => el && el.classList.add("stage-in"), delay);
  }

  const stageEyebrow = document.getElementById("stageEyebrow");
  const stageActions = document.getElementById("stageActions");
  const stageMeta = document.getElementById("stageMeta");
  const stagePhoto = document.getElementById("stagePhoto");

  revealStage(stageEyebrow, 0);
  revealStage(stagePhoto, 250);

  (async function runHeroIntro() {
    await typewrite(nameEl, NAME_TEXT, 38);
    nameCaret.classList.add("caret-hide");
    ledeCaret.classList.remove("caret-hide");
    await typewrite(ledeEl, LEDE_TEXT, 10);
    ledeCaret.classList.add("caret-hide");
    revealStage(stageActions, 150);
    revealStage(stageMeta, 300);
  })();

  /* ---------- Scroll reveal ---------- */
  function prepReveal(selector, direction) {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add("reveal", `reveal-${direction}`);
      el.style.transitionDelay = `${Math.min(i % 6, 5) * 0.08}s`;
    });
  }

  prepReveal(".section-title", "up");
  prepReveal(".section-intro", "up");
  prepReveal(".about-copy", "left");
  prepReveal(".skills-list", "right");
  prepReveal(".more-grid > div", "up");
  prepReveal(".contact-inner > *", "up");

  document.querySelectorAll(".timeline-item").forEach((el, i) => {
    el.classList.add("reveal", i % 2 === 0 ? "reveal-left" : "reveal-right");
  });

  document.querySelectorAll(".work-group").forEach((group) => {
    group.querySelectorAll(".card").forEach((card, i) => {
      card.classList.add("reveal", "reveal-up");
      card.style.transitionDelay = `${(i % 3) * 0.1}s`;
    });
  });

  document.querySelectorAll("#community .community-card").forEach((card, i) => {
    card.classList.add("reveal", "reveal-up");
    card.style.transitionDelay = `${(i % 3) * 0.1}s`;
  });

  const communityLightbox = document.getElementById("communityLightbox");
  const communityLightboxImage = document.getElementById("communityLightboxImage");
  const communityLightboxCaption = document.getElementById("communityLightboxCaption");
  const communityLightboxOpen = document.getElementById("communityLightboxOpen");
  const communityLightboxClose = document.getElementById("communityLightboxClose");

  document.querySelectorAll(".community-image-trigger").forEach((button) => {
    button.addEventListener("click", () => {
      const image = button.querySelector("img");
      const imageUrl = image.currentSrc || image.src;
      communityLightboxImage.src = imageUrl;
      communityLightboxImage.alt = image.alt;
      communityLightboxCaption.textContent = image.alt;
      communityLightboxOpen.href = imageUrl;
      communityLightbox.showModal();
    });
  });

  communityLightboxClose.addEventListener("click", () => communityLightbox.close());
  communityLightbox.addEventListener("keydown", (event) => {
    if (event.key === "Escape") communityLightbox.close();
  });
  communityLightbox.addEventListener("click", (event) => {
    if (event.target === communityLightbox) communityLightbox.close();
  });

  document.querySelectorAll("#audits .card-grid .card, #certifications .card-grid .card").forEach((card, i) => {
    card.classList.add("reveal", "reveal-up");
    card.style.transitionDelay = `${(i % 3) * 0.1}s`;
  });

  if (reducedMotion) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.matches(".skills-list") && !reducedMotion && window.gsap) {
              window.gsap.fromTo(
                entry.target.querySelectorAll("li"),
                { opacity: 0, y: 18, scale: 0.88 },
                {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  duration: 0.65,
                  stagger: 0.07,
                  ease: "back.out(1.6)",
                  clearProps: "transform,opacity"
                }
              );
            }
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  }

  /* ---------- Active nav link on scroll ---------- */
  const navLinks = Array.from(siteNav.querySelectorAll("a[href^='#']"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = navLinks.find((a) => a.getAttribute("href") === `#${entry.target.id}`);
          if (!link) return;
          if (entry.isIntersecting) {
            navLinks.forEach((a) => a.classList.remove("active"));
            link.classList.add("active");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => navObserver.observe(section));
  }
});
