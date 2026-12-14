// Argus-Lib homepage — small, dependency-free interactivity.
(function () {
  "use strict";

  var root = document.documentElement;

  // Year in footer
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Nav: shadow on scroll
  var nav = document.getElementById("nav");
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Reveal on scroll
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            // Stagger siblings slightly for a smoother cascade.
            var siblings = el.parentElement
              ? Array.prototype.slice.call(el.parentElement.children)
              : [];
            var idx = Math.max(0, siblings.indexOf(el));
            el.style.transitionDelay = Math.min(idx * 45, 270) + "ms";
            el.classList.add("in");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("in");
    });
  }

  // Project filter chips
  var chips = document.querySelectorAll(".chip[data-filter]");
  var projects = document.querySelectorAll(".project[data-tags]");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var filter = chip.getAttribute("data-filter");
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle("active", on);
        c.setAttribute("aria-selected", on ? "true" : "false");
      });
      projects.forEach(function (p) {
        var tags = (p.getAttribute("data-tags") || "").split(/\s+/);
        p.classList.toggle("hide", filter !== "all" && tags.indexOf(filter) === -1);
      });
    });
  });

  // Count-up for stat numbers that opt in via data-count
  var counters = document.querySelectorAll(".stat-num[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var cio = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          cio.unobserve(el);
          var target = parseInt(el.getAttribute("data-count"), 10);
          if (reduce || !target || target < 2) {
            el.textContent = String(target);
            return;
          }
          var started = null;
          var duration = 900;
          function tick(ts) {
            if (started === null) started = ts;
            var p = Math.min(1, (ts - started) / duration);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = String(Math.round(eased * target));
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach(function (el) {
      el.textContent = "0";
      cio.observe(el);
    });
  }
})();
