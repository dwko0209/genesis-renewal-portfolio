/**
 * Main Bootstrap — Website Mode Scroll Reveal, Active Header Theme & Nav Sync
 */
(function () {
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function initNavSync() {
    const header = document.getElementById('siteHeader');
    const slides = document.querySelectorAll('.slide');
    const navLinks = document.querySelectorAll('.site-nav__link');

    if (!slides.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = entry.target.getAttribute('data-slide-index');
          const theme = entry.target.getAttribute('data-theme');

          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('data-nav-slide') === idx);
          });

          if (header) {
            header.classList.toggle('is-light', theme === 'light');
          }
        });
      },
      {
        threshold: 0.52,
      }
    );

    slides.forEach((slide) => observer.observe(slide));
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.presentation = new window.PresentationController();
    window.initPortfolioInteractions();
    initScrollReveal();
    initNavSync();
  });
})();
