/**
 * datetime.js — Date, Time & Countdown section
 * Props: event_datetime_iso, lunar_date_text, show_countdown
 * Anti-XSS: textContent only
 */
(function (global) {
  'use strict';
  global.WeddingComponents = global.WeddingComponents || {};

  function safe(v) { return typeof v === 'string' ? v : ''; }

  // Pad number to 2 digits
  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  // Format date from ISO string
  function formatDate(isoStr) {
    try {
      var d = new Date(isoStr);
      if (isNaN(d.getTime())) return 'N/A';
      var days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
      return days[d.getDay()] + ', ' + pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + '/' + d.getFullYear();
    } catch (e) { return 'N/A'; }
  }

  function formatTime(isoStr) {
    try {
      var d = new Date(isoStr);
      if (isNaN(d.getTime())) return 'N/A';
      return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    } catch (e) { return 'N/A'; }
  }

  // Build a countdown unit block
  function buildCountdownUnit(id, label) {
    var unit = document.createElement('div');
    unit.className = 'countdown-unit';

    var num = document.createElement('span');
    num.className = 'countdown-number';
    num.id = id;
    num.textContent = '00';
    unit.appendChild(num);

    var lbl = document.createElement('span');
    lbl.className = 'countdown-label';
    lbl.textContent = label;
    unit.appendChild(lbl);

    return unit;
  }

  function startCountdown(targetIso, daysEl, hoursEl, minsEl, secsEl, messageEl) {
    var target = new Date(targetIso).getTime();

    function tick() {
      var now = Date.now();
      var diff = target - now;

      if (diff <= 0) {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minsEl.textContent = '00';
        secsEl.textContent = '00';
        if (messageEl) messageEl.textContent = '🎉 Hôm nay là ngày trọng đại!';
        return;
      }

      var days  = Math.floor(diff / 86400000);
      var hours = Math.floor((diff % 86400000) / 3600000);
      var mins  = Math.floor((diff % 3600000) / 60000);
      var secs  = Math.floor((diff % 60000) / 1000);

      daysEl.textContent  = pad2(days);
      hoursEl.textContent = pad2(hours);
      minsEl.textContent  = pad2(mins);
      secsEl.textContent  = pad2(secs);

      setTimeout(tick, 1000);
    }

    tick();
  }

  function DateTime(data, el) {
    el.className = 'datetime-section section-wrapper';

    var container = document.createElement('div');
    container.className = 'section-container text-center';

    // Header
    var icon = document.createElement('div');
    icon.className = 'datetime-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '📅';
    container.appendChild(icon);

    var title = document.createElement('h2');
    title.className = 'text-title text-heading';
    title.textContent = 'Thời Gian Tổ Chức';
    container.appendChild(title);

    var divider = document.createElement('div');
    divider.className = 'section-divider';
    var d1 = document.createElement('span'); d1.className = 'section-divider-line';
    var dm = document.createElement('span'); dm.className = 'section-divider-icon'; dm.textContent = '◆';
    var d2 = document.createElement('span'); d2.className = 'section-divider-line';
    divider.appendChild(d1); divider.appendChild(dm); divider.appendChild(d2);
    container.appendChild(divider);

    // Date card
    var dateCard = document.createElement('div');
    dateCard.className = 'datetime-card';

    // Solar date
    var solarDate = document.createElement('p');
    solarDate.className = 'datetime-solar';
    solarDate.textContent = formatDate(safe(data.event_datetime_iso));
    dateCard.appendChild(solarDate);

    // Time
    var timeEl = document.createElement('p');
    timeEl.className = 'datetime-time';
    timeEl.textContent = formatTime(safe(data.event_datetime_iso));
    dateCard.appendChild(timeEl);

    // Lunar date
    if (data.lunar_date_text) {
      var lunarEl = document.createElement('p');
      lunarEl.className = 'datetime-lunar';
      lunarEl.textContent = safe(data.lunar_date_text);
      dateCard.appendChild(lunarEl);
    }

    container.appendChild(dateCard);

    // Countdown
    if (data.show_countdown && data.event_datetime_iso) {
      var countdownWrapper = document.createElement('div');
      countdownWrapper.className = 'countdown-wrapper';
      countdownWrapper.setAttribute('aria-label', 'Đếm ngược đến ngày cưới');

      var cdLabel = document.createElement('p');
      cdLabel.className = 'countdown-title text-subtitle';
      cdLabel.textContent = 'Đếm Ngược';
      countdownWrapper.appendChild(cdLabel);

      var cdGrid = document.createElement('div');
      cdGrid.className = 'countdown-grid';

      // Build 4 units with unique IDs
      var uid = 'cd-' + Date.now();
      var daysUnit  = buildCountdownUnit(uid + '-days',  'Ngày');
      var hoursUnit = buildCountdownUnit(uid + '-hours', 'Giờ');
      var minsUnit  = buildCountdownUnit(uid + '-mins',  'Phút');
      var secsUnit  = buildCountdownUnit(uid + '-secs',  'Giây');

      // Separators between units
      function addSep() {
        var sep = document.createElement('span');
        sep.className = 'countdown-sep';
        sep.setAttribute('aria-hidden', 'true');
        sep.textContent = ':';
        return sep;
      }

      cdGrid.appendChild(daysUnit);
      cdGrid.appendChild(addSep());
      cdGrid.appendChild(hoursUnit);
      cdGrid.appendChild(addSep());
      cdGrid.appendChild(minsUnit);
      cdGrid.appendChild(addSep());
      cdGrid.appendChild(secsUnit);

      countdownWrapper.appendChild(cdGrid);

      var messageEl = document.createElement('p');
      messageEl.className = 'countdown-message';
      countdownWrapper.appendChild(messageEl);

      container.appendChild(countdownWrapper);

      // Start timer after appended to DOM
      var dEl = document.getElementById(uid + '-days');
      var hEl = document.getElementById(uid + '-hours');
      var mEl = document.getElementById(uid + '-mins');
      var sEl = document.getElementById(uid + '-secs');

      // Need to defer until in DOM — use MutationObserver or just queue
      setTimeout(function () {
        var dEl2 = document.getElementById(uid + '-days');
        var hEl2 = document.getElementById(uid + '-hours');
        var mEl2 = document.getElementById(uid + '-mins');
        var sEl2 = document.getElementById(uid + '-secs');
        if (dEl2) startCountdown(data.event_datetime_iso, dEl2, hEl2, mEl2, sEl2, messageEl);
      }, 0);
    }

    el.appendChild(container);
  }

  global.WeddingComponents.DateTime = DateTime;
})(window);
