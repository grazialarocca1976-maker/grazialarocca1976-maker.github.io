# Changelog del progetto — La saga delle 7 sorelle

I file del sito si trovano direttamente nella cartella principale del progetto. I file Markdown sono documentazione e non vengono caricati come pagine del sito.

---

## Stato iniziale (prima delle modifiche)
- Un solo file HTML (`index.html`) che mostrava e nascondeva sezioni nella stessa pagina tramite `mostraAutori()` e `mostraLibro(indice)`.
- JavaScript scritto direttamente dentro `<script>` in `index.html`.
- Un solo foglio di stile (`stile.css`), senza `<meta name="viewport">` e senza gestione dedicata per sfondi scuri come *Orlando*.

---

## Modifiche effettuate

### 1. Passaggio da 1 pagina a 6 pagine HTML collegate
- **`index.html`** *(modificato)*:
  - Aggiunto `<meta name="viewport" content="width=device-width, initial-scale=1.0">` per schermi piccoli.
  - Sostituita la vecchia barra con `<button onclick="...">` con `<nav id="navbar">` contenente link `<a>` verso tutte e 6 le pagine e il badge contatore (`#badge-lista`).
  - Trasformati i 9 cammei ovali da `<button onclick="mostraLibro(...)">` a link `<a href="libro.html?id=0">` .. `<a href="libro.html?id=8">`.
  - Rimossa la sezione `#sezione-libro` e lo `<script>` inline (spostati rispettivamente in `libro.html`, `dati.js` e `script.js`).
  - Aggiunto `<footer>` con testo `La saga delle Sette Sorelle`.

- **`libri.html`** *(nuova pagina — Catalogo & Ricerca)*:
  - Aggiunta pagina con campo di ricerca testuale (`#campo-ricerca`), 4 bottoni filtro (`Tutti`, `Saga principale (1-7)`, `Finale & Spin-off (8-9)`, `Già letti`), contatore risultati (`#contatore-risultati`) e contenitore `#griglia-catalogo` popolato da JS.

- **`libro.html`** *(nuova pagina — Scheda singolo libro)*:
  - Ogni romanzo si apre in una pagina dedicata passando l'indice nell'URL (`libro.html?id=0` fino a `libro.html?id=8`).
  - Aggiunta barra secondaria `.barra-libri` per saltare velocemente tra i 9 libri.
  - Aggiunti pulsante `+ Segna come letto` (`#btn-segna-letto`) e link di navigazione `Libro precedente` / `Libro successivo`.

- **`lista.html`** *(nuova pagina — Lista di Lettura)*:
  - Mostra lo stato di avanzamento (`#testo-progresso` e barra `#barra-progresso`), l'elenco dei libri segnati come letti salvati in `localStorage` e il pulsante `Svuota lista` (`#btn-svuota-lista`).

- **`contatti.html`** *(nuova pagina — Club dei Lettori)*:
  - Aggiunto modulo `<form id="form-club" novalidate>` con campi Nome, Email, Libro preferito (`<select>` popolata da JS), Commento e Checkbox di accettazione, con aree dedicate per errori (`#messaggio-errore`) e conferma (`#messaggio-conferma`).

---

### 2. Separazione di dati e logica JavaScript
- **`dati.js`** *(nuovo file)*:
  - Estratto l'array `libri` dal vecchio `index.html`.
  - Aggiunte le proprietà `id`, `titoloBreve`, `autore`, `sezione` (`"principale"` / `"conclusione"`) e `temaScuro: true` su *Orlando* (`id: 8`).

- **`script.js`** *(nuovo file)*:
  - Gestione `localStorage` sotto la chiave `"sette_sorelle_libri_letti"` con `JSON.stringify` e `JSON.parse` (`ottieniLibriLetti`, `salvaLibriLetti`, `isLibroLetto`, `toggleLibroLetto`, `aggiornaBadgeLista`).
  - `inizializzaCatalogo()`: ricerca in tempo reale (`input`), filtri tramite `dataset.filtro`, generazione dinamica delle card.
  - `inizializzaPaginaLibro()`: lettura di `?id=` con `URLSearchParams`, fallback su `0` se non valido, sfondo dinamico a tutto schermo, attivazione di `.tema-scuro` quando `libro.temaScuro` è `true`, gestione pulsanti Precedente/Successivo e Segna come letto.
  - `inizializzaListaLettura()`: calcolo percentuale lettura, elenco dinamico, rimozione singola e svuotamento lista.
  - `inizializzaFormContatti()`: popolamento `<select>`, `preventDefault()`, validazione campi e stampa sicura del riepilogo tramite `textContent` (al posto di `innerHTML` sui dati inseriti dall'utente).
  - Avvio centralizzato su `DOMContentLoaded`.

---

### 3. Aggiornamenti grafici (`stile.css`) e rifiniture richieste
- **`stile.css`** *(modificato)*:
  - Aggiunti stili per i link di `<nav>`, badge `.badge-contatore`, barra secondaria `.barra-libri`, griglia `.griglia-catalogo`, barra progresso `.barra-esterna` / `.barra-interna`, form `.form-club`, bottoni `.btn-primario` / `.btn-secondario` / `.btn-rimuovi`, `footer` e media query `@media (max-width: 768px)`.
  - Mantenuto l'aspetto originale dei cammei ovali (`.cornice-ovale`) e dello sprite degli autori (`.sprite-autore` con `autori-griglia.png`).
  - **Scheda libro trasparente senza riquadro**: `.scheda-libro` lasciata con `background: transparent; border: none; box-shadow: none;` per mostrare l'illustrazione direttamente dietro al testo.
  - **Leggibilità su sfondo scuro (`body.tema-scuro`)**: per *Orlando* (`orlando.png`), `body.tema-scuro::before` applica una velatura scura (`rgba(18, 12, 8, 0.38)`) e imposta testi chiari `#fffcf5` con ombra scura (`text-shadow`) per mantenere leggibile il testo sia sulle librerie scure sia sulla finestra innevata.
- **Footer ripulito**: rimossa la dicitura `Progetto scolastico 4° ITI` da tutte le 6 pagine HTML, lasciando `La saga delle Sette Sorelle`.

---

### Note sui file nella cartella principale del progetto
- Tutti i nomi file sono interamente in minuscolo (compatibile con GitHub Pages su Linux).
- `cammei-griglia.png` e `lucinda-harry-bassorilevo.png` erano già presenti nella cartella originale ma non sono richiamati da nessuna pagina (possono essere esclusi dal caricamento su GitHub).

## Integrazione catalogo collaborativo con Google Sheets

- Aggiunta la pagina `proponi.html` per permettere ai visitatori di suggerire nuovi titoli.
- Aggiunto il file `GOOGLE_APPS_SCRIPT.gs` per ricevere le proposte e restituire al sito soltanto i libri approvati.
- Aggiunte le istruzioni di configurazione in `ISTRUZIONI_GOOGLE_SHEETS.md`.
- Le proposte vengono registrate con stato `IN_ATTESA`; il proprietario le approva o rifiuta direttamente nel foglio privato.
- Aggiunto il filtro del catalogo per i titoli proposti dai lettori.
- I nove libri originali restano separati e non modificabili dal modulo pubblico.
- La lista personale continua a usare `localStorage`.
- Per attivare il servizio occorre pubblicare Apps Script e inserire il relativo URL `/exec` nella costante `URL_GOOGLE_APPS_SCRIPT` di `script.js`.


## Revisione tecnica del 19 dicembre 2026

- Verificati i riferimenti locali delle sei pagine HTML: non risultano collegamenti a file mancanti.
- Verificati gli ID HTML: non risultano ID duplicati nelle pagine.
- Verificata la sintassi dei file JavaScript con Node.js.
- Rafforzata la risposta JSONP di Apps Script codificando i caratteri che potrebbero interrompere il contesto JavaScript.
- Rafforzata la ricezione del messaggio del modulo: la pagina accetta la risposta soltanto dall'iframe di invio previsto.
- Le colonne dei testi nel foglio vengono formattate come testo semplice prima della scrittura.
- Le proposte rifiutate non bloccano un eventuale nuovo invio corretto dello stesso titolo e autore.
- L'anno del copyright nel footer viene aggiornato automaticamente.
- Il modulo Club dei Lettori è dichiarato esplicitamente come simulazione: non invia email e non salva commenti online.

## Limiti da ricordare

- Google Sheets non è ancora collegato finché non viene pubblicato Apps Script e inserito l'URL `/exec` in `script.js`.
- Il modulo pubblico include controlli di base e un campo anti-spam, ma non garantisce protezione completa contro invii automatizzati.
- `localStorage` conserva la lista di lettura soltanto nel browser/dispositivo usato.

## Revisione requisiti e regolamento
- Aggiunta la pagina `regolamento.html`, raggiungibile dal menu di tutte le pagine.
- Il modulo `proponi.html` richiede la presa visione e l'accettazione esplicita del regolamento tramite checkbox obbligatoria.
- Anche il modulo dimostrativo del Club dei Lettori rimanda al regolamento e richiede la checkbox.
- Verificati i riferimenti locali a pagine, immagini e fogli di stile: nessun riferimento mancante rilevato.
- Verificata la presenza dei tag HTML richiesti nella home: paragrafi, immagini, collegamenti, tabella, elenco puntato ed elenco numerato.


## Preparazione Google Apps Script
- La checkbox di accettazione del Regolamento nel modulo proposte viene ora inviata con il campo `accettazioneRegolamento=si`.
- Apps Script verifica l'accettazione anche lato server: una richiesta costruita manualmente senza accettazione viene rifiutata.
- `setupFoglio()` prepara formato data, larghezze colonne, filtro e menu a tendina per gli stati `IN_ATTESA`, `APPROVATO` e `RIFIUTATO`.
- Aggiornate le istruzioni con una procedura di prova completa.
