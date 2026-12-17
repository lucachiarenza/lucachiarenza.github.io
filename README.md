# Titolo del Progetto

Breve descrizione dell'applicazione web e del suo scopo principale (es. gestione e consultazione del registro certificazioni).

## ✨ Funzionalità principali

* **Interfaccia responsiva** con design personalizzato tramite CSS.
* **Supporto multilingua (i18n)** per la traduzione dinamica dei testi dell'interfaccia.
* **Logica client-side** interattiva per la gestione dei dati e degli stati dell'applicazione.
* **Registro certificazioni** integrato direttamente nell'interfaccia principale.

## 📂 Struttura del progetto

```text
.
├── index.html      # Struttura principale HTML e layout (incluso il registro certificazioni)
├── styles.css      # Fogli di stile CSS e layout grafico
├── app.js          # Logica applicativa principale in JavaScript
├── i18n.js         # Gestione dell'internazionalizzazione e dizionari delle traduzioni
└── README.md       # Documentazione del progetto
```

## 🚀 Avvio rapido

Essendo un'applicazione web statica (HTML/CSS/JS), non richiede procedure di build complesse.

1. Clona o scarica la repository in locale.
2. Apri il file `index.html` con un qualsiasi browser moderno.
   *(Consigliato)* Per evitare eventuali blocchi CORS nel caricamento di risorse o moduli JS, avvia un server locale (es. l'estensione **Live Server** su VS Code oppure tramite terminale):

```bash
# Con Python 3
python -m http.server 8000
```

Poi visita `http://localhost:8000` nel tuo browser.

## 🌍 Localizzazione (i18n)

Tutti i testi traducibili e la logica di cambio lingua sono gestiti nel file `i18n.js`. Per aggiungere o modificare una traduzione:

1. Apri `i18n.js`.
2. Individua la chiave testuale corrispondente.
3. Aggiorna o aggiungi il valore per le lingue supportate.

## 🛠️ Tecnologie utilizzate

* **HTML5**
* **CSS3**
* **JavaScript (Vanilla)**

## 📝 Licenza

Questo progetto è distribuito sotto licenza MIT — modifica o rimuovi questa sezione in base alle tue esigenze.