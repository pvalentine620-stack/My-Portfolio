/* ==========================================================================
   Portfolio Interactive Scripts
   Clean, beginner-friendly vanilla JavaScript
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initScrollReveal();
  initActiveNavHighlight();
  initProjectModal();
  initServiceQuickFill();
  initCopyEmail();
  initContactForm();
  updateFooterYear();
});

/* --------------------------------------------------------------------------
   1. Mobile Navigation Menu
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggleBtn || !nav) return;

  const navLinks = nav.querySelectorAll(".nav-link");

  function setMenuOpen(isOpen) {
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    nav.classList.toggle("is-open", isOpen);
  }

  toggleBtn.addEventListener("click", () => {
    const isCurrentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isCurrentlyOpen);
  });

  // Close menu when a navigation link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  // Close menu on Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });

  // Close menu when clicking outside the header
  document.addEventListener("click", (event) => {
    if (
      nav.classList.contains("is-open") &&
      !nav.contains(event.target) &&
      !toggleBtn.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  // Reset mobile menu state on desktop resize
  window.addEventListener("resize", () => {
    if (window.innerWidth > 720 && nav.classList.contains("is-open")) {
      setMenuOpen(false);
    }
  });
}

/* --------------------------------------------------------------------------
   2. Scroll Reveal Animations
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!revealItems.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   3. Highlight Active Navigation Link on Scroll
   -------------------------------------------------------------------------- */
function initActiveNavHighlight() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("is-active", isMatch);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

/* --------------------------------------------------------------------------
   4. Project Details Modal
   -------------------------------------------------------------------------- */
function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const openButtons = document.querySelectorAll(".js-project-preview");
  if (!modal || !openButtons.length) return;

  const titleEl = document.getElementById("modal-title");
  const statusEl = document.getElementById("modal-status");
  const descEl = document.getElementById("modal-description");
  const techEl = document.getElementById("modal-tech");
  const closeBtn = document.getElementById("modal-close");
  const okBtn = document.getElementById("modal-ok");

  let lastTrigger = null;

  function openModal(button) {
    lastTrigger = button;
    titleEl.textContent = button.dataset.title || "Practice Project";
    statusEl.textContent = button.dataset.status || "Practice Project";
    descEl.textContent = button.dataset.description || "";
    techEl.textContent = button.dataset.tech || "";

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    lastTrigger?.focus();
  }

  openButtons.forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn));
  });

  closeBtn?.addEventListener("click", closeModal);
  okBtn?.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   5. Pre-fill Contact Message When Clicking a Service Link
   -------------------------------------------------------------------------- */
function initServiceQuickFill() {
  const serviceLinks = document.querySelectorAll(".js-service-select");
  const messageField = document.getElementById("message");
  if (!serviceLinks.length || !messageField) return;

  serviceLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const serviceName = link.dataset.service || "a website";
      if (!messageField.value.trim()) {
        messageField.value = `Hi! I'd like to talk about ${serviceName}.`;
      }
      // Focus the message box slightly after smooth scroll begins
      setTimeout(() => messageField.focus(), 350);
    });
  });
}

/* --------------------------------------------------------------------------
   6. Copy Email Button
   -------------------------------------------------------------------------- */
function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  const emailEl = document.getElementById("email-text");
  if (!copyBtn || !emailEl) return;

  let resetTimer = null;

  copyBtn.addEventListener("click", async () => {
    const email = emailEl.textContent.trim();

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        // Fallback for older browsers or file:// restrictions
        const tempInput = document.createElement("input");
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        tempInput.remove();
      }

      copyBtn.textContent = "Copied!";
    } catch {
      copyBtn.textContent = "Use email link";
    }

    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      copyBtn.textContent = "Copy";
    }, 2000);
  });
}

/* --------------------------------------------------------------------------
   7. Contact Form Validation & Submission Feedback
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  if (!form || !statusEl) return;

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  function setStatus(message, type) {
    statusEl.textContent = message;
    statusEl.classList.remove("is-success", "is-error");
    if (type) {
      statusEl.classList.add(type);
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      setStatus("Please enter your name.", "is-error");
      nameInput.focus();
      return;
    }

    if (!emailPattern.test(email)) {
      setStatus("Please enter a valid email address.", "is-error");
      emailInput.focus();
      return;
    }

    if (message.length < 10) {
      setStatus("Please write a short message (at least 10 characters).", "is-error");
      messageInput.focus();
      return;
    }

    // Front-end demo confirmation (connect a service like Formspree to send emails)
    setStatus(
      `Thanks, ${name}! Your message has been prepared. (Tip: connect a form backend or use the email link on the left to receive live messages.)`,
      "is-success"
    );
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   8. Dynamic Footer Year
   -------------------------------------------------------------------------- */
function updateFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
