
document.addEventListener("DOMContentLoaded", () => {

  // HERO SLIDESHOW
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  const nextButton = document.getElementById("nextSlide");
  const prevButton = document.getElementById("prevSlide");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let currentSlide = 0;
  let slideTimer;

  function showSlide(index) {
    if (!slides.length) return;

    slides[currentSlide]?.classList.remove("active");
    dots[currentSlide]?.classList.remove("active");

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add("active");
    dots[currentSlide]?.classList.add("active");
  }

  function restartSlideshow() {
    clearInterval(slideTimer);

    if (!reducedMotion && slides.length > 1) {
      slideTimer = setInterval(() => {
        showSlide(currentSlide + 1);
      }, 5000);
    }
  }

  nextButton?.addEventListener("click", () => {
    showSlide(currentSlide + 1);
    restartSlideshow();
  });

  prevButton?.addEventListener("click", () => {
    showSlide(currentSlide - 1);
    restartSlideshow();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
      restartSlideshow();
    });
  });

  restartSlideshow();


  // DARK / LIGHT THEME
  const themeToggle = document.getElementById("themeToggle");

  function updateThemeButton() {
    if (!themeToggle) return;

    const isLight = document.body.classList.contains("light-theme");

    themeToggle.textContent = isLight ? "☾" : "☼";

    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Switch to dark theme" : "Switch to light theme"
    );
  }

  try {
    const savedTheme = localStorage.getItem("portfolioTheme");

    if (savedTheme === "light") {
      document.body.classList.add("light-theme");
    }
  } catch (error) {
    console.warn("Theme preference unavailable.");
  }

  updateThemeButton();

  themeToggle?.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    const theme = document.body.classList.contains("light-theme")
      ? "light"
      : "dark";

    try {
      localStorage.setItem("portfolioTheme", theme);
    } catch (error) {
      console.warn("Theme preference could not be saved.");
    }

    updateThemeButton();
  });


  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  function closeMobileMenu() {
    if (!navLinks || !menuToggle) return;

    navLinks.classList.remove("show");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("show");

      menuToggle.textContent = isOpen ? "✕" : "☰";
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", event => {
      if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMobileMenu();
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 700) {
        closeMobileMenu();
      }
    });
  }


  // SCROLL REVEAL
  const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .skill-card, .project-card, .service-card, .journey-item, .github-card, .achievement-card, .contact-card"
  );

  if ("IntersectionObserver" in window && !reducedMotion) {

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach(element => {
      element.classList.add("reveal");
      observer.observe(element);
    });

  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }


  // CURRENT YEAR
  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  console.log("Bhumi Portfolio Loaded Successfully!");

});
