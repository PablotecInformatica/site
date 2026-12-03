const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
let scrollAnimationFrame = null;
let previousScrollBehavior = null;

const cancelScrollAnimation = () => {
    if (scrollAnimationFrame !== null) {
        window.cancelAnimationFrame(scrollAnimationFrame);
        scrollAnimationFrame = null;
    }

    if (previousScrollBehavior !== null) {
        document.documentElement.style.scrollBehavior = previousScrollBehavior;
        previousScrollBehavior = null;
    }
};

const animatePageScroll = (targetTop) => {
    cancelScrollAnimation();

    const root = document.documentElement;
    const startTop = window.scrollY;
    const distance = targetTop - startTop;
    if (Math.abs(distance) < 1) {
        return;
    }

    const startTime = performance.now();
    const duration = 650;
    previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";

    const animate = (time) => {
        const progress = Math.min((time - startTime) / duration, 1);
        const easedProgress = progress < 0.5
            ? 4 * progress ** 3
            : 1 - ((-2 * progress + 2) ** 3) / 2;

        window.scrollTo(0, startTop + distance * easedProgress);

        if (progress < 1) {
            scrollAnimationFrame = window.requestAnimationFrame(animate);
            return;
        }

        scrollAnimationFrame = null;
        root.style.scrollBehavior = previousScrollBehavior;
        previousScrollBehavior = null;
    };

    scrollAnimationFrame = window.requestAnimationFrame(animate);
};

window.addEventListener("wheel", cancelScrollAnimation, { passive: true });
window.addEventListener("touchstart", cancelScrollAnimation, { passive: true });

const scrollToSection = (hash, updateHistory) => {
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!target) {
        return false;
    }

    if (updateHistory && window.location.hash !== hash) {
        window.history.pushState(null, "", hash);
    }

    const header = document.querySelector(".site-header");
    const headerHeight = header ? header.getBoundingClientRect().height : 0;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight);

    animatePageScroll(top);
    return true;
};

document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element) || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
    }

    const link = event.target.closest('a[href^="#"]');
    const hash = link && link.getAttribute("href");
    if (hash && hash.length > 1 && scrollToSection(hash, true)) {
        event.preventDefault();
    }
});

window.addEventListener("popstate", () => {
    if (window.location.hash) {
        scrollToSection(window.location.hash, false);
    }
});

if (menuToggle && siteNav) {
    const closeMenu = () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
        siteNav.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
        siteNav.classList.toggle("is-open", !isOpen);
    });

    siteNav.addEventListener("click", (event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
}