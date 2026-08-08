/* ============================================================
   Hammad Ali — Portfolio interactions
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

    /* ---------- 1) Footer year ---------- */
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- 2) Navbar scroll state + back-to-top ---------- */
    const navbar = document.querySelector(".navbar");
    const topBtn = document.getElementById("toTop");

    const onScroll = () => {
        if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 10);
        if (topBtn) topBtn.classList.toggle("visible", window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (topBtn) {
        topBtn.addEventListener("click", () =>
            window.scrollTo({ top: 0, behavior: "smooth" })
        );
    }

    /* ---------- 3) Mobile nav toggle ---------- */
    const toggle = document.querySelector(".nav-toggle");
    const links = document.querySelector(".nav-links");
    if (toggle && links) {
        toggle.addEventListener("click", () => {
            const open = links.classList.toggle("open");
            toggle.classList.toggle("open", open);
            toggle.setAttribute("aria-expanded", open);
        });
        links.querySelectorAll("a").forEach((a) =>
            a.addEventListener("click", () => {
                links.classList.remove("open");
                toggle.classList.remove("open");
                toggle.setAttribute("aria-expanded", "false");
            })
        );
    }

    /* ---------- 4) Scroll reveal ---------- */
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && revealEls.length) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
        revealEls.forEach((el) => observer.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add("revealed"));
    }

    /* ---------- 5) Typing effect (home hero) ---------- */
    const typedEl = document.getElementById("typed");
    if (typedEl) {
        const roles = [
            "Computer Science Student",
            "Frontend Developer",
            "AI & Machine Learning Enthusiast",
            "Problem Solver"
        ];
        let roleIdx = 0;
        let charIdx = 0;
        let deleting = false;

        const type = () => {
            const current = roles[roleIdx];
            charIdx += deleting ? -1 : 1;
            typedEl.textContent = current.slice(0, charIdx);

            let delay = deleting ? 40 : 85;
            if (!deleting && charIdx === current.length) {
                delay = 1600;
                deleting = true;
            } else if (deleting && charIdx === 0) {
                deleting = false;
                roleIdx = (roleIdx + 1) % roles.length;
                delay = 400;
            }
            setTimeout(type, delay);
        };
        type();
    }

    /* ---------- 6) Animated stat counters ---------- */
    const counters = document.querySelectorAll("[data-count]");
    if (counters.length && "IntersectionObserver" in window) {
        const counterObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target;
                    const target = parseInt(el.dataset.count, 10);
                    const suffix = el.dataset.suffix || "";
                    const duration = 1400;
                    const start = performance.now();

                    const step = (now) => {
                        const p = Math.min((now - start) / duration, 1);
                        const eased = 1 - Math.pow(1 - p, 3);
                        el.textContent = Math.round(target * eased) + suffix;
                        if (p < 1) requestAnimationFrame(step);
                    };
                    requestAnimationFrame(step);
                    counterObserver.unobserve(el);
                });
            },
            { threshold: 0.6 }
        );
        counters.forEach((el) => counterObserver.observe(el));
    }

    /* ---------- 7) Skill progress bars ---------- */
    const bars = document.querySelectorAll(".skill-bar-fill");
    if (bars.length && "IntersectionObserver" in window) {
        const barObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target;
                    el.style.width = el.dataset.progress + "%";
                    barObserver.unobserve(el);
                });
            },
            { threshold: 0.35 }
        );
        bars.forEach((el) => barObserver.observe(el));
    } else {
        bars.forEach((el) => (el.style.width = el.dataset.progress + "%"));
    }
});
