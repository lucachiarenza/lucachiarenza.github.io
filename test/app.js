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
const statusEl = document.getElementById('contactFormStatus');
const privacyAckCheckbox = document.getElementById('privacyAckCheckbox');
const ackPrivacyBtn = document.getElementById('ackPrivacyBtn');

let privacyAcknowledged = false;

function syncAckButtonStyle(ack) {
  if (!ackPrivacyBtn) return;
  ackPrivacyBtn.classList.toggle('btn-primary', ack);
  ackPrivacyBtn.classList.toggle('btn-secondary', !ack);
  ackPrivacyBtn.setAttribute('aria-pressed', ack ? 'true' : 'false');
}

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
  function openPrivacy() {
    syncAckButtonStyle(privacyAcknowledged);
    privacyModal.classList.add('open');
  }
  function closePrivacy() { privacyModal.classList.remove('open'); }

  openPrivacyBtn.addEventListener('click', openPrivacy);
  closePrivacyBtn.addEventListener('click', closePrivacy);

  if (privacyAckCheckbox) {
    privacyAckCheckbox.addEventListener('click', (e) => {
      e.preventDefault();
      privacyAckCheckbox.checked = privacyAcknowledged;
    });
    privacyAckCheckbox.addEventListener('keydown', (e) => {
      e.preventDefault();
    });
  }

  if (ackPrivacyBtn) {
    ackPrivacyBtn.addEventListener('click', () => {
      setPrivacyAcknowledged(true);
      const consentNotice = contactForm ? contactForm.querySelector('.consent-notice') : null;
      if (consentNotice) consentNotice.classList.remove('is-invalid');
      if (statusEl && statusEl.classList.contains('is-error')) {
        statusEl.textContent = '';
        statusEl.className = 'form-status-msg';
      }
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
    if (!statusEl) return;

    statusEl.className = 'form-status-msg';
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
      statusEl.textContent = '';
      statusEl.className = 'form-status-msg';
      showToast(errMsg, 'error', 4800);
      if (firstInvalidEl) firstInvalidEl.focus();
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      markFieldInvalid(emailEl);
      const errMsg = getI18nText('contact.form.errEmail', 'Inserisci un indirizzo email valido.');
      statusEl.textContent = '';
      statusEl.className = 'form-status-msg';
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
      statusEl.textContent = '';
      statusEl.className = 'form-status-msg';
      showToast(errMsg, 'error', 4500);
      return;
    }

    if (!window.lcOtpGuard || !window.lcOtpGuard.isValid()) {
      const otpInputEl = document.getElementById('otpInput');
      markFieldInvalid(otpInputEl);
      const errMsg = getI18nText(
        'contact.form.errOtp',
        'Inserisci il codice OTP a 6 cifre valido prima di inviare.'
      );
      statusEl.textContent = '';
      statusEl.className = 'form-status-msg';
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
    statusEl.textContent = '';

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
        statusEl.textContent = toastMsg;
        statusEl.classList.add('is-success');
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
      statusEl.textContent = errMsg;
      statusEl.classList.add('is-error');
      showToast(errMsg, 'error', 4800);
      submitBtn.disabled = !privacyAcknowledged;
    } finally {
      submitBtn.textContent = originalBtnText;
    }
  });
}

/* --- Modal Anteprima Certificato (.jpg dalla cartella ./img) --- */
const pdfModal = document.getElementById('pdfModal');
const pdfModalTitle = document.getElementById('pdfModalTitle');
const closePdfBtn = document.getElementById('closePdfBtn');
const certJpgPreview = document.getElementById('certJpgPreview');
const pdfStatus = document.getElementById('pdfStatus');

function setPdfStatus(msg, isError = false) {
  if (!pdfStatus) return;
  pdfStatus.textContent = msg;
  pdfStatus.classList.toggle('is-error', isError);
  pdfStatus.hidden = !msg;
}

function showCertificatePreview(url, title) {
  if (!pdfModal || !certJpgPreview) return;
  pdfModalTitle.textContent = title || getI18nText('cert.title', 'Anteprima Certificato');
  certJpgPreview.hidden = true;
  certJpgPreview.removeAttribute('src');
  setPdfStatus(getI18nText('cert.loading', 'Caricamento certificato in corso...'));
  pdfModal.classList.add('open');

  certJpgPreview.onload = () => {
    setPdfStatus('');
    certJpgPreview.hidden = false;
  };
  certJpgPreview.onerror = () => {
    const prefix = getI18nText('cert.errorPrefix', 'Impossibile caricare il certificato');
    const suffix = getI18nText('cert.errorSuffix', 'Verifica che il file .jpg sia presente nella cartella img.');
    setPdfStatus(`${prefix} "${title}". ${suffix}`, true);
  };
  certJpgPreview.src = url;
}

function closePdfModal() {
  if (!pdfModal) return;
  pdfModal.classList.remove('open');
  if (certJpgPreview) {
    certJpgPreview.hidden = true;
    certJpgPreview.removeAttribute('src');
  }
  setPdfStatus('');
}

document.querySelectorAll('.cred-link[data-pdf-url]').forEach(btn => {
  btn.addEventListener('click', () => {
    showCertificatePreview(btn.dataset.pdfUrl, btn.dataset.pdfTitle);
  });
});

if (closePdfBtn) closePdfBtn.addEventListener('click', closePdfModal);
if (pdfModal) {
  pdfModal.addEventListener('click', (e) => {
    if (e.target === pdfModal) closePdfModal();
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && pdfModal && pdfModal.classList.contains('open')) closePdfModal();
});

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
    { group: 'Linguaggi & Framework', groupKey: 'matrix.grp.lang', label: '.NET (C#, VB.NET)', matchers: ['.net', 'c#', 'vb.net', 'asp.net'] },
    { group: 'Linguaggi & Framework', groupKey: 'matrix.grp.lang', label: 'VB6', matchers: ['vb6'] },
    { group: 'Linguaggi & Framework', groupKey: 'matrix.grp.lang', label: 'Python', matchers: ['python'] },
    { group: 'Linguaggi & Framework', groupKey: 'matrix.grp.lang', label: 'Angular', matchers: ['angular'] },
    { group: 'Linguaggi & Framework', groupKey: 'matrix.grp.lang', label: 'React', matchers: ['react'] },
    { group: 'Linguaggi & Framework', groupKey: 'matrix.grp.lang', label: 'TypeScript', matchers: ['typescript'] },
    { group: 'Linguaggi & Framework', groupKey: 'matrix.grp.lang', label: 'JavaScript', matchers: ['javascript'] },
    { group: 'Linguaggi & Framework', groupKey: 'matrix.grp.lang', label: 'Node.js', matchers: ['node.js'] },
    { group: 'Linguaggi & Framework', groupKey: 'matrix.grp.lang', label: 'PHP', matchers: ['php'] },
    { group: 'Linguaggi & Framework', groupKey: 'matrix.grp.lang', label: 'HTML5 / CSS3', matchers: ['html', 'css'] },
    { group: 'Database & DevOps', groupKey: 'matrix.grp.db', label: 'SQL Server', matchers: ['sql server'] },
    { group: 'Database & DevOps', groupKey: 'matrix.grp.db', label: 'MariaDB / MySQL', matchers: ['mariadb', 'mysql'] },
    { group: 'Database & DevOps', groupKey: 'matrix.grp.db', label: 'SQLite', matchers: ['sqlite'] },
    { group: 'Database & DevOps', groupKey: 'matrix.grp.db', label: 'MongoDB', matchers: ['mongodb'] },
    { group: 'Database & DevOps', groupKey: 'matrix.grp.db', label: 'Docker', matchers: ['docker'] },
    { group: 'Domini & Integrazioni', groupKey: 'matrix.grp.domain', label: 'Automazione & Robotica', matchers: ['robotica', 'automazione'] },
    { group: 'Domini & Integrazioni', groupKey: 'matrix.grp.domain', label: 'AI & Agentic Engineering', matchers: ['ai-first', 'rag', 'ai'] },
    { group: 'Domini & Integrazioni', groupKey: 'matrix.grp.domain', label: 'Fiscale / Contabile / Documentale', matchers: ['fiscale', 'contabile', 'documentale'] },
    { group: 'Domini & Integrazioni', groupKey: 'matrix.grp.domain', label: 'Navitaire & LowCost', matchers: ['navitaire', 'lowcost'] },
    { group: 'Domini & Integrazioni', groupKey: 'matrix.grp.domain', label: 'AutoCAD 2D/3D', matchers: ['autocad'] }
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
        btn.textContent = skill.label;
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
    });
  });
}




/* --- Sistema OTP Locale (30s, stile Microsoft Authenticator, mai inviato nel payload) --- */
(function initLocalOtpGuard() {
  const otpProposedEl = document.getElementById('otpProposedCode');
  const otpInputEl = document.getElementById('otpInput');
  const otpCountdownEl = document.getElementById('otpCountdown');
  const otpRingEl = document.getElementById('otpRingProgress');
  const otpSecondsEl = document.getElementById('otpSeconds');

  const PERIOD_SEC = 30;
  const PERIOD_MS = PERIOD_SEC * 1000;
  const RADIUS = 15.5;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

  if (otpRingEl) {
    otpRingEl.style.strokeDasharray = String(CIRCUMFERENCE);
    otpRingEl.style.strokeDashoffset = '0';
  }

  // Seed locale generato per sessione (non trasmesso al server)
  const sessionSeed = (() => {
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(2);
      window.crypto.getRandomValues(buf);
      return `${buf[0].toString(16)}-${buf[1].toString(16)}`;
    }
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  })();

  let epochStartMs = Date.now();
  let currentSlot = -1;
  let currentOtp = '';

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
    const mixed = ((h1 >>> 0) ^ h2) % 1000000;
    return String(mixed).padStart(6, '0');
  }

  function isOtpValid() {
    if (!otpInputEl || !currentOtp) return false;
    const entered = otpInputEl.value.replace(/\D/g, '').slice(0, 6);
    return entered.length === 6 && entered === currentOtp;
  }

  function syncSubmitState() {
    if (!submitBtn) return;
    const valid = Boolean(privacyAcknowledged) && isOtpValid();
    submitBtn.disabled = !valid;

    if (otpInputEl) {
      const val = otpInputEl.value.trim();
      otpInputEl.classList.remove('is-valid', 'is-invalid');
      if (val.length === 6) {
        otpInputEl.classList.add(val === currentOtp ? 'is-valid' : 'is-invalid');
      }
    }
  }

  function resetCycleOnLoad() {
    epochStartMs = Date.now();
    currentSlot = -1;
    if (otpInputEl) {
      otpInputEl.value = '';
      otpInputEl.classList.remove('is-valid', 'is-invalid');
    }
    tickOtp();
  }

  function tickOtp() {
    const elapsedTotalMs = Math.max(0, Date.now() - epochStartMs);
    const slot = Math.floor(elapsedTotalMs / PERIOD_MS);
    const elapsedInSlotSec = (elapsedTotalMs % PERIOD_MS) / 1000;
    const remainingSec = Math.max(0, Math.ceil(PERIOD_SEC - elapsedInSlotSec));
    const progressRatio = Math.max(0, Math.min(1, (PERIOD_SEC - elapsedInSlotSec) / PERIOD_SEC));

    if (slot !== currentSlot) {
      currentSlot = slot;
      currentOtp = generateOtpForSlot(slot);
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

  if (otpInputEl) {
    otpInputEl.addEventListener('input', () => {
      const digitsOnly = otpInputEl.value.replace(/\D/g, '').slice(0, 6);
      if (otpInputEl.value !== digitsOnly) {
        otpInputEl.value = digitsOnly;
      }
      syncSubmitState();
    });
  }

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) resetCycleOnLoad();
  });

  window.lcOtpGuard = {
    isValid: isOtpValid,
    sync: syncSubmitState,
    resetInput: () => {
      if (otpInputEl) {
        otpInputEl.value = '';
        otpInputEl.classList.remove('is-valid', 'is-invalid');
      }
      syncSubmitState();
    }
  };

  resetCycleOnLoad();
  setInterval(tickOtp, 250);
})();