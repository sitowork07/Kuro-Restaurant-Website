// Hamburger menu: JS only toggles the `menu-open` class on <body>
// and keeps the ARIA attributes in sync. CSS handles the animation.
(function () {
    "use strict";

    var toggle = document.getElementById("nav-icon");
    var nav = document.getElementById("primary-navigation");
    if (!toggle || !nav) return;

    var links = nav.querySelectorAll("a");
    var desktopQuery = window.matchMedia("(min-width: 901px)");

    function isOpen() {
        return document.body.classList.contains("menu-open");
    }

    function setOpen(open) {
        document.body.classList.toggle("menu-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    function closeMenu() {
        if (isOpen()) setOpen(false);
    }

    toggle.addEventListener("click", function () {
        setOpen(!isOpen());
    });

    // Close the menu after following a link.
    links.forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeMenu();
    });

    // Close it when the viewport grows to desktop size.
    function onDesktop(event) {
        if (event.matches) closeMenu();
    }
    if (typeof desktopQuery.addEventListener === "function") {
        desktopQuery.addEventListener("change", onDesktop);
    } else {
        desktopQuery.addListener(onDesktop);
    }
})();
