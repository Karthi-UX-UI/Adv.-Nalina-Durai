/* ==========================================================================
   Adv. Nalina Durai — Personal Brand Site
   Vanilla JS: language switching, navigation, reveal animation, FAQ, micro-UX
   ========================================================================== */
(function () {
  "use strict";

  var LANG_KEY = "advNalinaDurai:lang";
  var root = document.documentElement;
  var body = document.body;

  /* ---------------- Language switching ---------------- */
  function getStoredLang() {
    try {
      return localStorage.getItem(LANG_KEY);
    } catch (e) {
      return null;
    }
  }

  function storeLang(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {
      /* localStorage unavailable — language just won't persist */
    }
  }

  function applyLang(lang) {
    var nodes = document.querySelectorAll("[data-ta][data-en]");
    nodes.forEach(function (el) {
      var value = lang === "en" ? el.getAttribute("data-en") : el.getAttribute("data-ta");
      if (value !== null) el.textContent = value;
    });

    root.setAttribute("lang", lang);
    body.classList.toggle("lang-en", lang === "en");
    body.classList.toggle("lang-ta", lang === "ta");

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      var isActive = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    storeLang(lang);
  }

  function initLang() {
    var lang = getStoredLang() || "ta";
    applyLang(lang);

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(btn.getAttribute("data-lang"));
      });
    });
  }

  /* ---------------- Sticky header + blur on scroll ---------------- */
  function initHeader() {
    var header = document.getElementById("siteHeader");
    if (!header) return;
    var toggle = function () {
      header.classList.toggle("scrolled", window.scrollY > 12);
    };
    toggle();
    window.addEventListener("scroll", toggle, { passive: true });
  }

  /* ---------------- Mobile navigation ---------------- */
  function initMobileNav() {
    var hamburger = document.getElementById("hamburger");
    var navLinks = document.getElementById("navLinks");
    if (!hamburger || !navLinks) return;

    function closeMenu() {
      hamburger.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
      body.style.overflow = "";
    }

    hamburger.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("is-open");
      hamburger.setAttribute("aria-expanded", isOpen ? "true" : "false");
      body.style.overflow = isOpen ? "hidden" : "";
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------------- Scroll reveal ---------------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || items.length === 0) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------------- FAQ accordion ---------------- */
  function initFAQ() {
    var questions = document.querySelectorAll(".faq-question");
    questions.forEach(function (btn) {
      var answer = document.getElementById(btn.getAttribute("aria-controls"));
      if (!answer) return;
      btn.addEventListener("click", function () {
        var isOpen = btn.getAttribute("aria-expanded") === "true";

        questions.forEach(function (other) {
          if (other === btn) return;
          other.setAttribute("aria-expanded", "false");
          var otherAnswer = document.getElementById(other.getAttribute("aria-controls"));
          if (otherAnswer) otherAnswer.style.maxHeight = null;
        });

        btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
        answer.style.maxHeight = isOpen ? null : answer.scrollHeight + "px";
      });
    });
  }

  /* ---------------- Button ripple ---------------- */
  function initRipple() {
    document.querySelectorAll(".btn").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        var rect = btn.getBoundingClientRect();
        btn.style.setProperty("--rx", (e.clientX - rect.left) + "px");
        btn.style.setProperty("--ry", (e.clientY - rect.top) + "px");
        btn.classList.remove("rippling");
        void btn.offsetWidth; /* restart animation */
        btn.classList.add("rippling");
      });
    });
  }

  /* ---------------- Magnetic buttons (desktop only) ---------------- */
  function initMagnetic() {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    document.querySelectorAll(".magnetic").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var rect = btn.getBoundingClientRect();
        var x = e.clientX - rect.left - rect.width / 2;
        var y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = "translate(" + x * 0.18 + "px," + y * 0.35 + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* ---------------- Hero portrait subtle parallax ---------------- */
  function initHeroParallax() {
    var portrait = document.getElementById("heroPortrait");
    if (!portrait || window.matchMedia("(pointer: coarse)").matches) return;
    var hero = document.querySelector(".hero");
    if (!hero) return;
    hero.addEventListener("mousemove", function (e) {
      var rect = hero.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      portrait.style.transform = "rotate(" + (x * 2) + "deg) translate(" + (x * 8) + "px," + (y * 8) + "px)";
    });
    hero.addEventListener("mouseleave", function () {
      portrait.style.transform = "";
    });
  }

  /* ---------------- Page loader ---------------- */
  function initLoader() {
    var loader = document.getElementById("loader");
    if (!loader) return;
    window.addEventListener("load", function () {
      setTimeout(function () {
        loader.classList.add("is-hidden");
      }, 250);
    });
  }

  /* ---------------- Init ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    initLang();
    initHeader();
    initMobileNav();
    initReveal();
    initFAQ();
    initRipple();
    initMagnetic();
    initHeroParallax();
  });
  initLoader();
})();

