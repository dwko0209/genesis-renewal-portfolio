/**
 * GENESIS Main Page Renewal Portfolio — Global Configuration
 * Centralized settings for presentation canvas, transitions, and interactive exclusions.
 */
window.PORTFOLIO_CONFIG = {
  // Reference resolution for Presentation Mode auto-fit scaling (FHD 1920x1080)
  presentationCanvas: {
    width: 1920,
    height: 1080,
  },

  // Selectors that must NEVER trigger slide advance when clicked in Presentation Mode
  interactiveSelectors: [
    'a',
    'button',
    'input',
    'textarea',
    'select',
    'label',
    'video',
    'audio',
    '[role="button"]',
    '[role="tab"]',
    '[role="slider"]',
    '[data-interactive]',
    '.presentation-controls',
  ].join(', '),

  // Request browser native Fullscreen API when entering Presentation Mode
  useNativeFullscreen: true,
};
