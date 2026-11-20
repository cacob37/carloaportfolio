// Runs in <head> before first paint: enables entrance animations for visitors
// without a reduced-motion preference. Failsafe: if main.js never runs, the
// class is removed after 3 s so no content can stay hidden.
(function (d) {
    if (!window.matchMedia || !("IntersectionObserver" in window)) return;
    if (!matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    d.classList.add("motion");
    window.__motionFailsafe = setTimeout(function () { d.classList.remove("motion"); }, 3000);
})(document.documentElement);
