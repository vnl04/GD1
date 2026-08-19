/**
 * render.js
 * Main render engine: reads JSON spec, applies theme, loops sections[],
 * dispatches to the correct component.
 *
 * Security: spec data is NEVER passed to innerHTML directly.
 * All components receive plain data objects and must use safe DOM APIs.
 *
 * Usage: WeddingRender.init(spec, containerElement)
 */
(function (global) {
  'use strict';

  // Whitelist of valid section types (AI cannot add new types)
  var SECTION_WHITELIST = [
    'hero',
    'invitation_text',
    'family_info',
    'datetime',
    'location',
    'gallery',
    'rsvp_form',
    'gift',
    'thank_you'
  ];

  // Map section type → component renderer function
  var COMPONENT_MAP = {
    hero:            function () { return global.WeddingComponents && global.WeddingComponents.Hero; },
    invitation_text: function () { return global.WeddingComponents && global.WeddingComponents.InvitationText; },
    family_info:     function () { return global.WeddingComponents && global.WeddingComponents.FamilyInfo; },
    datetime:        function () { return global.WeddingComponents && global.WeddingComponents.DateTime; },
    location:        function () { return global.WeddingComponents && global.WeddingComponents.Location; },
    gallery:         function () { return global.WeddingComponents && global.WeddingComponents.Gallery; },
    rsvp_form:       function () { return global.WeddingComponents && global.WeddingComponents.RSVPForm; },
    gift:            function () { return global.WeddingComponents && global.WeddingComponents.Gift; },
    thank_you:       function () { return global.WeddingComponents && global.WeddingComponents.ThankYou; }
  };

  /**
   * Main entry point.
   * @param {Object} spec        - Full JSON spec object
   * @param {HTMLElement} root   - DOM node to render into
   */
  function init(spec, root) {
    if (!spec || typeof spec !== 'object') {
      console.error('[RenderEngine] Invalid spec object.');
      return;
    }
    if (!root || !(root instanceof HTMLElement)) {
      console.error('[RenderEngine] Invalid root element.');
      return;
    }

    // 1. Apply theme token
    if (global.WeddingThemeLoader) {
      global.WeddingThemeLoader.apply(spec.theme_token || {});
    }

    // 2. Apply background motif class on body based on spec (already done by theme_loader,
    //    but also set a data attribute for motif-specific patterns)
    if (spec.type) {
      document.body.setAttribute('data-invite-type', spec.type);
    }

    // 3. Store music_url globally for hero component to pick up
    global._weddingMusicUrl = spec.music_url || null;

    // 4. Clear root before render
    while (root.firstChild) {
      root.removeChild(root.firstChild);
    }

    // 5. Loop sections
    var sections = Array.isArray(spec.sections) ? spec.sections : [];

    sections.forEach(function (sectionData, index) {
      var type = sectionData && sectionData.type;

      // Skip unknown types silently
      if (!type || SECTION_WHITELIST.indexOf(type) === -1) {
        console.warn('[RenderEngine] Unknown section type "' + type + '" at index ' + index + ' — skipped.');
        return;
      }

      // Get component renderer
      var componentFn = COMPONENT_MAP[type] && COMPONENT_MAP[type]();
      if (typeof componentFn !== 'function') {
        console.warn('[RenderEngine] Component for "' + type + '" not loaded — skipped.');
        return;
      }

      // Create section wrapper
      var sectionEl = document.createElement('section');
      sectionEl.setAttribute('data-section-type', type);
      sectionEl.setAttribute('data-section-index', String(index));
      sectionEl.id = 'section-' + type;

      // Render component into wrapper (component receives sectionData + wrapper element)
      try {
        componentFn(sectionData, sectionEl);
        root.appendChild(sectionEl);
      } catch (err) {
        console.error('[RenderEngine] Error rendering section "' + type + '":', err);
        // Still skip — don't crash the whole page
      }
    });

    // 6. Init music player (after all sections rendered, hero may have placed the button)
    initMusicPlayer();

    console.info('[RenderEngine] Rendered ' + sections.length + ' sections successfully.');
  }

  /**
   * Music player: no autoplay (browser policy on mobile).
   * Hero component creates a button#music-player-btn.
   * We wire up Audio here.
   */
  function initMusicPlayer() {
    var musicUrl = global._weddingMusicUrl;
    var btn = document.getElementById('music-player-btn');
    if (!btn || !musicUrl) return;

    var audio = new Audio(musicUrl);
    audio.loop = true;
    audio.volume = 0.6;
    var isPlaying = false;

    btn.setAttribute('aria-label', 'Bật nhạc nền');
    btn.addEventListener('click', function () {
      if (isPlaying) {
        audio.pause();
        isPlaying = false;
        btn.classList.remove('playing');
        btn.setAttribute('aria-label', 'Bật nhạc nền');
        btn.textContent = '♪';
      } else {
        audio.play().then(function () {
          isPlaying = true;
          btn.classList.add('playing');
          btn.setAttribute('aria-label', 'Tắt nhạc nền');
          btn.textContent = '♫';
        }).catch(function (err) {
          console.warn('[MusicPlayer] Không thể phát nhạc:', err.message);
        });
      }
    });
  }

  global.WeddingRender = { init: init };

})(window);
