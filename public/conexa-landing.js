(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reveal elements as they enter the viewport.
  const revealElements = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("active"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    revealElements.forEach((element) => revealObserver.observe(element));
  }

  const nav = document.getElementById("main-nav");
  const heroWrapper = document.getElementById("hero-content-wrapper");
  const parallaxUp = document.querySelectorAll(".parallax-card-up");
  const parallaxDown = document.querySelectorAll(".parallax-card-down");
  let scrollTicking = false;

  const updateScrollEffects = () => {
    const scrolled = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle("is-scrolled", scrolled > 50);

    if (!reduceMotion) {
      const limitedScroll = Math.min(scrolled, 900);
      const offset = Math.min(28, limitedScroll * 0.035);
      parallaxUp.forEach((element) => element.style.setProperty("--scroll-offset-up", `${-offset}px`));
      parallaxDown.forEach((element) => element.style.setProperty("--scroll-offset-down", `${offset}px`));

      if (heroWrapper && scrolled < 1000) {
        heroWrapper.style.transform = `translateY(${scrolled * 0.18}px)`;
        heroWrapper.style.opacity = String(Math.max(0.12, 1 - scrolled / 760));
      } else if (heroWrapper) {
        heroWrapper.style.opacity = "0.12";
      }
    }

    scrollTicking = false;
  };

  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateScrollEffects);
      scrollTicking = true;
    }
  }, { passive: true });
  updateScrollEffects();

  // Local device clock, updated once per minute.
  const clock = document.getElementById("current-time");
  const updateTime = () => {
    if (!clock) return;
    clock.textContent = new Intl.DateTimeFormat("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).format(new Date());
  };
  updateTime();
  window.setInterval(updateTime, 60000);
})();