/**
 * Presentation Mode Controller
 * Handles full-screen PPT stage, 1920x1080 auto-fit scaling, restrained fade transitions,
 * click-to-advance with interactive exclusion, keyboard shortcuts, and bottom-right controls.
 */
(function () {
  const config = window.PORTFOLIO_CONFIG;

  class PresentationController {
    constructor() {
      this.slides = Array.from(document.querySelectorAll('.slide'));
      this.totalSlides = this.slides.length;
      this.currentIndex = 0;
      this.isActive = false;

      // DOM elements
      this.enterBtn = document.getElementById('enterPresentationBtn');
      this.prevBtn = document.getElementById('presPrevBtn');
      this.nextBtn = document.getElementById('presNextBtn');
      this.exitBtn = document.getElementById('presExitBtn');
      this.counterEl = document.getElementById('presCounter');
      this.progressBar = document.getElementById('presProgressBar');
      this.restartBtn = document.getElementById('restartDeckBtn');
      this.closingExitBtn = document.getElementById('closingExitBtn');

      // Bind handlers
      this.handleResize = this.updateScale.bind(this);
      this.handleKeyDown = this.onKeyDown.bind(this);
      this.handleStageClick = this.onStageClick.bind(this);
      this.handleFullscreenChange = this.onFullscreenChange.bind(this);

      this.init();
    }

    init() {
      if (this.enterBtn) {
        this.enterBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const visibleIndex = this.detectCurrentVisibleSlide();
          this.enter(visibleIndex);
        });
      }

      if (this.prevBtn) {
        this.prevBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.prev();
        });
      }

      if (this.nextBtn) {
        this.nextBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.next();
        });
      }

      if (this.exitBtn) {
        this.exitBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.exit();
        });
      }

      if (this.restartBtn) {
        this.restartBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (this.isActive) {
            this.goTo(0);
          } else {
            this.slides[0]?.scrollIntoView({ behavior: 'smooth' });
          }
        });
      }

      if (this.closingExitBtn) {
        this.closingExitBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (this.isActive) {
            this.exit();
          } else {
            this.slides[0]?.scrollIntoView({ behavior: 'smooth' });
          }
        });
      }

      window.addEventListener('resize', this.handleResize);
      document.addEventListener('fullscreenchange', this.handleFullscreenChange);
    }

    /**
     * Detect which slide is currently most visible in Website Mode
     * so entering Presentation Mode starts on the user's current section.
     */
    detectCurrentVisibleSlide() {
      const viewportCenter = window.innerHeight / 2;
      let bestIndex = 0;
      let minDistance = Infinity;

      this.slides.forEach((slide, idx) => {
        const rect = slide.getBoundingClientRect();
        const slideCenter = rect.top + rect.height / 2;
        const distance = Math.abs(slideCenter - viewportCenter);
        if (distance < minDistance) {
          minDistance = distance;
          bestIndex = idx;
        }
      });

      return bestIndex;
    }

    /**
     * Calculate exact scale factor so the 1920x1080 FHD canvas fits
     * inside any viewport (100vw x 100dvh) with zero clipping or overflow.
     */
    updateScale() {
      if (!this.isActive) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const baseW = config.presentationCanvas.width;
      const baseH = config.presentationCanvas.height;

      const scale = Math.min(vw / baseW, vh / baseH);
      document.documentElement.style.setProperty('--pres-scale', scale.toFixed(5));
    }

    enter(startIndex = 0) {
      if (this.isActive) return;

      this.isActive = true;
      this.currentIndex = Math.max(0, Math.min(startIndex, this.totalSlides - 1));

      document.documentElement.classList.add('presentation-mode');
      document.body.classList.add('presentation-mode');

      this.updateScale();
      this.renderActiveSlide();

      document.addEventListener('keydown', this.handleKeyDown);
      document.addEventListener('click', this.handleStageClick);

      // Request native Fullscreen API gracefully (falls back cleanly if blocked)
      if (config.useNativeFullscreen && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {
          // Non-fatal: 100vw x 100dvh presentation stage works identically without native fullscreen
        });
      }
    }

    exit() {
      if (!this.isActive) return;

      const exitTargetSlide = this.slides[this.currentIndex];
      this.isActive = false;

      document.documentElement.classList.remove('presentation-mode');
      document.body.classList.remove('presentation-mode');
      this.slides.forEach((s) => s.classList.remove('is-active'));

      document.removeEventListener('keydown', this.handleKeyDown);
      document.removeEventListener('click', this.handleStageClick);

      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }

      // Return smoothly to the slide the presenter exited from
      if (exitTargetSlide) {
        requestAnimationFrame(() => {
          exitTargetSlide.scrollIntoView({ behavior: 'auto' });
        });
      }
    }

    onFullscreenChange() {
      // If user pressed ESC to leave native browser fullscreen, sync exit of Presentation Mode
      if (!document.fullscreenElement && this.isActive) {
        // Only exit if fullscreen was previously entered; avoid premature exit if fullscreen was denied
        if (this.wasFullscreen) {
          this.wasFullscreen = false;
          this.exit();
        }
      } else if (document.fullscreenElement) {
        this.wasFullscreen = true;
        this.updateScale();
      }
    }

    goTo(index) {
      if (!this.isActive) return;
      const clamped = Math.max(0, Math.min(index, this.totalSlides - 1));
      if (clamped === this.currentIndex) return;

      this.currentIndex = clamped;
      this.renderActiveSlide();
    }

    next() {
      // Strictly do NOT wrap to slide 1 on the last slide
      if (this.currentIndex < this.totalSlides - 1) {
        this.goTo(this.currentIndex + 1);
      }
    }

    prev() {
      if (this.currentIndex > 0) {
        this.goTo(this.currentIndex - 1);
      }
    }

    renderActiveSlide() {
      this.slides.forEach((slide, idx) => {
        const isCurrent = idx === this.currentIndex;
        slide.classList.toggle('is-active', isCurrent);
        slide.setAttribute('aria-hidden', String(!isCurrent));
      });

      const currentStr = String(this.currentIndex + 1).padStart(2, '0');
      const totalStr = String(this.totalSlides).padStart(2, '0');

      if (this.counterEl) {
        this.counterEl.innerHTML = `<strong>${currentStr}</strong> / ${totalStr}`;
      }

      if (this.prevBtn) {
        this.prevBtn.disabled = this.currentIndex === 0;
      }

      if (this.nextBtn) {
        this.nextBtn.disabled = this.currentIndex === this.totalSlides - 1;
      }

      if (this.progressBar) {
        const pct = ((this.currentIndex + 1) / this.totalSlides) * 100;
        this.progressBar.style.width = `${pct}%`;
      }
    }

    onKeyDown(e) {
      if (!this.isActive) return;

      // Do not hijack keys if focus is inside text inputs
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === 'input' && document.activeElement.type !== 'range') return;
      if (tag === 'textarea' || tag === 'select') return;

      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ':
          e.preventDefault();
          this.next();
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault();
          this.prev();
          break;
        case 'Escape':
          e.preventDefault();
          this.exit();
          break;
        case 'Home':
          e.preventDefault();
          this.goTo(0);
          break;
        case 'End':
          e.preventDefault();
          this.goTo(this.totalSlides - 1);
          break;
        default:
          break;
      }
    }

    onStageClick(e) {
      if (!this.isActive) return;

      // Ignore non-primary mouse buttons
      if (e.button !== 0) return;

      // Ignore if user dragged to select text
      const selection = window.getSelection();
      if (selection && selection.toString().trim().length > 0) return;

      // Exclude links, buttons, inputs, media controls, and [data-interactive] areas
      if (e.target.closest(config.interactiveSelectors)) {
        return;
      }

      // On the last slide, general clicks must NOT wrap around to slide 1
      if (this.currentIndex >= this.totalSlides - 1) {
        return;
      }

      this.next();
    }
  }

  window.PresentationController = PresentationController;
})();
