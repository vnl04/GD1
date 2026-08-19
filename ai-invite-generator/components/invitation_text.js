/**
 * invitation_text.js — PREMIUM REBUILD
 */
(function (global) {
  'use strict';
  global.WeddingComponents = global.WeddingComponents || {};

  function mk(tag, cls) { var el = document.createElement(tag); if (cls) el.className = cls; return el; }
  function buildDivider() {
    var d = mk('div', 'ornament-divider');
    d.appendChild(mk('span','ornament-divider-line'));
    d.appendChild(mk('span','ornament-divider-dot'));
    d.appendChild(mk('span','ornament-divider-line'));
    return d;
  }

  function InvitationText(data, el) {
    el.className = 'invitation-section section-wrapper';
    var c = mk('div', 'invitation-container section-container');

    // Icon row
    var iconRow = mk('div', 'invitation-icon-row');
    var ic1 = mk('div','invitation-icon-circle invitation-icon-circle--filled'); ic1.textContent='✦'; iconRow.appendChild(ic1);
    var ic2 = mk('div','invitation-icon-circle invitation-icon-circle--outline'); ic2.textContent='♥'; iconRow.appendChild(ic2);
    var ic3 = mk('div','invitation-icon-circle invitation-icon-circle--filled'); ic3.textContent='✦'; iconRow.appendChild(ic3);
    c.appendChild(iconRow);

    var label = mk('p','section-label'); label.textContent='Lời Mời'; c.appendChild(label);
    var title = mk('h2','section-title'); title.textContent='Thiệp Mời Trân Trọng'; c.appendChild(title);
    c.appendChild(buildDivider());

    var body = mk('p','invitation-body');
    body.textContent = typeof data.body === 'string' ? data.body : 'Trân trọng kính mời quý khách.';
    c.appendChild(body);

    el.appendChild(c);
  }

  global.WeddingComponents.InvitationText = InvitationText;
})(window);
