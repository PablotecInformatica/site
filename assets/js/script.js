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

const erpLightbox = document.querySelector(".erp-lightbox");
const erpLightboxImage = erpLightbox ? erpLightbox.querySelector("img") : null;
const erpLightboxCaption = erpLightbox ? erpLightbox.querySelector("p") : null;
const erpGalleryItems = [...document.querySelectorAll("[data-gallery-index]")];
const erpGallery = document.querySelector(".erp-gallery");
const erpCarouselItems = erpGallery ? [...erpGallery.querySelectorAll(".erp-gallery-item")] : [];

if (erpGallery && erpCarouselItems.length > 0) {
    let carouselFrame = null;

    const setActiveCarouselItem = (activeItem) => {
        erpCarouselItems.forEach((item) => {
            const isActive = item === activeItem;
            item.classList.toggle("is-active", isActive);
            item.toggleAttribute("aria-current", isActive);
        });
    };

    const getCenteredCarouselItem = () => {
        const galleryCenter = erpGallery.getBoundingClientRect().left + erpGallery.clientWidth / 2;
        return erpCarouselItems.reduce((closest, item) => {
            const itemRect = item.getBoundingClientRect();
            const itemCenter = itemRect.left + itemRect.width / 2;
            const closestRect = closest.getBoundingClientRect();
            const closestCenter = closestRect.left + closestRect.width / 2;
            return Math.abs(itemCenter - galleryCenter) < Math.abs(closestCenter - galleryCenter)
                ? item
                : closest;
        });
    };

    const updateCenteredCarouselItem = () => {
        setActiveCarouselItem(getCenteredCarouselItem());
    };

    const centerCarouselItem = (item) => {
        erpGallery.scrollTo({
            left: item.offsetLeft - (erpGallery.clientWidth - item.offsetWidth) / 2,
            behavior: "smooth"
        });
    };

    const moveCarousel = (direction) => {
        const activeIndex = erpCarouselItems.indexOf(getCenteredCarouselItem());
        const nextIndex = Math.min(
            erpCarouselItems.length - 1,
            Math.max(0, activeIndex + direction)
        );
        centerCarouselItem(erpCarouselItems[nextIndex]);
    };

    erpGallery.addEventListener("scroll", () => {
        if (carouselFrame !== null) {
            window.cancelAnimationFrame(carouselFrame);
        }
        carouselFrame = window.requestAnimationFrame(() => {
            updateCenteredCarouselItem();
            carouselFrame = null;
        });
    });

    erpCarouselItems.forEach((item) => {
        item.addEventListener("click", () => {
            centerCarouselItem(item);
        });
    });

    document.querySelector(".erp-carousel-prev").addEventListener("click", () => moveCarousel(-1));
    document.querySelector(".erp-carousel-next").addEventListener("click", () => moveCarousel(1));

    erpGallery.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            moveCarousel(-1);
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            moveCarousel(1);
        }
    });

    window.addEventListener("resize", updateCenteredCarouselItem);
    updateCenteredCarouselItem();
    window.requestAnimationFrame(() => centerCarouselItem(erpCarouselItems[2]));
}

if (erpLightbox && erpLightboxImage && erpLightboxCaption && erpGalleryItems.length > 0) {
    const openErpLightbox = (trigger) => {
        const image = trigger.querySelector("img");
        if (!image) {
            return;
        }

        erpLightboxImage.src = image.currentSrc || image.src;
        erpLightboxImage.alt = image.alt;
        erpLightboxCaption.textContent = image.alt;
        erpLightbox.showModal();
    };

    erpGalleryItems.forEach((item) => {
        item.addEventListener("click", () => openErpLightbox(item));
    });

    erpLightbox.querySelector(".erp-lightbox-close").addEventListener("click", () => {
        erpLightbox.close();
    });

    erpLightbox.addEventListener("click", (event) => {
        if (event.target === erpLightbox) {
            erpLightbox.close();
        }
    });
}