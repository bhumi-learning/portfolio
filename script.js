
// ==========================================
// BHUMI PORTFOLIO - JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // 1. HERO SLIDESHOW

    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    const nextButton = document.getElementById("nextSlide");
    const prevButton = document.getElementById("prevSlide");

    let currentSlide = 0;
    let slideTimer = null;

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function showSlide(index) {
        if (!slides.length) return;

        slides[currentSlide].classList.remove("active");
        if (dots[currentSlide]) {
            dots[currentSlide].classList.remove("active");
        }

        currentSlide = (index + slides.length) % slides.length;

        slides[currentSlide].classList.add("active");

        if (dots[currentSlide]) {
            dots[currentSlide].classList.add("active");
        }
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    function restartSlideshow() {
        clearInterval(slideTimer);

        if (!prefersReducedMotion && slides.length > 1) {
            slideTimer = setInterval(nextSlide, 5000);
        }
    }

    if (nextButton) {
        nextButton.addEventListener("click", () => {
            nextSlide();
            restartSlideshow();
        });
    }

    if (prevButton) {
        prevButton.addEventListener("click", () => {
            prevSlide();
            restartSlideshow();
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
            restartSlideshow();
        });
    });

    restartSlideshow();


    // 2. DARK AND LIGHT MODE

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

    const savedTheme = localStorage.getItem("portfolioTheme");

    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
    }

    updateThemeButton();

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("light-theme");

            const isLight = document.body.classList.contains("light-theme");

            localStorage.setItem(
                "portfolioTheme",
                isLight ? "light" : "dark"
            );

            updateThemeButton();
        });
    }


    // 3. MOBILE NAVIGATION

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

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        document.querySelectorAll(".nav-links a").forEach(link => {
            link.addEventListener("click", closeMobileMenu);
        });

        document.addEventListener("click", event => {
            const clickedInsideMenu = navLinks.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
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


    // 4. SCROLL REVEAL ANIMATIONS

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-content, .skill-card, .project-card, .service-card, .journey-item, .github-card, .achievement-card, .contact-links"
    );

    if ("IntersectionObserver" in window && !prefersReducedMotion) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }


    // 5. CURRENT YEAR

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // 6. CONSOLE MESSAGE

    console.log(
        "Bhumi's Professional Portfolio Loaded Successfully!"
    );

});
