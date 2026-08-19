/**
 * thank_you.js — Thank You / Footer section
 * Props: message, contact_info
 * Anti-XSS: textContent only
 */
(function (global) {
  'use strict';
  global.WeddingComponents = global.WeddingComponents || {};

  function safe(v) { return typeof v === 'string' ? v : ''; }

  function ThankYou(data, el) {
    el.className = 'thankyou-section';

    var container = document.createElement('div');
    container.className = 'section-container text-center';

    // Decorative top wave
    var wave = document.createElement('div');
    wave.className = 'thankyou-wave';
    wave.setAttribute('aria-hidden', 'true');
    el.appendChild(wave);

    // Content wrapper
    var content = document.createElement('div');
    content.className = 'thankyou-content';

    // Heart icon
    var heartIcon = document.createElement('div');
    heartIcon.className = 'thankyou-heart';
    heartIcon.setAttribute('aria-hidden', 'true');
    heartIcon.textContent = '♥';
    content.appendChild(heartIcon);

    // Title
    var title = document.createElement('h2');
    title.className = 'text-title text-heading thankyou-title';
    title.textContent = 'Trân Trọng Cảm Ơn';
    content.appendChild(title);

    // Divider
    var divider = document.createElement('div');
    divider.className = 'section-divider';
    var d1 = document.createElement('span'); d1.className = 'section-divider-line';
    var dm = document.createElement('span'); dm.className = 'section-divider-icon'; dm.textContent = '◆';
    var d2 = document.createElement('span'); d2.className = 'section-divider-line';
    divider.appendChild(d1); divider.appendChild(dm); divider.appendChild(d2);
    content.appendChild(divider);

    // Thank you message
    var msg = document.createElement('p');
    msg.className = 'thankyou-message';
    msg.textContent = safe(data.message) || 'Cảm ơn quý khách đã đến chung vui cùng chúng tôi.';
    content.appendChild(msg);

    // Contact info
    if (data.contact_info) {
      var contactEl = document.createElement('p');
      contactEl.className = 'thankyou-contact';
      contactEl.textContent = safe(data.contact_info);
      content.appendChild(contactEl);
    }

    // Footer note
    var footer = document.createElement('div');
    footer.className = 'thankyou-footer';

    var footerLine = document.createElement('p');
    footerLine.className = 'thankyou-footer-text';
    footerLine.textContent = '✦ Với tất cả tình yêu thương ✦';
    footer.appendChild(footerLine);

    content.appendChild(footer);

    container.appendChild(content);
    el.appendChild(container);
  }

  global.WeddingComponents.ThankYou = ThankYou;
})(window);
