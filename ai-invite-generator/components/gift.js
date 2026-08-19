/**
 * gift.js — Wedding Gift / Bank Transfer section
 * Props: bank_accounts[] {owner, bank, account_number}
 * Anti-XSS: textContent only, copy function uses Clipboard API
 */
(function (global) {
  'use strict';
  global.WeddingComponents = global.WeddingComponents || {};

  function safe(v) { return typeof v === 'string' ? v : ''; }

  function buildAccountCard(account, index) {
    var card = document.createElement('div');
    card.className = 'gift-card';

    // Bank name badge
    var bankBadge = document.createElement('div');
    bankBadge.className = 'gift-bank-badge';
    bankBadge.textContent = safe(account.bank) || 'Ngân hàng';
    card.appendChild(bankBadge);

    // Owner
    var ownerEl = document.createElement('p');
    ownerEl.className = 'gift-owner';
    ownerEl.textContent = safe(account.owner) || 'Chủ tài khoản';
    card.appendChild(ownerEl);

    // Account number row with copy button
    var accountRow = document.createElement('div');
    accountRow.className = 'gift-account-row';

    var accountNum = document.createElement('span');
    accountNum.className = 'gift-account-number';
    accountNum.id = 'gift-account-' + index;
    accountNum.textContent = safe(account.account_number) || 'N/A';
    accountRow.appendChild(accountNum);

    var copyBtn = document.createElement('button');
    copyBtn.className = 'gift-copy-btn btn';
    copyBtn.setAttribute('aria-label', 'Sao chép số tài khoản ' + safe(account.bank));
    copyBtn.setAttribute('title', 'Sao chép');
    copyBtn.textContent = '📋';

    copyBtn.addEventListener('click', function () {
      var num = safe(account.account_number);
      if (!num) return;

      // Use Clipboard API if available, fallback to execCommand
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(num).then(function () {
          showCopied(copyBtn);
        }).catch(function () {
          fallbackCopy(num, copyBtn);
        });
      } else {
        fallbackCopy(num, copyBtn);
      }
    });

    accountRow.appendChild(copyBtn);
    card.appendChild(accountRow);

    return card;
  }

  function showCopied(btn) {
    var original = btn.textContent;
    btn.textContent = '✅';
    btn.classList.add('copied');
    setTimeout(function () {
      btn.textContent = original;
      btn.classList.remove('copied');
    }, 1500);
  }

  function fallbackCopy(text, btn) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showCopied(btn);
    } catch (e) {
      console.warn('[Gift] Không thể sao chép:', e);
    }
  }

  function Gift(data, el) {
    el.className = 'gift-section section-wrapper';

    var container = document.createElement('div');
    container.className = 'section-container';

    // Header
    var icon = document.createElement('div');
    icon.className = 'gift-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '🎁';
    container.appendChild(icon);

    var title = document.createElement('h2');
    title.className = 'text-title text-heading text-center';
    title.textContent = 'Mừng Cưới';
    container.appendChild(title);

    var subtitle = document.createElement('p');
    subtitle.className = 'gift-subtitle';
    subtitle.textContent = 'Sự chúc phúc của quý khách là món quà ý nghĩa nhất với chúng tôi';
    container.appendChild(subtitle);

    var divider = document.createElement('div');
    divider.className = 'section-divider';
    var d1 = document.createElement('span'); d1.className = 'section-divider-line';
    var dm = document.createElement('span'); dm.className = 'section-divider-icon'; dm.textContent = '◆';
    var d2 = document.createElement('span'); d2.className = 'section-divider-line';
    divider.appendChild(d1); divider.appendChild(dm); divider.appendChild(d2);
    container.appendChild(divider);

    // Account cards
    var accounts = Array.isArray(data.bank_accounts) ? data.bank_accounts : [];
    accounts.forEach(function (account, i) {
      if (account && typeof account === 'object') {
        container.appendChild(buildAccountCard(account, i));
      }
    });

    if (accounts.length === 0) {
      var emptyEl = document.createElement('p');
      emptyEl.className = 'gift-empty';
      emptyEl.textContent = 'Thông tin tài khoản chưa được cập nhật.';
      container.appendChild(emptyEl);
    }

    el.appendChild(container);
  }

  global.WeddingComponents.Gift = Gift;
})(window);
