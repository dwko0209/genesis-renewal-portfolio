/**
 * Interactive Components (Work identically in Website Mode & Presentation Mode)
 * - Slide 06: Color Swatch HEX Copy
 * - Slide 07: Before & After Comparison Slider + Preset Buttons
 * - Slide 08: Key Experience Tab Switcher
 * - Slide 09: Final Design Desktop / Mobile Viewport Switcher
 */
(function () {
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 1800);
  }

  function initColorSwatches() {
    const swatches = document.querySelectorAll('[data-copy-hex]');
    swatches.forEach((btn) => {
      btn.addEventListener('click', () => {
        const hex = btn.getAttribute('data-copy-hex');
        if (!hex) return;

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(hex).then(() => {
            showToast(`COPIED  ${hex}`);
          }).catch(() => {
            showToast(`COLOR  ${hex}`);
          });
        } else {
          showToast(`COLOR  ${hex}`);
        }
      });
    });
  }

  function initBeforeAfterSlider() {
    const frame = document.getElementById('compareFrame');
    const range = document.getElementById('compareRange');
    const presetBtns = document.querySelectorAll('[data-compare-preset]');

    if (!frame || !range) return;

    const updateSplit = (value) => {
      const clamped = Math.max(0, Math.min(100, Number(value)));
      frame.style.setProperty('--split', `${clamped}%`);
      range.value = String(clamped);

      presetBtns.forEach((btn) => {
        const preset = Number(btn.getAttribute('data-compare-preset'));
        btn.classList.toggle('is-active', preset === clamped);
      });
    };

    range.addEventListener('input', (e) => {
      updateSplit(e.target.value);
    });

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        updateSplit(btn.getAttribute('data-compare-preset'));
      });
    });
  }

  function initExperienceTabs() {
    const tabs = document.querySelectorAll('[data-exp-target]');
    const panels = document.querySelectorAll('.exp-panel');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const targetId = tab.getAttribute('data-exp-target');

        tabs.forEach((t) => {
          const isActive = t === tab;
          t.classList.toggle('is-active', isActive);
          t.setAttribute('aria-selected', String(isActive));
        });

        panels.forEach((panel) => {
          panel.classList.toggle('is-active', panel.id === targetId);
        });
      });
    });
  }

  function initFinalDeviceSwitcher() {
    const frame = document.getElementById('finalDeviceFrame');
    const buttons = document.querySelectorAll('[data-device-view]');

    if (!frame || !buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const view = btn.getAttribute('data-device-view');
        buttons.forEach((b) => b.classList.toggle('is-active', b === btn));

        frame.classList.toggle('device-frame--desktop', view === 'desktop');
        frame.classList.toggle('device-frame--mobile', view === 'mobile');
      });
    });
  }

  window.initPortfolioInteractions = function () {
    initColorSwatches();
    initBeforeAfterSlider();
    initExperienceTabs();
    initFinalDeviceSwitcher();
  };
})();
