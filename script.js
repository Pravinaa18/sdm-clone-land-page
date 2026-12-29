/* ==========================================================================
   NEXORA — Interactive behaviour (Vanilla JS, no dependencies)
   ========================================================================== */

// Enable CSS reveal transitions only when JavaScript is running.
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initScrollEffects();
  initScrollReveal();
  initCounters();
  initContactForm();

  // Footer copyright year
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

/* --------------------------------------------------------------------------
   1. Responsive hamburger navigation
   -------------------------------------------------------------------------- */
function initNavigation() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav-links");
  if (!toggle || !nav) return;

  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  };

  toggle.addEventListener("click", () => {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Close when a navigation link is clicked
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  // Close on Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  // Close when clicking outside the header
  document.addEventListener("click", (event) => {
    if (!nav.classList.contains("open")) return;
    if (!event.target.closest(".site-header")) setMenu(false);
  });

  // Close when resizing back to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && nav.classList.contains("open")) setMenu(false);
  });
}

/* --------------------------------------------------------------------------
   2. Header elevation & active navigation highlighting
   -------------------------------------------------------------------------- */
function initScrollEffects() {
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 12);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === id);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* --------------------------------------------------------------------------
   3. Scroll reveal animations
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((item) => observer.observe(item));
}

/* --------------------------------------------------------------------------
   4. Animated statistics counters (run once when visible)
   -------------------------------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  const animate = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    const duration = 1600;
    const start = performance.now();

    const frame = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent =
        value.toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        }) + suffix;

      if (progress < 1) requestAnimationFrame(frame);
    };

    requestAnimationFrame(frame);
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach(animate);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const counter = entry.target.matches("[data-count]")
          ? entry.target
          : entry.target.querySelector("[data-count]");
        if (counter) animate(counter);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.25 }
  );

  // Observe the card rather than the small text node for reliable triggering
  counters.forEach((counter) => observer.observe(counter.closest(".stat-item") || counter));
}

/* --------------------------------------------------------------------------
   5. Contact form validation & success state
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const success = document.getElementById("form-success");
  if (!form || !success) return;

  const fields = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    message: document.getElementById("message"),
  };

  const rules = {
    name: (value) =>
      value.length >= 2 ? "" : "Please enter your full name (at least 2 characters).",
    email: (value) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
        ? ""
        : "Please enter a valid email address.",
    message: (value) =>
      value.length >= 10 ? "" : "Please enter a message of at least 10 characters.",
  };

  const showError = (key, message) => {
    const input = fields[key];
    const group = input.closest(".form-group");
    const errorEl = document.getElementById(`${key}-error`);
    group.classList.toggle("has-error", Boolean(message));
    input.setAttribute("aria-invalid", String(Boolean(message)));
    errorEl.textContent = message;
  };

  const validate = (key) => {
    const message = rules[key](fields[key].value.trim());
    showError(key, message);
    return !message;
  };

  Object.keys(fields).forEach((key) => {
    fields[key].addEventListener("blur", () => validate(key));
    fields[key].addEventListener("input", () => {
      // Clear an existing error as soon as the user starts correcting it
      if (fields[key].closest(".form-group").classList.contains("has-error")) {
        validate(key);
      }
      success.hidden = true;
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    success.hidden = true;

    const invalid = Object.keys(fields).filter((key) => !validate(key));

    if (invalid.length > 0) {
      fields[invalid[0]].focus();
      return;
    }

    success.hidden = false;
    form.reset();
    Object.keys(fields).forEach((key) => showError(key, ""));
  });
}
