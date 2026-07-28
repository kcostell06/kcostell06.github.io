/* =====================================================================
   main.js  —  Interactivity: theme toggle, mobile menu, scroll reveals
   =====================================================================
   WHAT JS ADDS:
   HTML = structure, CSS = looks, JavaScript = behaviour. JS lets the page
   REACT to the user — clicks, scrolling, etc. It does this by finding
   elements in the page and listening for "events".
   ===================================================================== */


/* ---------------------------------------------------------------------
   1. THEME TOGGLE (dark <-> light)
   ---------------------------------------------------------------------
   Clicking the 🌙 button adds/removes class="light" on <body>.
   Our CSS redefines the colour variables for body.light, so the whole
   page recolours. We also remember the choice in localStorage (a tiny
   per-browser storage box) so it survives page reloads.
--------------------------------------------------------------------- */
const themeToggle = document.getElementById("theme-toggle");

// On load, apply any previously saved theme.
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
  themeToggle.textContent = "☀️";
}

// addEventListener("click", fn) runs fn every time the button is clicked.
themeToggle.addEventListener("click", () => {
  // .toggle() adds the class if missing, removes it if present.
  // It returns true if the class is now present.
  const isLight = document.body.classList.toggle("light");

  // Swap the icon and save the preference.
  themeToggle.textContent = isLight ? "☀️" : "🌙";
  localStorage.setItem("theme", isLight ? "light" : "dark");
});


/* ---------------------------------------------------------------------
   2. MOBILE MENU (the ☰ burger button)
   ---------------------------------------------------------------------
   On narrow screens the nav links are hidden; the burger toggles them.
   We flip a class on the links and update aria-expanded for screen readers.
--------------------------------------------------------------------- */
const navToggle = document.getElementById("nav-toggle");
const navLinks  = document.querySelector(".nav__links");   // querySelector uses a CSS selector

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", isOpen);   // accessibility state
});

// Nice touch: close the menu after clicking any link inside it.
// querySelectorAll returns ALL matches; forEach loops over them.
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});


/* ---------------------------------------------------------------------
   3. SCROLL-IN ANIMATIONS
   ---------------------------------------------------------------------
   Anything with class="reveal" starts invisible (see CSS). We use an
   IntersectionObserver — an efficient browser tool that tells us when an
   element scrolls into view — and add "is-visible" to fade it in.
--------------------------------------------------------------------- */
const revealEls = document.querySelectorAll(".reveal, .section");

// The observer calls this function whenever a watched element's
// visibility changes. `entries` is the list of elements that changed.
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {              // is it on screen now?
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);      // animate once, then stop watching
      }
    });
  },
  { threshold: 0.1 }   // trigger when ~10% of the element is visible
);

// Mark sections as "reveal" too, then watch everything.
revealEls.forEach((el) => {
  el.classList.add("reveal");
  observer.observe(el);
});


/* ---------------------------------------------------------------------
   4. AUTO-UPDATE THE FOOTER YEAR (optional nicety)
   ---------------------------------------------------------------------
   Small example of reading/writing the page. If you add
   <span id="year"></span> in the footer, this fills in the current year
   so you never have to update it by hand.
--------------------------------------------------------------------- */
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
