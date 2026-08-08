/* =====================================================================
   script.js — all the interactive behaviour for the Never Junior site
   ---------------------------------------------------------------------
   TABLE OF CONTENTS
   1. Mobile hamburger menu (open / close)
   2. Navbar style change on scroll
   3. Scroll-reveal animations (IntersectionObserver)
   4. Newsletter form validation (email regex)
   5. Contact form validation (name + email + message)
   6. Footer: automatic copyright year
   =====================================================================

   NOTE: this file is loaded at the very end of <body> in index.html,
   so every element below already exists by the time this code runs.
   That is why we don't need DOMContentLoaded here.
   ===================================================================== */


/* ---------------------------------------------------------------------
   1. MOBILE HAMBURGER MENU
   Clicking the hamburger toggles two CSS classes:
     - .active on the button  → the three bars morph into an "X"
     - .open   on the menu    → the menu panel slides in from the right
   We also update aria-expanded so screen readers know the menu state.
   --------------------------------------------------------------------- */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

function closeMenu() {
  navLinks.classList.remove("open");
  hamburger.classList.remove("active");
  hamburger.setAttribute("aria-expanded", "false");
}

hamburger.addEventListener("click", function () {
  // classList.toggle() adds the class if missing, removes it if present,
  // and returns true when the class is now present (i.e. menu is open).
  const isOpen = navLinks.classList.toggle("open");
  hamburger.classList.toggle("active");
  hamburger.setAttribute("aria-expanded", String(isOpen));
});

// Close the menu when any nav link is clicked (so the page can scroll)
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", closeMenu);
});

// Close the menu when the Escape key is pressed (keyboard accessibility)
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeMenu();
  }
});


/* ---------------------------------------------------------------------
   2. NAVBAR STYLE CHANGE ON SCROLL
   The navbar starts transparent (over the hero image). Once the user
   scrolls more than 40px we add the .scrolled class, which gives it a
   solid cream background + shadow (see style.css, section 4).
   --------------------------------------------------------------------- */
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", function () {
  // window.scrollY = how many pixels the page is scrolled down
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});


/* ---------------------------------------------------------------------
   3. SCROLL-REVEAL ANIMATIONS
   Elements with the .reveal class start invisible (CSS: opacity 0).
   An IntersectionObserver watches them; when 15% of an element enters
   the viewport we add .visible, which fades + slides it into place.
   We unobserve each element afterwards so it only animates once.
   --------------------------------------------------------------------- */
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target); // animate once, then stop watching
      }
    });
  },
  { threshold: 0.15 } // fire when 15% of the element is visible
);

revealElements.forEach(function (el) {
  revealObserver.observe(el);
});


/* ---------------------------------------------------------------------
   4. NEWSLETTER FORM VALIDATION
   ---------------------------------------------------------------------
   THE EMAIL REGEX, piece by piece:

     /^[^\s@]+@[^\s@]+\.[^\s@]+$/

     ^        start of the string
     [^\s@]+  one or more characters that are NOT whitespace (\s) and
              NOT "@"           →  the local part, e.g. "jane.doe"
     @        a literal "@" symbol
     [^\s@]+  the domain name, e.g. "example"
     \.       a literal dot (escaped, because "." alone means "any char")
     [^\s@]+  the top-level domain, e.g. "com"
     $        end of the string

   It is intentionally simple — good enough for a front-end sanity check.
   Real confirmation should always happen on a server (send a confirm
   email), because a regex can never prove an inbox actually exists.
   --------------------------------------------------------------------- */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const newsletterForm = document.getElementById("newsletter-form");
const newsletterInput = document.getElementById("newsletter-email");
const newsletterMessage = document.getElementById("newsletter-message");

/**
 * showStatus — writes a message under the form and styles it.
 * @param {HTMLElement} el   the <p> that displays the message
 * @param {string} text      the message to show
 * @param {boolean} isOk     true = success styling, false = error styling
 */
function showStatus(el, text, isOk) {
  el.textContent = text;
  // className replaces ALL classes, so an old "error" can never linger
  // after a success (and vice versa).
  el.className = "form-status " + (isOk ? "success" : "error");
}

newsletterForm.addEventListener("submit", function (event) {
  // A form submit reloads the page by default — stop that, we handle it.
  event.preventDefault();

  // .trim() removes leading/trailing spaces the user might have typed
  const email = newsletterInput.value.trim();

  if (email === "") {
    showStatus(newsletterMessage, "Please enter your email address first.", false);
  } else if (!EMAIL_REGEX.test(email)) {
    // .test() returns true if the string matches the regex
    showStatus(
      newsletterMessage,
      "Hmm, that doesn't look like a valid email — try something like name@example.com.",
      false
    );
  } else {
    // Valid email! In a real site we would send it to a server here
    // (e.g. with fetch()). For this demo we just show a success message.
    showStatus(
      newsletterMessage,
      "Welcome aboard! Check your inbox to confirm your subscription. ❦",
      true
    );
    newsletterForm.reset(); // clear the input
  }
});


/* ---------------------------------------------------------------------
   5. CONTACT FORM VALIDATION
   Three fields, three rules:
     - name    → at least 2 characters
     - email   → must match the same EMAIL_REGEX as above
     - message → at least 10 characters (so "hi" doesn't count)
   Each failing field gets an .invalid class (red border, via CSS) and
   an error hint in its .field-error <span>. Errors clear as you type.
   --------------------------------------------------------------------- */
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("contact-name");
const emailInput = document.getElementById("contact-email");
const messageInput = document.getElementById("contact-message");
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const contactStatus = document.getElementById("contact-status");

/**
 * markField — flags (or clears) one field as invalid.
 * @param {HTMLElement} input  the input/textarea element
 * @param {HTMLElement} span   the .field-error span below it
 * @param {string} msg         error text ("" clears the error)
 * @returns {boolean}          true when the field is valid
 */
function markField(input, span, msg) {
  span.textContent = msg;
  input.classList.toggle("invalid", msg !== "");
  return msg === "";
}

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  // Validate all three fields (we call all three BEFORE short-circuiting
  // with &&, so every error shows at once instead of one at a time).
  const nameOk = markField(
    nameInput,
    nameError,
    name.length >= 2 ? "" : "Please tell me your name (at least 2 characters)."
  );
  const emailOk = markField(
    emailInput,
    emailError,
    EMAIL_REGEX.test(email) ? "" : "Please enter a valid email address."
  );
  const messageOk = markField(
    messageInput,
    messageError,
    message.length >= 10 ? "" : "A few more words, please (at least 10 characters)."
  );

  if (nameOk && emailOk && messageOk) {
    showStatus(
      contactStatus,
      "Thank you — your message is on its way. I read every letter. ❦",
      true
    );
    contactForm.reset();
  } else {
    showStatus(contactStatus, "Please fix the highlighted fields above.", false);
  }
});

// Clear a field's error as soon as the user starts fixing it
[nameInput, emailInput, messageInput].forEach(function (input) {
  input.addEventListener("input", function () {
    input.classList.remove("invalid");
    const errorSpan = document.getElementById(input.id.replace("contact-", "") + "-error");
    if (errorSpan) errorSpan.textContent = "";
  });
});


/* ---------------------------------------------------------------------
   6. FOOTER: AUTOMATIC COPYRIGHT YEAR
   Instead of hard-coding "2026", we read the current year from the
   visitor's clock — the footer never goes stale.
   --------------------------------------------------------------------- */
document.getElementById("year").textContent = new Date().getFullYear();
