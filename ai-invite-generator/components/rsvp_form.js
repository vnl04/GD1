/**
 * rsvp_form.js — RSVP Form section
 * Props: guest_name_placeholder, message_placeholder, options[]
 * Anti-XSS: textContent + setAttribute for placeholder, native <select> for dropdown
 * Mobile: font-size >= 16px (prevents iOS Safari zoom), native select, 44px touch targets
 */
(function (global) {
  'use strict';
  global.WeddingComponents = global.WeddingComponents || {};

  function safe(v) { return typeof v === 'string' ? v : ''; }

  function RSVPForm(data, el) {
    el.className = 'rsvp-section section-wrapper';

    var container = document.createElement('div');
    container.className = 'section-container';

    // Header
    var icon = document.createElement('div');
    icon.className = 'rsvp-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '💌';
    container.appendChild(icon);

    var title = document.createElement('h2');
    title.className = 'text-title text-heading text-center';
    title.textContent = 'Xác Nhận Tham Dự';
    container.appendChild(title);

    var subtitle = document.createElement('p');
    subtitle.className = 'rsvp-subtitle';
    subtitle.textContent = 'Vui lòng xác nhận để chúng tôi chuẩn bị tốt nhất cho buổi tiệc';
    container.appendChild(subtitle);

    var divider = document.createElement('div');
    divider.className = 'section-divider';
    var d1 = document.createElement('span'); d1.className = 'section-divider-line';
    var dm = document.createElement('span'); dm.className = 'section-divider-icon'; dm.textContent = '◆';
    var d2 = document.createElement('span'); d2.className = 'section-divider-line';
    divider.appendChild(d1); divider.appendChild(dm); divider.appendChild(d2);
    container.appendChild(divider);

    // Form
    var form = document.createElement('form');
    form.className = 'rsvp-form';
    form.setAttribute('novalidate', '');
    form.setAttribute('aria-label', 'Form xác nhận tham dự');

    // Field: Guest name
    var nameGroup = document.createElement('div');
    nameGroup.className = 'rsvp-field-group';

    var nameLabel = document.createElement('label');
    nameLabel.className = 'rsvp-label';
    nameLabel.setAttribute('for', 'rsvp-name');
    nameLabel.textContent = 'Tên của bạn *';
    nameGroup.appendChild(nameLabel);

    var nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.id = 'rsvp-name';
    nameInput.name = 'guest_name';
    nameInput.required = true;
    nameInput.autocomplete = 'name';
    nameInput.className = 'rsvp-input';
    // IMPORTANT: font-size >= 16px set in CSS to prevent iOS Safari zoom
    // Safe: placeholder via setAttribute (not innerHTML)
    nameInput.setAttribute('placeholder', safe(data.guest_name_placeholder) || 'Tên của bạn');
    nameGroup.appendChild(nameInput);

    form.appendChild(nameGroup);

    // Field: Attendance (native select — mobile keyboard friendly)
    var attendGroup = document.createElement('div');
    attendGroup.className = 'rsvp-field-group';

    var attendLabel = document.createElement('label');
    attendLabel.className = 'rsvp-label';
    attendLabel.setAttribute('for', 'rsvp-attend');
    attendLabel.textContent = 'Xác nhận *';
    attendGroup.appendChild(attendLabel);

    var selectWrapper = document.createElement('div');
    selectWrapper.className = 'rsvp-select-wrapper';

    var select = document.createElement('select');
    select.id = 'rsvp-attend';
    select.name = 'attendance';
    select.required = true;
    select.className = 'rsvp-select';

    // Placeholder option
    var defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.disabled = true;
    defaultOption.selected = true;
    defaultOption.textContent = '— Chọn câu trả lời —';
    select.appendChild(defaultOption);

    // Options from spec (safe: textContent)
    var options = Array.isArray(data.options) ? data.options : ['Sẽ tham dự', 'Không thể tham dự'];
    options.forEach(function (opt) {
      if (typeof opt !== 'string') return;
      var optEl = document.createElement('option');
      optEl.value = opt;
      optEl.textContent = opt; // safe
      select.appendChild(optEl);
    });

    selectWrapper.appendChild(select);

    // Custom arrow (CSS-only, no JS)
    var selectArrow = document.createElement('span');
    selectArrow.className = 'rsvp-select-arrow';
    selectArrow.setAttribute('aria-hidden', 'true');
    selectArrow.textContent = '▾';
    selectWrapper.appendChild(selectArrow);

    attendGroup.appendChild(selectWrapper);
    form.appendChild(attendGroup);

    // Field: Message
    var msgGroup = document.createElement('div');
    msgGroup.className = 'rsvp-field-group';

    var msgLabel = document.createElement('label');
    msgLabel.className = 'rsvp-label';
    msgLabel.setAttribute('for', 'rsvp-message');
    msgLabel.textContent = 'Lời nhắn (tuỳ chọn)';
    msgGroup.appendChild(msgLabel);

    var textarea = document.createElement('textarea');
    textarea.id = 'rsvp-message';
    textarea.name = 'message';
    textarea.rows = 3;
    textarea.className = 'rsvp-textarea';
    textarea.setAttribute('placeholder', safe(data.message_placeholder) || 'Lời nhắn gửi...');
    msgGroup.appendChild(textarea);

    form.appendChild(msgGroup);

    // Submit button — 44px min height, not near keyboard bottom
    var submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'btn btn-primary rsvp-submit';
    submitBtn.textContent = 'Gửi xác nhận 💌';
    form.appendChild(submitBtn);

    // Status message
    var statusMsg = document.createElement('p');
    statusMsg.className = 'rsvp-status';
    statusMsg.setAttribute('aria-live', 'polite');
    statusMsg.setAttribute('role', 'status');
    form.appendChild(statusMsg);

    // Form submit handler
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var nameVal  = nameInput.value.trim();
      var attendVal = select.value;
      var msgVal   = textarea.value.trim();

      if (!nameVal) {
        nameInput.focus();
        statusMsg.textContent = '⚠️ Vui lòng nhập tên của bạn.';
        return;
      }
      if (!attendVal) {
        select.focus();
        statusMsg.textContent = '⚠️ Vui lòng chọn xác nhận tham dự.';
        return;
      }

      // Disable form during submission
      submitBtn.disabled = true;
      submitBtn.textContent = 'Đang gửi...';

      // Simulate API call (no backend in this build)
      setTimeout(function () {
        statusMsg.textContent = '✅ Cảm ơn ' + nameVal + '! Chúng tôi đã nhận được xác nhận của bạn.';
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = 'Gửi xác nhận 💌';
      }, 800);
    });

    container.appendChild(form);
    el.appendChild(container);
  }

  global.WeddingComponents.RSVPForm = RSVPForm;
})(window);
