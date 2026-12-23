
/* =========================================
   01. PAGE SETTINGS
========================================= */

// Prevent browser from restoring an old scroll position
if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

// Detect whether the page was refreshed
const navigationEntry = performance.getEntriesByType("navigation")[0];

const isReload = navigationEntry?.type === "reload";

// Return to the top on refresh
if (isReload) {

    if (window.location.hash) {

        history.replaceState(
            history.state,
            "",
            window.location.pathname + window.location.search
        );

    }

    window.scrollTo(0, 0);

}


/* =========================================
   02. MAIN INITIALIZATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const siteHeader = document.getElementById("siteHeader");

    const introScreen = document.getElementById("introScreen");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =====================================
       03. LOGO INTRODUCTION
    ===================================== */

    if (introScreen) {

        if (prefersReducedMotion) {

            introScreen.classList.add("is-hidden");

        } else {

            window.setTimeout(() => {

                introScreen.classList.add("is-hidden");

            }, 1050);

        }

    }


    /* =====================================
       04. PAGE COLOR THEMES
    ===================================== */

    const pageThemes = {

        christmas: {
    background: "#781F2A"
},

        hero: {
            background: "#171715"
        },

        ivory: {
            background: "#F5F0E6"
        },

        white: {
            background: "#FFFFFF"
        },

        warm: {
            background: "#EAE3D5"
        },

        dark: {
            background: "#171715"
        },
        
        concept: {
    background: "#382820"
}

    };

    /* =========================================
   CHRISTMAS SECTION ANIMATION CONTROLLER
========================================= */

const christmasSection = document.querySelector(
    ".event-theme-christmas"
);

if (christmasSection && "IntersectionObserver" in window) {

    const christmasObserver = new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                christmasSection.classList.toggle(
                    "is-active",
                    entry.isIntersecting
                );

            });

        },

        {
            threshold: 0.1
        }

    );

    christmasObserver.observe(christmasSection);

}


    /* =====================================
       05. DETECT CURRENT SECTION
    ===================================== */

    const sections = document.querySelectorAll(
        "[data-page-theme]"
    );

    let currentTheme = "";


    function updatePageTheme() {

        if (!siteHeader) return;

        const headerHeight = siteHeader.offsetHeight;

        // Detect the section underneath the navigation
        const detectionPoint = headerHeight + 8;

        let activeSection = null;

        sections.forEach(section => {

            const rect = section.getBoundingClientRect();

            if (
                rect.top <= detectionPoint &&
                rect.bottom > detectionPoint
            ) {

                activeSection = section;

            }

        });


        if (!activeSection) return;


        const themeName = activeSection.dataset.pageTheme;

        const theme = pageThemes[themeName];

        if (!theme || currentTheme === themeName) return;


        currentTheme = themeName;


        // Update the global page background
        document.body.style.backgroundColor = theme.background;


        // Update navigation appearance
        siteHeader.dataset.theme = themeName;

    }


    // Listen for scrolling
    window.addEventListener("scroll", updatePageTheme, {
        passive: true
    });

    // Listen for viewport changes
    window.addEventListener("resize", updatePageTheme);

    // Apply the initial theme
    updatePageTheme();


    /* =====================================
       06. MOBILE NAVIGATION
    ===================================== */

    const navLinks = document.querySelectorAll(
        "#mainNavigation .nav-link, #mainNavigation .order-button"
    );

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            const navigation = document.getElementById("mainNavigation");

            if (
                navigation &&
                navigation.classList.contains("show") &&
                typeof bootstrap !== "undefined"
            ) {

                const collapse = bootstrap.Collapse.getOrCreateInstance(
                    navigation,
                    { toggle: false }
                );

                collapse.hide();

            }

        });

    });


    /* =====================================
       07. FEATURED FOOD SWIPER
    ===================================== */

    const featuredSwiperElement = document.querySelector(
        ".featured-swiper"
    );

    if (
        featuredSwiperElement &&
        typeof Swiper !== "undefined"
    ) {

        new Swiper(".featured-swiper", {

            slidesPerView: 1,

            spaceBetween: 20,

            grabCursor: true,

            loop: false,

            pagination: {
                el: ".swiper-pagination",
                clickable: true
            },

            breakpoints: {

                576: {
                    slidesPerView: 2,
                    spaceBetween: 20
                },

                992: {
                    slidesPerView: 3,
                    spaceBetween: 25
                }

            }

        });

    }


    /* =====================================
       08. AOS ANIMATIONS
    ===================================== */

    if (typeof AOS !== "undefined") {

        AOS.init({

            duration: 1000,

            once: true,

            offset: 100,

            easing: "ease-out-cubic",

            disable: prefersReducedMotion

        });

        // Recalculate animation positions
        AOS.refreshHard();

    }

});


/* =========================================
   RATATOLIES RESTURANT AND CAFFEE 3D MENU BOOK EXPERIENCE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // Menu elements

    const menuViewer = document.getElementById("menuBookViewer");
    const openButton = document.getElementById("openMenuBook");
    const closeButton = document.getElementById("closeMenuBook");

    const menuPage = document.getElementById("menuBookPage");

    const pageCounter = document.getElementById("menuPageCounter");
    const pageNumber = document.getElementById("menuPageNumber");

    const previousButton = document.getElementById("previousMenuPage");
    const nextButton = document.getElementById("nextMenuPage");

    const chapterButtons = document.querySelectorAll(".menu-chapter");
    const pagePanels = document.querySelectorAll(".menu-page-content");


    // Check required elements

    if (
        !menuViewer ||
        !openButton ||
        !closeButton ||
        !menuPage ||
        !pageCounter ||
        !pageNumber ||
        !previousButton ||
        !nextButton ||
        pagePanels.length === 0
    ) {
        console.error("Menu book initialization failed: missing elements.");
        return;
    }


    // Settings

    const totalPages = pagePanels.length;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let currentPage = 0;
    let previousFocus = null;
    let openingTimer = null;
    let isChangingPage = false;


    /* =====================================
       UPDATE PAGE INFORMATION
    ===================================== */

    function updatePageInformation() {

        const pageText = String(currentPage + 1).padStart(2, "0");
        const totalText = String(totalPages).padStart(2, "0");

        pageCounter.textContent = `${pageText} / ${totalText}`;

        pageNumber.textContent = `${pageText} / ${totalText}`;

        previousButton.disabled = currentPage === 0;

        nextButton.disabled = currentPage === totalPages - 1;


        chapterButtons.forEach(button => {

            const active =
                Number(button.dataset.menuPage) === currentPage;

            button.classList.toggle("active", active);

            if (active) {
                button.setAttribute("aria-current", "page");
            } else {
                button.removeAttribute("aria-current");
            }

        });

    }


    /* =====================================
       CHANGE MENU PAGE
    ===================================== */

    function changeMenuPage(nextIndex, direction = "next") {

        if (
            nextIndex < 0 ||
            nextIndex >= totalPages ||
            nextIndex === currentPage ||
            isChangingPage
        ) {
            return;
        }

        const oldPage = pagePanels[currentPage];
        const newPage = pagePanels[nextIndex];

        isChangingPage = true;


        // Hide current page

        oldPage.classList.remove(
            "is-active",
            "turn-next",
            "turn-prev"
        );

        oldPage.hidden = true;


        // Reveal selected page

        newPage.hidden = false;

        newPage.classList.remove(
            "turn-next",
            "turn-prev"
        );

        // Force a browser layout recalculation
        void newPage.offsetWidth;

        newPage.classList.add("is-active");


        if (!reducedMotion) {

            newPage.classList.add(
                direction === "next" ? "turn-next" : "turn-prev"
            );

        }


        currentPage = nextIndex;

        updatePageInformation();


        // Return to the start of the selected page

        menuPage.scrollTop = 0;


        if (reducedMotion) {

            isChangingPage = false;

        } else {

            newPage.addEventListener("animationend", () => {

                newPage.classList.remove("turn-next", "turn-prev");

                isChangingPage = false;

            }, { once: true });

            // Safety fallback if animation is interrupted
            window.setTimeout(() => {

                newPage.classList.remove("turn-next", "turn-prev");

                isChangingPage = false;

            }, 700);

        }

    }


    /* =====================================
       RESET MENU TO FIRST PAGE
    ===================================== */

    function resetMenuBook() {

        pagePanels.forEach((panel, index) => {

            panel.hidden = index !== 0;

            panel.classList.remove(
                "turn-next",
                "turn-prev"
            );

            panel.classList.toggle(
                "is-active",
                index === 0
            );

        });

        currentPage = 0;

        isChangingPage = false;

        updatePageInformation();

        menuPage.scrollTop = 0;

    }


    /* =====================================
       OPEN BOOK ANIMATION
    ===================================== */

    function openMenu() {

        if (menuViewer.classList.contains("is-open")) {
            return;
        }

        previousFocus = document.activeElement;

        resetMenuBook();

        // Show the dark backdrop
        menuViewer.classList.add("is-open");

        // Begin the 3D physical book opening
        menuViewer.classList.add("is-opening");

        menuViewer.classList.remove("is-ready");

        menuViewer.setAttribute("aria-hidden", "false");

        document.body.classList.add("menu-book-open");


        // Wait for the cover animation to finish

        openingTimer = window.setTimeout(() => {

            if (!menuViewer.classList.contains("is-open")) {
                return;
            }

            menuViewer.classList.remove("is-opening");

            // Reveal the real menu catalogue
            menuViewer.classList.add("is-ready");

            openingTimer = null;

            closeButton.focus();

        }, reducedMotion ? 0 : 1100);

    }


    /* =====================================
       CLOSE MENU BOOK
    ===================================== */

    function closeMenu() {

        if (!menuViewer.classList.contains("is-open")) {
            return;
        }

        // Cancel any ongoing opening delay
        if (openingTimer !== null) {

            clearTimeout(openingTimer);

            openingTimer = null;

        }


        menuViewer.classList.remove(
            "is-open",
            "is-opening",
            "is-ready"
        );

        menuViewer.setAttribute("aria-hidden", "true");

        document.body.classList.remove("menu-book-open");

        isChangingPage = false;


        // Restore keyboard focus

        if (previousFocus && typeof previousFocus.focus === "function") {

            previousFocus.focus();

        } else {

            openButton.focus();

        }

    }


    /* =====================================
       OPEN / CLOSE EVENTS
    ===================================== */

    openButton.addEventListener("click", openMenu);

    closeButton.addEventListener("click", closeMenu);


    // Click outside the book

    const backdrop = menuViewer.querySelector(
        "[data-close-menu]"
    );

    if (backdrop) {

        backdrop.addEventListener("click", closeMenu);

    }


    /* =====================================
       CATEGORY NAVIGATION
    ===================================== */

    chapterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const targetPage = Number(button.dataset.menuPage);

            const direction =
                targetPage > currentPage ? "next" : "prev";

            changeMenuPage(targetPage, direction);

        });

    });


    /* =====================================
       PREVIOUS / NEXT BUTTONS
    ===================================== */

    previousButton.addEventListener("click", () => {

        changeMenuPage(currentPage - 1, "prev");

    });

    nextButton.addEventListener("click", () => {

        changeMenuPage(currentPage + 1, "next");

    });


    /* =====================================
       KEYBOARD CONTROLS
    ===================================== */

    document.addEventListener("keydown", event => {

        if (!menuViewer.classList.contains("is-open")) {
            return;
        }

        // Escape closes the menu

        if (event.key === "Escape") {

            closeMenu();

            return;

        }

        // Wait until book has opened
        if (!menuViewer.classList.contains("is-ready")) {
            return;
        }

        if (event.key === "ArrowRight") {

            event.preventDefault();

            changeMenuPage(currentPage + 1, "next");

        }

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            changeMenuPage(currentPage - 1, "prev");

        }

    });


    // Initial page state

    resetMenuBook();

});


/* =========================================
   RATATOLIES RESTURANT AND CAFFEE RESERVATION FORM
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const reservationForm =
        document.getElementById("reservationForm");

    const reservationStatus =
        document.getElementById("reservationStatus");

    if (!reservationForm || !reservationStatus) return;

    reservationForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const submitButton =
            reservationForm.querySelector('button[type="submit"]');

        const formData = new FormData(reservationForm);

        const reservation = {

            customerName: formData.get("customerName"),
            customerEmail: formData.get("customerEmail"),
            phone: formData.get("phone"),

            reservationDate: formData.get("reservationDate"),
            reservationTime: formData.get("reservationTime"),

            guests: Number(formData.get("guests"))

        };

        try {

            submitButton.disabled = true;

            reservationStatus.textContent =
                "Submitting your reservation request...";

            const response = { ok: true, json: async () => ({}) };

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Unable to submit reservation."
                );
            }

            reservationStatus.textContent = "Demo reservation completed. No request was sent.";

            if (result.data?.publicToken) {
                window.showReservationTracking(reservationStatus, result.data.publicToken);
            }
            reservationForm.reset();

        } catch (error) {

            reservationStatus.textContent =
                error.message || "Something went wrong. Please try again.";

        } finally {

            submitButton.disabled = false;

        }

    });

});

