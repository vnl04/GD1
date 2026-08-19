/**
 * family_info.js — Family Information section
 * Props: groom_family {father, mother, address}, bride_family {father, mother, address}
 * Anti-XSS: textContent only
 */
(function (global) {
  'use strict';
  global.WeddingComponents = global.WeddingComponents || {};

  function safe(v) { return typeof v === 'string' ? v : ''; }

  function buildFamilyCard(side, family, label) {
    var card = document.createElement('div');
    card.className = 'family-card family-card--' + side;

    // Side label
    var sideLabel = document.createElement('p');
    sideLabel.className = 'family-side-label text-subtitle';
    sideLabel.textContent = label;
    card.appendChild(sideLabel);

    // Decorative line
    var line = document.createElement('div');
    line.className = 'family-line';
    card.appendChild(line);

    // Names
    var namesEl = document.createElement('div');
    namesEl.className = 'family-names';

    var fatherEl = document.createElement('p');
    fatherEl.className = 'family-name';
    var fatherLabel = document.createElement('span');
    fatherLabel.className = 'family-name-role';
    fatherLabel.textContent = 'Ông: ';
    var fatherName = document.createElement('strong');
    fatherName.textContent = safe(family.father) || 'N/A';
    fatherEl.appendChild(fatherLabel);
    fatherEl.appendChild(fatherName);
    namesEl.appendChild(fatherEl);

    var motherEl = document.createElement('p');
    motherEl.className = 'family-name';
    var motherLabel = document.createElement('span');
    motherLabel.className = 'family-name-role';
    motherLabel.textContent = 'Bà: ';
    var motherName = document.createElement('strong');
    motherName.textContent = safe(family.mother) || 'N/A';
    motherEl.appendChild(motherLabel);
    motherEl.appendChild(motherName);
    namesEl.appendChild(motherEl);

    card.appendChild(namesEl);

    // Address
    if (family.address) {
      var addrEl = document.createElement('p');
      addrEl.className = 'family-address';
      var addrIcon = document.createElement('span');
      addrIcon.setAttribute('aria-hidden', 'true');
      addrIcon.textContent = '📍 ';
      addrEl.appendChild(addrIcon);
      var addrText = document.createTextNode(safe(family.address));
      addrEl.appendChild(addrText);
      card.appendChild(addrEl);
    }

    return card;
  }

  function FamilyInfo(data, el) {
    el.className = 'family-section section-wrapper';

    var container = document.createElement('div');
    container.className = 'section-container';

    // Section header
    var header = document.createElement('div');
    header.className = 'family-header text-center';

    var icon = document.createElement('div');
    icon.className = 'family-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '🌸';
    header.appendChild(icon);

    var title = document.createElement('h2');
    title.className = 'text-title text-heading text-center';
    title.textContent = 'Thông Tin Gia Đình';
    header.appendChild(title);

    var divider = document.createElement('div');
    divider.className = 'section-divider';
    var d1 = document.createElement('span'); d1.className = 'section-divider-line';
    var dm = document.createElement('span'); dm.className = 'section-divider-icon'; dm.textContent = '◆';
    var d2 = document.createElement('span'); d2.className = 'section-divider-line';
    divider.appendChild(d1); divider.appendChild(dm); divider.appendChild(d2);
    header.appendChild(divider);

    container.appendChild(header);

    // Family cards grid
    var grid = document.createElement('div');
    grid.className = 'family-grid';

    if (data.groom_family && typeof data.groom_family === 'object') {
      grid.appendChild(buildFamilyCard('groom', data.groom_family, 'Nhà Trai'));
    }
    if (data.bride_family && typeof data.bride_family === 'object') {
      grid.appendChild(buildFamilyCard('bride', data.bride_family, 'Nhà Gái'));
    }

    container.appendChild(grid);
    el.appendChild(container);
  }

  global.WeddingComponents.FamilyInfo = FamilyInfo;
})(window);
