// Page behaviour: typewriter, copy-email, active nav link, phone menu,
// header state, scroll reveals and stat count-ups. Loaded at the end of <body>.
(function () {
    // ── Typewriter (static text when the visitor prefers reduced motion) ──
    var suffixes = [
        "who turns SQL into decisions.",
        "who modernizes with Databricks.",
        "who builds complex dashboards.",
        "who leads with enthusiasm."
    ];
    var el = document.getElementById("typed-text");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (el && !reduce.matches) {
        var idx = 0, chars = suffixes[0].length, deleting = true;
        var TYPE = 55, DELETE = 28, HOLD = 2400, GAP = 400;
        var tick = function () {
            var word = suffixes[idx];
            if (deleting) {
                chars--;
                el.textContent = word.slice(0, chars);
                if (chars === 0) { deleting = false; idx = (idx + 1) % suffixes.length; return setTimeout(tick, GAP); }
                return setTimeout(tick, DELETE);
            }
            chars++;
            el.textContent = word.slice(0, chars);
            if (chars === word.length) { deleting = true; return setTimeout(tick, HOLD); }
            setTimeout(tick, TYPE);
        };
        setTimeout(tick, HOLD);
    }

    // ── Copy email to clipboard ──
    var copyBtn = document.getElementById("copy-email");
    if (copyBtn && navigator.clipboard) {
        var label = copyBtn.querySelector(".copy-text");
        var use = copyBtn.querySelector("use");
        copyBtn.addEventListener("click", function () {
            navigator.clipboard.writeText(copyBtn.dataset.email).then(function () {
                label.textContent = "Copied";
                use.setAttribute("href", "#i-check");
                setTimeout(function () { label.textContent = "Copy"; use.setAttribute("href", "#i-copy"); }, 2000);
            });
        });
    } else if (copyBtn) {
        copyBtn.hidden = true;
    }

    // ── Highlight the nav link for the section in view ──
    var links = document.querySelectorAll(".nav-links a");
    if ("IntersectionObserver" in window && links.length) {
        var map = {};
        links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (!e.isIntersecting) return;
                links.forEach(function (a) { a.removeAttribute("aria-current"); });
                if (map[e.target.id]) map[e.target.id].setAttribute("aria-current", "true");
            });
        }, { rootMargin: "-45% 0px -50% 0px" });
        document.querySelectorAll("main section[id]").forEach(function (s) { io.observe(s); });
    }

    // ── Phone menu: opens below the header; Escape, a link or widening the window closes it ──
    var menuBtn = document.querySelector(".menu-btn");
    var menu = document.getElementById("mobile-menu");
    if (menuBtn && menu) {
        var menuLabel = menuBtn.querySelector(".menu-label");
        var setMenu = function (open) {
            menu.hidden = !open;
            menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
            if (menuLabel) menuLabel.textContent = open ? "Close" : "Menu";
        };
        menuBtn.addEventListener("click", function () {
            var open = menu.hidden;
            setMenu(open);
            if (open) {
                var first = menu.querySelector("a");
                if (first) first.focus();
            }
        });
        menu.addEventListener("click", function (e) {
            if (e.target.closest("a")) setMenu(false);
        });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && !menu.hidden) { setMenu(false); menuBtn.focus(); }
        });
        window.addEventListener("resize", function () {
            if (window.innerWidth > 860 && !menu.hidden) setMenu(false);
        });
    }

    // ── Header: firmer background and shadow once the page has scrolled ──
    var header = document.querySelector(".site-header");
    if (header) {
        var ticking = false;
        var onScroll = function () {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(function () {
                header.classList.toggle("is-scrolled", window.scrollY > 8);
                ticking = false;
            });
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
    }

    // ── Entrance animations (only when the <head> script enabled motion) ──
    var root = document.documentElement;
    if (root.classList.contains("motion")) {
        clearTimeout(window.__motionFailsafe);

        // Count a stat up from zero, keeping its prefix/suffix ("$176M", "~7K")
        var countUp = function (el) {
            var m = el.textContent.trim().match(/^(\D*)(\d+)(.*)$/);
            if (!m) return;
            var pre = m[1], target = parseInt(m[2], 10), post = m[3];
            var start = null, DURATION = 1100;
            el.setAttribute("aria-label", el.textContent.trim());
            var step = function (t) {
                if (el.hasAttribute("data-final")) return;   // the print handler below set the final value
                if (start === null) start = t;
                var p = Math.min((t - start) / DURATION, 1);
                var eased = 1 - Math.pow(1 - p, 3);
                el.textContent = pre + Math.round(target * eased) + post;
                if (p < 1) requestAnimationFrame(step);
            };
            el.textContent = pre + "0" + post;
            requestAnimationFrame(step);
        };

        // Stagger siblings: each card in a group enters slightly after the previous
        var targets = document.querySelectorAll(
            ".section-head, .stat, .job, .skill-group, .edu-card, .cert, .sub-heading, .vol-card, .contact-left, .contact-card"
        );
        targets.forEach(function (el) {
            var i = 0, sib = el;
            while ((sib = sib.previousElementSibling)) i++;
            el.style.setProperty("--i", Math.min(i, 5));
        });

        var reveal = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (!e.isIntersecting) return;
                e.target.classList.add("is-visible");
                if (e.target.classList.contains("stat")) {
                    var num = e.target.querySelector(".stat-num");
                    if (num) countUp(num);
                }
                reveal.unobserve(e.target);
            });
        }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

        // Printing mid count-up would capture a half-counted number: snap to the final values
        window.addEventListener("beforeprint", function () {
            // Only numbers that have started counting carry an aria-label; the rest still show their real value
            document.querySelectorAll(".stat-num[aria-label]").forEach(function (n) {
                n.setAttribute("data-final", "");
                n.textContent = n.getAttribute("aria-label");
            });
        });

        targets.forEach(function (el) { reveal.observe(el); });
        // Timeline rail and project cards (whose diagrams draw once visible); no stagger
        document.querySelectorAll(".timeline, .project").forEach(function (el) { reveal.observe(el); });
    }
})();
