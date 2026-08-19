/**
 * hero.js — PREMIUM REBUILD
 * Anti-XSS: textContent only
 */
(function (global) {
  'use strict';
  global.WeddingComponents = global.WeddingComponents || {};

  function safe(v) { return typeof v === 'string' ? v : ''; }

  function mk(tag, cls) { var el = document.createElement(tag); if (cls) el.className = cls; return el; }
  function txt(str) { return document.createTextNode(str); }

  function Hero(data, el) {
    el.className = 'hero-section';

    // ── Background ───────────────────────────────────────────
    var bg = mk('div', 'hero-bg');
    if (data.cover_image_url) {
      bg.style.backgroundImage = 'url("' + safe(data.cover_image_url).replace(/"/g, '%22') + '")';
    } else {
      bg.classList.add('hero-bg--gradient');
    }
    el.appendChild(bg);

    // Overlay
    el.appendChild(mk('div', 'hero-overlay'));

    // Floating decorative circles
    ['hero-deco hero-deco-1','hero-deco hero-deco-2','hero-deco hero-deco-3','hero-deco hero-deco-4'].forEach(function(c){
      el.appendChild(mk('div', c));
    });

    // Stars
    ['hero-star hero-star-1','hero-star hero-star-2','hero-star hero-star-3'].forEach(function(c){
      el.appendChild(mk('div', c));
    });

    // ── Content ──────────────────────────────────────────────
    var content = mk('div', 'hero-content');

    // Icon row (3 circles)
    var iconRow = mk('div', 'hero-icon-row');
    var ic1 = mk('div', 'hero-icon-circle hero-icon-circle--primary'); ic1.textContent = '♥'; iconRow.appendChild(ic1);
    var ic2 = mk('div', 'hero-icon-circle hero-icon-circle--white');   ic2.textContent = '✦'; iconRow.appendChild(ic2);
    var ic3 = mk('div', 'hero-icon-circle hero-icon-circle--primary'); ic3.textContent = '♥'; iconRow.appendChild(ic3);
    content.appendChild(iconRow);

    // Pre-title
    var pretitle = mk('p', 'hero-pretitle');
    pretitle.textContent = '— Trân trọng kính mời —';
    content.appendChild(pretitle);

    // Groom name (h1 for SEO)
    var groomEl = mk('h1', 'hero-groom-name');
    groomEl.textContent = safe(data.groom_name) || 'Chú Rể';
    content.appendChild(groomEl);

    // &
    var ampRow = mk('div', 'hero-amp-row');
    ampRow.appendChild(mk('span', 'hero-amp-line'));
    var ampSym = mk('span', 'hero-amp-symbol'); ampSym.textContent = '&'; ampRow.appendChild(ampSym);
    ampRow.appendChild(mk('span', 'hero-amp-line'));
    content.appendChild(ampRow);

    // Bride name
    var brideEl = mk('p', 'hero-bride-name');
    brideEl.textContent = safe(data.bride_name) || 'Cô Dâu';
    content.appendChild(brideEl);

    // Ornament (diamond shapes)
    var ornament = mk('div', 'hero-ornament');
    ornament.appendChild(mk('span', 'hero-ornament-line'));
    var gems = mk('div', 'hero-ornament-gems');
    for (var i = 0; i < 3; i++) gems.appendChild(mk('span', 'hero-ornament-gem'));
    ornament.appendChild(gems);
    ornament.appendChild(mk('span', 'hero-ornament-line'));
    content.appendChild(ornament);

    // Quote
    if (data.cover_quote) {
      var quoteEl = mk('p', 'hero-quote');
      quoteEl.textContent = safe(data.cover_quote);
      content.appendChild(quoteEl);
    }

    el.appendChild(content);

    // ── SVG Wave at bottom ───────────────────────────────────
    var wave = mk('div', 'hero-wave');
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 1440 100');
    svg.setAttribute('preserveAspectRatio', 'none');
    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    // path fill color will match the next section background — set dynamically
    path.setAttribute('d', 'M0 100L1440 100L1440 20C1440 20 1080 100 720 100C360 100 0 20 0 20Z');
    path.setAttribute('fill', 'var(--color-background)');
    svg.appendChild(path);
    wave.appendChild(svg);
    el.appendChild(wave);

    // ── Scroll mouse indicator ───────────────────────────────
    var scrollEl = mk('div', 'hero-scroll');
    scrollEl.setAttribute('aria-hidden', 'true');
    scrollEl.appendChild(mk('div', 'hero-scroll-mouse'));
    el.appendChild(scrollEl);

    // ── Music player button ──────────────────────────────────
    if (global._weddingMusicUrl) {
      var musicBtn = mk('button', 'music-player-btn');
      musicBtn.id = 'music-player-btn';
      musicBtn.setAttribute('aria-label', 'Bật nhạc nền');
      musicBtn.setAttribute('title', 'Bật / tắt nhạc nền');
      musicBtn.textContent = '♪';
      document.body.appendChild(musicBtn);
    }
  }

  global.WeddingComponents.Hero = Hero;
})(window);
