/**
 * theme_loader.js
 * Reads theme_token from JSON spec and sets CSS custom properties on :root.
 * No innerHTML used — only direct DOM style manipulation.
 *
 * Usage: WeddingThemeLoader.apply(theme_token)
 */
(function (global) {
  'use strict';

  var CORNER_RADIUS_MAP = {
    sharp: '0px',
    soft: '8px',
    rounded: '20px'
  };

  /**
   * Safely set a CSS variable on :root
   * @param {string} name  - CSS variable name (with --)
   * @param {string} value - value to set
   */
  function setCSSVar(name, value) {
    if (typeof value === 'string' && value.trim() !== '') {
      document.documentElement.style.setProperty(name, value);
    }
  }

  /**
   * Apply theme_token to CSS variables on :root.
   * Only sets variables that exist in the token — missing keys keep defaults.
   * @param {Object} token - theme_token object from JSON spec
   */
  function apply(token) {
    if (!token || typeof token !== 'object') {
      console.warn('[ThemeLoader] Invalid theme_token — using CSS defaults.');
      return;
    }

    // Palette
    if (token.palette && typeof token.palette === 'object') {
      var p = token.palette;
      setCSSVar('--color-primary', p.primary);
      setCSSVar('--color-secondary', p.secondary);
      setCSSVar('--color-background', p.background);
      setCSSVar('--color-text', p.text);
    }

    // Fonts
    if (token.font && typeof token.font === 'object') {
      var f = token.font;
      if (f.heading) {
        // Wrap in quotes if multiple words (e.g. "Playfair Display")
        var headingVal = f.heading.indexOf(' ') !== -1
          ? "'" + f.heading + "', Georgia, serif"
          : f.heading + ', Georgia, serif';
        setCSSVar('--font-heading', headingVal);
      }
      if (f.body) {
        var bodyVal = f.body.indexOf(' ') !== -1
          ? "'" + f.body + "', system-ui, sans-serif"
          : f.body + ', system-ui, sans-serif';
        setCSSVar('--font-body', bodyVal);
      }
    }

    // Corner radius
    if (token.corner_radius) {
      var radiusVal = CORNER_RADIUS_MAP[token.corner_radius];
      if (radiusVal) {
        setCSSVar('--radius', radiusVal);
      }
    }

    // Background motif — add class to body
    if (token.background_motif) {
      var motifClasses = ['motif-silk-wave', 'motif-floral-frame', 'motif-watercolor', 'motif-paper-tear'];
      motifClasses.forEach(function (cls) {
        document.body.classList.remove(cls);
      });
      var motifClass = 'motif-' + token.background_motif.replace(/_/g, '-');
      document.body.classList.add(motifClass);
    }

    // Photo frame style — store as data attribute for gallery component to read
    if (token.photo_frame_style) {
      document.body.setAttribute('data-frame-style', token.photo_frame_style);
    }
  }

  global.WeddingThemeLoader = { apply: apply };

})(window);
