(function () {
  const LANGUAGES = [
    { code: 'it', label: 'IT', name: 'Italiano', rtl: false },
    { code: 'en', label: 'EN', name: 'English', rtl: false }
  ];

  const FLAGS = {
    it: '<svg width="20" height="14" viewBox="0 0 3 2" aria-hidden="true"><rect width="1" height="2" x="0" fill="#009246"/><rect width="1" height="2" x="1" fill="#fff"/><rect width="1" height="2" x="2" fill="#ce2b37"/></svg>',
    en: '<svg width="20" height="14" viewBox="0 0 60 30" aria-hidden="true"><rect width="60" height="30" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" stroke-width="4"/><path d="M30,0 V30 M0,15 H60" stroke="#fff" stroke-width="10"/><path d="M30,0 V30 M0,15 H60" stroke="#C8102E" stroke-width="6"/></svg>'
  };

  const FLAG_DATA_URIS = {
    it: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 3 2'%3E%3Crect width='1' height='2' x='0' fill='%23009246'/%3E%3Crect width='1' height='2' x='1' fill='%23ffffff'/%3E%3Crect width='1' height='2' x='2' fill='%23ce2b37'/%3E%3C/svg%3E",
    en: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 30'%3E%3CclipPath id='s'%3E%3Cpath d='M0,0 v30 h60 v-30 z'/%3E%3C/clipPath%3E%3CclipPath id='t'%3E%3Cpath d='M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23s)'%3E%3Cpath d='M0,0 v30 h60 v-30 z' fill='%23012169'/%3E%3Cpath d='M0,0 L60,30 M60,0 L0,30' stroke='%23fff' stroke-width='6'/%3E%3Cpath d='M0,0 L60,30 M60,0 L0,30' clip-path='url(%23t)' stroke='%23C8102E' stroke-width='4'/%3E%3Cpath d='M30,0 v30 M0,15 h60' stroke='%23fff' stroke-width='10'/%3E%3Cpath d='M30,0 v30 M0,15 h60' stroke='%23C8102E' stroke-width='6'/%3E%3C/g%3E%3C/svg%3E"
  };

  const TRANSLATIONS =   {
    "it": {
      "meta.title": "Luca Chiarenza | Full Stack Developer & Analyst, .NET & AI Solutions Architect",
      "meta.desc": "Portfolio professionale di Luca Chiarenza — Oltre 25 anni di esperienza in architetture software enterprise, ecosistema .NET, Full Stack Development, automazione industriale e Agentic AI.",
      "nav.skills": "Competenze",
      "nav.services": "Servizi",
      "nav.ai": "AI & Certificazioni",
      "nav.experience": "Esperienza",
      "nav.education": "Formazione",
      "nav.contacts": "Contatti",
      "nav.langBtnLabel": "Seleziona lingua",
      "nav.langMenuLabel": "Lingue disponibili",
      "nav.langToggleTitle": "Passa a English",
      "nav.themeTitle": "Cambia tema chiaro/scuro",
      "nav.whatsappTitle": "Avvia conversazione su WhatsApp",
      "nav.menuTitle": "Apri menu di navigazione",
      "nav.mobileNavLabel": "Menu mobile",
      "hero.role": "Full Stack Developer & Analyst | .NET & AI Solutions Architect",
      "hero.summary": "Oltre <strong>25 anni di esperienza</strong> nella progettazione, analisi e sviluppo di soluzioni software desktop, web ed enterprise ad alta complessità.<br><br>Ho maturato quasi vent'anni come <strong>Senior Software Developer &amp; Analyst</strong> su piattaforme gestionali, fiscali e documentali — guidando team tecnici, formando sviluppatori junior e presidiando il supporto enterprise di secondo livello — per poi estendere le competenze alla <strong>robotica e automazione industriale</strong> (.NET, Python, Angular, React, TypeScript, Docker) e alla progettazione certificata (ProfessionAI) di <strong>sistemi RAG, AI Agents e architetture multi-agente</strong> orientati al presidio completo del ciclo di vita del software.<br><br>Ho un approccio orientato al miglioramento continuo, unito a solidità metodologica e flessibilità nell'adattamento a contesti tecnologici eterogenei, che mi consente di presidiare con efficacia l'intero ciclo di vita del software, dall'analisi dei requisiti fino al rilascio in produzione e all'evoluzione dei sistemi.",
      "hero.cta.cv": "Curriculum Vitae",
      "hero.cvHref": "./ChiarenzaLuca_CV.pdf",
      "hero.cta.letter": "Lettera di Presentazione",
      "exec.cardLabel": "Riepilogo Profilo",
      "exec.badge.exp": "25+ Exp.",
      "exec.stack.label": "Core Stack",
      "exec.ai.label": "AI & Agents",
      "exec.ai.val": "RAG, Multi-Agent",
      "exec.devops.label": "DevOps & Cloud",
      "exec.mobility.label": "Mobilità",
      "exec.mobility.val": "Nazionale / Remoto",
      "exec.lang.label": "Lingue",
      "exec.lang.val": "IT (Madrelingua) • EN / ES (A1)",
      "metrics.1": "Anni nell'ingegneria e analisi del software enterprise",
      "metrics.2": "Anni in piattaforme fiscali, contabili e documentali",
      "metrics.3.val": "RAG & AI",
      "metrics.3": "Architetture multi-agente, AI Agents e Data Science",
      "metrics.4": "Presidio ciclo di vita: analisi, architettura, team & delivery",
      "sec.skills.eyebrow": "01 // Tech Stack & Competenze",
      "sec.skills.title": "Competenze Chiave & Architetturali",
      "sec.skills.desc": "Un ecosistema tecnologico completo che integra solidità enterprise su piattaforme .NET e database relazionali con tecnologie frontend moderne, containerizzazione e soluzioni di Intelligenza Artificiale.",
      "filter.tabListLabel": "Filtra competenze",
      "filter.all": "Tutte le aree",
      "filter.ai": "AI & Agentic Engineering",
      "filter.backend": "Backend & Enterprise",
      "filter.frontend": "Frontend",
      "filter.data": "Database, DevOps & Reporting",
      "filter.leadership": "Architettura & Leadership",
      "card.ai.title": "AI & Agentic Engineering",
      "card.ai.desc": "Progettazione e sviluppo end-to-end di architetture basate su LLM, retrieval aziendale e orchestrazione di agenti autonomi.",
      "card.backend.title": "Backend & Enterprise",
      "card.backend.desc": "Sviluppo di applicativi mission-critical, integrazione di servizi web/API e migrazione di sistemi legacy ad alta complessità.",
      "card.frontend.title": "Frontend Development",
      "card.frontend.desc": "Realizzazione di dashboard analitiche, interfacce gestionali e applicazioni web reattive orientate all'usabilità.",
      "card.data.title": "Database, DevOps & Reporting",
      "card.data.desc": "Modellazione dati, ottimizzazione query su database enterprise, containerizzazione e motori di reportistica direzionale.",
      "card.lead.title": "Architettura & Team Leadership",
      "card.lead.desc": "Governance tecnica dell'intero ciclo di vita del software, affiancamento team e risoluzione di problematiche critiche.",
      "tag.rag": "Sistemi RAG",
      "tag.multiAgent": "Multi-Agent Systems",
      "tag.stateful": "Stateful Agents",
      "tag.dataScience": "Data Science & Analytics",
      "tag.restApi": "REST API & Web Services",
      "tag.appMigrations": "Migrazioni Applicative",
      "tag.funcTechAnalysis": "Analisi Funzionale & Tecnica",
      "tag.teamCodeLead": "Team & Code Leadership",
      "tag.mentoring": "Mentoring Junior Dev",
      "tag.l2Support": "Supporto Enterprise II Livello",
      "tag.navitaire": "Integrazione Navitaire",
      "tag.cadArch": "Progettazione Architettonica & Impianti",
      "tag.infraMgmt": "Gestione Infrastrutture",
      "tag.techStaffCoord": "Coordinamento Personale Tecnico",
      "matrix.ariaLabel": "Mappa interattiva competenze informatiche e aziende",
      "matrix.eyebrow": "Mappa Interattiva Competenze → Aziende",
      "matrix.title": "Seleziona una competenza informatica per evidenziare dove l'hai svolta",
      "matrix.desc": "Cliccando su qualsiasi tecnologia, linguaggio, database, framework o area informatica evidenzierò nella sezione <strong>Esperienza Professionale</strong> le società in cui è stata applicata.",
      "matrix.openBadge": "Apri mappa",
      "matrix.closeBadge": "Chiudi mappa",
      "matrix.hint": "Clicca su una competenza per evidenziare le aziende correlate (clicca di nuovo per deselezionare).",
      "matrix.jump": "Vai alle aziende",
      "matrix.clear": "Pulisci selezione",
      "matrix.noneSelected": "Nessuna competenza selezionata: clicca su un badge qui sotto per filtrare ed evidenziare le società.",
      "matrix.selectedPrefix": "Competenza selezionata:",
      "matrix.matchedCount": "aziende/esperienze correlate",
      "matrix.grp.lang": "Linguaggi & Framework",
      "matrix.grp.db": "Database & DevOps",
      "matrix.grp.domain": "Domini & Integrazioni",
      "sec.services.eyebrow": "02 // Soluzioni & Consulenza per Privati e Aziende",
      "sec.services.title": "Servizi Software & AI-First",
      "sec.services.desc": "Metto a disposizione oltre 25 anni di ingegneria del software, analisi dei processi e architetture moderne per privati e aziende, con tre linee d’intervento progettate per generare valore concreto e misurabile.",
      "srv.cta": "Richiedi una consulenza",
      "srv.1.num": "01",
      "srv.1.audience": "Privati & Aziende",
      "srv.1.title": "Progettazione e sviluppo di applicativi desktop e web enterprise",
      "srv.1.lead": "Applicazioni affidabili, scalabili e curate nell’architettura, progettate su misura per esigenze operative avanzate e flussi quotidiani.",
      "srv.1.b1": "Applicativi desktop e web su misura con ecosistema <strong>.NET</strong>, SQL Server e frontend moderni (Angular, React, TypeScript).",
      "srv.1.b2": "Architetture manutenibili, API REST/servizi backend, sicurezza dei dati e interfacce chiare per utenti privati e team aziendali.",
      "srv.1.b3": "Presidio end-to-end del ciclo di vita: analisi requisiti, prototipazione, rilascio in produzione ed evoluzione continua.",
      "srv.1.tagWebDesktop": "Web & Desktop",
      "srv.1.ctaSubject": "Applicativi Desktop & Web Enterprise",
      "srv.2.num": "02",
      "srv.2.audience": "PMI & Imprese",
      "srv.2.title": "Sviluppo di soluzioni informatiche per le aziende",
      "srv.2.lead": "Digitalizzazione, integrazione e automazione dei processi gestionali, fiscali, documentali e industriali lungo tutta la filiera.",
      "srv.2.b1": "Soluzioni gestionali, fiscali, contabili, documentali e di automazione/robotica industriale con integrazione database e sistemi esistenti.",
      "srv.2.b2": "Modernizzazione di sistemi legacy, migrazione dati, reportistica direzionale e containerizzazione con Docker.",
      "srv.2.b3": "Supporto tecnico di secondo livello, affiancamento operativo, formazione interna e riduzione dei colli di bottiglia.",
      "srv.2.tagFiscal": "Gestionali & Fiscali",
      "srv.2.tagAuto": "Automazione & PLC/HMI",
      "srv.2.tagDataInt": "Integrazione Dati",
      "srv.2.ctaSubject": "Soluzioni Informatiche per le Aziende",
      "srv.3.num": "03",
      "srv.3.audience": "Trasformazione AI-First",
      "srv.3.title": "Supporto aziendale per l’AI-first",
      "srv.3.lead": "Adottare l’Intelligenza Artificiale in modo pragmatico, governato e sicuro, integrando agenti e conoscenza aziendale nei processi reali.",
      "srv.3.b1": "Progettazione di sistemi <strong>RAG (Retrieval-Augmented Generation)</strong>, <strong>AI Agents</strong> e architetture <strong>multi-agente</strong> basate su documenti e dati aziendali.",
      "srv.3.b2": "Individuazione dei casi d’uso ad alto ritorno, workflow Python/AI, automazione documentale e supporto decisionale.",
      "srv.3.b3": "Governance, affidabilità, controllo qualità delle risposte e formazione dei team per un’adozione sostenibile nel tempo.",
      "srv.3.ctaSubject": "Supporto Aziendale AI-First",
      "srv.bar.title": "Modalità di collaborazione flessibili",
      "srv.bar.desc": "Consulenza mirata, sviluppo a progetto o affiancamento continuativo.",
      "srv.bar.cta": "Avvia una conversazione",
      "sec.ai.eyebrow": "03 // ProfessionAI Verified Credentials",
      "sec.ai.title": "Intelligenza Artificiale, RAG & Agentic Engineering",
      "sec.ai.desc": "Percorso certificato con <strong>ProfessionAI</strong> su architetture RAG, AI Agents, sistemi multi-agente, governance e data analytics applicata a casi d'uso reali.",
      "ai.panel1.title": "Architetture AI & Moduli Certificati",
      "ai.cert.1": "<strong>AI Solutions Architect</strong> — Progettazione architetturale end-to-end di sistemi intelligenti enterprise.",
      "ai.cert.2": "<strong>AI Architecture &amp; Agentic Engineering</strong> — Design pattern per agenti autonomi, tool-use e orchestrazione.",
      "ai.cert.3": "<strong>Sistemi multi-agente da zero</strong> — Collaborazione, routing e controllo tra agenti specializzati.",
      "ai.cert.4": "<strong>Agenti con stato e controllo</strong> — Gestione dello stato, memoria e guardrail operativi.",
      "ai.cert.5": "<strong>Costruisci un Agente in low-code</strong> — Prototipazione rapida e integrazione applicativa di agenti.",
      "ai.cert.6": "<strong>AI Automation &amp; Integration</strong>, <strong>AI Discovery &amp; Strategy</strong> &amp; <strong>AI Adoption &amp; Governance</strong> — Allineamento al business, automazione e governance.",
      "ai.drawer.title": "Registro delle certificazioni conseguite",
      "ai.drawer.note": "Collegamenti ai certificati:",
      "cert.item.1": "<span class=\"cred-link-title\">AI Discovery &amp; Strategy (6af8819666f3c834bfc7c4db)</span>",
      "cert.item.2": "<span class=\"cred-link-title\">AI Adoption &amp; Governance (6af896303f4094cb29bbe428)</span>",
      "cert.item.3": "<span class=\"cred-link-title\">AI Automation &amp; Integration (6af8ba76f9040bfaadb103aa)</span>",
      "cert.item.4": "<span class=\"cred-link-title\">AI Architecture &amp; Agentic Engineering (6af8bdb4f9040bfaadb103ab)</span>",
      "cert.item.5": "<span class=\"cred-link-title\">Claude Week: L'AI che ti conosce (6afaf4bc5e4b47bf5f5dbe29)</span>",
      "cert.item.6": "<span class=\"cred-link-title\">Claude Week: L'AI che ricorda (6afb0245074cd0491445eaf3)</span>",
      "cert.item.7": "<span class=\"cred-link-title\">Claude Week: L'AI che agisce (6afb1ed6074cd0491445eaf5)</span>",
      "cert.item.8": "<span class=\"cred-link-title\">Claude Week: L'AI che si verifica (6afb3413074cd0491445eafa)</span>",
      "cert.item.9": "<span class=\"cred-link-title\">Creazione di un agente AI no-code (6afb3823074cd0491445eb00)</span>",
      "cert.item.10": "<span class=\"cred-link-title\">Training Recruiting nell'era degli agenti AI (6afb3b88074cd0491445eb01)</span>",
      "cert.item.11": "<span class=\"cred-link-title\">Costruisci un Agente in low-code con N8N (6afbffde3cd50a3cde6fe3ea)</span>",
      "cert.item.12": "<span class=\"cred-link-title\">Agenti con stato e controllo (6afc23753cd50a3cde6fe3f0)</span>",
      "cert.item.13": "<span class=\"cred-link-title\">Sistemi multi-agente da zero (6afc34fe782d834ef387402b)</span>",
      "cert.item.14": "<span class=\"cred-link-title\">AI Solutions Architect (6afc5205545cfa610fcb943c)</span>",
      "cert.item.15": "<span class=\"cred-link-title\">Analisi di rischio di un portafoglio finanziario (6afc8223ba6191af29ccf94d)</span>",
      "cert.item.16": "<span class=\"cred-link-title\">Analisi statistica del funnel di una campagna (6afc8ddf9a48378ef47ff5d0)</span>",
      "cert.item.17": "<span class=\"cred-link-title\">Data Analytics - Analisi della clientela e delle vendite di un e-commerce del luxury fashion con Excel (6afd533713d2a8d5bb5b6716)</span>",
      "cert.item.18": "<span class=\"cred-link-title\">Data Science &amp; Engineering - Analisi del tasso di abbandono per un'azienda di servizi digitali (6afd723678e6fafff979533b)</span>",
      "cert.item.19": "<span class=\"cred-link-title\">AI Solution Architecture - Progettare un sistema RAG con N8N per un caso di business reale (6afd909806e11af3f26d683e)</span>",
      "cert.item.20": "<span class=\"cred-link-title\">AI Development &amp; Engineering - Sviluppare un AI Agent da zero per un caso applicativo reale (6afdaf1d3a668424bc9f68e9)</span>",
      "cert.item.21": "<span class=\"cred-link-title\">Customer Support con Agentic AI (6b0013dce142bbcd8960287d)</span>",
      "cert.item.22": "<span class=\"cred-link-title\">Fine-tuning &amp; Deploy di un LLM (6b0043a22bcd8fc74ac826c9)</span>",
      "cert.item.23": "<span class=\"cred-link-title\">Multi-Agenti per l'Analisi Finanziaria (6b006cb778755545d72ce7d7)</span>",
      "cert.item.24": "<span class=\"cred-link-title\">Sentiment Analysis con Vibe Coding (6b00923e58febbbdf7dc1450)</span>",
      "cert.item.25": "<span class=\"cred-link-title\">AI Engineering - Riconoscimento automatico di fiori (6b016904ecba038cbbcdf00b)</span>",
      "cert.item.26": "<span class=\"cred-link-title\">Data Analytics - Analisi dei default delle carte di credito (6b0184350b8873b59de8882b)</span>",
      "cert.item.27": "<span class=\"cred-link-title\">Data Engineering - Integrazione dei dati per una videoteca online (6b01859a0b8873b59de8882c)</span>",
      "cert.item.28": "<span class=\"cred-link-title\">Data Science - Previsione del rischio di default dei titolari di carta di credito (6b01863b0b8873b59de8882d)</span>",
      "cert.item.29": "<span class=\"cred-link-title\">Integrazione dell'AI nell'App (6b01a80b204ed4e4c6aab148)</span>",
      "cert.item.30": "<span class=\"cred-link-title\">Fondamenti di programmazione (6b01a98c204ed4e4c6aab149)</span>",
      "cert.item.31": "<span class=\"cred-link-title\">Sviluppo di un App con React (6b01ac8a204ed4e4c6aab14a)</span>",
      "cert.item.32": "<span class=\"cred-link-title\">Automatizzare un processo (6b1fb91a48a201d0a1a20779)</span>",
      "cert.item.33": "<span class=\"cred-link-title\">Costruire un'app desktop (6b1fd0cc8eba8d13884064e2)</span>",
      "cert.item.34": "<span class=\"cred-link-title\">Best Practice di Agentic Coding (6b1febb38eba8d13884064f1)</span>",
      "ai.panel2.title": "Progetti Applicativi & Data Science",
      "ai.proj1.title": "AI Solution Architecture: Sistema RAG Enterprise",
      "ai.proj1.desc": "Progettazione di una pipeline Retrieval-Augmented Generation su base documentale per un caso di business reale.",
      "ai.proj2.title": "AI Development & Engineering: AI Agent da Zero",
      "ai.proj2.desc": "Sviluppo da zero di un agente AI dotato di strumenti, stato e logica di controllo per un caso applicativo reale.",
      "ai.proj3.title": "Data Science & Engineering: Predizione Churn",
      "ai.proj3.desc": "Analisi del tasso di abbandono clienti per un'azienda di servizi digitali con modellazione predittiva.",
      "ai.proj4.title": "Financial Risk & Marketing Analytics",
      "ai.proj4.desc": "Analisi di rischio di un portafoglio finanziario, analisi statistica del funnel di campagna e analisi vendite luxury e-commerce.",
      "sec.exp.eyebrow": "04 // Career Track Record",
      "sec.exp.title": "Esperienza Professionale",
      "sec.exp.desc": "Oltre 25 anni di crescita continua tra software house enterprise, gestionali fiscali, turismo, GDO e automazione industriale.",
      "exp.lib.role": "Full Stack Developer & Analyst",
      "exp.lib.date": "Ottobre 2026 – Presente",
      "exp.lib.company": "Libera professione",
      "exp.lib.b1": "Progettazione e sviluppo di applicativi desktop e web enterprise.",
      "exp.lib.b2": "Sviluppo di soluzioni informatiche per le aziende.",
      "exp.lib.b3": "Supporto aziendale per l'AI-first.",
      "exp.robo.role": "Software Developer",
      "exp.robo.date": "Novembre 2026",
      "exp.robo.b1": "Sviluppo di soluzioni software moderne nei settori della robotica e dell'automazione industriale.",
      "exp.robo.b2": "Implementazione di servizi backend e interfacce operatore containerizzate.",
      "exp.blue.role": "Senior Software Developer & Analyst",
      "exp.blue.date": "Marzo 2007 – Settembre 2026",
      "exp.blue.b1": "Responsabile dell'analisi, progettazione e sviluppo di applicativi desktop e web enterprise in ambito fiscale, contabile e documentale.",
      "exp.blue.b2": "Progettazione di servizi web, dashboard direzionali, sistemi di migrazione dati e integrazione tra piattaforme complesse.",
      "exp.blue.b3": "Coordinamento del team di sviluppo, formazione di sviluppatori junior e gestione del supporto tecnico enterprise di II livello.",
      "exp.maxx.role": "Senior Software Developer & Analyst",
      "exp.maxx.date": "Novembre 2004 – Marzo 2007",
      "exp.maxx.b1": "Analisi e sviluppo di piattaforme software per il settore turistico e la gestione di agenzie di viaggio.",
      "exp.maxx.b2": "Sviluppo di interfacce grafiche, User Control personalizzati e integrazione con motori di prenotazione LowCost e servizi Navitaire.",
      "exp.euro.role": "Senior Software Developer & Analyst",
      "exp.euro.date": "Febbraio 2003 – Ottobre 2004",
      "exp.euro.b1": "Progettazione e sviluppo di software gestionali verticali per aziende del settore ortofrutticolo e vivaistico.",
      "exp.tecn.role": "Junior Software Developer & Analyst",
      "exp.tecn.date": "Novembre 1999 – Novembre 2002",
      "exp.tecn.company": "Studio Tecnia sas dell’Ing. Alfio Finocchiaro • Catania",
      "exp.tecn.b1": "Sviluppo applicativi desktop e web orientati al business management e B2B.",
      "exp.tecn.b2": "Sviluppo software gestionali per punti vendita e terminali MSI.",
      "exp.aren.role": "AutoCAD Designer",
      "exp.aren.date": "Dicembre 1997 – Giugno 1999",
      "exp.aren.company": "Studio Architetto Arena Matteo • Catania",
      "exp.aren.b1": "Progettazione e realizzazione (2D/3D) di progetti architettonici, urbanistici e impianti di condizionamento (Collaborazione • Studio Tecnico Progettazioni).",
      "exp.aero.role": "Head of Infrastructure Office",
      "exp.aero.date": "Gennaio 1993 – Gennaio 1994",
      "exp.aero.company": "Aeronautica Militare – 32° Gr.R.A.M.",
      "exp.aero.b1": "Responsabile manutenzione strutture e infrastrutture e coordinamento attività operative e personale tecnico (Tempo Determinato • Forze Armate).",
      "sec.edu.eyebrow": "05 // Education & Training",
      "sec.edu.title": "Istruzione e Formazione Tecnica",
      "edu.1.year": "Maggio – Dicembre 2022",
      "edu.1.eqf": "1 EQF",
      "edu.1.desc": "Formazione aziendale specialistica su containerizzazione, orchestrazione microservizi e version control",
      "edu.2.year": "Novembre 1997 – Luglio 1998",
      "edu.2.eqf": "3 EQF",
      "edu.2.title": "Programmatore Informatico",
      "edu.2.desc": "Corso Regionale di specializzazione nello sviluppo software",
      "edu.3.eqf": "4 EQF",
      "edu.3.title": "Abilitazione Geometra",
      "edu.3.inst": "• I.T.S. \"G.B. Vaccarini\" (CT)",
      "edu.3.desc": "Abilitazione all'esercizio della libera professione",
      "edu.4.year": "Febbraio – Settembre 1996",
      "edu.4.eqf": "3 EQF",
      "edu.4.title": "Disegnatore Tecnico con CAD",
      "edu.4.desc": "Corso CEE di progettazione assistita",
      "edu.5.eqf": "4 EQF",
      "edu.5.title": "Diploma Geometra",
      "edu.5.inst": "• I.T.S. \"G.B. Vaccarini\" (CT)",
      "edu.5.desc": "Diploma scuola secondaria di secondo grado",
      "sec.contact.eyebrow": "06 // Contatti Diretti",
      "sec.contact.title": "Parliamo del prossimo progetto",
      "contact.interestLabel": "Richiesta per:",
      "contact.clearInterest": "Rimuovi",
      "contact.form.nameLabel": "Nominativo / Denominazione",
      "contact.form.namePlaceholder": "Nome Cognome o Ragione Sociale",
      "contact.form.emailLabel": "Email",
      "contact.form.emailPlaceholder": "nome@azienda.it",
      "contact.form.phoneLabel": "Telefono",
      "contact.form.phonePlaceholder": "+39",
      "contact.form.subjectLabel": "Oggetto",
      "contact.form.subjectValue": "Richiesta informazioni",
      "contact.form.messageLabel": "Messaggio",
      "contact.form.messagePlaceholder": "Descrivi brevemente il progetto, la posizione o le informazioni richieste...",
      "contact.form.consentPrefix": "Prendi visione dell'informativa sul trattamento dei dati nella",
      "contact.form.privacyLink": "Privacy Policy",
      "contact.form.submit": "Invia",
      "contact.form.errConsent": "Apri e conferma la presa visione della Privacy Policy per attivare l'invio.",
      "contact.form.errMissingPrefix": "Campi obbligatori non compilati:",
      "contact.form.errFields": "Compila tutti i campi richiesti (Nominativo / Denominazione, Email, Telefono, Messaggio).",
      "contact.form.errEmail": "Inserisci un indirizzo email valido.",
      "contact.form.toastSent": "Email inviata correttamente",
      "contact.form.privacyAckDone": "Informativa letta e confermata",
      "contact.form.sending": "Invio in corso...",
      "contact.form.errSend": "Errore durante l'invio dell'email. Riprova più tardi.",
      "contact.form.errOtp": "Inserisci il codice OTP a 6 cifre valido prima di inviare.",
      "contact.otp.groupLabel": "Verifica OTP locale",
      "contact.otp.proposedTitle": "OTP locale proposto (non inviato)",
      "contact.otp.label": "OTP",
      "contact.otp.inputPlaceholder": "000000",
      "contact.otp.countdownTitle": "Secondi residui OTP",
      "contact.phone": "Telefono",
      "contact.location": "Località",
      "footer.text": "&copy; <span id=\"currentYear\">2026</span> Luca Chiarenza — Full Stack Developer &amp; Analyst, .NET &amp; AI Solutions Architect • lucachiarenza.github.io",
      "letter.eyebrow": "Cover Letter",
      "letter.title": "Lettera di Presentazione",
      "letter.p1": "Nel corso della mia carriera ho maturato oltre 25 anni di esperienza nella progettazione, analisi e realizzazione di soluzioni operative e gestionali ad alta complessità. Per quasi vent’anni ho operato come figura Senior nel settore dei servizi gestionali, fiscali e documentali, unendo alla visione strategica e progettuale il coordinamento di team, la formazione e l’affiancamento di risorse junior, nonché la gestione dell’assistenza avanzata verso clienti aziendali. Più recentemente, ho esteso la mia esperienza al settore dell’automazione e dei processi industriali, contribuendo all’implementazione di soluzioni moderne volte a migliorare l’efficienza operativa.",
      "letter.p2": "Parallelamente al consolidamento delle mie competenze gestionali e analitiche tradizionali, ho completato un percorso avanzato di specializzazione dedicato all’innovazione dei processi aziendali e all’integrazione di nuove metodologie di automazione intelligente orientate a casi d’uso concreti e al miglioramento della produttività.",
      "letter.heading": "Sintesi delle competenze chiave",
      "letter.li1": "<strong>Analisi e Progettazione:</strong> Analisi dei requisiti e dei flussi operativi, progettazione di soluzioni su misura, gestione della transizione e migrazione tra diversi modelli organizzativi.",
      "letter.li2": "<strong>Gestione e Coordinamento:</strong> Coordinamento di team di lavoro, mentoring e formazione del personale, supervisione della qualità dei processi e dei risultati.",
      "letter.li3": "<strong>Gestione Dati e Reportistica:</strong> Organizzazione, strutturazione e analisi di grandi volumi di informazioni aziendali, elaborazione di reportistica direzionale e operativa.",
      "letter.li4": "<strong>Competenze Trasversali:</strong> Problem solving strutturato, supporto avanzato ai clienti, adattabilità a contesti eterogenei, orientamento al risultato.",
      "letter.p3": "Un approccio focalizzato sul miglioramento continuo, unito a solidità metodologica e flessibilità nell’adattamento a contesti aziendali diversi, mi consente di presidiare con efficacia l’intero ciclo di vita di un progetto, dall’analisi iniziale delle esigenze fino alla messa a regime e alla successiva evoluzione.",
      "letter.p4": "Sono disponibile al trasferimento sul territorio nazionale.",
      "privacy.eyebrow": "GDPR (Reg. UE 2016/679) • D.Lgs. 196/2003",
      "privacy.title": "Privacy Policy",
      "privacy.body": "<p><strong>1. Titolare del Trattamento</strong><br>Il Titolare del trattamento dei dati personali è <strong>Luca Chiarenza</strong>, Via F. Crispi 47, 95020 Aci Bonaccorsi (CT), Italia — Email: <a href=\"mailto:luca.chiarenza@live.com\">luca.chiarenza@live.com</a> — Tel.: <a href=\"tel:+393471280542\">+39 347 1280542</a>.</p><p><strong>2. Normativa di Riferimento</strong><br>Il trattamento dei dati avviene nel rispetto del Regolamento (UE) 2016/679 (<strong>GDPR</strong>) e del Codice in materia di protezione dei dati personali (<strong>D.Lgs. 30 giugno 2003, n. 196</strong>, come modificato dal D.Lgs. 101/2018), nonché dei provvedimenti dell'Autorità Garante per la protezione dei dati personali.</p><p><strong>3. Tipologia di Dati Trattati e Finalità</strong><br>Tramite il form di contatto presente su <em>lucachiarenza.github.io</em> vengono raccolti i dati identificativi e di contatto forniti volontariamente dall'utente (<em>Nominativo / Denominazione</em>, <em>Email</em>, <em>Telefono</em>, <em>Oggetto</em> ed eventuale <em>Messaggio</em> / area di interesse). I dati sono trattati esclusivamente per dare riscontro a richieste di informazioni, consulenza, collaborazione o opportunità professionali, sulla base del consenso espresso dall'interessato (art. 6, par. 1, lett. a) GDPR) e dell'esecuzione di misure precontrattuali su richiesta dell'interessato (art. 6, par. 1, lett. b) GDPR).</p><p><strong>4. Modalità di Trattamento, Web3Forms e Trasferimento Dati</strong><br>L'invio del modulo utilizza il servizio di terze parti <strong>Web3Forms</strong> (<em>api.web3forms.com</em>), che agisce come intermediario tecnico per l'inoltro sicuro della richiesta tramite connessione crittografata (HTTPS/TLS) all'indirizzo email del Titolare. I dati non vengono utilizzati per profilazione automatizzata né ceduti per finalità di marketing a terzi. Per ulteriori dettagli sul trattamento effettuato dal fornitore è possibile consultare la <a href=\"https://web3forms.com/privacy\" target=\"_blank\" rel=\"noopener noreferrer\">Privacy Policy di Web3Forms</a>. Qualora l'elaborazione o l'inoltro tramite Web3Forms o servizi di posta/cloud comportino trasferimenti verso Paesi esterni allo Spazio Economico Europeo (SEE), gli stessi avvengono nel rispetto delle garanzie previste dal Capo V del GDPR (es. decisioni di adeguatezza o Clausole Contrattuali Standard).</p><p><strong>5. Periodo di Conservazione</strong><br>I dati relativi alle comunicazioni ricevute sono conservati per il tempo strettamente necessario a gestire la richiesta e le eventuali interlocuzioni correlate, salvo obblighi di legge o tutela di diritti in sede giudiziaria.</p><p><strong>6. Diritti dell'Interessato</strong><br>In conformità agli artt. 15–22 del GDPR e al D.Lgs. 196/2003, l'interessato ha il diritto di ottenere dal Titolare l'accesso ai propri dati personali, la rettifica, la cancellazione (<em>diritto all'oblio</em>), la limitazione del trattamento, l'opposizione al trattamento e la portabilità dei dati, nonché di revocare il consenso in qualsiasi momento senza pregiudicare la liceità del trattamento basata sul consenso prima della revoca. È inoltre fatto salvo il diritto di proporre reclamo al <strong>Garante per la protezione dei dati personali</strong> (<a href=\"https://www.garanteprivacy.it\" target=\"_blank\" rel=\"noopener noreferrer\">www.garanteprivacy.it</a>).</p>",
      "privacy.ackButton": "Ho preso visione",
      "cert.eyebrow": "Certificato",
      "cert.title": "Anteprima Certificato",
      "cert.loading": "Caricamento certificato in corso...",
      "cert.errorPrefix": "Impossibile caricare il certificato",
      "cert.errorSuffix": "Verifica che il file .jpg sia presente nella cartella img.",
      "modal.closeLabel": "Chiudi",
      "top.title": "Torna in alto (TOP)",
      "toast.copied": "Email copiata negli appunti!",
      "chat.eyebrow": "Static Concierge • WhatsApp Ready",
      "chat.title": "Avvia una conversazione",
      "chat.inputPlaceholder": "Scrivi qui...",
      "chat.sendStep": "Invia",
      "chat.reset": "Ricomincia",
      "chat.toForm": "Compila il form",
      "chat.whatsapp": "Apri su WhatsApp",
      "chat.form.errConsentAndSteps": "Per abilitare WhatsApp devi: 1) confermare la Privacy Policy, 2) selezionare l'area (Step 1/3), 3) selezionare la modalità (Step 2/3) e 4) cliccare Invia su Step 3/3."
    },
    "en": {
      "meta.title": "Luca Chiarenza | Full Stack Developer & Analyst, .NET & AI Solutions Architect",
      "meta.desc": "Professional portfolio of Luca Chiarenza — Over 25 years of experience in enterprise software architectures, .NET ecosystem, Full Stack Development, industrial automation, and Agentic AI.",
      "nav.skills": "Skills",
      "nav.services": "Services",
      "nav.ai": "AI & Certifications",
      "nav.experience": "Experience",
      "nav.education": "Education",
      "nav.contacts": "Contact",
      "nav.langBtnLabel": "Select language",
      "nav.langMenuLabel": "Available languages",
      "nav.langToggleTitle": "Switch to Italiano",
      "nav.themeTitle": "Toggle light/dark theme",
      "nav.whatsappTitle": "Start WhatsApp conversation",
      "nav.menuTitle": "Open navigation menu",
      "nav.mobileNavLabel": "Mobile menu",
      "hero.role": "Full Stack Developer & Analyst | .NET & AI Solutions Architect",
      "hero.summary": "Over <strong>25 years of experience</strong> in designing, analyzing, and developing high-complexity desktop, web, and enterprise software solutions.<br><br>I spent nearly twenty years as a <strong>Senior Software Developer &amp; Analyst</strong> on management, tax, and document platforms — leading technical teams, mentoring junior developers, and overseeing level-two enterprise support — before expanding my expertise into <strong>robotics and industrial automation</strong> (.NET, Python, Angular, React, TypeScript, Docker) and the certified design (ProfessionAI) of <strong>RAG systems, AI Agents, and multi-agent architectures</strong> focused on end-to-end software lifecycle governance.<br><br>My approach is driven by continuous improvement, combined with methodological rigor and adaptability to heterogeneous technological environments, enabling me to effectively oversee the entire software lifecycle from requirements analysis to production release and system evolution.",
      "hero.cta.cv": "Curriculum Vitae",
      "hero.cvHref": "./ChiarenzaLuca_CV-ENG.pdf",
      "hero.cta.letter": "Cover Letter",
      "exec.cardLabel": "Profile Summary",
      "exec.badge.exp": "25+ Exp.",
      "exec.stack.label": "Core Stack",
      "exec.ai.label": "AI & Agents",
      "exec.ai.val": "RAG, Multi-Agent",
      "exec.devops.label": "DevOps & Cloud",
      "exec.mobility.label": "Mobility",
      "exec.mobility.val": "National / Remote",
      "exec.lang.label": "Languages",
      "exec.lang.val": "IT (Native) • EN / ES (A1)",
      "metrics.1": "Years in enterprise software engineering and analysis",
      "metrics.2": "Years in tax, accounting, and document platforms",
      "metrics.3.val": "RAG & AI",
      "metrics.3": "Multi-agent architectures, AI Agents, and Data Science",
      "metrics.4": "Lifecycle ownership: analysis, architecture, team & delivery",
      "sec.skills.eyebrow": "01 // Tech Stack & Skills",
      "sec.skills.title": "Key & Architectural Skills",
      "sec.skills.desc": "A comprehensive technological ecosystem combining enterprise solidity on .NET platforms and relational databases with modern frontend technologies, containerization, and Artificial Intelligence solutions.",
      "filter.tabListLabel": "Filter skills",
      "filter.all": "All areas",
      "filter.ai": "AI & Agentic Engineering",
      "filter.backend": "Backend & Enterprise",
      "filter.frontend": "Frontend",
      "filter.data": "Database, DevOps & Reporting",
      "filter.leadership": "Architecture & Leadership",
      "card.ai.title": "AI & Agentic Engineering",
      "card.ai.desc": "End-to-end design and development of LLM-based architectures, enterprise retrieval, and autonomous agent orchestration.",
      "card.backend.title": "Backend & Enterprise",
      "card.backend.desc": "Development of mission-critical applications, web service/API integration, and migration of high-complexity legacy systems.",
      "card.frontend.title": "Frontend Development",
      "card.frontend.desc": "Creation of analytical dashboards, management interfaces, and responsive web applications focused on usability.",
      "card.data.title": "Database, DevOps & Reporting",
      "card.data.desc": "Data modeling, query optimization on enterprise databases, containerization, and executive reporting engines.",
      "card.lead.title": "Architecture & Team Leadership",
      "card.lead.desc": "Technical governance across the entire software lifecycle, team mentoring, and critical issue resolution.",
      "tag.rag": "RAG Systems",
      "tag.multiAgent": "Multi-Agent Systems",
      "tag.stateful": "Stateful Agents",
      "tag.dataScience": "Data Science & Analytics",
      "tag.restApi": "REST API & Web Services",
      "tag.appMigrations": "Application Migrations",
      "tag.funcTechAnalysis": "Functional & Technical Analysis",
      "tag.teamCodeLead": "Team & Code Leadership",
      "tag.mentoring": "Mentoring Junior Dev",
      "tag.l2Support": "Level II Enterprise Support",
      "tag.navitaire": "Navitaire Integration",
      "tag.cadArch": "Architectural & MEP Design",
      "tag.infraMgmt": "Infrastructure Management",
      "tag.techStaffCoord": "Technical Staff Coordination",
      "matrix.ariaLabel": "Interactive IT skills and companies map",
      "matrix.eyebrow": "Interactive Map: Skills → Companies",
      "matrix.title": "Select an IT skill to highlight where it was applied",
      "matrix.desc": "Clicking on any technology, language, database, framework, or IT area will highlight the companies where it was used in the <strong>Professional Experience</strong> section.",
      "matrix.openBadge": "Open map",
      "matrix.closeBadge": "Close map",
      "matrix.hint": "Click a skill to highlight related companies (click again to deselect).",
      "matrix.jump": "Go to companies",
      "matrix.clear": "Clear selection",
      "matrix.noneSelected": "No skill selected: click a badge below to filter and highlight companies.",
      "matrix.selectedPrefix": "Selected skill:",
      "matrix.matchedCount": "related companies/experiences",
      "matrix.grp.lang": "Languages & Frameworks",
      "matrix.grp.db": "Database & DevOps",
      "matrix.grp.domain": "Domains & Integrations",
      "sec.services.eyebrow": "02 // Solutions & Consulting for Individuals and Businesses",
      "sec.services.title": "Software & AI-First Services",
      "sec.services.desc": "I bring over 25 years of software engineering, process analysis, and modern architectures to individuals and businesses, through three service lines designed to generate concrete, measurable value.",
      "srv.cta": "Request a consultation",
      "srv.1.num": "01",
      "srv.1.audience": "Individuals & Businesses",
      "srv.1.title": "Design and development of desktop and enterprise web applications",
      "srv.1.lead": "Reliable, scalable, and cleanly architected applications tailored to advanced operational needs and daily workflows.",
      "srv.1.b1": "Custom desktop and web applications using the <strong>.NET</strong> ecosystem, SQL Server, and modern frontends (Angular, React, TypeScript).",
      "srv.1.b2": "Maintainable architectures, REST APIs/backend services, data security, and clear interfaces for private users and business teams.",
      "srv.1.b3": "End-to-end lifecycle management: requirements analysis, prototyping, production release, and continuous evolution.",
      "srv.1.tagWebDesktop": "Web & Desktop",
      "srv.1.ctaSubject": "Desktop & Enterprise Web Applications",
      "srv.2.num": "02",
      "srv.2.audience": "SMEs & Enterprises",
      "srv.2.title": "Development of IT solutions for businesses",
      "srv.2.lead": "Digitalization, integration, and automation of management, tax, document, and industrial processes across the entire value chain.",
      "srv.2.b1": "Management, tax, accounting, document, and industrial automation/robotics solutions integrated with existing databases and systems.",
      "srv.2.b2": "Legacy system modernization, data migration, executive reporting, and containerization with Docker.",
      "srv.2.b3": "Level-two technical support, operational coaching, internal training, and bottleneck reduction.",
      "srv.2.tagFiscal": "Management & Tax",
      "srv.2.tagAuto": "Automation & PLC/HMI",
      "srv.2.tagDataInt": "Data Integration",
      "srv.2.ctaSubject": "IT Solutions for Businesses",
      "srv.3.num": "03",
      "srv.3.audience": "AI-First Transformation",
      "srv.3.title": "Business support for AI-first adoption",
      "srv.3.lead": "Adopting Artificial Intelligence pragmatically, securely, and with proper governance by integrating agents and corporate knowledge into real processes.",
      "srv.3.b1": "Design of <strong>RAG (Retrieval-Augmented Generation)</strong> systems, <strong>AI Agents</strong>, and <strong>multi-agent</strong> architectures based on company documents and data.",
      "srv.3.b2": "Identification of high-ROI use cases, Python/AI workflows, document automation, and decision support.",
      "srv.3.b3": "Governance, reliability, response quality control, and team training for sustainable long-term adoption.",
      "srv.3.ctaSubject": "AI-First Business Support",
      "srv.bar.title": "Flexible collaboration models",
      "srv.bar.desc": "Targeted consulting, project-based development, or ongoing support.",
      "srv.bar.cta": "Start a conversation",
      "sec.ai.eyebrow": "03 // ProfessionAI Verified Credentials",
      "sec.ai.title": "Artificial Intelligence, RAG & Agentic Engineering",
      "sec.ai.desc": "Certified program with <strong>ProfessionAI</strong> covering RAG architectures, AI Agents, multi-agent systems, governance, and data analytics applied to real-world use cases.",
      "ai.panel1.title": "AI Architectures & Certified Modules",
      "ai.cert.1": "<strong>AI Solutions Architect</strong> — End-to-end architectural design of intelligent enterprise systems.",
      "ai.cert.2": "<strong>AI Architecture &amp; Agentic Engineering</strong> — Design patterns for autonomous agents, tool-use, and orchestration.",
      "ai.cert.3": "<strong>Multi-agent systems from scratch</strong> — Collaboration, routing, and control among specialized agents.",
      "ai.cert.4": "<strong>Stateful and controlled agents</strong> — State management, memory, and operational guardrails.",
      "ai.cert.5": "<strong>Build a low-code Agent</strong> — Rapid prototyping and application integration of agents.",
      "ai.cert.6": "<strong>AI Automation &amp; Integration</strong>, <strong>AI Discovery &amp; Strategy</strong> &amp; <strong>AI Adoption &amp; Governance</strong> — Business alignment, automation, and governance.",
      "ai.drawer.title": "Registry of earned certifications",
      "ai.drawer.note": "Links to certificates:",
      "cert.item.1": "<span class=\"cred-link-title\">AI Discovery &amp; Strategy (6af8819666f3c834bfc7c4db)</span>",
      "cert.item.2": "<span class=\"cred-link-title\">AI Adoption &amp; Governance (6af896303f4094cb29bbe428)</span>",
      "cert.item.3": "<span class=\"cred-link-title\">AI Automation &amp; Integration (6af8ba76f9040bfaadb103aa)</span>",
      "cert.item.4": "<span class=\"cred-link-title\">AI Architecture &amp; Agentic Engineering (6af8bdb4f9040bfaadb103ab)</span>",
      "cert.item.5": "<span class=\"cred-link-title\">Claude Week: The AI that knows you (6afaf4bc5e4b47bf5f5dbe29)</span>",
      "cert.item.6": "<span class=\"cred-link-title\">Claude Week: The AI that remembers (6afb0245074cd0491445eaf3)</span>",
      "cert.item.7": "<span class=\"cred-link-title\">Claude Week: The AI that acts (6afb1ed6074cd0491445eaf5)</span>",
      "cert.item.8": "<span class=\"cred-link-title\">Claude Week: The AI that verifies itself (6afb3413074cd0491445eafa)</span>",
      "cert.item.9": "<span class=\"cred-link-title\">Creating a no-code AI agent (6afb3823074cd0491445eb00)</span>",
      "cert.item.10": "<span class=\"cred-link-title\">Recruiting Training in the era of AI agents (6afb3b88074cd0491445eb01)</span>",
      "cert.item.11": "<span class=\"cred-link-title\">Build a low-code Agent with N8N (6afbffde3cd50a3cde6fe3ea)</span>",
      "cert.item.12": "<span class=\"cred-link-title\">Stateful and controlled agents (6afc23753cd50a3cde6fe3f0)</span>",
      "cert.item.13": "<span class=\"cred-link-title\">Multi-agent systems from scratch (6afc34fe782d834ef387402b)</span>",
      "cert.item.14": "<span class=\"cred-link-title\">AI Solutions Architect (6afc5205545cfa610fcb943c)</span>",
      "cert.item.15": "<span class=\"cred-link-title\">Risk analysis of a financial portfolio (6afc8223ba6191af29ccf94d)</span>",
      "cert.item.16": "<span class=\"cred-link-title\">Statistical analysis of a campaign funnel (6afc8ddf9a48378ef47ff5d0)</span>",
      "cert.item.17": "<span class=\"cred-link-title\">Data Analytics - Customer and sales analysis of a luxury fashion e-commerce with Excel (6afd533713d2a8d5bb5b6716)</span>",
      "cert.item.18": "<span class=\"cred-link-title\">Data Science &amp; Engineering - Churn rate analysis for a digital services company (6afd723678e6fafff979533b)</span>",
      "cert.item.19": "<span class=\"cred-link-title\">AI Solution Architecture - Designing a RAG system with N8N for a real business case (6afd909806e11af3f26d683e)</span>",
      "cert.item.20": "<span class=\"cred-link-title\">AI Development &amp; Engineering - Developing an AI Agent from scratch for a real application case (6afdaf1d3a668424bc9f68e9)</span>",
      "cert.item.21": "<span class=\"cred-link-title\">Customer Support with Agentic AI (6b0013dce142bbcd8960287d)</span>",
      "cert.item.22": "<span class=\"cred-link-title\">Fine-tuning &amp; Deploy of an LLM (6b0043a22bcd8fc74ac826c9)</span>",
      "cert.item.23": "<span class=\"cred-link-title\">Multi-Agents for Financial Analysis (6b006cb778755545d72ce7d7)</span>",
      "cert.item.24": "<span class=\"cred-link-title\">Sentiment Analysis with Vibe Coding (6b00923e58febbbdf7dc1450)</span>",
      "cert.item.25": "<span class=\"cred-link-title\">AI Engineering - Automatic flower recognition (6b016904ecba038cbbcdf00b)</span>",
      "cert.item.26": "<span class=\"cred-link-title\">Data Analytics - Credit card default analysis (6b0184350b8873b59de8882b)</span>",
      "cert.item.27": "<span class=\"cred-link-title\">Data Engineering - Data integration for an online video store (6b01859a0b8873b59de8882c)</span>",
      "cert.item.28": "<span class=\"cred-link-title\">Data Science - Credit card holder default risk prediction (6b01863b0b8873b59de8882d)</span>",
      "cert.item.29": "<span class=\"cred-link-title\">Integrating AI into the App (6b01a80b204ed4e4c6aab148)</span>",
      "cert.item.30": "<span class=\"cred-link-title\">Programming Fundamentals (6b01a98c204ed4e4c6aab149)</span>",
      "cert.item.31": "<span class=\"cred-link-title\">App Development with React (6b01ac8a204ed4e4c6aab14a)</span>",
      "cert.item.32": "<span class=\"cred-link-title\">Automating a Process (6b1fb91a48a201d0a1a20779)</span>",
      "cert.item.33": "<span class=\"cred-link-title\">Building a Desktop App (6b1fd0cc8eba8d13884064e2)</span>",
      "cert.item.34": "<span class=\"cred-link-title\">Agentic Coding Best Practices (6b1febb38eba8d13884064f1)</span>",
      "ai.panel2.title": "Applied Projects & Data Science",
      "ai.proj1.title": "AI Solution Architecture: Enterprise RAG System",
      "ai.proj1.desc": "Design of a document-based Retrieval-Augmented Generation pipeline for a real business case.",
      "ai.proj2.title": "AI Development & Engineering: AI Agent from Scratch",
      "ai.proj2.desc": "Development from scratch of an AI agent equipped with tools, state, and control logic for a real application case.",
      "ai.proj3.title": "Data Science & Engineering: Churn Prediction",
      "ai.proj3.desc": "Customer churn rate analysis for a digital services company using predictive modeling.",
      "ai.proj4.title": "Financial Risk & Marketing Analytics",
      "ai.proj4.desc": "Risk analysis of a financial portfolio, statistical analysis of a campaign funnel, and luxury e-commerce sales analysis.",
      "sec.exp.eyebrow": "04 // Career Track Record",
      "sec.exp.title": "Professional Experience",
      "sec.exp.desc": "Over 25 years of continuous growth across enterprise software houses, tax management systems, tourism, retail, and industrial automation.",
      "exp.lib.role": "Full Stack Developer & Analyst",
      "exp.lib.date": "October 2026 – Present",
      "exp.lib.company": "Freelance",
      "exp.lib.b1": "Design and development of desktop and enterprise web applications.",
      "exp.lib.b2": "Development of IT solutions for businesses.",
      "exp.lib.b3": "Business support for AI-first adoption.",
      "exp.robo.role": "Software Developer",
      "exp.robo.date": "November 2026",
      "exp.robo.b1": "Development of modern software solutions in robotics and industrial automation.",
      "exp.robo.b2": "Implementation of backend services and containerized operator interfaces.",
      "exp.blue.role": "Senior Software Developer & Analyst",
      "exp.blue.date": "March 2007 – September 2026",
      "exp.blue.b1": "Responsible for analysis, design, and development of desktop and enterprise web applications in tax, accounting, and document management.",
      "exp.blue.b2": "Design of web services, executive dashboards, data migration systems, and integration across complex platforms.",
      "exp.blue.b3": "Development team coordination, junior developer mentoring, and level-II enterprise technical support management.",
      "exp.maxx.role": "Senior Software Developer & Analyst",
      "exp.maxx.date": "November 2004 – March 2007",
      "exp.maxx.b1": "Analysis and development of software platforms for the tourism sector and travel agency management.",
      "exp.maxx.b2": "Development of graphical interfaces, custom User Controls, and integration with LowCost booking engines and Navitaire services.",
      "exp.euro.role": "Senior Software Developer & Analyst",
      "exp.euro.date": "February 2003 – October 2004",
      "exp.euro.b1": "Design and development of vertical management software for fruit, vegetable, and nursery businesses.",
      "exp.tecn.role": "Junior Software Developer & Analyst",
      "exp.tecn.date": "November 1999 – November 2002",
      "exp.tecn.company": "Studio Tecnia sas of Ing. Alfio Finocchiaro • Catania",
      "exp.tecn.b1": "Development of desktop and web applications focused on business management and B2B.",
      "exp.tecn.b2": "Development of management software for retail points of sale and MSI terminals.",
      "exp.aren.role": "AutoCAD Designer",
      "exp.aren.date": "December 1997 – June 1999",
      "exp.aren.company": "Studio Architetto Arena Matteo • Catania",
      "exp.aren.b1": "2D/3D design and drafting of architectural, urban planning, and HVAC projects (Collaboration • Technical Design Studio).",
      "exp.aero.role": "Head of Infrastructure Office",
      "exp.aero.date": "January 1993 – January 1994",
      "exp.aero.company": "Italian Air Force – 32nd Gr.R.A.M.",
      "exp.aero.b1": "Responsible for facility and infrastructure maintenance and coordination of operational activities and technical staff (Fixed-Term • Armed Forces).",
      "sec.edu.eyebrow": "05 // Education & Training",
      "sec.edu.title": "Education and Technical Training",
      "edu.1.year": "May – December 2022",
      "edu.1.eqf": "1 EQF",
      "edu.1.desc": "Specialized corporate training on containerization, microservice orchestration, and version control",
      "edu.2.year": "November 1997 – July 1998",
      "edu.2.eqf": "3 EQF",
      "edu.2.title": "Computer Programmer",
      "edu.2.desc": "Regional specialization course in software development",
      "edu.3.eqf": "4 EQF",
      "edu.3.title": "Surveyor Qualification",
      "edu.3.inst": "• I.T.S. \"G.B. Vaccarini\" (CT)",
      "edu.3.desc": "Qualification to practice as a licensed professional",
      "edu.4.year": "February – September 1996",
      "edu.4.eqf": "3 EQF",
      "edu.4.title": "CAD Technical Drafter",
      "edu.4.desc": "EEC course in computer-aided design",
      "edu.5.eqf": "4 EQF",
      "edu.5.title": "Surveyor Diploma",
      "edu.5.inst": "• I.T.S. \"G.B. Vaccarini\" (CT)",
      "edu.5.desc": "Upper secondary school diploma",
      "sec.contact.eyebrow": "06 // Direct Contact",
      "sec.contact.title": "Let's talk about your next project",
      "contact.interestLabel": "Inquiry for:",
      "contact.clearInterest": "Remove",
      "contact.form.nameLabel": "Full Name / Company",
      "contact.form.namePlaceholder": "First Last Name or Company Name",
      "contact.form.emailLabel": "Email",
      "contact.form.emailPlaceholder": "name@company.com",
      "contact.form.phoneLabel": "Phone",
      "contact.form.phonePlaceholder": "+39",
      "contact.form.subjectLabel": "Subject",
      "contact.form.subjectValue": "Information request",
      "contact.form.messageLabel": "Message",
      "contact.form.messagePlaceholder": "Briefly describe the project, role, or information requested...",
      "contact.form.consentPrefix": "Please review the data processing notice in the",
      "contact.form.privacyLink": "Privacy Policy",
      "contact.form.submit": "Send",
      "contact.form.errConsent": "Open and confirm that you have read the Privacy Policy to enable sending.",
      "contact.form.errMissingPrefix": "Required fields not filled in:",
      "contact.form.errFields": "Please fill in all required fields (Full Name / Company, Email, Phone, Message).",
      "contact.form.errEmail": "Please enter a valid email address.",
      "contact.form.toastSent": "Email sent successfully",
      "contact.form.privacyAckDone": "Notice read and confirmed",
      "contact.form.sending": "Sending...",
      "contact.form.errSend": "Error sending email. Please try again later.",
      "contact.form.errOtp": "Please enter the valid 6-digit OTP code before sending.",
      "contact.otp.groupLabel": "Local OTP verification",
      "contact.otp.proposedTitle": "Proposed local OTP (not sent)",
      "contact.otp.label": "OTP",
      "contact.otp.inputPlaceholder": "000000",
      "contact.otp.countdownTitle": "Remaining OTP seconds",
      "contact.phone": "Phone",
      "contact.location": "Location",
      "footer.text": "&copy; <span id=\"currentYear\">2026</span> Luca Chiarenza — Full Stack Developer &amp; Analyst, .NET &amp; AI Solutions Architect • lucachiarenza.github.io",
      "letter.eyebrow": "Cover Letter",
      "letter.title": "Cover Letter",
      "letter.p1": "Throughout my career, I have gained over 25 years of experience in designing, analyzing, and delivering high-complexity operational and management solutions. For nearly twenty years, I worked as a Senior specialist in management, tax, and document services, combining strategic and design vision with team coordination, mentoring and training of junior staff, and advanced support for corporate clients. More recently, I extended my experience to industrial automation and processes, contributing to the implementation of modern solutions aimed at improving operational efficiency.",
      "letter.p2": "Alongside strengthening my traditional management and analytical skills, I completed an advanced specialization program focused on business process innovation and the integration of intelligent automation methodologies tailored to concrete use cases and productivity improvement.",
      "letter.heading": "Summary of key skills",
      "letter.li1": "<strong>Analysis & Design:</strong> Requirements and operational workflow analysis, custom solution design, transition management, and migration between different organizational models.",
      "letter.li2": "<strong>Management & Coordination:</strong> Work team coordination, staff mentoring and training, process quality and outcome supervision.",
      "letter.li3": "<strong>Data Management & Reporting:</strong> Organization, structuring, and analysis of large volumes of corporate information, preparation of executive and operational reports.",
      "letter.li4": "<strong>Soft Skills:</strong> Structured problem solving, advanced customer support, adaptability to heterogeneous environments, results orientation.",
      "letter.p3": "An approach focused on continuous improvement, combined with methodological solidity and flexibility in adapting to different business contexts, enables me to effectively oversee the entire lifecycle of a project, from initial needs analysis to full rollout and subsequent evolution.",
      "letter.p4": "I am available to relocate nationwide.",
      "privacy.eyebrow": "GDPR (EU Reg. 2016/679) • Legislative Decree 196/2003",
      "privacy.title": "Privacy Policy",
      "privacy.body": "<p><strong>1. Data Controller</strong><br>The Data Controller of personal data is <strong>Luca Chiarenza</strong>, Via F. Crispi 47, 95020 Aci Bonaccorsi (CT), Italy — Email: <a href=\"mailto:luca.chiarenza@live.com\">luca.chiarenza@live.com</a> — Tel.: <a href=\"tel:+393471280542\">+39 347 1280542</a>.</p><p><strong>2. Applicable Regulations</strong><br>Data processing is carried out in compliance with Regulation (EU) 2016/679 (<strong>GDPR</strong>) and the Personal Data Protection Code (<strong>Legislative Decree June 30, 2003, no. 196</strong>, as amended by Legislative Decree 101/2018), as well as the provisions of the Italian Data Protection Authority (Garante).</p><p><strong>3. Types of Data Processed and Purposes</strong><br>Through the contact form on <em>lucachiarenza.github.io</em>, identification and contact data voluntarily provided by the user are collected (<em>Full Name / Company</em>, <em>Email</em>, <em>Phone</em>, <em>Subject</em>, and optional <em>Message</em> / area of interest). Data is processed exclusively to respond to requests for information, consulting, collaboration, or professional opportunities, based on the data subject's explicit consent (Art. 6(1)(a) GDPR) and pre-contractual measures taken at the data subject's request (Art. 6(1)(b) GDPR).</p><p><strong>4. Processing Methods, Web3Forms, and Data Transfers</strong><br>Form submission uses the third-party service <strong>Web3Forms</strong> (<em>api.web3forms.com</em>), which acts as a technical intermediary to securely forward the request via encrypted connection (HTTPS/TLS) to the Data Controller's email address. Data is not used for automated profiling or sold to third parties for marketing purposes. For more details on processing performed by the provider, please consult the <a href=\"https://web3forms.com/privacy\" target=\"_blank\" rel=\"noopener noreferrer\">Web3Forms Privacy Policy</a>. Should processing or forwarding via Web3Forms or email/cloud services involve transfers to countries outside the European Economic Area (EEA), such transfers occur in compliance with the safeguards under Chapter V of the GDPR (e.g., adequacy decisions or Standard Contractual Clauses).</p><p><strong>5. Data Retention Period</strong><br>Data relating to received communications is retained for the time strictly necessary to handle the request and any related correspondence, unless legal obligations or defense of legal claims require otherwise.</p><p><strong>6. Data Subject Rights</strong><br>In accordance with Arts. 15–22 of the GDPR and Legislative Decree 196/2003, the data subject has the right to obtain from the Data Controller access to their personal data, rectification, erasure (<em>right to be forgotten</em>), restriction of processing, objection to processing, and data portability, as well as to withdraw consent at any time without affecting the lawfulness of processing based on consent before its withdrawal. The right to lodge a complaint with the <strong>Italian Data Protection Authority</strong> (<a href=\"https://www.garanteprivacy.it\" target=\"_blank\" rel=\"noopener noreferrer\">www.garanteprivacy.it</a>) also remains unaffected.</p>",
      "privacy.ackButton": "I have read and understood",
      "cert.eyebrow": "Certificate",
      "cert.title": "Certificate Preview",
      "cert.loading": "Loading certificate...",
      "cert.errorPrefix": "Unable to load certificate",
      "cert.errorSuffix": "Please verify that the .jpg file is present in the img folder.",
      "modal.closeLabel": "Close",
      "top.title": "Back to top (TOP)",
      "toast.copied": "Email copied to clipboard!",
      "chat.eyebrow": "Static Concierge • WhatsApp Ready",
      "chat.title": "Start a conversation",
      "chat.inputPlaceholder": "Write here...",
      "chat.sendStep": "Send",
      "chat.reset": "Restart",
      "chat.toForm": "Fill contact form",
      "chat.whatsapp": "Open on WhatsApp",
      "chat.form.errConsentAndSteps": "To enable WhatsApp you must: 1) confirm the Privacy Policy, 2) select the area (Step 1/3), 3) select the mode (Step 2/3), and 4) click Send on Step 3/3."
    }
  };
  function getFallbackDict(lang) {
    return TRANSLATIONS[lang] || TRANSLATIONS.it;
  }

  function t(key) {
    const lang = document.documentElement.lang || 'it';
    const dict = getFallbackDict(lang);
    return dict[key] || TRANSLATIONS.it[key] || key;
  }

  function containsHtml(value) {
    return typeof value === 'string' && /<[a-z][\s\S]*>/i.test(value);
  }

  function applyTranslations(lang) {
    const selected = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
    document.documentElement.lang = selected.code;
    document.documentElement.dir = selected.rtl ? 'rtl' : 'ltr';
    window.lcI18n.currentLang = selected.code;

    const dict = getFallbackDict(selected.code);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      const attr = el.getAttribute('data-i18n-attr');
      const val = dict[k] || TRANSLATIONS.it[k];
      if (!val) return;

      if (attr) {
        el.setAttribute(attr, val);
        if (attr === 'value') el.value = val;
      } else if (el.hasAttribute('data-i18n-html') || containsHtml(val)) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      const val = dict[k] || TRANSLATIONS.it[k];
      if (val) el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const k = el.getAttribute('data-i18n-title');
      const val = dict[k] || TRANSLATIONS.it[k];
      if (val) {
        el.setAttribute('title', val);
        if (el.hasAttribute('aria-label')) {
          el.setAttribute('aria-label', val);
        }
      }
    });

    document.querySelectorAll('[data-i18n-href]').forEach((el) => {
      const k = el.getAttribute('data-i18n-href');
      const val = dict[k] || TRANSLATIONS.it[k];
      if (val) {
        el.setAttribute('href', val);
      }
    });

    const cvLink = document.getElementById('cvDownloadLink');
    if (cvLink) {
      cvLink.setAttribute('href', selected.code === 'en' ? './ChiarenzaLuca_CV-ENG.pdf' : './ChiarenzaLuca_CV.pdf');
    }

    const toggleBtn = document.getElementById('langToggleBtn');
    const toggleFlag = document.getElementById('langToggleFlag');
    const nextLang = selected.code === 'it' ? 'en' : 'it';
    if (toggleBtn) {
      toggleBtn.setAttribute('data-lang-target', nextLang);
      const nextTitle = nextLang === 'en' ? 'Switch to English' : 'Passa a Italiano';
      toggleBtn.setAttribute('aria-label', nextTitle);
      toggleBtn.setAttribute('title', nextTitle);
    }
    if (toggleFlag) {
      toggleFlag.src = FLAG_DATA_URIS[nextLang] || '';
      toggleFlag.alt = nextLang.toUpperCase();
    }

    if (typeof window.lcRefreshServiceInterest === 'function') {
      window.lcRefreshServiceInterest();
    }
    if (typeof window.lcRefreshSkillsMatrix === 'function') {
      window.lcRefreshSkillsMatrix();
    }
  }

  function normalizeLangCode(raw) {
    if (!raw || typeof raw !== 'string') return null;
    const base = raw.trim().toLowerCase().split(/[-_]/)[0];
    if (base === 'it' || base === 'en') return base;
    return null;
  }

  function detectSystemOrOsLanguage() {
    // 1. Primario: lingua del browser (navigator.languages / navigator.language)
    const browserCandidates = [];
    if (Array.isArray(navigator.languages)) {
      browserCandidates.push(...navigator.languages);
    }
    if (navigator.language) {
      browserCandidates.push(navigator.language);
    }
    for (const candidate of browserCandidates) {
      const normalized = normalizeLangCode(candidate);
      if (normalized) return normalized;
    }

    // 2. Secondario: lingua del sistema operativo (userLanguage / systemLanguage / Intl)
    const osCandidates = [
      navigator.userLanguage,
      navigator.systemLanguage,
      (typeof Intl !== 'undefined' && Intl.DateTimeFormat)
        ? Intl.DateTimeFormat().resolvedOptions().locale
        : null
    ];
    for (const candidate of osCandidates) {
      const normalized = normalizeLangCode(candidate);
      if (normalized) return normalized;
    }

    // Fallback richiesto: se diversa da 'it' e 'en', proponi 'en'
    return 'en';
  }

  function resolveInitialLanguage() {
    const saved = normalizeLangCode(localStorage.getItem('lc_lang'));
    if (saved) return saved;
    return detectSystemOrOsLanguage();
  }

  function initLanguageUI() {
    const toggleBtn = document.getElementById('langToggleBtn');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
      const current = window.lcI18n.currentLang || document.documentElement.lang || 'it';
      const nextLang = current === 'it' ? 'en' : 'it';
      localStorage.setItem('lc_lang', nextLang);
      applyTranslations(nextLang);
    });
  }

  function initTheme() {
    const savedTheme = localStorage.getItem('lc_theme') || 'dark';
    const toggleBtn = document.getElementById('themeToggle');
    const iconEl = document.getElementById('themeIcon');

    function setTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('lc_theme', theme);
      if (iconEl) iconEl.textContent = theme === 'dark' ? '☀️' : '🌙';
    }

    setTheme(savedTheme);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        setTheme(current === 'dark' ? 'light' : 'dark');
      });
    }
  }

  const initialLang = resolveInitialLanguage();

  window.lcI18n = {
    currentLang: initialLang,
    translations: TRANSLATIONS,
    flagDataUris: FLAG_DATA_URIS,
    detectLanguage: detectSystemOrOsLanguage
  };

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguageUI();
    applyTranslations(resolveInitialLanguage());
  });

  window.I18N = {
    t,
    applyTranslations,
    languages: LANGUAGES
  };
})();
