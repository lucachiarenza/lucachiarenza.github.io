/* Main Application Logic - Luca Chiarenza Portfolio */ 

const currentYearEl = document.getElementById('currentYear');
if (currentYearEl) {
  currentYearEl.textContent = new Date().getFullYear();
}

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const rootEl = document.documentElement;
const savedTheme = localStorage.getItem('lc_theme') || 'dark';
rootEl.setAttribute('data-theme', savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = rootEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    rootEl.setAttribute('data-theme', next);
    localStorage.setItem('lc_theme', next);
  });
}

// Skills Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const skillCards = document.querySelectorAll('.skill-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');

    skillCards.forEach(card => {
      const cat = card.getAttribute('data-category');
      if (filter === 'all' || cat === filter) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Cover Letter Modal
const letterModal = document.getElementById('letterModal');
const openLetterBtn = document.getElementById('openLetterBtn');
const closeLetterBtn = document.getElementById('closeLetterBtn');

function openModal() {
  if (!letterModal) return;
  letterModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (!letterModal) return;
  letterModal.classList.remove('open');
  document.body.style.overflow = '';
}

if (openLetterBtn) openLetterBtn.addEventListener('click', openModal);
if (closeLetterBtn) closeLetterBtn.addEventListener('click', closeModal);

if (letterModal) {
  letterModal.addEventListener('click', (e) => {
    if (e.target === letterModal) closeModal();
  });
}

// Certificate Modal (JPG Preview)
const pdfModal = document.getElementById('pdfModal');
const closePdfBtn = document.getElementById('closePdfBtn');
const pdfModalTitle = document.getElementById('pdfModalTitle');
const certJpgPreview = document.getElementById('certJpgPreview');
const pdfStatus = document.getElementById('pdfStatus');
const credLinks = document.querySelectorAll('.cred-link[data-pdf-url]');

function getI18nText(key, fallback) {
  const lang = (window.lcI18n && window.lcI18n.currentLang) || document.documentElement.lang || 'it';
  const dict = (window.lcI18n && window.lcI18n.translations && window.lcI18n.translations[lang]) || {};
  return dict[key] || fallback;
}

function openCertModal(url, title) {
  if (!pdfModal) return;
  pdfModalTitle.textContent = title || getI18nText('cert.title', 'Anteprima Certificato');
  certJpgPreview.hidden = true;
  certJpgPreview.removeAttribute('src');
  pdfStatus.hidden = false;
  pdfStatus.textContent = getI18nText('cert.loading', 'Caricamento certificato in corso...');
  pdfModal.classList.add('open');
  document.body.style.overflow = 'hidden';

  const testImg = new Image();
  testImg.onload = function () {
    certJpgPreview.src = url;
    certJpgPreview.alt = title || getI18nText('cert.title', 'Anteprima Certificato');
    certJpgPreview.hidden = false;
    pdfStatus.hidden = true;
  };
  testImg.onerror = function () {
    certJpgPreview.hidden = true;
    pdfStatus.hidden = false;
    pdfStatus.innerHTML =
      getI18nText('cert.errorPrefix', 'Impossibile caricare il certificato') +
      ' <code>' + url + '</code>. ' +
      getI18nText('cert.errorSuffix', 'Verifica che il file .jpg sia presente nella cartella img.');
  };
  testImg.src = url;
}

function closeCertModal() {
  if (!pdfModal) return;
  pdfModal.classList.remove('open');
  certJpgPreview.removeAttribute('src');
  certJpgPreview.hidden = true;
  if (!letterModal || !letterModal.classList.contains('open')) {
    document.body.style.overflow = '';
  }
}

credLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const url = link.getAttribute('data-pdf-url');
    const title = link.getAttribute('data-pdf-title') || link.textContent.trim();
    openCertModal(url, title);
  });
});

if (closePdfBtn) closePdfBtn.addEventListener('click', closeCertModal);
if (pdfModal) {
  pdfModal.addEventListener('click', (e) => {
    if (e.target === pdfModal) closeCertModal();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (pdfModal && pdfModal.classList.contains('open')) closeCertModal();
    if (letterModal && letterModal.classList.contains('open')) closeModal();
  }
});

// Back to Top Button
const backToTopBtn = document.getElementById('backToTopBtn');
const toggleBackToTop = () => {
  if (!backToTopBtn) return;
  if (window.scrollY > 360) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
};

window.addEventListener('scroll', toggleBackToTop, { passive: true });
toggleBackToTop();

if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Copy Email Toast
const copyEmailBtn = document.getElementById('copyEmailBtn');
const toast = document.getElementById('toast');

if (copyEmailBtn && toast) {
  copyEmailBtn.addEventListener('click', () => {
    navigator.clipboard.writeText('luca.chiarenza@live.com').catch(() => {});
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2600);
  });
}

// Service Consultation Interest Banner
(function initServiceConsultationInterest() {
  const banner = document.getElementById('contactInterestBanner');
  const textEl = document.getElementById('contactInterestText');
  const clearBtn = document.getElementById('clearInterestBtn');
  const serviceCtas = document.querySelectorAll('.service-cta[data-service-key]');
  let activeServiceKey = null;

  function renderInterest() {
    if (!banner || !textEl) return;
    if (!activeServiceKey) {
      banner.hidden = true;
      textEl.textContent = '';
      return;
    }
    banner.hidden = false;
    textEl.textContent = getI18nText(activeServiceKey, activeServiceKey);
  }

  serviceCtas.forEach(btn => {
    btn.addEventListener('click', () => {
      activeServiceKey = btn.getAttribute('data-service-key');
      renderInterest();
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      activeServiceKey = null;
      renderInterest();
    });
  }

  window.lcRefreshServiceInterest = renderInterest;
})();

// Mobile Dropdown Menu with Lines
(function initMobileNavMenu() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');
  if (!mobileMenuBtn || !mobileNavDrawer) return;

  const drawerLinks = mobileNavDrawer.querySelectorAll('a[href^="#"]');

  function setMobileMenuOpen(isOpen) {
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileNavDrawer.hidden = !isOpen;
    mobileNavDrawer.classList.toggle('open', isOpen);
  }

  setMobileMenuOpen(false);

  mobileMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const currentlyOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    setMobileMenuOpen(!currentlyOpen);
  });

  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => {
      setMobileMenuOpen(false);
    });
  });

  document.addEventListener('click', (e) => {
    const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    if (isOpen && !mobileNavDrawer.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      setMobileMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenuBtn.getAttribute('aria-expanded') === 'true') {
      setMobileMenuOpen(false);
      mobileMenuBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 920 && mobileMenuBtn.getAttribute('aria-expanded') === 'true') {
      setMobileMenuOpen(false);
    }
  }, { passive: true });
})();

// Active Experience Timeline Items (excluding removed #exp-indipendente)
const activeTimelineItems = Array.from(
  document.querySelectorAll('#esperienza .timeline .timeline-item:not(#exp-indipendente)')
);
window.lcExperienceItems = activeTimelineItems;

// Interactive IT Skills Matrix -> Experience Highlighting
(function initSkillsMatrix() {
  const matrixPanel = document.getElementById('itSkillsMatrix');
  const matrixGroupsEl = document.getElementById('matrixGroups');
  const matrixToggleLabel = document.getElementById('matrixToggleLabel');
  const jumpBtn = document.getElementById('jumpToExperienceBtn');
  const clearBtn = document.getElementById('clearSkillSelectionBtn');
  const statusTextEl = document.getElementById('matrixStatusText');
  const matchedCompaniesEl = document.getElementById('matrixMatchedCompanies');
  const timelineEl = document.querySelector('#esperienza .timeline');

  if (!matrixPanel || !matrixGroupsEl || !timelineEl) return;

  const SKILL_GROUPS = [
    {
      titleKey: 'matrix.grp.lang',
      fallbackTitle: 'Linguaggi & Framework',
      skills: [
        { id: 'dotnet', label: '.NET / C# / VB.NET', matchers: ['.net', 'c#', 'vb.net'] },
        { id: 'vb6', label: 'VB6', matchers: ['vb6'] },
        { id: 'python', label: 'Python', matchers: ['python'] },
        { id: 'react', label: 'React', matchers: ['react'] },
        { id: 'angular', label: 'Angular', matchers: ['angular'] },
        { id: 'typescript', label: 'TypeScript', matchers: ['typescript'] },
        { id: 'javascript', label: 'JavaScript', matchers: ['javascript'] },
        { id: 'nodejs', label: 'Node.js', matchers: ['node.js'] },
        { id: 'php', label: 'PHP', matchers: ['php'] },
        { id: 'webmarkup', label: 'HTML5 / CSS3', matchers: ['html5', 'css3', 'html'] }
      ]
    },
    {
      titleKey: 'matrix.grp.db',
      fallbackTitle: 'Database & DevOps',
      skills: [
        { id: 'sqlserver', label: 'SQL Server', matchers: ['sql server'] },
        { id: 'mariadb', label: 'MariaDB', matchers: ['mariadb'] },
        { id: 'mysql', label: 'MySQL', matchers: ['mysql'] },
        { id: 'sqlite', label: 'SQLite', matchers: ['sqlite'] },
        { id: 'mongodb', label: 'MongoDB', matchers: ['mongodb'] },
        { id: 'docker', label: 'Docker', matchers: ['docker'] }
      ]
    },
    {
      titleKey: 'matrix.grp.domain',
      fallbackTitle: 'Domini & Integrazioni',
      skills: [
        { id: 'navitaire', labelKey: 'tag.navitaire', fallbackLabel: 'Integrazione Navitaire', matchers: ['navitaire'] },
        { id: 'cad', label: 'AutoCAD 2D/3D', matchers: ['autocad'] },
        { id: 'infra', labelKey: 'tag.infraMgmt', fallbackLabel: 'Gestione Infrastrutture', matchers: ['infrastrutture', 'personale tecnico'] }
      ]
    }
  ];

  const allSkills = SKILL_GROUPS.flatMap(g => g.skills);
  let selectedSkillId = null;

  function getMatchedItemsForSkill(skill) {
    if (!skill) return [];
    return activeTimelineItems.filter(item => {
      const tags = Array.from(item.querySelectorAll('.tag-cloud .tag'));
      return tags.some(tag => {
        const txt = tag.textContent.trim().toLowerCase();
        return skill.matchers.some(m => txt.includes(m));
      });
    });
  }

  function updateToggleBadge() {
    if (!matrixToggleLabel) return;
    matrixToggleLabel.textContent = matrixPanel.open
      ? getI18nText('matrix.closeBadge', 'Chiudi mappa')
      : getI18nText('matrix.openBadge', 'Apri mappa');
  }

  function renderMatrixChips() {
    matrixGroupsEl.innerHTML = '';
    SKILL_GROUPS.forEach(group => {
      const groupBox = document.createElement('div');
      groupBox.className = 'matrix-group';

      const titleDiv = document.createElement('div');
      titleDiv.className = 'matrix-group-title';
      titleDiv.textContent = getI18nText(group.titleKey, group.fallbackTitle);
      groupBox.appendChild(titleDiv);

      const chipsWrap = document.createElement('div');
      chipsWrap.className = 'matrix-chips';

      group.skills.forEach(skill => {
        const matchedCount = getMatchedItemsForSkill(skill).length;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'skill-chip-btn' + (selectedSkillId === skill.id ? ' selected' : '');
        btn.setAttribute('data-skill-id', skill.id);
        btn.setAttribute('aria-pressed', String(selectedSkillId === skill.id));

        const labelText = skill.labelKey
          ? getI18nText(skill.labelKey, skill.fallbackLabel || skill.label)
          : skill.label;

        const spanLabel = document.createElement('span');
        spanLabel.textContent = labelText;

        const spanCount = document.createElement('span');
        spanCount.className = 'chip-count';
        spanCount.textContent = String(matchedCount);

        btn.appendChild(spanLabel);
        btn.appendChild(spanCount);

        btn.addEventListener('click', () => {
          if (selectedSkillId === skill.id) {
            setSelectedSkill(null, false);
          } else {
            setSelectedSkill(skill.id, false);
          }
        });

        chipsWrap.appendChild(btn);
      });

      groupBox.appendChild(chipsWrap);
      matrixGroupsEl.appendChild(groupBox);
    });
  }

  function applyHighlightToTimeline(skill) {
    activeTimelineItems.forEach(item => {
      item.classList.remove('skill-match', 'pulse-jump');
      const existingBadge = item.querySelector('.skill-match-badge');
      if (existingBadge) existingBadge.remove();
      item.querySelectorAll('.tag-cloud .tag.skill-tag-hit').forEach(t => t.classList.remove('skill-tag-hit'));
    });

    if (!skill) {
      timelineEl.classList.remove('has-skill-filter');
      if (jumpBtn) jumpBtn.disabled = true;
      if (clearBtn) clearBtn.disabled = true;
      if (statusTextEl) {
        statusTextEl.textContent = getI18nText(
          'matrix.noneSelected',
          'Nessuna competenza selezionata: clicca su un badge qui sotto per filtrare ed evidenziare le società.'
        );
      }
      if (matchedCompaniesEl) matchedCompaniesEl.innerHTML = '';
      return;
    }

    const matchedItems = getMatchedItemsForSkill(skill);
    timelineEl.classList.add('has-skill-filter');
    if (jumpBtn) jumpBtn.disabled = matchedItems.length === 0;
    if (clearBtn) clearBtn.disabled = false;

    const skillLabel = skill.labelKey
      ? getI18nText(skill.labelKey, skill.fallbackLabel || skill.label)
      : skill.label;

    if (statusTextEl) {
      const prefix = getI18nText('matrix.selectedPrefix', 'Competenza selezionata:');
      const countText = getI18nText('matrix.matchedCount', 'aziende/esperienze correlate');
      statusTextEl.innerHTML = `${prefix} <strong>${skillLabel}</strong> — <strong>${matchedItems.length}</strong> ${countText}`;
    }

    if (matchedCompaniesEl) {
      matchedCompaniesEl.innerHTML = '';
      matchedItems.forEach(item => {
        const companyName = item.getAttribute('data-company') || item.querySelector('.timeline-role')?.textContent.trim() || '';
        const anchor = document.createElement('a');
        anchor.className = 'matrix-company-pill';
        anchor.href = '#' + item.id;
        anchor.textContent = '↳ ' + companyName;
        anchor.addEventListener('click', (e) => {
          e.preventDefault();
          item.scrollIntoView({ behavior: 'smooth', block: 'center' });
          item.classList.remove('pulse-jump');
          void item.offsetWidth;
          item.classList.add('pulse-jump');
        });
        matchedCompaniesEl.appendChild(anchor);
      });
    }

    matchedItems.forEach(item => {
      item.classList.add('skill-match');

      const badge = document.createElement('span');
      badge.className = 'skill-match-badge';
      badge.textContent = '✓ ' + skillLabel;
      item.appendChild(badge);

      item.querySelectorAll('.tag-cloud .tag').forEach(tag => {
        const txt = tag.textContent.trim().toLowerCase();
        if (skill.matchers.some(m => txt.includes(m))) {
          tag.classList.add('skill-tag-hit');
        }
      });
    });
  }

  function setSelectedSkill(skillId, shouldScroll) {
    selectedSkillId = skillId;
    const skill = allSkills.find(s => s.id === skillId) || null;

    matrixGroupsEl.querySelectorAll('.skill-chip-btn').forEach(btn => {
      const active = btn.getAttribute('data-skill-id') === skillId;
      btn.classList.toggle('selected', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    applyHighlightToTimeline(skill);

    if (shouldScroll && skill) {
      const firstMatch = getMatchedItemsForSkill(skill)[0];
      if (firstMatch) {
        firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstMatch.classList.remove('pulse-jump');
        void firstMatch.offsetWidth;
        firstMatch.classList.add('pulse-jump');
      }
    }
  }

  if (jumpBtn) {
    jumpBtn.addEventListener('click', () => {
      const skill = allSkills.find(s => s.id === selectedSkillId);
      if (!skill) return;
      const firstMatch = getMatchedItemsForSkill(skill)[0];
      if (firstMatch) {
        firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstMatch.classList.remove('pulse-jump');
        void firstMatch.offsetWidth;
        firstMatch.classList.add('pulse-jump');
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      setSelectedSkill(null, false);
    });
  }

  matrixPanel.addEventListener('toggle', updateToggleBadge);

  renderMatrixChips();
  updateToggleBadge();

  window.lcRefreshSkillsMatrix = function () {
    updateToggleBadge();
    renderMatrixChips();
    const skill = allSkills.find(s => s.id === selectedSkillId) || null;
    applyHighlightToTimeline(skill);
  };
})();
