/**
 * location.js — Location / Map section
 * Props: venue_name, address, map_embed_url, map_link
 * Anti-XSS: textContent for text, iframe src set via .src property (safe)
 */
(function (global) {
  'use strict';
  global.WeddingComponents = global.WeddingComponents || {};

  function safe(v) { return typeof v === 'string' ? v : ''; }

  // Validate that a URL is safe for iframe embed (must be google maps embed)
  function isSafeMapUrl(url) {
    if (!url || typeof url !== 'string') return false;
    try {
      var parsed = new URL(url);
      return parsed.hostname === 'www.google.com' && parsed.pathname.startsWith('/maps');
    } catch (e) { return false; }
  }

  // Validate that a URL starts with http/https for safe link href
  function isSafeLink(url) {
    if (!url || typeof url !== 'string') return false;
    return /^https?:\/\//i.test(url);
  }

  function Location(data, el) {
    el.className = 'location-section section-wrapper';

    var container = document.createElement('div');
    container.className = 'section-container';

    // Header
    var icon = document.createElement('div');
    icon.className = 'location-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '📍';
    container.appendChild(icon);

    var title = document.createElement('h2');
    title.className = 'text-title text-heading text-center';
    title.textContent = 'Địa Điểm Tổ Chức';
    container.appendChild(title);

    var divider = document.createElement('div');
    divider.className = 'section-divider';
    var d1 = document.createElement('span'); d1.className = 'section-divider-line';
    var dm = document.createElement('span'); dm.className = 'section-divider-icon'; dm.textContent = '◆';
    var d2 = document.createElement('span'); d2.className = 'section-divider-line';
    divider.appendChild(d1); divider.appendChild(dm); divider.appendChild(d2);
    container.appendChild(divider);

    // Venue info card
    var infoCard = document.createElement('div');
    infoCard.className = 'location-info-card';

    var venueName = document.createElement('h3');
    venueName.className = 'location-venue-name';
    venueName.textContent = safe(data.venue_name) || 'Địa điểm tổ chức';
    infoCard.appendChild(venueName);

    var addressEl = document.createElement('p');
    addressEl.className = 'location-address';
    addressEl.textContent = safe(data.address) || '';
    infoCard.appendChild(addressEl);

    container.appendChild(infoCard);

    // Map embed iframe (safe: use .src property, validate URL)
    if (data.map_embed_url && isSafeMapUrl(data.map_embed_url)) {
      var mapWrapper = document.createElement('div');
      mapWrapper.className = 'location-map-wrapper';

      var iframe = document.createElement('iframe');
      iframe.title = 'Bản đồ địa điểm tổ chức';
      iframe.setAttribute('loading', 'lazy');
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
      iframe.style.border = '0';
      iframe.width = '100%';
      iframe.height = '300';
      // Safe: .src property (not innerHTML), URL validated above
      iframe.src = data.map_embed_url;
      mapWrapper.appendChild(iframe);

      container.appendChild(mapWrapper);
    }

    // "View on Google Maps" button
    if (data.map_link && isSafeLink(data.map_link)) {
      var mapBtn = document.createElement('a');
      mapBtn.className = 'btn btn-outline location-map-btn';
      mapBtn.rel = 'noopener noreferrer';
      mapBtn.target = '_blank';
      // Safe: .href property, URL validated to start with http/https
      mapBtn.href = data.map_link;
      var btnIcon = document.createElement('span');
      btnIcon.setAttribute('aria-hidden', 'true');
      btnIcon.textContent = '🗺️ ';
      mapBtn.appendChild(btnIcon);
      var btnText = document.createTextNode('Xem trên Google Maps');
      mapBtn.appendChild(btnText);

      var btnWrapper = document.createElement('div');
      btnWrapper.className = 'location-btn-wrapper';
      btnWrapper.appendChild(mapBtn);
      container.appendChild(btnWrapper);
    }

    el.appendChild(container);
  }

  global.WeddingComponents.Location = Location;
})(window);
