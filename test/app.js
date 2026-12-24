
/* --- Favicon sincronizzato su ./img/foto_cv.jpg --- */
(function syncFaviconPhotoJpeg() {
  const faviconHref = './img/foto_cv.jpg';
  const ensureLink = (rel, extraAttrs = {}) => {
    let link = document.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement('link');
      link.rel = rel;
      document.head.appendChild(link);
    }
    link.type = 'image/jpeg';
    link.href = faviconHref;
    Object.entries(extraAttrs).forEach(([k, v]) => link.setAttribute(k, v));
  };
  ensureLink('icon', { sizes: 'any' });
  ensureLink('shortcut icon');
  ensureLink('apple-touch-icon');
})();

/* --- Anno corrente nel footer --- */
const yearEl = document.getElementById('currentYear');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* --- Menu Hamburger Mobile --- */
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNavDrawer = document.getElementById('mobileNavDrawer');

if (mobileMenuBtn && mobileNavDrawer) {
  function setMobileMenu(open) {
    mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileNavDrawer.classList.toggle('is-open', open);
    mobileNavDrawer.hidden = !open;
  }

  mobileMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    setMobileMenu(!isOpen);
  });

  mobileNavDrawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  document.addEventListener('click', (e) => {
    if (!mobileNavDrawer.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      setMobileMenu(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMobileMenu(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) setMobileMenu(false);
  });
}

/* --- Filtro Competenze --- */
const filterBtns = document.querySelectorAll('.filter-btn');
const skillCards = document.querySelectorAll('.skill-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    skillCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* --- Pulsante Back to Top --- */
const backToTopBtn = document.getElementById('backToTopBtn');
if (backToTopBtn) {
  window.addEventListener('scroll', () => {
    backToTopBtn.classList.toggle('visible', window.scrollY > 360);
  }, { passive: true });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --- Toast Notification --- */
const toastEl = document.getElementById('toast');
let toastTimer;
function showToast(msg, variant = 'info', duration = 3200) {
  if (!toastEl) return;
  if (msg) toastEl.textContent = msg;
  toastEl.classList.remove('is-error', 'is-success');
  if (variant === 'error') {
    toastEl.classList.add('is-error');
    toastEl.setAttribute('role', 'alert');
  } else if (variant === 'success') {
    toastEl.classList.add('is-success');
    toastEl.setAttribute('role', 'status');
  } else {
    toastEl.setAttribute('role', 'status');
  }
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, duration);
}

/* --- Helper traduzioni --- */
function getI18nText(key, fallback) {
  const dict = window.lcI18n && window.lcI18n.translations;
  const lang = (window.lcI18n && window.lcI18n.currentLang) || document.documentElement.lang || 'it';
  if (dict && dict[lang] && dict[lang][key]) return dict[lang][key];
  if (dict && dict.it && dict[lang] === undefined && dict.it[key]) return dict.it[key];
  if (dict && dict.it && dict.it[key]) return dict.it[key];
  return fallback;
}

/* --- Modal Lettera di Presentazione --- */
const letterModal = document.getElementById('letterModal');
const openLetterBtn = document.getElementById('openLetterBtn');
const closeLetterBtn = document.getElementById('closeLetterBtn');

if (letterModal && openLetterBtn && closeLetterBtn) {
  function openLetter() { letterModal.classList.add('open'); }
  function closeLetter() { letterModal.classList.remove('open'); }

  openLetterBtn.addEventListener('click', openLetter);
  closeLetterBtn.addEventListener('click', closeLetter);
  letterModal.addEventListener('click', (e) => {
    if (e.target === letterModal) closeLetter();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && letterModal.classList.contains('open')) closeLetter();
  });
}

/* --- Stato presa visione Privacy Policy & Form Contatto (Web3Forms) --- */
const contactForm = document.getElementById('directContactForm');
const contactSubjectInput = document.getElementById('contactSubject');
const submitBtn = document.getElementById('contactSubmitBtn');
const privacyAckCheckbox = document.getElementById('privacyAckCheckbox');
const ackPrivacyBtn = document.getElementById('ackPrivacyBtn');

let privacyAcknowledged = false;

function syncAckButtonStyle(ack) {
  if (!ackPrivacyBtn) return;
  ackPrivacyBtn.classList.toggle('btn-primary', ack);
  ackPrivacyBtn.classList.toggle('btn-secondary', !ack);
  ackPrivacyBtn.setAttribute('aria-pressed', ack ? 'true' : 'false');
}

const chatPrivacyAckCheckbox = document.getElementById('chatPrivacyAckCheckbox');
const chatWhatsAppBtnGlobal = document.getElementById('chatWhatsAppBtn');
const chatConsentNotice = document.getElementById('chatConsentNotice');

function setPrivacyAcknowledged(ack) {
  privacyAcknowledged = Boolean(ack);
  if (window.lcOtpGuard && typeof window.lcOtpGuard.sync === 'function') {
    window.lcOtpGuard.sync();
  } else if (submitBtn) {
    submitBtn.disabled = !privacyAcknowledged;
  }
  if (privacyAckCheckbox) {
    privacyAckCheckbox.checked = privacyAcknowledged;
    privacyAckCheckbox.setAttribute('aria-checked', privacyAcknowledged ? 'true' : 'false');
  }
  if (chatPrivacyAckCheckbox) {
    chatPrivacyAckCheckbox.checked = privacyAcknowledged;
    chatPrivacyAckCheckbox.setAttribute('aria-checked', privacyAcknowledged ? 'true' : 'false');
  }
  if (window.lcWhatsAppChat && typeof window.lcWhatsAppChat.syncAvailability === 'function') {
    window.lcWhatsAppChat.syncAvailability();
  } else if (chatWhatsAppBtnGlobal) {
    chatWhatsAppBtnGlobal.classList.toggle('is-disabled', !privacyAcknowledged);
    chatWhatsAppBtnGlobal.setAttribute('aria-disabled', privacyAcknowledged ? 'false' : 'true');
    if (privacyAcknowledged) {
      chatWhatsAppBtnGlobal.removeAttribute('tabindex');
    } else {
      chatWhatsAppBtnGlobal.setAttribute('tabindex', '-1');
    }
  }
  if (privacyAcknowledged && chatConsentNotice) {
    chatConsentNotice.classList.remove('is-invalid');
  }
  syncAckButtonStyle(privacyAcknowledged);
}

function clearFieldErrors() {
  if (!contactForm) return;
  contactForm.querySelectorAll('.is-invalid').forEach(el => {
    el.classList.remove('is-invalid');
    if (el.hasAttribute('aria-invalid')) {
      el.removeAttribute('aria-invalid');
    }
  });
}

function markFieldInvalid(el) {
  if (!el) return;
  el.classList.add('is-invalid');
  el.setAttribute('aria-invalid', 'true');
}

/* --- Modal Privacy Policy --- */
const privacyModal = document.getElementById('privacyModal');
const openPrivacyBtn = document.getElementById('openPrivacyBtn');
const closePrivacyBtn = document.getElementById('closePrivacyBtn');

if (privacyModal && openPrivacyBtn && closePrivacyBtn) {
  const privacyModalBody = privacyModal.querySelector('.modal-body');

  function updatePrivacyAckButton() {
    if (!ackPrivacyBtn) return;
    if (privacyAcknowledged) {
      ackPrivacyBtn.disabled = false;
      return;
    }
    if (!privacyModalBody) {
      ackPrivacyBtn.disabled = false;
      return;
    }
    const isAtBottom =
      privacyModalBody.scrollTop + privacyModalBody.clientHeight >=
      privacyModalBody.scrollHeight - 4;
    ackPrivacyBtn.disabled = !isAtBottom;
  }

  function openPrivacy() {
    syncAckButtonStyle(privacyAcknowledged);
    privacyModal.classList.add('open');
    if (privacyModalBody) privacyModalBody.scrollTop = 0;
    if (ackPrivacyBtn) ackPrivacyBtn.disabled = !privacyAcknowledged;
    requestAnimationFrame(updatePrivacyAckButton);
  }
  function closePrivacy() { privacyModal.classList.remove('open'); }

  openPrivacyBtn.addEventListener('click', openPrivacy);
  closePrivacyBtn.addEventListener('click', closePrivacy);

  const chatOpenPrivacyBtn = document.getElementById('chatOpenPrivacyBtn');
  if (chatOpenPrivacyBtn) {
    chatOpenPrivacyBtn.addEventListener('click', openPrivacy);
  }

  if (privacyModalBody) {
    privacyModalBody.addEventListener('scroll', updatePrivacyAckButton, { passive: true });
  }
  window.addEventListener('resize', () => {
    if (privacyModal.classList.contains('open')) updatePrivacyAckButton();
  });

  if (privacyAckCheckbox) {
    privacyAckCheckbox.addEventListener('click', (e) => {
      e.preventDefault();
      privacyAckCheckbox.checked = privacyAcknowledged;
    });
    privacyAckCheckbox.addEventListener('keydown', (e) => {
      e.preventDefault();
    });
  }

  if (chatPrivacyAckCheckbox) {
    chatPrivacyAckCheckbox.addEventListener('click', (e) => {
      e.preventDefault();
      chatPrivacyAckCheckbox.checked = privacyAcknowledged;
    });
    chatPrivacyAckCheckbox.addEventListener('keydown', (e) => {
      e.preventDefault();
    });
  }

  if (ackPrivacyBtn) {
    ackPrivacyBtn.addEventListener('click', () => {
      if (ackPrivacyBtn.disabled) return;
      setPrivacyAcknowledged(true);
      const consentNotice = contactForm ? contactForm.querySelector('.consent-notice') : null;
      if (consentNotice) consentNotice.classList.remove('is-invalid');
      if (chatConsentNotice) chatConsentNotice.classList.remove('is-invalid');
      closePrivacy();
    });
  }

  privacyModal.addEventListener('click', (e) => {
    if (e.target === privacyModal) closePrivacy();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && privacyModal.classList.contains('open')) closePrivacy();
  });
}

/* --- Collegamento CTA Servizi -> Oggetto del Form --- */
document.querySelectorAll('.service-cta').forEach(cta => {
  cta.addEventListener('click', () => {
    const key = cta.dataset.serviceKey;
    if (key && contactSubjectInput) {
      contactSubjectInput.value = getI18nText(key, contactSubjectInput.value);
    }
  });
});

/* --- Invio Form Contatto tramite Web3Forms --- */
if (contactForm && submitBtn) {
  setPrivacyAcknowledged(false);

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearFieldErrors();

    const nameEl = document.getElementById('contactName');
    const emailEl = document.getElementById('contactEmail');
    const phoneEl = document.getElementById('contactPhone');
    const messageEl = document.getElementById('contactMessage');

    const name = nameEl ? nameEl.value.trim() : '';
    const email = emailEl ? emailEl.value.trim() : '';
    const phone = phoneEl ? phoneEl.value.trim() : '';
    const subject = contactSubjectInput ? contactSubjectInput.value.trim() : getI18nText('contact.form.subjectValue', 'Richiesta informazioni');
    const message = messageEl ? messageEl.value.trim() : '';

    const missingFields = [];
    let firstInvalidEl = null;

    if (!name) {
      missingFields.push(getI18nText('contact.form.nameLabel', 'Nominativo / Denominazione'));
      markFieldInvalid(nameEl);
      if (!firstInvalidEl) firstInvalidEl = nameEl;
    }
    if (!email) {
      missingFields.push(getI18nText('contact.form.emailLabel', 'Email'));
      markFieldInvalid(emailEl);
      if (!firstInvalidEl) firstInvalidEl = emailEl;
    }
    if (!phone) {
      missingFields.push(getI18nText('contact.form.phoneLabel', 'Telefono'));
      markFieldInvalid(phoneEl);
      if (!firstInvalidEl) firstInvalidEl = phoneEl;
    }
    if (!message) {
      missingFields.push(getI18nText('contact.form.messageLabel', 'Messaggio'));
      markFieldInvalid(messageEl);
      if (!firstInvalidEl) firstInvalidEl = messageEl;
    }

    if (missingFields.length > 0) {
      const prefix = getI18nText('contact.form.errMissingPrefix', 'Campi obbligatori non compilati:');
      const errMsg = `${prefix} ${missingFields.join(', ')}.`;
      showToast(errMsg, 'error', 4800);
      if (firstInvalidEl) firstInvalidEl.focus();
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      markFieldInvalid(emailEl);
      const errMsg = getI18nText('contact.form.errEmail', 'Inserisci un indirizzo email valido.');
      showToast(errMsg, 'error', 4200);
      if (emailEl) emailEl.focus();
      return;
    }

    if (!privacyAcknowledged) {
      const consentNotice = contactForm.querySelector('.consent-notice');
      if (consentNotice) consentNotice.classList.add('is-invalid');
      const errMsg = getI18nText(
        'contact.form.errConsent',
        'Apri e conferma la presa visione della Privacy Policy per attivare l\'invio.'
      );
      showToast(errMsg, 'error', 4500);
      return;
    }

    if (!window.lcOtpGuard || !window.lcOtpGuard.isActive()) {
      const errMsg = getI18nText(
        'contact.form.errOtpLocked',
        'L\'OTP si attiva solo dopo aver confermato la Privacy Policy e compilato Nominativo, Email e Messaggio.'
      );
      showToast(errMsg, 'error', 4800);
      return;
    }

    if (!window.lcOtpGuard || !window.lcOtpGuard.isValid()) {
      const otpInputEl = document.getElementById('otpInput');
      markFieldInvalid(otpInputEl);
      const errMsg = getI18nText(
        'contact.form.errOtp',
        'Inserisci il codice OTP a 6 cifre valido prima di inviare.'
      );
      showToast(errMsg, 'error', 4500);
      if (otpInputEl) otpInputEl.focus();
      return;
    }

    const accessKeyInput = contactForm.querySelector('input[name="access_key"]');
    const accessKey = accessKeyInput ? accessKeyInput.value.trim() : '';
    const botcheckInput = contactForm.querySelector('input[name="botcheck"]');

    const payload = {
      access_key: accessKey,
      from_name: 'lucachiarenza.github.io',
      subject: subject,
      nominativo: name,
      email: email,
      replyto: email,
      telefono: phone,
      messaggio: message,
      botcheck: botcheckInput ? botcheckInput.checked : false
    };

    const originalBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = getI18nText('contact.form.sending', 'Invio in corso...');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        const toastMsg = getI18nText('contact.form.toastSent', 'Email inviata correttamente');
        showToast(toastMsg, 'success', 3600);
        contactForm.reset();
        if (contactSubjectInput) {
          contactSubjectInput.value = getI18nText('contact.form.subjectValue', 'Richiesta informazioni');
        }
        if (window.lcOtpGuard && typeof window.lcOtpGuard.resetInput === 'function') {
          window.lcOtpGuard.resetInput();
        }
        setPrivacyAcknowledged(true);
      } else {
        throw new Error(result.message || 'Errore durante l\'invio.');
      }
    } catch (err) {
      const errMsg = getI18nText(
        'contact.form.errSend',
        'Errore durante l\'invio dell\'email. Riprova più tardi.'
      );
      showToast(errMsg, 'error', 4800);
      submitBtn.disabled = !privacyAcknowledged;
    } finally {
      submitBtn.textContent = originalBtnText;
    }
  });
}

/* --- Modal Registro Certificazioni --- */
const certsModal = document.getElementById('certsModal');
const openCertsBtn = document.getElementById('openCertsBtn');
const closeCertsBtn = document.getElementById('closeCertsBtn');

if (certsModal && openCertsBtn && closeCertsBtn) {
  function syncCertThumbnails() {
    certsModal.querySelectorAll('.cred-thumb-btn').forEach((btn) => {
      const url = btn.dataset.pdfUrl;
      if (!url) return;
      let img = btn.querySelector('.cred-thumb-img');
      if (!img) {
        img = document.createElement('img');
        img.className = 'cred-thumb-img';
        img.alt = btn.dataset.pdfTitle || '';
        img.decoding = 'async';
        btn.prepend(img);
      }
      img.classList.remove('is-broken');
      img.onerror = () => {
        img.classList.add('is-broken');
        btn.dataset.thumbError = '1';
      };
      img.onload = () => {
        img.classList.remove('is-broken');
        delete btn.dataset.thumbError;
      };
      if (img.getAttribute('src') !== url) {
        img.src = url;
      } else if (img.complete && img.naturalWidth === 0) {
        img.src = url + (url.includes('?') ? '&' : '?') + 'v=' + Date.now();
      }
    });
  }

  function openCertsModal() {
    syncCertThumbnails();
    certsModal.classList.add('open');
  }
  function closeCertsModal() { certsModal.classList.remove('open'); }

  openCertsBtn.addEventListener('click', openCertsModal);
  closeCertsBtn.addEventListener('click', closeCertsModal);
  certsModal.addEventListener('click', (e) => {
    if (e.target === certsModal) {
      if (isCertExpanded()) {
        closeExpandedCert();
      } else {
        closeCertsModal();
      }
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && certsModal.classList.contains('open')) {
      if (pdfModal && pdfModal.classList.contains('open')) return;
      closeCertsModal();
    }
  });
}

/* --- Espansione Certificato in Primo Piano dentro certsModal --- */
const certExpandOverlay = document.getElementById('certExpandOverlay');
const certExpandImg = document.getElementById('certExpandImg');
const certExpandStatus = document.getElementById('certExpandStatus');
const certsModalTitle = document.getElementById('certsModalTitle');
const defaultCertsModalTitle = certsModalTitle ? certsModalTitle.textContent : 'Registro delle certificazioni conseguite';

const pdfModal = document.getElementById('pdfModal');
const pdfModalTitle = document.getElementById('pdfModalTitle');
const closePdfBtn = document.getElementById('closePdfBtn');
const certJpgPreview = document.getElementById('certJpgPreview');
const pdfStatus = document.getElementById('pdfStatus');

function setCertExpandStatus(msg, isError = false) {
  if (!certExpandStatus) return;
  certExpandStatus.textContent = msg;
  certExpandStatus.classList.toggle('is-error', isError);
  certExpandStatus.hidden = !msg;
}

function decodeCertTitle(title) {
  if (!title) return getI18nText('cert.title', 'Anteprima Certificato');
  const ta = document.createElement('textarea');
  ta.innerHTML = title;
  return ta.value.replace(/\s*\([^)]*\)/g, '').trim();
}

function isCertExpanded() {
  return Boolean(certExpandOverlay && certExpandOverlay.classList.contains('is-open'));
}

function closeExpandedCert() {
  if (!certExpandOverlay) return;
  certExpandOverlay.classList.remove('is-open');
  certExpandOverlay.setAttribute('aria-hidden', 'true');
  if (certsModalTitle) {
    certsModalTitle.textContent = getI18nText('ai.drawer.title', defaultCertsModalTitle);
  }
  setTimeout(() => {
    if (!certExpandOverlay.classList.contains('is-open')) {
      certExpandOverlay.hidden = true;
      if (certExpandImg) {
        certExpandImg.hidden = true;
        certExpandImg.removeAttribute('src');
      }
      setCertExpandStatus('');
    }
  }, 260);
}

function showCertificatePreview(url, title) {
  if (!certsModal || !certExpandOverlay || !certExpandImg) return;
  if (!certsModal.classList.contains('open')) {
    certsModal.classList.add('open');
  }
  const decodedTitle = decodeCertTitle(title);
  if (certsModalTitle) {
    certsModalTitle.textContent = decodedTitle;
  }

  certExpandImg.hidden = true;
  certExpandImg.removeAttribute('src');
  setCertExpandStatus(getI18nText('cert.loading', 'Caricamento certificato in corso...'));

  certExpandOverlay.hidden = false;
  certExpandOverlay.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => {
    certExpandOverlay.classList.add('is-open');
  });

  certExpandImg.onload = () => {
    setCertExpandStatus('');
    certExpandImg.hidden = false;
  };
  certExpandImg.onerror = () => {
    const prefix = getI18nText('cert.errorPrefix', 'Impossibile caricare il certificato');
    const suffix = getI18nText('cert.errorSuffix', 'Verifica che il file sia presente nella cartella img.');
    setCertExpandStatus(`${prefix} "${decodedTitle}". ${suffix}`, true);
  };
  certExpandImg.src = url;
}

document.querySelectorAll('.cred-link[data-pdf-url]').forEach(btn => {
  btn.addEventListener('click', () => {
    showCertificatePreview(btn.dataset.pdfUrl, btn.dataset.pdfTitle);
  });
});

if (certExpandOverlay) {
  certExpandOverlay.addEventListener('click', (e) => {
    if (e.target === certExpandOverlay || e.target === certExpandImg) {
      closeExpandedCert();
    }
  });
}

if (certsModal && closeCertsBtn) {
  const origCloseCertsHandler = () => {
    if (isCertExpanded()) {
      closeExpandedCert();
      return;
    }
    certsModal.classList.remove('open');
  };
  closeCertsBtn.replaceWith(closeCertsBtn.cloneNode(true));
  const freshCloseCertsBtn = document.getElementById('closeCertsBtn');
  if (freshCloseCertsBtn) {
    freshCloseCertsBtn.addEventListener('click', origCloseCertsHandler);
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (isCertExpanded()) {
      e.preventDefault();
      closeExpandedCert();
      return;
    }
    if (pdfModal && pdfModal.classList.contains('open')) {
      pdfModal.classList.remove('open');
    }
  }
});

if (closePdfBtn && pdfModal) {
  closePdfBtn.addEventListener('click', () => {
    pdfModal.classList.remove('open');
    if (certJpgPreview) {
      certJpgPreview.hidden = true;
      certJpgPreview.removeAttribute('src');
    }
    if (pdfStatus) {
      pdfStatus.textContent = '';
      pdfStatus.hidden = true;
    }
  });
}

/* --- Mappa Interattiva Competenze Informatiche -> Aziende --- */
(function initSkillsMatrix() {
  const matrixDetails = document.getElementById('itSkillsMatrix');
  const toggleLabel = document.getElementById('matrixToggleLabel');
  const matrixGroupsEl = document.getElementById('matrixGroups');
  const statusTextEl = document.getElementById('matrixStatusText');
  const matchedCompaniesEl = document.getElementById('matrixMatchedCompanies');
  const bannerEl = document.getElementById('matrixSelectionBanner');
  const jumpBtn = document.getElementById('jumpToExperienceBtn');
  const clearBtn = document.getElementById('clearSkillSelectionBtn');
  const timelineItems = Array.from(document.querySelectorAll('.timeline-item'));

  if (!matrixDetails || !matrixGroupsEl || timelineItems.length === 0) return;

  function syncToggleLabel() {
    if (!toggleLabel) return;
    toggleLabel.textContent = matrixDetails.open
      ? getI18nText('matrix.closeBadge', 'Chiudi mappa')
      : getI18nText('matrix.openBadge', 'Apri mappa');
  }
  matrixDetails.addEventListener('toggle', syncToggleLabel);
  syncToggleLabel();

  const skillCatalog = [
    {
      group: 'Linguaggi & Framework',
      groupKey: 'matrix.grp.lang',
      label: '.NET (C#, VB.NET)',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><rect width="24" height="24" rx="5" fill="#512BD4"/><text x="12" y="16" font-family="Inter,sans-serif" font-size="8.5" font-weight="800" fill="#fff" text-anchor="middle">.NET</text></svg>',
      matchers: ['.net', 'c#', 'vb.net', 'asp.net']
    },
    {
      group: 'Linguaggi & Framework',
      groupKey: 'matrix.grp.lang',
      label: 'VB6',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><rect width="24" height="24" rx="5" fill="#005A9C"/><text x="12" y="16" font-family="Inter,sans-serif" font-size="9" font-weight="800" fill="#fff" text-anchor="middle">VB6</text></svg>',
      matchers: ['vb6']
    },
    {
      group: 'Linguaggi & Framework',
      groupKey: 'matrix.grp.lang',
      label: 'Python',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="#3776AB" d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h4v.6H6.2S3 5.9 3 10.1s2.8 4 2.8 4h1.7v-2s-.1-2.8 2.8-2.8h4.8s2.7 0 2.7-2.6V4.5S18.2 2 11.9 2zm-1.6 1.6a.8.8 0 110 1.6.8.8 0 010-1.6z"/><path fill="#FFD43B" d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9h-4v-.6h5.9s3.2.4 3.2-3.8-2.8-4-2.8-4h-1.7v2s.1 2.8-2.8 2.8H8.9s-2.7 0-2.7 2.6v2.2S5.8 22 12.1 22zm1.6-1.6a.8.8 0 110-1.6.8.8 0 010 1.6z"/></svg>',
      matchers: ['python']
    },
    {
      group: 'Linguaggi & Framework',
      groupKey: 'matrix.grp.lang',
      label: 'Angular',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="#DD0031" d="M12 2L2.5 5.4 4 18l8 4 8-4 1.5-12.6L12 2z"/><path fill="#C3002F" d="M12 2v20l8-4 1.5-12.6L12 2z"/><path fill="#fff" d="M12 4.8L6.5 17h2l1.1-2.8h4.8l1.1 2.8h2L12 4.8zm1.6 7.5h-3.2L12 8.2l1.6 4.1z"/></svg>',
      matchers: ['angular']
    },
    {
      group: 'Linguaggi & Framework',
      groupKey: 'matrix.grp.lang',
      label: 'React',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="#61DAFB"/><g fill="none" stroke="#61DAFB" stroke-width="1.4"><ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)"/></g></svg>',
      matchers: ['react']
    },
    {
      group: 'Linguaggi & Framework',
      groupKey: 'matrix.grp.lang',
      label: 'TypeScript',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#3178C6"/><text x="14" y="18.5" font-family="Inter,sans-serif" font-size="11.5" font-weight="800" fill="#fff" text-anchor="middle">TS</text></svg>',
      matchers: ['typescript']
    },
    {
      group: 'Linguaggi & Framework',
      groupKey: 'matrix.grp.lang',
      label: 'JavaScript',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#F7DF1E"/><text x="14.5" y="18.5" font-family="Inter,sans-serif" font-size="11.5" font-weight="800" fill="#000" text-anchor="middle">JS</text></svg>',
      matchers: ['javascript']
    },
    {
      group: 'Linguaggi & Framework',
      groupKey: 'matrix.grp.lang',
      label: 'Node.js',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="#339933" d="M12 2l8.7 5v10L12 22l-8.7-5V7L12 2z"/><text x="12" y="15.2" font-family="Inter,sans-serif" font-size="7.5" font-weight="800" fill="#fff" text-anchor="middle">JS</text></svg>',
      matchers: ['node.js']
    },
    {
      group: 'Linguaggi & Framework',
      groupKey: 'matrix.grp.lang',
      label: 'PHP',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><ellipse cx="12" cy="12" rx="11" ry="6.5" fill="#777BB4"/><text x="12" y="14.5" font-family="Inter,sans-serif" font-size="7.5" font-weight="800" fill="#fff" text-anchor="middle">PHP</text></svg>',
      matchers: ['php']
    },
    {
      group: 'Linguaggi & Framework',
      groupKey: 'matrix.grp.lang',
      label: 'HTML5 / CSS3',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="#E34F26" d="M1.5 2l1.1 14L8 17.5l5.4-1.5L14.5 2h-13z"/><path fill="#1572B6" d="M9.5 6.5l1.1 14L16 22l5.4-1.5 1.1-14h-13z"/><path fill="#fff" d="M12.5 10.5h7l-.3 2.2h-4.5l.2 2h4.1l-.4 4.2L16 19.7l-2.6-.8-.2-2h1.8l.1 1 .9.3.9-.3.2-1.6h-4.3l-.3-5.8z"/></svg>',
      matchers: ['html', 'css']
    },
    {
      group: 'Database & DevOps',
      groupKey: 'matrix.grp.db',
      label: 'SQL Server',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><ellipse cx="12" cy="5.5" rx="8" ry="3" fill="#CC2927"/><path fill="#CC2927" d="M4 5.5v4c0 1.7 3.6 3 8 3s8-1.3 8-3v-4c0 1.7-3.6 3-8 3s-8-1.3-8-3zm0 6v4c0 1.7 3.6 3 8 3s8-1.3 8-3v-4c0 1.7-3.6 3-8 3s-8-1.3-8-3zm0 6v1c0 1.7 3.6 3 8 3s8-1.3 8-3v-1c0 1.7-3.6 3-8 3s-8-1.3-8-3z"/></svg>',
      matchers: ['sql server']
    },
    {
      group: 'Database & DevOps',
      groupKey: 'matrix.grp.db',
      label: 'MariaDB / MySQL',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><ellipse cx="12" cy="5.5" rx="8" ry="3" fill="#003545"/><path fill="#008BB9" d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13c0 1.7-3.6 3-8 3s-8-1.3-8-3z"/><circle cx="15.5" cy="13.5" r="1.4" fill="#fff"/></svg>',
      matchers: ['mariadb', 'mysql']
    },
    {
      group: 'Database & DevOps',
      groupKey: 'matrix.grp.db',
      label: 'SQLite',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><rect x="3" y="2" width="18" height="20" rx="3" fill="#0F80CC"/><path fill="#fff" d="M15.8 5.2c-2.6 1.7-4.8 5.4-5.7 9.6-.4 1.8-.4 3.4-.2 4.6l1.2-1.1c.2-1.8.8-4.5 2.2-7.1 1.1-2 2.4-3.7 3.7-4.9l-1.2-1.1z"/></svg>',
      matchers: ['sqlite']
    },
    {
      group: 'Database & DevOps',
      groupKey: 'matrix.grp.db',
      label: 'MongoDB',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="#47A248" d="M12 2s5.5 4.8 5.5 11.2c0 4.4-2.8 7.3-4.7 8.4l-.8.4-.8-.4c-1.9-1.1-4.7-4-4.7-8.4C6.5 6.8 12 2 12 2z"/><path fill="#fff" opacity=".35" d="M12 2v19.6l.8-.4c1.9-1.1 4.7-4 4.7-8.4C17.5 6.8 12 2 12 2z"/></svg>',
      matchers: ['mongodb']
    },
    {
      group: 'Database & DevOps',
      groupKey: 'matrix.grp.db',
      label: 'Docker',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="#2496ED" d="M13 4h2.5v2.5H13V4zm-3 0h2.5v2.5H10V4zm0 3h2.5v2.5H10V7zM7 7h2.5v2.5H7V7zm6 0h2.5v2.5H13V7zM4 10h2.5v2.5H4V10zm3 0h2.5v2.5H7V10zm3 0h2.5v2.5H10V10zm3 0h2.5v2.5H13V10zm8.6 2.1c-.6-.4-1.6-.6-2.4-.5-.2-.9-.8-1.6-1.5-2.1l-.4-.3-.3.4c-.5.7-.6 1.8-.4 2.7-.4.2-1 .5-1.9.5H2.2c-.2 1.2-.1 2.5.4 3.7.8 1.9 2.4 3.1 4.8 3.5.9.1 1.8.2 2.7.2 3.4 0 6.5-1.3 8.5-4.3.7-1.1 1.2-2.2 1.5-3.4l.1-.3-.6-.1z"/></svg>',
      matchers: ['docker']
    },
    {
      group: 'Domini & Integrazioni',
      groupKey: 'matrix.grp.domain',
      label: 'Automazione & Robotica',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><rect width="24" height="24" rx="5" fill="#0F766E"/><circle cx="9" cy="11" r="1.6" fill="#fff"/><circle cx="15" cy="11" r="1.6" fill="#fff"/><path fill="#fff" d="M11 4.5h2V7h3a2 2 0 012 2v7.5a2 2 0 01-2 2H8a2 2 0 01-2-2V9a2 2 0 012-2h3V4.5zm-2 10.5h6v1.8H9V15z"/></svg>',
      matchers: ['robotica', 'automazione']
    },
    {
      group: 'Domini & Integrazioni',
      groupKey: 'matrix.grp.domain',
      label: 'AI & Agentic Engineering',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><rect width="24" height="24" rx="5" fill="#6366F1"/><circle cx="9" cy="10" r="1.6" fill="#fff"/><circle cx="15" cy="10" r="1.6" fill="#fff"/><path fill="#fff" d="M11 4h2v2.2h3.5A2.5 2.5 0 0119 8.7v8.8a2.5 2.5 0 01-2.5 2.5h-9A2.5 2.5 0 015 17.5V8.7a2.5 2.5 0 012.5-2.5H11V4zm-2.5 11.5h7v1.7h-7v-1.7z"/></svg>',
      matchers: ['ai-first', 'rag', 'ai']
    },
    {
      group: 'Domini & Integrazioni',
      groupKey: 'matrix.grp.domain',
      label: 'Fiscale / Contabile / Documentale',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><rect width="24" height="24" rx="5" fill="#0369A1"/><path fill="#fff" d="M7 5h7l3 3v11H7V5zm7 1.5V9h2.5L14 6.5zM9.5 12h5v1.5h-5V12zm0 3h5v1.5h-5V15z"/></svg>',
      matchers: ['fiscale', 'contabile', 'documentale']
    },
    {
      group: 'Domini & Integrazioni',
      groupKey: 'matrix.grp.domain',
      label: 'Navitaire & LowCost',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#0EA5E9"/><path fill="#fff" d="M17.5 8.5L13 13l1.5 5-1.3.7-2.5-4.1-2.7 2.7v1.7H7l-1-2-2-1v-1h1.7l2.7-2.7-4.1-2.5.7-1.3 5 1.5 4.5-4.5c.8-.8 2.2-.8 3 0s.8 2.2 0 3z"/></svg>',
      matchers: ['navitaire', 'lowcost']
    },
    {
      group: 'Domini & Integrazioni',
      groupKey: 'matrix.grp.domain',
      label: 'AutoCAD 2D/3D',
      icon: '<svg class="tag-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#E51937"/><path fill="#fff" d="M12 4.5L5.8 19h2.6l1.3-3.2h4.6l1.3 3.2h2.6L12 4.5zm-1.4 9L12 9.9l1.4 3.6h-2.8z"/></svg>',
      matchers: ['autocad']
    }
  ];

  let selectedSkill = null;

  function itemMatchesSkill(item, skill) {
    const text = (item.textContent || '').toLowerCase();
    return skill.matchers.some(m => text.includes(m.toLowerCase()));
  }

  function renderMatrix() {
    matrixGroupsEl.innerHTML = '';
    const groups = {};
    skillCatalog.forEach(s => {
      if (!groups[s.groupKey]) groups[s.groupKey] = { title: getI18nText(s.groupKey, s.group), items: [] };
      groups[s.groupKey].items.push(s);
    });

    Object.keys(groups).forEach(gKey => {
      const grp = groups[gKey];
      const wrap = document.createElement('div');
      wrap.className = 'matrix-group-card';

      const header = document.createElement('div');
      header.className = 'matrix-group-header';

      const title = document.createElement('div');
      title.className = 'matrix-group-title';
      title.textContent = grp.title;

      const countBadge = document.createElement('span');
      countBadge.className = 'matrix-group-count';
      countBadge.textContent = String(grp.items.length);

      header.appendChild(title);
      header.appendChild(countBadge);

      const badges = document.createElement('div');
      badges.className = 'matrix-badges';

      grp.items.forEach(skill => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'matrix-skill-btn' + (selectedSkill === skill.label ? ' active' : '');
        btn.innerHTML = `${skill.icon || ''}<span>${skill.label}</span>`;
        btn.setAttribute('aria-pressed', selectedSkill === skill.label ? 'true' : 'false');
        btn.addEventListener('click', () => {
          selectedSkill = (selectedSkill === skill.label) ? null : skill.label;
          applySkillHighlight();
          renderMatrix();
        });
        badges.appendChild(btn);
      });

      wrap.appendChild(header);
      wrap.appendChild(badges);
      matrixGroupsEl.appendChild(wrap);
    });
  }

  function applySkillHighlight() {
    matchedCompaniesEl.innerHTML = '';
    if (!selectedSkill) {
      timelineItems.forEach(item => {
        item.classList.remove('is-highlighted', 'is-dimmed');
      });
      if (bannerEl) bannerEl.classList.remove('has-selection');
      if (statusTextEl) {
        statusTextEl.textContent = getI18nText(
          'matrix.noneSelected',
          'Nessuna competenza selezionata: clicca su un badge qui sotto per filtrare ed evidenziare le società.'
        );
      }
      if (jumpBtn) jumpBtn.disabled = true;
      if (clearBtn) clearBtn.disabled = true;
      return;
    }

    const skillObj = skillCatalog.find(s => s.label === selectedSkill);
    const matched = [];

    timelineItems.forEach(item => {
      if (skillObj && itemMatchesSkill(item, skillObj)) {
        item.classList.add('is-highlighted');
        item.classList.remove('is-dimmed');
        matched.push(item.dataset.company || 'Azienda');
      } else {
        item.classList.remove('is-highlighted');
        item.classList.add('is-dimmed');
      }
    });

    if (bannerEl) bannerEl.classList.add('has-selection');
    if (statusTextEl) {
      const prefix = getI18nText('matrix.selectedPrefix', 'Competenza selezionata:');
      const countLbl = getI18nText('matrix.matchedCount', 'aziende/esperienze correlate');
      statusTextEl.textContent = `${prefix} ${selectedSkill} (${matched.length} ${countLbl})`;
    }

    matched.forEach(name => {
      const chip = document.createElement('span');
      chip.className = 'matrix-company-chip';
      chip.textContent = name;
      matchedCompaniesEl.appendChild(chip);
    });

    if (jumpBtn) jumpBtn.disabled = matched.length === 0;
    if (clearBtn) clearBtn.disabled = false;
  }

  if (jumpBtn) {
    jumpBtn.addEventListener('click', () => {
      const firstMatch = timelineItems.find(i => i.classList.contains('is-highlighted'));
      if (firstMatch) firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      selectedSkill = null;
      applySkillHighlight();
      renderMatrix();
    });
  }

  window.lcRefreshSkillsMatrix = () => {
    syncToggleLabel();
    renderMatrix();
    applySkillHighlight();
  };

  renderMatrix();
  applySkillHighlight();
})();

if (contactForm) {
  contactForm.querySelectorAll('input[required], textarea[required]').forEach(field => {
    field.addEventListener('input', () => {
      if (field.value.trim()) {
        field.classList.remove('is-invalid');
        field.removeAttribute('aria-invalid');
      }
      if (window.lcOtpGuard && typeof window.lcOtpGuard.sync === 'function') {
        window.lcOtpGuard.sync();
      }
    });
  });
}

/* --- Sistema OTP Locale (30s, avviato solo quando Privacy + Name + Email + Message sono valorizzati) --- */
(function initLocalOtpGuard() {
  const otpControlsEl = document.getElementById('otpControls');
  const otpProposedEl = document.getElementById('otpProposedCode');
  const otpInputEl = document.getElementById('otpInput');
  const otpCountdownEl = document.getElementById('otpCountdown');
  const otpRingEl = document.getElementById('otpRingProgress');
  const otpSecondsEl = document.getElementById('otpSeconds');
  const otpLockedHintEl = document.getElementById('otpLockedHint');

  const nameEl = document.getElementById('contactName');
  const emailEl = document.getElementById('contactEmail');
  const messageEl = document.getElementById('contactMessage');

  const PERIOD_SEC = 30;
  const PERIOD_MS = PERIOD_SEC * 1000;
  const RADIUS = 15.5;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
  const OTP_MODULO = 1000000;

  if (otpRingEl) {
    otpRingEl.style.strokeDasharray = String(CIRCUMFERENCE);
    otpRingEl.style.strokeDashoffset = '0';
  }

  const sessionSeed = (() => {
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(2);
      window.crypto.getRandomValues(buf);
      return `${buf[0].toString(16)}-${buf[1].toString(16)}`;
    }
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  })();

  let epochStartMs = 0;
  let currentSlot = -1;
  let currentOtp = '';
  let otpStarted = false;
  let otpTimerId = null;

  function areOtpConditionsMet() {
    const hasPrivacy = Boolean(privacyAcknowledged);
    const hasName = Boolean(nameEl && nameEl.value.trim().length > 0);
    const emailVal = emailEl ? emailEl.value.trim() : '';
    const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
    const hasMessage = Boolean(messageEl && messageEl.value.trim().length > 0);
    return hasPrivacy && hasName && hasEmail && hasMessage;
  }

  function normalizeSixDigitOtp(raw) {
    const digits = String(raw || '').replace(/\D/g, '').slice(0, 6);
    return digits.padStart(6, '0');
  }

  function generateOtpForSlot(slot) {
    const str = `${sessionSeed}:${slot}`;
    let h1 = 0x811c9dc5;
    let h2 = 0x01000193;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 ^= ch;
      h1 = Math.imul(h1, 0x01000193);
      h2 = (Math.imul(h2, 31) + ch) >>> 0;
    }
    const mixed = (((h1 >>> 0) ^ (h2 >>> 0)) >>> 0) % OTP_MODULO;
    return String(Math.abs(mixed)).padStart(6, '0');
  }

  function isOtpValid() {
    if (!otpStarted || !otpInputEl || !currentOtp) return false;
    const entered = otpInputEl.value.replace(/\D/g, '').slice(0, 6);
    return /^[0-9]{6}$/.test(entered) && entered === currentOtp;
  }

  function syncSubmitState() {
    if (!submitBtn) return;
    const valid = Boolean(privacyAcknowledged) && otpStarted && isOtpValid();
    submitBtn.disabled = !valid;

    if (otpInputEl) {
      otpInputEl.disabled = !otpStarted;
      const val = otpInputEl.value.replace(/\D/g, '').slice(0, 6);
      otpInputEl.classList.remove('is-valid', 'is-invalid');
      if (otpStarted && val.length === 6) {
        otpInputEl.classList.add(val === currentOtp ? 'is-valid' : 'is-invalid');
      }
    }
  }

  function setOtpIdleState() {
    otpStarted = false;
    currentSlot = -1;
    currentOtp = '';
    if (otpTimerId !== null) {
      clearInterval(otpTimerId);
      otpTimerId = null;
    }
    if (otpControlsEl) {
      otpControlsEl.classList.add('is-locked');
      otpControlsEl.setAttribute('aria-disabled', 'true');
    }
    if (otpProposedEl) otpProposedEl.textContent = '------';
    if (otpSecondsEl) otpSecondsEl.textContent = String(PERIOD_SEC);
    if (otpRingEl) otpRingEl.style.strokeDashoffset = '0';
    if (otpCountdownEl) {
      otpCountdownEl.classList.remove('is-warning', 'is-expired');
    }
    if (otpInputEl) {
      otpInputEl.value = '';
      otpInputEl.disabled = true;
      otpInputEl.classList.remove('is-valid', 'is-invalid');
    }
    if (otpLockedHintEl) {
      otpLockedHintEl.hidden = false;
    }
    syncSubmitState();
  }

  function tickOtp() {
    if (!otpStarted) return;
    const elapsedTotalMs = Math.max(0, Date.now() - epochStartMs);
    const slot = Math.floor(elapsedTotalMs / PERIOD_MS);
    const elapsedInSlotSec = (elapsedTotalMs % PERIOD_MS) / 1000;
    const remainingSec = Math.max(0, Math.ceil(PERIOD_SEC - elapsedInSlotSec));
    const progressRatio = Math.max(0, Math.min(1, (PERIOD_SEC - elapsedInSlotSec) / PERIOD_SEC));

    if (slot !== currentSlot) {
      currentSlot = slot;
      currentOtp = normalizeSixDigitOtp(generateOtpForSlot(slot));
      if (otpProposedEl) otpProposedEl.textContent = currentOtp;
      if (otpInputEl && otpInputEl.value.trim() !== '') {
        otpInputEl.value = '';
      }
    }

    if (otpSecondsEl) {
      otpSecondsEl.textContent = String(remainingSec);
    }

    if (otpRingEl) {
      const offset = CIRCUMFERENCE * (1 - progressRatio);
      otpRingEl.style.strokeDashoffset = String(offset);
    }

    if (otpCountdownEl) {
      otpCountdownEl.classList.remove('is-warning', 'is-expired');
      if (remainingSec <= 5 && remainingSec > 0) {
        otpCountdownEl.classList.add('is-warning');
      } else if (remainingSec === 0) {
        otpCountdownEl.classList.add('is-expired');
      }
    }

    syncSubmitState();
  }

  function startOtpCycle() {
    if (otpStarted) {
      syncSubmitState();
      return;
    }
    otpStarted = true;
    epochStartMs = Date.now();
    currentSlot = -1;
    if (otpControlsEl) {
      otpControlsEl.classList.remove('is-locked');
      otpControlsEl.setAttribute('aria-disabled', 'false');
    }
    if (otpLockedHintEl) {
      otpLockedHintEl.hidden = true;
    }
    if (otpInputEl) {
      otpInputEl.disabled = false;
      otpInputEl.value = '';
      otpInputEl.classList.remove('is-valid', 'is-invalid');
    }
    tickOtp();
    otpTimerId = setInterval(tickOtp, 250);
  }

  function syncOtpLifecycle() {
    if (areOtpConditionsMet()) {
      startOtpCycle();
    } else {
      setOtpIdleState();
    }
  }

  if (otpInputEl) {
    otpInputEl.addEventListener('keydown', (e) => {
      if (!otpStarted) {
        e.preventDefault();
        return;
      }
      if (['-', '+', 'e', 'E', '.', ','].includes(e.key)) {
        e.preventDefault();
      }
    });
    otpInputEl.addEventListener('input', () => {
      if (!otpStarted) {
        otpInputEl.value = '';
        return;
      }
      const digitsOnly = otpInputEl.value.replace(/\D/g, '').slice(0, 6);
      if (otpInputEl.value !== digitsOnly) {
        otpInputEl.value = digitsOnly;
      }
      syncSubmitState();
    });
  }

  [nameEl, emailEl, messageEl].forEach((el) => {
    if (!el) return;
    el.addEventListener('input', syncOtpLifecycle);
    el.addEventListener('change', syncOtpLifecycle);
  });

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      setOtpIdleState();
      syncOtpLifecycle();
    }
  });

  window.lcOtpGuard = {
    isActive: () => otpStarted,
    isValid: isOtpValid,
    sync: syncOtpLifecycle,
    resetInput: () => {
      if (otpInputEl) {
        otpInputEl.value = '';
        otpInputEl.classList.remove('is-valid', 'is-invalid');
      }
      setOtpIdleState();
    }
  };

  setOtpIdleState();
})();

/* --- Chat Guidata Statica + Integrazione WhatsApp --- */
(function initGuidedWhatsAppChat() {
  const servicesGeneralCta = document.getElementById('servicesGeneralCta');
  const chatModal = document.getElementById('chatModal');
  const closeChatBtn = document.getElementById('closeChatBtn');
  const chatThread = document.getElementById('chatThread');
  const chatStepLabel = document.getElementById('chatStepLabel');
  const chatQuickOptions = document.getElementById('chatQuickOptions');
  const chatUserInput = document.getElementById('chatUserInput');
  const chatSendBtn = document.getElementById('chatSendBtn');
  const chatResetBtn = document.getElementById('chatResetBtn');
  const chatWhatsAppBtn = document.getElementById('chatWhatsAppBtn');

  const navWhatsAppBtn = document.getElementById('navWhatsAppBtn');
  if ((!servicesGeneralCta && !navWhatsAppBtn) || !chatModal || !chatThread) return;

  const WHATSAPP_PHONE = '393471280542';
  const state = {
    step: 0,
    area: '',
    mode: '',
    summary: '',
    name: '',
    step1Done: false,
    step2Done: false,
    step3Done: false
  };

  function areAllStepsCompleted() {
    return Boolean(state.step1Done && state.step2Done && state.step3Done);
  }

  function isWhatsAppAllowed() {
    return Boolean(privacyAcknowledged && areAllStepsCompleted());
  }

  function syncWhatsAppAvailability() {
    if (!chatWhatsAppBtn) return;
    const allowed = isWhatsAppAllowed();
    chatWhatsAppBtn.classList.toggle('is-disabled', !allowed);
    chatWhatsAppBtn.setAttribute('aria-disabled', allowed ? 'false' : 'true');
    if (allowed) {
      chatWhatsAppBtn.removeAttribute('tabindex');
      if (chatConsentNotice) chatConsentNotice.classList.remove('is-invalid');
    } else {
      chatWhatsAppBtn.setAttribute('tabindex', '-1');
    }
  }

  function currentLang() {
    return (window.lcI18n && window.lcI18n.currentLang) || document.documentElement.lang || 'it';
  }

  function getAreaOptions() {
    return currentLang() === 'en'
      ? ['Desktop & Enterprise Web (.NET)', 'Business IT & Industrial Automation', 'AI-First, RAG & Multi-Agent', 'General inquiry']
      : ['Applicativi Desktop & Web (.NET)', 'Soluzioni Aziendali & Automazione', 'AI-First, RAG & Multi-Agent', 'Informazioni generali'];
  }

  function getModeOptions() {
    return currentLang() === 'en'
      ? ['Targeted consulting', 'Project-based development', 'Ongoing support']
      : ['Consulenza mirata', 'Sviluppo a progetto', 'Affiancamento continuativo'];
  }

  function appendMessage(role, text) {
    const el = document.createElement('div');
    el.className = `chat-msg ${role}`;
    el.textContent = text;
    chatThread.appendChild(el);
    chatThread.scrollTop = chatThread.scrollHeight;
  }

  function buildMessageSummary() {
    const lang = currentLang();
    const lines = lang === 'en'
      ? [
          'Hi Luca, I would like to start a conversation.',
          state.area ? `Area: ${state.area}` : null,
          state.mode ? `Model: ${state.mode}` : null,
          state.summary ? `Context: ${state.summary}` : null,
          state.name ? `From: ${state.name}` : null
        ]
      : [
          'Ciao Luca, vorrei avviare una conversazione.',
          state.area ? `Area: ${state.area}` : null,
          state.mode ? `Modalita: ${state.mode}` : null,
          state.summary ? `Contesto: ${state.summary}` : null,
          state.name ? `Riferimento: ${state.name}` : null
        ];
    return lines.filter(Boolean).join('\n');
  }

  function syncWhatsAppLink() {
    if (!chatWhatsAppBtn) return;
    chatWhatsAppBtn.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(buildMessageSummary())}`;
    syncWhatsAppAvailability();
  }

  function renderStep() {
    if (!chatQuickOptions || !chatStepLabel) return;
    chatQuickOptions.innerHTML = '';
    const lang = currentLang();

    if (state.step === 0) {
      chatStepLabel.textContent = lang === 'en' ? 'Step 1/3 — Area' : 'Step 1/3 — Area di interesse';
      getAreaOptions().forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chat-option-btn' + (state.area === opt ? ' is-selected' : '');
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          state.area = opt;
          state.step1Done = true;
          appendMessage('user', opt);
          state.step = 1;
          appendMessage('bot', lang === 'en' ? 'Which collaboration model fits best?' : 'Quale modalita di collaborazione preferisci?');
          renderStep();
        });
        chatQuickOptions.appendChild(btn);
      });
    } else if (state.step === 1) {
      chatStepLabel.textContent = lang === 'en' ? 'Step 2/3 — Collaboration' : 'Step 2/3 — Modalita';
      getModeOptions().forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chat-option-btn' + (state.mode === opt ? ' is-selected' : '');
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          state.mode = opt;
          state.step2Done = true;
          appendMessage('user', opt);
          state.step = 2;
          appendMessage('bot', lang === 'en' ? 'Add a short note and click Send to complete Step 3/3. To enable WhatsApp, also confirm the Privacy Policy.' : 'Aggiungi una breve nota e clicca Invia per completare lo Step 3/3. Per abilitare WhatsApp è richiesta anche la presa visione della Privacy Policy.');
          renderStep();
        });
        chatQuickOptions.appendChild(btn);
      });
    } else {
      chatStepLabel.textContent = state.step3Done
        ? (lang === 'en' ? 'Step 3/3 — Completed (Ready to send)' : 'Step 3/3 — Completato (Pronto per l’invio)')
        : (lang === 'en' ? 'Step 3/3 — Send note to complete' : 'Step 3/3 — Invia una nota per completare');
    }
    syncWhatsAppLink();
  }

  function resetConversation() {
    state.step = 0;
    state.area = '';
    state.mode = '';
    state.summary = '';
    state.name = '';
    state.step1Done = false;
    state.step2Done = false;
    state.step3Done = false;
    chatThread.innerHTML = '';
    const lang = currentLang();
    appendMessage('bot', lang === 'en'
      ? 'Interactive static concierge: choose a topic to prepare a WhatsApp message.'
      : 'Assistente statico interattivo: scegli un tema per preparare il messaggio WhatsApp.');
    renderStep();
  }

  function handleComposerSubmit() {
    if (!chatUserInput) return;
    const raw = chatUserInput.value.trim();
    if (!raw) {
      if (state.step === 2 && state.step1Done && state.step2Done) {
        state.step3Done = true;
        renderStep();
      } else {
        syncWhatsAppLink();
      }
      return;
    }
    appendMessage('user', raw);
    if (!state.summary) state.summary = raw; else state.name = raw;
    chatUserInput.value = '';
    if (state.step1Done && state.step2Done) {
      state.step3Done = true;
    }
    state.step = 2;
    renderStep();
  }

  function openChatModal(e) {
    if (e) e.preventDefault();
    if (chatThread.children.length === 0) resetConversation(); else syncWhatsAppLink();
    chatModal.classList.add('open');
  }

  if (servicesGeneralCta) servicesGeneralCta.addEventListener('click', openChatModal);
  if (navWhatsAppBtn) navWhatsAppBtn.addEventListener('click', openChatModal);

  if (closeChatBtn) closeChatBtn.addEventListener('click', () => chatModal.classList.remove('open'));
  chatModal.addEventListener('click', (e) => { if (e.target === chatModal) chatModal.classList.remove('open'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && chatModal.classList.contains('open')) chatModal.classList.remove('open'); });
  if (chatSendBtn) chatSendBtn.addEventListener('click', handleComposerSubmit);
  if (chatUserInput) chatUserInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); handleComposerSubmit(); } });
  if (chatResetBtn) chatResetBtn.addEventListener('click', resetConversation);

  if (chatWhatsAppBtn) {
    chatWhatsAppBtn.addEventListener('click', (e) => {
      if (!isWhatsAppAllowed()) {
        e.preventDefault();
        if (chatConsentNotice) chatConsentNotice.classList.add('is-invalid');
        const errMsg = getI18nText(
          'chat.form.errConsentAndSteps',
          'Per abilitare WhatsApp devi: 1) confermare la Privacy Policy, 2) selezionare l\'area (Step 1/3), 3) selezionare la modalità (Step 2/3) e 4) cliccare Invia su Step 3/3.'
        );
        showToast(errMsg, 'error', 4500);
      }
    });
  }

  window.lcWhatsAppChat = {
    syncAvailability: syncWhatsAppAvailability,
    areAllStepsCompleted
  };

  syncWhatsAppAvailability();
})();

/* --- ScrollSpy: evidenziazione voce di menu attiva durante lo scroll --- */
(function initNavScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"], .mobile-nav-list a[href^="#"]'));
  if (navLinks.length === 0) return;

  const sectionIds = Array.from(new Set(
    navLinks
      .map((a) => (a.getAttribute('href') || '').slice(1))
      .filter(Boolean)
  ));

  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter((el) => Boolean(el));

  if (sections.length === 0) return;

  let activeId = null;
  let scrollRafId = null;

  function applyActiveLink(id) {
    if (activeId === id) return;
    activeId = id;

    navLinks.forEach((link) => {
      const hrefId = (link.getAttribute('href') || '').slice(1);
      const isMatch = Boolean(id) && hrefId === id;

      link.classList.toggle('is-active', isMatch);
      if (hrefId === 'servizi') {
        link.classList.toggle('is-active-service', isMatch);
      }

      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function computeActiveSection() {
    const navEl = document.querySelector('nav');
    const navHeight = navEl ? navEl.getBoundingClientRect().height : 70;
    const triggerOffset = navHeight + Math.min(window.innerHeight * 0.22, 160);
    const scrollPos = window.scrollY + triggerOffset;

    const docHeight = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight
    );
    if (window.scrollY + window.innerHeight >= docHeight - 12) {
      applyActiveLink(sections[sections.length - 1].id);
      return;
    }

    const firstTop = sections[0].getBoundingClientRect().top + window.scrollY;
    if (window.scrollY + navHeight + 24 < firstTop) {
      applyActiveLink(null);
      return;
    }

    let currentId = sections[0].id;
    for (let i = 0; i < sections.length; i++) {
      const sec = sections[i];
      const top = sec.getBoundingClientRect().top + window.scrollY;
      if (top <= scrollPos) {
        currentId = sec.id;
      } else {
        break;
      }
    }

    applyActiveLink(currentId);
  }

  function scheduleCompute() {
    if (scrollRafId !== null) return;
    scrollRafId = requestAnimationFrame(() => {
      scrollRafId = null;
      computeActiveSection();
    });
  }

  window.addEventListener('scroll', scheduleCompute, { passive: true });
  window.addEventListener('resize', scheduleCompute, { passive: true });
  window.addEventListener('hashchange', () => {
    const hashId = (window.location.hash || '').slice(1);
    if (hashId && sectionIds.includes(hashId)) {
      applyActiveLink(hashId);
    }
    setTimeout(computeActiveSection, 120);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = (link.getAttribute('href') || '').slice(1);
      if (targetId) {
        applyActiveLink(targetId);
        setTimeout(computeActiveSection, 450);
      }
    });
  });

  computeActiveSection();
})();

/* --- Timeline Accordion: articoli compressi di default, espansione con transizione 10% -> 100% --- */
(function initTimelineAccordion() {
  const items = Array.from(document.querySelectorAll('#esperienza .timeline-item'));
  if (items.length === 0) return;

  function setItemExpanded(item, expanded) {
    const trigger = item.querySelector('.timeline-top');
    const body = item.querySelector('.timeline-body');
    if (!trigger || !body) return;

    item.classList.toggle('is-expanded', expanded);
    trigger.setAttribute('aria-expanded', expanded ? 'true' : 'false');

    if (expanded) {
      body.style.maxHeight = body.scrollHeight + 'px';
    } else {
      body.style.maxHeight = '0px';
    }
  }

  items.forEach((item) => {
    const trigger = item.querySelector('.timeline-top');
    const body = item.querySelector('.timeline-body');
    if (!trigger || !body) return;

    setItemExpanded(item, false);

    function toggle() {
      const isExpanded = item.classList.contains('is-expanded');
      setItemExpanded(item, !isExpanded);
    }

    trigger.addEventListener('click', toggle);
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });

  window.addEventListener('resize', () => {
    items.forEach((item) => {
      if (item.classList.contains('is-expanded')) {
        const body = item.querySelector('.timeline-body');
        if (body) body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });
})();


/* --- ShinyStat: verifica, centratura e supporto caricamento script --- */
(function initShinyStatSupport() {
  const shinystatSlot = document.querySelector('.shinystat-slot');
  if (!shinystatSlot) return;

  const centerChildren = () => {
    shinystatSlot.style.display = 'flex';
    shinystatSlot.style.justifyContent = 'center';
    shinystatSlot.style.alignItems = 'center';
    shinystatSlot.style.marginLeft = 'auto';
    shinystatSlot.style.marginRight = 'auto';
    Array.from(shinystatSlot.children).forEach((child) => {
      if (child.tagName === 'SCRIPT') return;
      child.style.marginLeft = 'auto';
      child.style.marginRight = 'auto';
      if (child.tagName === 'IMG') {
        child.style.display = 'block';
      }
    });
  };

  centerChildren();
  const observer = new MutationObserver(centerChildren);
  observer.observe(shinystatSlot, { childList: true, subtree: true });

  window.lcShinyStat = {
    isLoaded: () => Boolean(document.querySelector('script[src*="codice.shinystat.com"]')),
    slot: shinystatSlot,
    recenter: centerChildren
  };
})();

/* --- IDE Workspace & Typewriter (10 righe) --- */
(function initIdeWorkspaceTypewriter() {
  const TARGET_LINES = 10;

  const snippets = {
    default: {
      file: '',
      mode: 'Plain Text',
      raw: ['','','','','','','','','',''].join('\n'),
      html: ['','','','','','','','','',''].join('\n')
    },
    csharp: {
      file: 'Program.cs',
      mode: 'C# (.NET)',
      raw: [
        '// .NET Enterprise & Industrial Automation',
        'public sealed class DeveloperProfile',
        '{',
        '    public string Name => "Luca Chiarenza";',
        '    public int YearsOfExperience => 25;',
        '    public string[] CoreStack => ["C#", ".NET", "SQL Server", "Docker"];',
        '    public Solution BuildEnterpriseApp(Requirements req)',
        '        => Architecture.Design(req).WithAI("RAG & Multi-Agent");',
        '    public bool ReadyForScale => true;',
        '}'
      ].join('\n'),
      html: [
        '<span class="tok-comm">// .NET Enterprise &amp; Industrial Automation</span>',
        '<span class="tok-kw">public sealed class</span> <span class="tok-type">DeveloperProfile</span>',
        '{',
        '    <span class="tok-kw">public string</span> <span class="tok-prop">Name</span> =&gt; <span class="tok-str">"Luca Chiarenza"</span>;',
        '    <span class="tok-kw">public int</span> <span class="tok-prop">YearsOfExperience</span> =&gt; <span class="tok-num">25</span>;',
        '    <span class="tok-kw">public string</span>[] <span class="tok-prop">CoreStack</span> =&gt; [<span class="tok-str">"C#"</span>, <span class="tok-str">".NET"</span>, <span class="tok-str">"SQL Server"</span>, <span class="tok-str">"Docker"</span>];',
        '    <span class="tok-kw">public</span> <span class="tok-type">Solution</span> <span class="tok-fn">BuildEnterpriseApp</span>(<span class="tok-type">Requirements</span> req)',
        '        =&gt; <span class="tok-type">Architecture</span>.<span class="tok-fn">Design</span>(req).<span class="tok-fn">WithAI</span>(<span class="tok-str">"RAG &amp; Multi-Agent"</span>);',
        '    <span class="tok-kw">public bool</span> <span class="tok-prop">ReadyForScale</span> =&gt; <span class="tok-kw">true</span>;',
        '}'
      ].join('\n')
    },
    python: {
      file: 'agent_pipeline.py',
      mode: 'Python (AI / RAG)',
      raw: [
        '# AI Solutions Architect — RAG & Multi-Agent Pipeline',
        'class AgenticWorkflow:',
        '    def __init__(self, architect: str = "Luca Chiarenza"):',
        '        self.architect = architect',
        '        self.stack = ["Python", "RAG", "AI Agents", "Data Science"]',
        '    def run(self, query: str) -> dict:',
        '        context = self.retrieve_enterprise_docs(query)',
        '        return {"status": "ready", "verified": True, "context": context}',
        '    def health(self) -> str:',
        '        return "ok"'
      ].join('\n'),
      html: [
        '<span class="tok-comm"># AI Solutions Architect — RAG &amp; Multi-Agent Pipeline</span>',
        '<span class="tok-kw">class</span> <span class="tok-type">AgenticWorkflow</span>:',
        '    <span class="tok-kw">def</span> <span class="tok-fn">__init__</span>(self, architect: <span class="tok-type">str</span> = <span class="tok-str">"Luca Chiarenza"</span>):',
        '        self.architect = architect',
        '        self.stack = [<span class="tok-str">"Python"</span>, <span class="tok-str">"RAG"</span>, <span class="tok-str">"AI Agents"</span>, <span class="tok-str">"Data Science"</span>]',
        '    <span class="tok-kw">def</span> <span class="tok-fn">run</span>(self, query: <span class="tok-type">str</span>) -&gt; <span class="tok-type">dict</span>:',
        '        context = self.<span class="tok-fn">retrieve_enterprise_docs</span>(query)',
        '        <span class="tok-kw">return</span> {<span class="tok-str">"status"</span>: <span class="tok-str">"ready"</span>, <span class="tok-str">"verified"</span>: <span class="tok-kw">True</span>, <span class="tok-str">"context"</span>: context}',
        '    <span class="tok-kw">def</span> <span class="tok-fn">health</span>(self) -&gt; <span class="tok-type">str</span>:',
        '        <span class="tok-kw">return</span> <span class="tok-str">"ok"</span>'
      ].join('\n')
    },
    react: {
      file: 'Portfolio.tsx',
      mode: 'React (TSX)',
      raw: [
        '// Modern Frontend & Dashboards (React + TypeScript)',
        "import React from 'react';",
        'export const Portfolio: React.FC = () => (',
        '  <Workspace theme="adaptive" experience="25+ years">',
        '    <Service title="Desktop & Web Enterprise" stack={[".NET", "React"]} />',
        '    <Service title="AI-First Adoption" stack={["RAG", "Multi-Agent"]} />',
        '    <Status ready={true} />',
        '  </Workspace>',
        ');',
        '// End of component'
      ].join('\n'),
      html: [
        '<span class="tok-comm">// Modern Frontend &amp; Dashboards (React + TypeScript)</span>',
        '<span class="tok-kw">import</span> React <span class="tok-kw">from</span> <span class="tok-str">\'react\'</span>;',
        '<span class="tok-kw">export const</span> <span class="tok-type">Portfolio</span>: React.<span class="tok-type">FC</span> = () =&gt; (',
        '  &lt;<span class="tok-type">Workspace</span> <span class="tok-prop">theme</span>=<span class="tok-str">"adaptive"</span> <span class="tok-prop">experience</span>=<span class="tok-str">"25+ years"</span>&gt;',
        '    &lt;<span class="tok-type">Service</span> <span class="tok-prop">title</span>=<span class="tok-str">"Desktop &amp; Web Enterprise"</span> <span class="tok-prop">stack</span>={[<span class="tok-str">".NET"</span>, <span class="tok-str">"React"</span>]} /&gt;',
        '    &lt;<span class="tok-type">Service</span> <span class="tok-prop">title</span>=<span class="tok-str">"AI-First Adoption"</span> <span class="tok-prop">stack</span>={[<span class="tok-str">"RAG"</span>, <span class="tok-str">"Multi-Agent"</span>]} /&gt;',
        '    &lt;<span class="tok-type">Status</span> <span class="tok-prop">ready</span>={<span class="tok-kw">true</span>} /&gt;',
        '  &lt;/<span class="tok-type">Workspace</span>&gt;',
        ');',
        '<span class="tok-comm">// End of component</span>'
      ].join('\n')
    },
    angular: {
      file: 'profile.component.ts',
      mode: 'Angular',
      raw: [
        '// Enterprise Web UI (Angular)',
        "@Component({",
        "  selector: 'app-profile',",
        '  standalone: true',
        '})',
        'export class ProfileComponent {',
        "  readonly role = 'Full Stack Developer & Analyst';",
        "  readonly mobility = 'Nazionale / Remoto';",
        "  readonly skills = ['Angular', 'TypeScript', '.NET', 'Docker'];",
        '}'
      ].join('\n'),
      html: [
        '<span class="tok-comm">// Enterprise Web UI (Angular)</span>',
        '@<span class="tok-fn">Component</span>({',
        '  <span class="tok-prop">selector</span>: <span class="tok-str">\'app-profile\'</span>,',
        '  <span class="tok-prop">standalone</span>: <span class="tok-kw">true</span>',
        '})',
        '<span class="tok-kw">export class</span> <span class="tok-type">ProfileComponent</span> {',
        '  <span class="tok-kw">readonly</span> role = <span class="tok-str">\'Full Stack Developer &amp; Analyst\'</span>;',
        '  <span class="tok-kw">readonly</span> mobility = <span class="tok-str">\'Nazionale / Remoto\'</span>;',
        '  <span class="tok-kw">readonly</span> skills = [<span class="tok-str">\'Angular\'</span>, <span class="tok-str">\'TypeScript\'</span>, <span class="tok-str">\'.NET\'</span>, <span class="tok-str">\'Docker\'</span>];',
        '}'
      ].join('\n')
    },
    typescript: {
      file: 'profile.types.ts',
      mode: 'TypeScript',
      raw: [
        '// Strong Typing & Clean Contracts (TypeScript)',
        'export interface TechProfile {',
        '  name: string;',
        "  languages: ('C#' | 'Python' | 'TypeScript')[];",
        "  frameworks: ('React' | 'Angular' | '.NET')[];",
        '  aiCertified: boolean;',
        "  contact: 'luca.chiarenza@live.com';",
        '  remoteReady: boolean;',
        '  experienceYears: number;',
        '}'
      ].join('\n'),
      html: [
        '<span class="tok-comm">// Strong Typing &amp; Clean Contracts (TypeScript)</span>',
        '<span class="tok-kw">export interface</span> <span class="tok-type">TechProfile</span> {',
        '  <span class="tok-prop">name</span>: <span class="tok-type">string</span>;',
        '  <span class="tok-prop">languages</span>: (<span class="tok-str">\'C#\'</span> | <span class="tok-str">\'Python\'</span> | <span class="tok-str">\'TypeScript\'</span>)[];',
        '  <span class="tok-prop">frameworks</span>: (<span class="tok-str">\'React\'</span> | <span class="tok-str">\'Angular\'</span> | <span class="tok-str">\'.NET\'</span>)[];',
        '  <span class="tok-prop">aiCertified</span>: <span class="tok-type">boolean</span>;',
        '  <span class="tok-prop">contact</span>: <span class="tok-str">\'luca.chiarenza@live.com\'</span>;',
        '  <span class="tok-prop">remoteReady</span>: <span class="tok-type">boolean</span>;',
        '  <span class="tok-prop">experienceYears</span>: <span class="tok-type">number</span>;',
        '}'
      ].join('\n')
    }
  };

  let activeLang = null;
  let isPanelOpen = false;
  let typingTimer = null;
  let activeToken = 0;

  function getElements() {
    const ideWindow = document.getElementById('ideWorkspace') || document.querySelector('.ide-window');
    if (!ideWindow) return null;
    return {
      ideWindow,
      codeEl: ideWindow.querySelector('#ideCodeContent') || ideWindow.querySelector('.ide-code'),
      gutterEl: ideWindow.querySelector('#ideGutter') || ideWindow.querySelector('.ide-gutter'),
      breadcrumbEl: ideWindow.querySelector('#ideBreadcrumb') || ideWindow.querySelector('.ide-breadcrumb'),
      breadcrumbFileEl: ideWindow.querySelector('#ideBreadcrumbFile') || null,
      editorBody: ideWindow.querySelector('.ide-editor-body'),
      statusLangEl: document.getElementById('ideStatusLang'),
      statusThemeEl: document.getElementById('ideStatusTheme'),
      cursorPosEl: document.getElementById('ideCursorPos')
    };
  }

  function renderGutter(gutterEl, lineCount) {
    if (!gutterEl) return;
    const total = Math.max(TARGET_LINES, lineCount || 0);
    gutterEl.textContent = Array.from({ length: total }, (_, i) => i + 1).join('\n');
  }

  function updateCursor(cursorPosEl, text) {
    if (!cursorPosEl) return;
    const parts = (text || '').split('\n');
    cursorPosEl.textContent = `Ln ${parts.length}, Col ${parts[parts.length - 1].length + 1}`;
  }

  function stopTyping() {
    if (typingTimer !== null) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }
    activeToken += 1;
  }

  function renderDefaultEmptyLines(els) {
    if (!els) return;
    const def = snippets.default;
    if (els.breadcrumbFileEl) els.breadcrumbFileEl.textContent = def.file;
    if (els.statusLangEl) els.statusLangEl.textContent = def.mode;
    if (els.codeEl) els.codeEl.textContent = def.raw;
    renderGutter(els.gutterEl, TARGET_LINES);
    updateCursor(els.cursorPosEl, '');
  }

  function setPanelOpen(els, open) {
    if (!els) return;
    isPanelOpen = Boolean(open);
    els.ideWindow.classList.toggle('is-open', isPanelOpen);
    if (els.breadcrumbEl) { els.breadcrumbEl.hidden = false; els.breadcrumbEl.style.display = 'flex'; }
    if (els.editorBody) { els.editorBody.hidden = false; els.editorBody.style.display = 'flex'; }
    if (!isPanelOpen) {
      stopTyping();
      activeLang = null;
      document.querySelectorAll('.ide-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      renderDefaultEmptyLines(els);
    }
  }

  function resolveLangKey(tab) {
    const explicit = (tab.dataset.lang || '').toLowerCase().trim();
    if (snippets[explicit]) return explicit;
    return 'csharp';
  }

  function typeSnippet(els, tab, langKey) {
    const snippet = snippets[langKey] || snippets.csharp;
    const raw = snippet.raw.split('\n').slice(0, TARGET_LINES).join('\n');
    const html = snippet.html.split('\n').slice(0, TARGET_LINES).join('\n');

    stopTyping();
    const token = activeToken;
    activeLang = langKey;

    setPanelOpen(els, true);
    if (els.breadcrumbFileEl) els.breadcrumbFileEl.textContent = tab.dataset.file || snippet.file;
    if (els.statusLangEl) els.statusLangEl.textContent = tab.dataset.mode || snippet.mode;
    if (els.codeEl) els.codeEl.textContent = '';
    renderGutter(els.gutterEl, TARGET_LINES);
    updateCursor(els.cursorPosEl, '');

    let index = 0;

    function step() {
      if (token !== activeToken) return;

      if (index >= raw.length) {
        if (els.codeEl) els.codeEl.innerHTML = html;
        renderGutter(els.gutterEl, TARGET_LINES);
        updateCursor(els.cursorPosEl, raw);
        typingTimer = null;
        return;
      }
      index += 1;
      const currentRaw = raw.slice(0, index);
      if (els.codeEl) els.codeEl.textContent = currentRaw;
      renderGutter(els.gutterEl, Math.max(TARGET_LINES, currentRaw.split('\n').length));
      updateCursor(els.cursorPosEl, currentRaw);
      typingTimer = setTimeout(step, 12);
    }
    step();
  }

  // Event delegation su document: funziona anche se i tab vengono re-renderizzati o caricati tardi
  document.addEventListener('click', (event) => {
    const tab = event.target.closest('button[type="button"].ide-tab, .ide-tab');
    if (!tab) return;

    const els = getElements();
    if (!els) return;

    const langKey = resolveLangKey(tab);

    if (isPanelOpen && activeLang === langKey) {
      setPanelOpen(els, false);
      return;
    }

    document.querySelectorAll('.ide-tab').forEach((t) => {
      const isSelected = t === tab;
      t.classList.toggle('active', isSelected);
      t.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });

    typeSnippet(els, tab, langKey);
  });

  document.addEventListener('click', (event) => {
    const btn = event.target.closest('#ideCopyBtn');
    if (!btn) return;
    const raw = (activeLang && snippets[activeLang] && snippets[activeLang].raw) || '';
    if (raw && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(raw).then(() => {
        if (typeof showToast === 'function') {
          showToast('Snippet copiato negli appunti!', 'success', 2400);
        }
      }).catch(() => {});
    }
  });

  function syncStatusTheme() {
    const els = getElements();
    if (!els || !els.statusThemeEl) return;
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    els.statusThemeEl.textContent = theme === 'light' ? 'Light+' : 'Dark+';
  }

  const themeObserver = new MutationObserver(syncStatusTheme);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  syncStatusTheme();

  // Stato iniziale chiuso senza nascondere in modo permanente
  const initialEls = getElements();
  if (initialEls) {
    setPanelOpen(initialEls, false);
  }
})();
