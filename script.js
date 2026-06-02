/* ============================================================
   PORTFOLIO — Luis Gabriel Stuermer
   Vanilla JavaScript — no frameworks.

   Modules:
   1. Navbar scroll state
   2. Mobile menu toggle
   3. Scroll reveal (IntersectionObserver)
   4. Active navigation highlighting (IntersectionObserver)
   5. Back-to-top button
   6. Footer year
   ============================================================ */

(function () {
  'use strict';

  /* --------------------------------------------------------
     1. NAVBAR SCROLL STATE
     Adds a solid/blurred background once the user scrolls.
     -------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const SCROLL_THRESHOLD = 30;

  function updateNavbarState() {
    if (!navbar) return;
    navbar.classList.toggle('is-scrolled', window.scrollY > SCROLL_THRESHOLD);
  }

  /* --------------------------------------------------------
     2. MOBILE MENU TOGGLE
     -------------------------------------------------------- */
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  function openMenu() {
    navMenu.classList.add('is-open');
    navToggle.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Fechar menu de navegação');
  }

  function closeMenu() {
    navMenu.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menu de navegação');
  }

  function toggleMenu() {
    const isOpen = navMenu.classList.contains('is-open');
    isOpen ? closeMenu() : openMenu();
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', toggleMenu);

    // Close the menu after clicking a navigation link (mobile UX).
    navMenu.querySelectorAll('.nav__link').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // Close on Escape for keyboard accessibility.
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeMenu();
    });
  }

  /* --------------------------------------------------------
     3. SCROLL REVEAL
     Elements tagged with [data-reveal] fade/slide into view.
     -------------------------------------------------------- */
  const revealElements = document.querySelectorAll('[data-reveal]');

  // Apply the per-element stagger delay defined in the markup.
  revealElements.forEach(function (element) {
    const delay = element.getAttribute('data-reveal-delay');
    if (delay) {
      element.style.setProperty('--reveal-delay', delay);
    }
  });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); // Reveal only once.
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    revealElements.forEach(function (element) {
      revealObserver.observe(element);
    });
  } else {
    // Fallback: show everything if IntersectionObserver is unsupported.
    revealElements.forEach(function (element) {
      element.classList.add('is-visible');
    });
  }

  /* --------------------------------------------------------
     4. ACTIVE NAVIGATION HIGHLIGHTING
     Highlights the nav link matching the section in view.
     -------------------------------------------------------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  function setActiveLink(sectionId) {
    navLinks.forEach(function (link) {
      const isActive = link.getAttribute('href') === '#' + sectionId;
      link.classList.toggle('is-active', isActive);
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      // Trigger when a section crosses the upper third of the viewport.
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* --------------------------------------------------------
     5. BACK-TO-TOP BUTTON
     -------------------------------------------------------- */
  const backToTop = document.getElementById('back-to-top');
  const BACK_TO_TOP_THRESHOLD = 500;

  function updateBackToTop() {
    if (!backToTop) return;
    backToTop.classList.toggle(
      'is-visible',
      window.scrollY > BACK_TO_TOP_THRESHOLD
    );
  }

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* --------------------------------------------------------
     6. FOOTER YEAR
     -------------------------------------------------------- */
  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  /* --------------------------------------------------------
     SCROLL LISTENER (throttled with requestAnimationFrame)
     Runs the scroll-dependent updates efficiently.
     -------------------------------------------------------- */
  let scrollTicking = false;

  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(function () {
      updateNavbarState();
      updateBackToTop();
      scrollTicking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // Set the correct initial state on load (e.g. when reloading mid-page).
  updateNavbarState();
  updateBackToTop();
})();
