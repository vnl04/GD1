/**
 * gallery.js — Photo Gallery section
 * Props: layout ('grid'|'filmstrip'|'carousel'), images[]
 * Anti-XSS: img src set via .src property, all text via textContent
 * Images: lazy-load via loading="lazy" attribute
 */
(function (global) {
  'use strict';
  global.WeddingComponents = global.WeddingComponents || {};

  // Validate image URL — must be relative path or http/https
  function isSafeImgUrl(url) {
    if (!url || typeof url !== 'string') return false;
    if (url.startsWith('/') || url.startsWith('./') || url.startsWith('../')) return true;
    return /^https?:\/\//i.test(url);
  }

  // Get frame style from body data attribute (set by theme_loader)
  function getFrameStyle() {
    return document.body.getAttribute('data-frame-style') || 'square';
  }

  // Build a single gallery image element
  function buildImg(url, index, frameStyle) {
    var figure = document.createElement('figure');
    figure.className = 'gallery-item gallery-frame--' + frameStyle;
    figure.setAttribute('aria-label', 'Ảnh cưới ' + (index + 1));

    var img = document.createElement('img');
    img.setAttribute('loading', 'lazy'); // lazy-load required
    img.setAttribute('decoding', 'async');
    img.alt = 'Ảnh cưới ' + (index + 1);
    img.width = 400;
    img.height = 400;
    // Safe: .src property, URL validated above
    img.src = url;

    // Fallback on error
    img.addEventListener('error', function () {
      img.style.display = 'none';
      var placeholder = document.createElement('div');
      placeholder.className = 'gallery-placeholder';
      placeholder.setAttribute('aria-hidden', 'true');
      placeholder.textContent = '🌸';
      figure.appendChild(placeholder);
    });

    figure.appendChild(img);
    return figure;
  }

  // ── Carousel logic ──────────────────────────────────────────────────────────
  function buildCarousel(images, grid, frameStyle) {
    grid.className = 'gallery-carousel';

    var track = document.createElement('div');
    track.className = 'carousel-track';

    images.forEach(function (url, i) {
      if (!isSafeImgUrl(url)) return;
      var slide = document.createElement('div');
      slide.className = 'carousel-slide';
      slide.appendChild(buildImg(url, i, frameStyle));
      track.appendChild(slide);
    });

    grid.appendChild(track);

    // Prev / Next buttons
    var btnPrev = document.createElement('button');
    btnPrev.className = 'carousel-btn carousel-btn--prev btn';
    btnPrev.setAttribute('aria-label', 'Ảnh trước');
    btnPrev.textContent = '‹';

    var btnNext = document.createElement('button');
    btnNext.className = 'carousel-btn carousel-btn--next btn';
    btnNext.setAttribute('aria-label', 'Ảnh tiếp theo');
    btnNext.textContent = '›';

    grid.appendChild(btnPrev);
    grid.appendChild(btnNext);

    // Dots
    var dots = document.createElement('div');
    dots.className = 'carousel-dots';
    images.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Ảnh ' + (i + 1));
      dots.appendChild(dot);
    });
    grid.appendChild(dots);

    // State
    var current = 0;
    var slides = track.querySelectorAll('.carousel-slide');
    var dotEls = dots.querySelectorAll('.carousel-dot');

    function goTo(idx) {
      current = (idx + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + (current * 100) + '%)';
      dotEls.forEach(function (d, i) {
        d.classList.toggle('active', i === current);
      });
    }

    btnPrev.addEventListener('click', function () { goTo(current - 1); });
    btnNext.addEventListener('click', function () { goTo(current + 1); });
    dotEls.forEach(function (d, i) {
      d.addEventListener('click', function () { goTo(i); });
    });

    // Touch swipe
    var startX = 0;
    track.addEventListener('touchstart', function (e) {
      startX = e.touches[0].clientX;
    }, { passive: true });
    track.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) goTo(dx < 0 ? current + 1 : current - 1);
    }, { passive: true });
  }

  function Gallery(data, el) {
    el.className = 'gallery-section section-wrapper';

    var container = document.createElement('div');
    container.className = 'section-container';

    // Header
    var icon = document.createElement('div');
    icon.className = 'gallery-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '🌺';
    container.appendChild(icon);

    var title = document.createElement('h2');
    title.className = 'text-title text-heading text-center';
    title.textContent = 'Album Ảnh Cưới';
    container.appendChild(title);

    var divider = document.createElement('div');
    divider.className = 'section-divider';
    var d1 = document.createElement('span'); d1.className = 'section-divider-line';
    var dm = document.createElement('span'); dm.className = 'section-divider-icon'; dm.textContent = '◆';
    var d2 = document.createElement('span'); d2.className = 'section-divider-line';
    divider.appendChild(d1); divider.appendChild(dm); divider.appendChild(d2);
    container.appendChild(divider);

    var images = Array.isArray(data.images) ? data.images : [];
    var layout = data.layout || 'grid';
    var frameStyle = getFrameStyle();

    var grid = document.createElement('div');

    if (layout === 'carousel') {
      buildCarousel(images, grid, frameStyle);
    } else {
      // Grid or filmstrip
      grid.className = 'gallery-grid gallery-layout--' + layout;
      images.forEach(function (url, i) {
        if (!isSafeImgUrl(url)) return;
        grid.appendChild(buildImg(url, i, frameStyle));
      });
    }

    container.appendChild(grid);
    el.appendChild(container);
  }

  global.WeddingComponents.Gallery = Gallery;
})(window);
