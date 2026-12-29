/* =========================================================
   NPTE Prep Portal — Shared Script
   Handles: EKG motif line-draw animation, active-nav highlighting,
   and a tiny progress-note helper for module pages.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  animateEkgLines();
  highlightActiveNav();
});

/* Animate every .ekg-line SVG path with a draw-in effect,
   then let it idle. Reused on every page for a consistent
   "vital signs" signature motif. */
function animateEkgLines() {
  const paths = document.querySelectorAll(".ekg-line path");
  paths.forEach((path) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
    path.getBoundingClientRect(); // force reflow
    path.style.transition = "stroke-dashoffset 1.6s ease-out";
    requestAnimationFrame(() => {
      path.style.strokeDashoffset = "0";
    });
  });
}

/* Bold the nav link matching the current page so students
   always know where they are in the portal. */
function highlightActiveNav() {
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav.main-nav a").forEach((link) => {
    const href = link.getAttribute("href").split("/").pop();
    if (href === current) {
      link.style.color = "#ffffff";
      link.style.fontWeight = "700";
    }
  });
}
