(function () {
  "use strict";

  const header = document.getElementById("header");
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  if (!header || !nav || !navToggle) return;

  document.documentElement.classList.add("js-animations");
  const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");
  const revealElements = document.querySelectorAll(".reveal");

  /* Header scroll state */
  function updateHeader() {
    if (window.scrollY > 40) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* Mobile navigation */
  function closeNav() {
    nav.classList.remove("is-open");
    navToggle.classList.remove("is-active");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    document.body.style.overflow = "";
  }

  function openNav() {
    nav.classList.add("is-open");
    navToggle.classList.add("is-active");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close menu");
    document.body.style.overflow = "hidden";
  }

  navToggle.addEventListener("click", function () {
    if (nav.classList.contains("is-open")) {
      closeNav();
    } else {
      openNav();
    }
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      closeNav();
    }
  });

  /* Scroll reveal */
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      rootMargin: "0px 0px -8% 0px",
      threshold: 0.12,
    }
  );

  revealElements.forEach(function (el, index) {
    el.style.transitionDelay = Math.min(index * 0.06, 0.4) + "s";
    revealObserver.observe(el);
  });

  /* Stagger hero reveals on load */
  window.addEventListener("load", function () {
    const heroReveals = document.querySelectorAll(".hero .reveal");
    heroReveals.forEach(function (el, i) {
      setTimeout(function () {
        el.classList.add("is-visible");
      }, 150 + i * 120);
    });
  });

  /* Contact form (demo — no backend) */
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      formNote.className = "form-note";

      if (!name || !email || !message) {
        formNote.textContent = "Please fill in all fields.";
        formNote.classList.add("error");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formNote.textContent = "Please enter a valid email address.";
        formNote.classList.add("error");
        return;
      }

      formNote.textContent =
        "Thank you, " +
        name.split(" ")[0] +
        "! We'll reply to your inquiry within two hours.";
      formNote.classList.add("success");
      contactForm.reset();

      setTimeout(function () {
        formNote.textContent = "";
        formNote.className = "form-note";
      }, 6000);
    });
  }

  /* Smooth active nav highlight on scroll (optional polish) */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav__link");

  function setActiveNav() {
    const scrollPos = window.scrollY + 120;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.toggle(
            "is-active",
            link.getAttribute("href") === "#" + id
          );
        });
      }
    });
  }

  window.addEventListener("scroll", setActiveNav, { passive: true });

  /* Gallery card click — gentle feedback */
  document.querySelectorAll(".gallery-card").forEach(function (card) {
    card.addEventListener("click", function () {
      card.style.transform = "scale(0.98)";
      setTimeout(function () {
        card.style.transform = "";
      }, 150);
    });
  });
})();
