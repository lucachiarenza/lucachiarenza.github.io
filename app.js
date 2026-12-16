/* Application Logic - Luca Chiarenza Portfolio */

document.addEventListener("DOMContentLoaded", function () {
      const yearEl = document.getElementById("currentYear");
      if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
      }
    });

// Theme Switcher
    const themeToggle = document.getElementById('themeToggle');
    const htmlEl = document.documentElement;
    const savedTheme = localStorage.getItem('lc-theme');
    if (savedTheme) htmlEl.setAttribute('data-theme', savedTheme);

    themeToggle.addEventListener('click', () => {
      const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', next);
      localStorage.setItem('lc-theme', next);
    });

    // Skills Filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;

        skillCards.forEach(card => {
          card.style.display = (filter === 'all' || card.dataset.category === filter) ? 'block' : 'none';
        });
      });
    });

    // Cover Letter Modal
    const letterModal = document.getElementById('letterModal');
    const openLetterBtn = document.getElementById('openLetterBtn');
    const closeLetterBtn = document.getElementById('closeLetterBtn');

    openLetterBtn.addEventListener('click', () => letterModal.classList.add('open'));
    closeLetterBtn.addEventListener('click', () => letterModal.classList.remove('open'));
    letterModal.addEventListener('click', (e) => {
      if (e.target === letterModal) letterModal.classList.remove('open');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') letterModal.classList.remove('open');
    });

    // Back to Top Button
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
      const toggleBackToTop = () => {
        if (window.scrollY > 320) {
          backToTopBtn.classList.add('visible');
        } else {
          backToTopBtn.classList.remove('visible');
        }
      };

      window.addEventListener('scroll', toggleBackToTop, { passive: true });
      toggleBackToTop();

      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Copy Email Toast
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const toast = document.getElementById('toast');

    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('luca.chiarenza@live.com');
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2500);
      } catch {
        window.location.href = 'mailto:luca.chiarenza@live.com';
      }
    });


    // Interactive IT Skills -> Experience Company Highlighting
    (function initItSkillsMatrix() {
      const timelineEl = document.querySelector('#esperienza .timeline');
      const timelineItems = Array.from(document.querySelectorAll('#esperienza .timeline-item'));
      const matrixGroupsEl = document.getElementById('matrixGroups');
      const statusTextEl = document.getElementById('matrixStatusText');
      const matchedCompaniesEl = document.getElementById('matrixMatchedCompanies');
      const clearBtn = document.getElementById('clearSkillSelectionBtn');
      const jumpBtn = document.getElementById('jumpToExperienceBtn');

      if (!timelineEl || !timelineItems.length || !matrixGroupsEl) return;

      const experienceById = {
        'exp-indipendente': {
          company: 'Sviluppo Professionale Indipendente',
          period: 'Ott 2026 – Presente',
          skills: ['Python', 'React', 'Angular', 'TypeScript', 'Sistemi RAG', 'AI Agents', 'Multi-Agent Systems']
        },
        'exp-robogea': {
          company: 'Robogea srl',
          period: 'Nov 2026',
          skills: ['.NET / .NET Core', 'C#', 'React', 'TypeScript', 'SQLite', 'Docker']
        },
        'exp-bluenext': {
          company: 'Bluenext srl (ex Sistemidata spa)',
          period: 'Mar 2007 – Set 2026',
          skills: ['.NET / .NET Core', 'C#', 'VB.NET', 'ASP.NET', 'SQL Server', 'Angular', 'TypeScript', 'Node.js', 'MariaDB', 'VB6', 'HTML5', 'CSS3', 'Docker', 'Kubernetes & Dapr', 'Git / GitHub', 'REST API & Web Services', 'Analisi Funzionale & Tecnica', 'Team & Code Leadership', 'Supporto Enterprise II Livello', 'Migrazioni Applicative']
        },
        'exp-maxxcom': {
          company: 'Maxxcom Sas',
          period: 'Nov 2004 – Mar 2007',
          skills: ['.NET / .NET Core', 'VB6', 'SQL Server', 'REST API & Web Services', 'Analisi Funzionale & Tecnica']
        },
        'exp-euro-informatica': {
          company: 'Euro Informatica Snc',
          period: 'Feb 2003 – Ott 2004',
          skills: ['VB6', 'SQL Server', 'Analisi Funzionale & Tecnica']
        },
        'exp-global-service': {
          company: 'Global Service Srl (Aligrup Spa)',
          period: 'Lug 2001 – Nov 2002',
          skills: ['VB6', 'SQL Server']
        },
        'exp-studio-tecnia': {
          company: 'Studio Tecnia sas dell’Ing. Alfio Finocchiaro',
          period: 'Nov 1999 – Nov 2002',
          skills: ['VB6', '.NET / .NET Core', 'PHP', 'JavaScript (ES6+)', 'HTML5', 'SQL Server']
        },
        'exp-studio-arena': {
          company: 'Studio Architetto Arena Matteo',
          period: 'Dic 1997 – Giu 1999',
          skills: ['AutoCAD 2D/3D']
        },
        'exp-aeronautica': {
          company: 'Aeronautica Militare – 32° Gr.R.A.M.',
          period: 'Gen 1993 – Gen 1994',
          skills: ['Gestione Infrastrutture', 'Coordinamento Personale Tecnico']
        }
      };

      timelineItems.forEach(item => {
        const badge = document.createElement('div');
        badge.className = 'skill-match-badge';
        item.appendChild(badge);
      });

      const skillCategories = [
        {
          group: 'Linguaggi & Backend',
          items: ['.NET / .NET Core', 'C#', 'Python', 'VB.NET', 'ASP.NET', 'Node.js', 'VB6', 'PHP', 'REST API & Web Services']
        },
        {
          group: 'Frontend & Web',
          items: ['React', 'Angular', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3']
        },
        {
          group: 'Database, DevOps & Tools',
          items: ['SQL Server', 'SQLite', 'MariaDB', 'Docker', 'Kubernetes & Dapr', 'Git / GitHub']
        },
        {
          group: 'AI, Analisi, Leadership & CAD',
          items: ['Sistemi RAG', 'AI Agents', 'Multi-Agent Systems', 'Analisi Funzionale & Tecnica', 'Migrazioni Applicative', 'Team & Code Leadership', 'Supporto Enterprise II Livello', 'AutoCAD 2D/3D', 'Gestione Infrastrutture', 'Coordinamento Personale Tecnico']
        }
      ];

      function getMatchingIdsForSkill(skillName) {
        const needle = skillName.toLowerCase();
        return timelineItems
          .filter(item => {
            const meta = experienceById[item.id];
            const inMeta = meta && meta.skills.some(s => s.toLowerCase() === needle);
            const tagTexts = Array.from(item.querySelectorAll('.tag-cloud .tag')).map(t => t.textContent.trim().toLowerCase());
            const inTags = tagTexts.some(t => t.includes(needle) || needle.includes(t));
            return inMeta || inTags;
          })
          .map(item => item.id);
      }

      function highlightTagsInCard(item, skillName) {
        const needle = skillName.toLowerCase();
        item.querySelectorAll('.tag-cloud .tag').forEach(tag => {
          tag.classList.remove('skill-tag-hit');
          const txt = tag.textContent.trim().toLowerCase();
          if (txt.includes(needle) || needle.includes(txt)) {
            tag.classList.add('skill-tag-hit');
          }
        });
      }

      let selectedSkill = null;
      const chipButtons = [];

      const matrixPanelEl = document.getElementById('itSkillsMatrix');
      const matrixToggleLabelEl = document.getElementById('matrixToggleLabel');

      if (matrixPanelEl && matrixToggleLabelEl) {
        const syncToggleLabel = () => {
          const dict = window.getCurrentDict ? window.getCurrentDict() : null;
          if (dict) {
            matrixToggleLabelEl.textContent = matrixPanelEl.open ? dict['matrix.close'] : dict['matrix.open'];
          } else {
            matrixToggleLabelEl.textContent = matrixPanelEl.open ? 'Chiudi mappa' : 'Apri mappa';
          }
        };
        window.syncMatrixToggleLabel = syncToggleLabel;
        matrixPanelEl.addEventListener('toggle', syncToggleLabel);
        syncToggleLabel();
      }

      skillCategories.forEach((cat, catIndex) => {
        const groupBox = document.createElement('div');
        groupBox.className = 'matrix-group' + (catIndex === skillCategories.length - 1 ? ' matrix-group-span-all' : '');

        const titleEl = document.createElement('div');
        titleEl.className = 'matrix-group-title';
        titleEl.innerHTML = '<span data-i18n="matrix.group.' + catIndex + '">' + cat.group + '</span>';
        groupBox.appendChild(titleEl);

        const chipsWrap = document.createElement('div');
        chipsWrap.className = 'matrix-chips';

        cat.items.forEach(skillName => {
          const matches = getMatchingIdsForSkill(skillName);
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'skill-chip-btn';
          btn.dataset.skill = skillName;
          btn.setAttribute('aria-pressed', 'false');
          btn.innerHTML = '<span>' + skillName + '</span><span class="chip-count">' + matches.length + '</span>';

          btn.addEventListener('click', () => {
            if (selectedSkill === skillName) {
              clearSelection();
            } else {
              selectSkill(skillName, false);
            }
          });

          chipsWrap.appendChild(btn);
          chipButtons.push(btn);
        });

        groupBox.appendChild(chipsWrap);
        matrixGroupsEl.appendChild(groupBox);
      });

      function clearSelection() {
        selectedSkill = null;
        timelineEl.classList.remove('has-skill-filter');
        chipButtons.forEach(b => {
          b.classList.remove('selected');
          b.setAttribute('aria-pressed', 'false');
        });
        timelineItems.forEach(item => {
          item.classList.remove('skill-match', 'pulse-jump');
          item.querySelectorAll('.tag-cloud .tag.skill-tag-hit').forEach(t => t.classList.remove('skill-tag-hit'));
          const badge = item.querySelector('.skill-match-badge');
          if (badge) badge.textContent = '';
        });
        const dict = window.getCurrentDict ? window.getCurrentDict() : null;
        statusTextEl.innerHTML = dict ? dict['matrix.statusEmpty'] : 'Nessuna competenza selezionata: clicca su un badge qui sotto per filtrare ed evidenziare le società.';
        matchedCompaniesEl.innerHTML = '';
        clearBtn.disabled = true;
        jumpBtn.disabled = true;
      }

      function selectSkill(skillName, shouldScroll) {
        selectedSkill = skillName;
        const matchedIds = new Set(getMatchingIdsForSkill(skillName));

        chipButtons.forEach(b => {
          const isSel = b.dataset.skill === skillName;
          b.classList.toggle('selected', isSel);
          b.setAttribute('aria-pressed', isSel ? 'true' : 'false');
        });

        timelineEl.classList.add('has-skill-filter');
        matchedCompaniesEl.innerHTML = '';

        let firstMatchedEl = null;
        let matchCount = 0;

        timelineItems.forEach(item => {
          const isMatch = matchedIds.has(item.id);
          const badge = item.querySelector('.skill-match-badge');
          item.classList.toggle('skill-match', isMatch);
          item.classList.remove('pulse-jump');
          item.querySelectorAll('.tag-cloud .tag.skill-tag-hit').forEach(t => t.classList.remove('skill-tag-hit'));

          if (isMatch) {
            matchCount += 1;
            if (!firstMatchedEl) firstMatchedEl = item;
            highlightTagsInCard(item, skillName);
            const info = experienceById[item.id] || { company: item.dataset.company || 'Azienda', period: '' };
            if (badge) {
              const dict = window.getCurrentDict ? window.getCurrentDict() : null;
              badge.textContent = (dict ? dict['matrix.badgePrefix'] : '✓ Competenza svolta qui: ') + skillName;
            }
            const pill = document.createElement('a');
            pill.className = 'matrix-company-pill';
            pill.href = '#' + item.id;
            pill.textContent = info.company + (info.period ? ' (' + info.period + ')' : '');
            pill.addEventListener('click', (ev) => {
              ev.preventDefault();
              scrollToItem(item);
            });
            matchedCompaniesEl.appendChild(pill);
          } else if (badge) {
            badge.textContent = '';
          }
        });

        const dict = window.getCurrentDict ? window.getCurrentDict() : null;
        if (dict) {
          const unitLabel = matchCount === 1 ? dict['matrix.expSingular'] : dict['matrix.expPlural'];
          statusTextEl.innerHTML = dict['matrix.statusSelected']
            .replace('{skill}', skillName)
            .replace('{count}', matchCount)
            .replace('{label}', unitLabel);
        } else {
          statusTextEl.innerHTML = 'Competenza selezionata: <strong>' + skillName + '</strong> — evidenziazione attiva su <strong>' + matchCount + '</strong> ' + (matchCount === 1 ? 'esperienza/società' : 'esperienze/società') + ':';
        }
        clearBtn.disabled = false;
        jumpBtn.disabled = !firstMatchedEl;

        if (shouldScroll && firstMatchedEl) {
          scrollToItem(firstMatchedEl);
        }
      }

      function scrollToItem(targetItem) {
        if (!targetItem) return;
        targetItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetItem.classList.remove('pulse-jump');
        void targetItem.offsetWidth;
        targetItem.classList.add('pulse-jump');
      }

      window.refreshMatrixLanguage = function () {
        if (selectedSkill) {
          selectSkill(selectedSkill, false);
        } else {
          const dict = window.getCurrentDict ? window.getCurrentDict() : null;
          if (dict && statusTextEl) {
            statusTextEl.innerHTML = dict['matrix.statusEmpty'];
          }
        }
      };

      clearBtn.addEventListener('click', clearSelection);
      jumpBtn.addEventListener('click', () => {
        const first = timelineItems.find(i => i.classList.contains('skill-match'));
        if (first) scrollToItem(first);
      });
    })();

    // Certificate JPG Popup Modal
    const pdfModal = document.getElementById('pdfModal');
    const pdfViewerWrap = document.getElementById('pdfViewerWrap');
    const certJpgPreview = document.getElementById('certJpgPreview');
    const pdfStatus = document.getElementById('pdfStatus');
    const pdfModalTitle = document.getElementById('pdfModalTitle');
    const closePdfBtn = document.getElementById('closePdfBtn');
    const credLinks = document.querySelectorAll('.cred-links-list .cred-link');

    let activePreviewToken = 0;

    function resolveJpgUrl(rawUrl) {
      if (!rawUrl) return '';
      return rawUrl.replace(/\.pdf(\?.*)?$/i, '.jpg$1');
    }

    function openPdfPopup(url, title) {
      const jpgUrl = resolveJpgUrl(url);
      if (!jpgUrl) return;
      activePreviewToken += 1;
      const token = activePreviewToken;
      const dict = window.getCurrentDict ? window.getCurrentDict() : null;
      pdfModalTitle.textContent = title || (dict ? dict['cert.title'] : 'Anteprima Certificato');
      pdfStatus.hidden = false;
      pdfStatus.textContent = dict ? dict['cert.loading'] : 'Caricamento certificato in corso...';
      certJpgPreview.hidden = true;
      pdfModal.classList.add('open');
      pdfViewerWrap.scrollTop = 0;

      certJpgPreview.onload = () => {
        if (token !== activePreviewToken) return;
        pdfStatus.hidden = true;
        pdfStatus.textContent = '';
        certJpgPreview.hidden = false;
      };
      certJpgPreview.onerror = () => {
        if (token !== activePreviewToken) return;
        const errDict = window.getCurrentDict ? window.getCurrentDict() : null;
        certJpgPreview.hidden = true;
        pdfStatus.hidden = false;
        pdfStatus.textContent = (errDict ? errDict['cert.error'] : 'Impossibile caricare il file immagine JPG: ') + jpgUrl;
      };
      certJpgPreview.src = jpgUrl;
    }

    function closePdfPopup() {
      activePreviewToken += 1;
      pdfModal.classList.remove('open');
      certJpgPreview.onload = null;
      certJpgPreview.onerror = null;
      certJpgPreview.removeAttribute('src');
      certJpgPreview.hidden = true;
      pdfStatus.hidden = true;
      pdfStatus.textContent = '';
    }

    credLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const rawUrl = link.getAttribute('data-pdf-url') || link.getAttribute('href');
        const url = resolveJpgUrl(rawUrl);
        const title = link.getAttribute('data-pdf-title') || link.textContent.trim();
        openPdfPopup(url, title);
      });
    });

    closePdfBtn.addEventListener('click', closePdfPopup);
    pdfModal.addEventListener('click', (e) => {
      if (e.target === pdfModal) closePdfPopup();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && pdfModal.classList.contains('open')) {
        closePdfPopup();
      }
    });
