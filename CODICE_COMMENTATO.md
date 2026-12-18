# Guida al Codice Commentato (per studio e presentazione)

Questo file **non fa parte del sito** (resta fuori dalla cartella `sito web/` così non viene caricato su GitHub Pages).  
Contiene la spiegazione commentata di tutti i file del progetto.

---

## Ricostruzione completa documentata (8 dicembre 2026)

Il sito presente nella cartella `sito web/` è stato ricostruito integralmente come sito statico HTML/CSS/JavaScript. I dati dei nove libri e i testi descrittivi restano contenuti originali del progetto. Le strutture tecniche riportate di seguito sono riconducibili alle pagine W3Schools indicate.

### Fonti W3Schools usate per i singoli file

| File ricostruito | Elemento reperibile su W3Schools | URL |
|---|---|---|
| Tutti i file HTML | Meta viewport e struttura responsive | https://www.w3schools.com/html/html_responsive.asp |
| Tutte le pagine | Navbar | https://www.w3schools.com/css/css_navbar.asp |
| `stile.css` | Flexbox | https://www.w3schools.com/css/css3_flexbox.asp |
| `stile.css` | CSS Grid | https://www.w3schools.com/css/css_grid.asp |
| `stile.css` | Media query responsive | https://www.w3schools.com/css/css_rwd_mediaqueries.asp |
| `stile.css` | Box sizing | https://www.w3schools.com/css/css3_box-sizing.asp |
| `stile.css` | Pseudo-elementi | https://www.w3schools.com/css/css_pseudo_elements.asp |
| `stile.css` | Angoli arrotondati | https://www.w3schools.com/css/css3_borders.asp |
| `script.js` | `localStorage` | https://www.w3schools.com/jsref/prop_win_localstorage.asp |
| `script.js` | `JSON.parse()` e `JSON.stringify()` | https://www.w3schools.com/js/js_json_parse.asp |
| `script.js` | `Array.prototype.filter()` | https://www.w3schools.com/jsref/jsref_filter.asp |
| `script.js` | `addEventListener` | https://www.w3schools.com/js/js_htmldom_eventlistener.asp |
| `script.js` | `createElement` | https://www.w3schools.com/jsref/met_document_createelement.asp |
| `script.js` | Validazione JavaScript dei form | https://www.w3schools.com/js/js_validation.asp |
| `script.js` | Selettori DOM e manipolazione elementi | https://www.w3schools.com/js/js_htmldom_methods.asp |

### Cosa è stato adattato

- La combinazione di navbar, card, griglia, form, barra di progresso e gestione dei libri è stata scritta per questo progetto.
- I selettori, i colori, i testi, i nomi degli elementi e il collegamento fra le nove schede sono contenuti originali del sito.
- I pattern tecnici sono riconducibili alle pagine W3Schools sopra elencate, ma non si deve presentare il sito completo come una copia integrale di un tutorial W3Schools.
- Il funzionamento di `localStorage`, i filtri, gli eventi del DOM e la creazione dinamica degli elementi sono stati realizzati usando API consultabili nelle pagine linkate.

### Nota di verifica tecnica

Il sistema di questa sessione ha riscontrato una risposta bloccata (403) durante il tentativo automatizzato di scaricare il contenuto HTML delle pagine W3Schools. Gli URL rimangono registrati e possono essere verificati manualmente dal browser. Questa nota impedisce di attribuire il progetto a esempi testuali specifici che non sono stati salvati come copia consultata.

## Regola delle fonti e provenienza del codice

**Per le modifiche future, W3Schools è la fonte primaria preferita.** Prima di aggiungere una funzione o uno stile al progetto, bisogna scegliere codice o esempi effettivamente reperibili su W3Schools, adattarli se necessario e annotarne qui l'URL esatto. Le pagine MDN possono essere usate come fonte tecnica secondaria, ma non sostituiscono la registrazione di W3Schools quando W3Schools è stata consultata.

Non è corretto presentare come «preso in giro» il codice creato da zero per combinare più tecniche. Nel caso esista una parte progettata appositamente per questo sito (per esempio il nome dei libri, i testi descrittivi o l'orchestrazione fra i dati del progetto), il file deve indicarlo chiaramente come **composizione originale del progetto** e non attribuirlo a una fonte esterna.

### Mappa delle tecnologie e delle relative fonti preferite

| Funzione o tecnologia usata | Origine consultabile |
|---|---|
| `localStorage`, `getItem`, `setItem` | [W3Schools — JavaScript Window localStorage](https://www.w3schools.com/jsref/prop_win_localstorage.asp) |
| `JSON.stringify()` e `JSON.parse()` | [W3Schools — JavaScript JSON.stringify](https://www.w3schools.com/js/js_json_stringify.asp) e [W3Schools — JavaScript JSON.parse](https://www.w3schools.com/js/js_json_parse.asp) |
| `Array.prototype.filter()` | [W3Schools — JavaScript Array filter()](https://www.w3schools.com/jsref/jsref_filter.asp) |
| `URLSearchParams` e `window.location.search` | [W3Schools — JavaScript Location Search](https://www.w3schools.com/jsref/prop_loc_search.asp) |
| `document.addEventListener("DOMContentLoaded", ...)` | [W3Schools — JavaScript DOM EventListener](https://www.w3schools.com/js/js_htmldom_eventlistener.asp) |
| `createElement`, `textContent`, `append`, `innerHTML` | [W3Schools — HTML DOM createElement](https://www.w3schools.com/jsref/met_document_createelement.asp), [W3Schools — HTML DOM innerHTML](https://www.w3schools.com/jsref/prop_html_innerhtml.asp), [W3Schools — HTML DOM textContent](https://www.w3schools.com/jsref/prop_node_textcontent.asp) |
| `addEventListener`, `preventDefault`, `classList` | [W3Schools — JavaScript DOM EventListener](https://www.w3schools.com/js/js_htmldom_eventlistener.asp), [W3Schools — HTML DOM classList](https://www.w3schools.com/jsref/prop_element_classlist.asp) |
| `novalidate` e validazione del form | [W3Schools — JavaScript Form Validation](https://www.w3schools.com/js/js_validation.asp) |
| `meta name="viewport"` e struttura HTML | [W3Schools — HTML Responsive Web Design](https://www.w3schools.com/html/html_responsive.asp) |
| Flexbox | [W3Schools — CSS Flexbox](https://www.w3schools.com/css/css3_flexbox.asp) |
| CSS Grid | [W3Schools — CSS Grid](https://www.w3schools.com/css/css_grid.asp) |
| Media query responsive | [W3Schools — CSS RWD Media Queries](https://www.w3schools.com/css/css_rwd_mediaqueries.asp) |
| `box-sizing`, pseudo-elementi, `border-radius`, `object-fit` | [W3Schools — CSS box-sizing](https://www.w3schools.com/css/css3_box-sizing.asp), [W3Schools — CSS Pseudo-elements](https://www.w3schools.com/css/css_pseudo_elements.asp), [W3Schools — CSS Rounded Corners](https://www.w3schools.com/css/css3_borders.asp), [W3Schools — CSS object-fit](https://www.w3schools.com/css/css3_object-fit.asp) |
| Sintassi JavaScript di riferimento | [W3Schools — JavaScript Tutorial](https://www.w3schools.com/js/) |
| Sintassi HTML di riferimento | [W3Schools — HTML Tutorial](https://www.w3schools.com/html/) |
| Sintassi CSS di riferimento | [W3Schools — CSS Tutorial](https://www.w3schools.com/css/) |

### Parti che non devono essere attribuite a una fonte esterna

- L'elenco dei libri, i testi descrittivi in `dati.js`, i nomi delle funzioni e l'uso coordinato delle pagine sono contenuti specifici del progetto.
- L'aspetto grafico e i colori scelti sono una composizione del progetto. Se si riutilizza un modello esterno completo (tema, card, navbar o altro), l'URL del modello originale deve essere aggiunto qui prima di usarlo.
- Le immagini `.png` presenti nella cartella `sito web/` sono generate dall'intelligenza artificiale, non acquistate né prelevate da una fonte esterna con una licenza già verificata.

### Registro delle immagini generate dall'intelligenza artificiale

Le informazioni seguenti sono obbligatorie per rendere la provenienza delle immagini verificabile:

| File immagine | Origine | Modello IA | Prompt o sessione di generazione | Data | Licenza o termini d'uso | Stato |
|---|---|---|---|---|---|---|
| `maia.png` | Immagine generata dall'IA | Da compilare | Da compilare | Circa il 2026-12-01 | Da verificare secondo i termini del servizio utilizzato | Da documentare |
| `ally.png` | Immagine generata dall'IA | Da compilare | Da compilare | Circa il 2026-12-01 | Da verificare secondo i termini del servizio utilizzato | Da documentare |
| `star.png` | Immagine generata dall'IA | Da compilare | Da compilare | Circa il 2026-12-01 | Da verificare secondo i termini del servizio utilizzato | Da documentare |
| `cece.png` | Immagine generata dall'IA | Da compilare | Da compilare | Circa il 2026-12-01 | Da verificare secondo i termini del servizio utilizzato | Da documentare |
| `tiggy.png` | Immagine generata dall'IA | Da compilare | Da compilare | Circa il 2026-12-01 | Da verificare secondo i termini del servizio utilizzato | Da documentare |
| `electra.png` | Immagine generata dall'IA | Da compilare | Da compilare | Circa il 2026-12-01 | Da verificare secondo i termini del servizio utilizzato | Da documentare |
| `merope.png` | Immagine generata dall'IA | Da compilare | Da compilare | Circa il 2026-12-01 | Da verificare secondo i termini del servizio utilizzato | Da documentare |
| `atlas.png` | Immagine generata dall'IA | Da compilare | Da compilare | Circa il 2026-12-01 | Da verificare secondo i termini del servizio utilizzato | Da documentare |
| `orlando.png` | Immagine generata dall'IA | Da compilare | Da compilare | Circa il 2026-12-01 | Da verificare secondo i termini del servizio utilizzato | Da documentare |
| `autori-griglia.png` | Immagine generata dall'IA | Da compilare | Da compilare | Circa il 2026-12-01 | Da verificare secondo i termini del servizio utilizzato | Da documentare |

**Nota sulla generazione documentata:** le immagini sono state generate con lo strumento IA nativo di Google circa una settimana prima dell'8 dicembre 2026, quindi presumibilmente il 1 dicembre 2026, di martedì, durante l'orario scolastico. Non è possibile recuperare la cronologia perché l'account o la rete scolastica impedivano la conservazione o la consultazione delle conversazioni. Questo significa che:

- Il prompt esatto non è più recuperabile.
- Il nome esatto del modello IA potrebbe non essere verificabile.
- La data deve restare indicata come **approssimata**.
- La descrizione riportata di seguito è solo una ricostruzione fedele dell'intenzione dichiarata e non va presentata come citazione del prompt originale:

```text
Immagini generate con intelligenza artificiale, con richiesta di contenuti
gratuiti o utilizzabili liberamente, rappresentanti paesaggi o ambientazioni
relative ai vari libri della saga delle Sette Sorelle.
```

La conservazione verificabile può essere migliorata allegando:

- una fotografia o copia dei termini d'uso dello strumento Google consultato;
- una descrizione manuale del procedimento seguito;
- la data approssimata e la sede scolastica;
- una copia dell'immagine originale e, se presente, l'immagine finale modificata;
- una dichiarazione che il prompt esatto è andato perso.

Salvare per ogni immagine, quando disponibile, una copia dello screenshot del prompt, l'URL della generazione o l'identificativo della sessione. La sola frase «generata dall'IA» documenta il metodo, ma non rende individuabile il singolo prodotto senza modello, data e sessione.

### Metodo per rendere trovabile tutto il codice

Per ogni blocco futuro, il progetto deve registrare i seguenti dati:

1. URL della pagina o del repository da cui proviene lo snippet.
2. Titolo esatto della pagina o nome del progetto.
3. Autore o organizzazione indicata dalla fonte.
4. Licenza dichiarata dalla fonte.
5. Data della consultazione.
6. File del progetto in cui lo snippet è stato adattato.
7. Eventuali modifiche effettuate rispetto all'esempio originale.

Quando più fonti sono state combinate, registrarle tutte separatamente: una riga per la sorgente HTML, una per la sorgente CSS e una per la logica JavaScript. Se una soluzione è stata scritta specificamente per questo progetto, senza copiarla da una fonte esterna, indicarlo come `Codice originale del progetto` anziché inventare un'origine.

---

## 1. Come funziona l'architettura del sito

Il sito è diviso in **3 livelli separati**:
1. **Struttura (5 file `.html`)**:
   - `index.html` → Home & Autori con cammei cliccabili.
   - `libri.html` → Catalogo completo con ricerca e filtri.
   - `libro.html` → Scheda di un singolo libro, caricata leggendo `?id=...` dall'URL.
   - `lista.html` → Lista dei libri già letti salvati nel browser (`localStorage`).
   - `contatti.html` → Modulo (form) del Club dei Lettori con controlli JavaScript.
2. **Grafica (1 file `.css`)**:
   - `stile.css` → Condiviso da tutte e 5 le pagine per avere colori, font e menu coerenti.
3. **Dati e Logica (2 file `.js`)**:
   - `dati.js` → Contiene solo i dati dei 9 libri (`const libri = [...]`).
   - `script.js` → Contiene le funzioni JavaScript che rendono interattive le pagine.

---

## 2. `dati.js` — L'archivio dei libri

Invece di scrivere i testi a mano dentro 9 file HTML diversi, tutti i dati stanno in un **array di oggetti**.

```javascript
const libri = [
  {
    id: 0,                        // Numero identificativo usato nei link (?id=0) e in localStorage
    titoloBreve: "1. Le sette sorelle",
    titolo: "1. Le sette sorelle (La storia di Maia)",
    autore: "Lucinda Riley",
    sezione: "principale",        // Usato dai filtri in libri.html ("principale" o "conclusione")
    luogo: "Ambientazione: Lago di Ginevra e Rio de Janeiro",
    trama: "...",
    approfondimento: "...",
    sfondo: "maia.png"            // Nome esatto del file immagine nella stessa cartella
  },
  // ... libri da id 1 a id 7 ...
  {
    id: 8,
    titoloBreve: "9. Orlando",
    titolo: "9. Orlando",
    autore: "Harry Whittaker",
    sezione: "conclusione",
    temaScuro: true,              // Proprietà booleana: attiva il testo chiaro su sfondo scuro
    luogo: "Ambientazione: Norfolk (Inghilterra)",
    trama: "...",
    approfondimento: "...",
    sfondo: "orlando.png"
  }
];
```

**Cosa dire all'orale:**  
*"Ho separato i dati in `dati.js` usando un array di 9 oggetti. Ogni oggetto descrive un libro. Per il nono libro (`Orlando`) ho aggiunto `temaScuro: true` perché l'immagine di sfondo è molto scura e richiede testo chiaro."*

---

## 3. `script.js` — Tutte le funzioni spiegate

### A. Salvataggio nel browser (`localStorage`)

```javascript
// Nome della "scatola" dentro la memoria localStorage del browser
const CHIAVE_LETTI = "sette_sorelle_libri_letti";

// Restituisce l'array degli ID salvati (es. [0, 3, 8]) oppure [] se vuoto
function ottieniLibriLetti() {
  try {
    // localStorage.getItem legge una stringa (o null se non esiste)
    const datiSalvati = localStorage.getItem(CHIAVE_LETTI);
    if (!datiSalvati) return [];

    // JSON.parse ritrasforma la stringa "[0,3]" in un vero array JavaScript [0, 3]
    const arrayLetti = JSON.parse(datiSalvati);
    return Array.isArray(arrayLetti) ? arrayLetti : [];
  } catch (errore) {
    // try/catch evita che il sito si blocchi se il JSON è corrotto o bloccato
    return [];
  }
}

// Salva l'array convertendolo in testo JSON (localStorage accetta solo stringhe)
function salvaLibriLetti(arrayLetti) {
  try {
    localStorage.setItem(CHIAVE_LETTI, JSON.stringify(arrayLetti));
  } catch (errore) {
    // Ignora eventuali blocchi del browser
  }
}

// Controlla se l'ID passato è presente dentro l'array dei letti
function isLibroLetto(idLibro) {
  return ottieniLibriLetti().includes(idLibro);
}

// Se il libro c'è lo toglie (splice), se non c'è lo aggiunge (push)
function toggleLibroLetto(idLibro) {
  const letti = ottieniLibriLetti();
  const indice = letti.indexOf(idLibro); // -1 significa "non trovato"

  if (indice === -1) {
    letti.push(idLibro);
    salvaLibriLetti(letti);
    return true;
  } else {
    letti.splice(indice, 1); // Rimuove 1 elemento alla posizione "indice"
    salvaLibriLetti(letti);
    return false;
  }
}

// Aggiorna il numerino nella barra di navigazione su tutte le pagine
function aggiornaBadgeLista() {
  const badge = document.getElementById("badge-lista");
  if (!badge) return;
  badge.textContent = ottieniLibriLetti().length;
}
```

### B. Pagina 2: Catalogo e filtri (`libri.html`)

```javascript
function inizializzaCatalogo() {
  // Controllo di sicurezza: se non siamo su libri.html, #griglia-catalogo non esiste e la funzione esce subito
  const griglia = document.getElementById("griglia-catalogo");
  if (!griglia) return;

  const campoRicerca = document.getElementById("campo-ricerca");
  const bottoniFiltro = document.querySelectorAll(".filtro-btn");
  const contatoreRisultati = document.getElementById("contatore-risultati");

  let filtroCorrente = "tutti";

  function disegnaCatalogo() {
    // .trim() toglie spazi inutili, .toLowerCase() rende la ricerca insensibile a maiuscole/minuscole
    const testo = campoRicerca.value.trim().toLowerCase();
    const letti = ottieniLibriLetti();

    // .filter() crea un nuovo array tenendo solo i libri che rispettano sia il testo sia il bottone scelto
    const libriFiltrati = libri.filter(libro => {
      const corrispondeTesto =
        libro.titolo.toLowerCase().includes(testo) ||
        libro.luogo.toLowerCase().includes(testo) ||
        libro.autore.toLowerCase().includes(testo);

      if (!corrispondeTesto) return false;

      if (filtroCorrente === "principale") return libro.sezione === "principale";
      if (filtroCorrente === "conclusione") return libro.sezione === "conclusione";
      if (filtroCorrente === "letti") return letti.includes(libro.id);
      return true;
    });

    // Svuota la griglia prima di ridisegnare i risultati
    griglia.innerHTML = "";

    if (libriFiltrati.length === 0) {
      griglia.innerHTML = "<p class='messaggio-vuoto'>Nessun libro corrisponde alla ricerca selezionata.</p>";
      contatoreRisultati.textContent = "0 libri trovati";
      return;
    }

    contatoreRisultati.textContent =
      libriFiltrati.length === 1 ? "1 libro trovato" : `${libriFiltrati.length} libri trovati`;

    // Per ogni libro rimasto dopo il filtro, crea una card HTML e la appende alla griglia
    libriFiltrati.forEach(libro => {
      const letto = letti.includes(libro.id);

      const card = document.createElement("article");
      card.className = "card-catalogo";
      card.innerHTML = `
        <div class="cornice-ovale cornice-catalogo">
          <img src="${libro.sfondo}" alt="${libro.titolo}">
        </div>
        <h2>${libro.titolo}</h2>
        <p class="autore-etichetta">${libro.autore}</p>
        <p class="luogo-etichetta">${libro.luogo}</p>
        <div class="azioni-card">
          <a href="libro.html?id=${libro.id}" class="btn-primario">Apri pagina libro</a>
          <button type="button" class="btn-secondario ${letto ? "stato-letto" : ""}" data-id="${libro.id}">
            ${letto ? "Letto ✓" : "+ Segna letto"}
          </button>
        </div>
      `;

      // Collega il click sul bottone "Segna letto" di questa card
      const bottoneLetto = card.querySelector("button[data-id]");
      bottoneLetto.addEventListener("click", () => {
        toggleLibroLetto(libro.id);
        aggiornaBadgeLista();
        disegnaCatalogo(); // Ridisegna per aggiornare il colore/testo del bottone (e il filtro "Già letti")
      });

      griglia.appendChild(card);
    });
  }

  // L'evento "input" scatta ad ogni lettera digitata o cancellata
  campoRicerca.addEventListener("input", disegnaCatalogo);

  // Collega il click su ciascun bottone filtro leggendo l'attributo data-filtro
  bottoniFiltro.forEach(bottone => {
    bottone.addEventListener("click", () => {
      bottoniFiltro.forEach(b => b.classList.remove("attivo"));
      bottone.classList.add("attivo");
      filtroCorrente = bottone.dataset.filtro;
      disegnaCatalogo();
    });
  });

  disegnaCatalogo(); // Disegno iniziale appena si apre la pagina
}
```

### C. Pagina 3: Scheda del singolo libro (`libro.html?id=X`)

```javascript
function inizializzaPaginaLibro() {
  const sezioneLibro = document.getElementById("sezione-libro");
  if (!sezioneLibro) return;

  // Legge i parametri dopo il "?" nell'URL (es. libro.html?id=4 -> "4")
  const parametri = new URLSearchParams(window.location.search);
  let indice = parseInt(parametri.get("id"), 10);

  // Controllo di sicurezza: se id manca o è fuori intervallo (es. id=99), mostra il libro 0
  if (isNaN(indice) || indice < 0 || indice >= libri.length) {
    indice = 0;
  }

  const libro = libri[indice];

  // Aggiorna il titolo della scheda del browser e tutti i testi nel DOM
  document.title = `${libro.titolo} - Le 7 sorelle`;
  document.getElementById("libro-titolo").textContent = libro.titolo;
  document.getElementById("libro-autore").textContent = `Autore: ${libro.autore}`;
  document.getElementById("libro-luogo").textContent = libro.luogo;
  document.getElementById("libro-trama").textContent = libro.trama;
  document.getElementById("libro-approfondimento").textContent = libro.approfondimento;

  // Cambia dinamicamente l'immagine di sfondo dell'intera pagina
  document.body.style.backgroundImage = `url('${libro.sfondo}')`;

  // Attiva o rimuove la classe CSS per i libri con sfondo molto scuro (es. Orlando)
  if (libro.temaScuro) {
    document.body.classList.add("tema-scuro");
  } else {
    document.body.classList.remove("tema-scuro");
  }

  // Evidenzia il bottone del libro aperto nella barra secondaria .barra-libri
  const btnLibro = document.getElementById(`btn-libro-${indice}`);
  if (btnLibro) {
    btnLibro.classList.add("attivo");
  }

  // Calcola gli URL per "Libro precedente" e "Libro successivo"
  const linkPrec = document.getElementById("link-precedente");
  const linkSucc = document.getElementById("link-successivo");

  if (indice > 0) {
    linkPrec.href = `libro.html?id=${indice - 1}`;
  } else {
    // Al primo libro (indice 0) disabilita il tasto Precedente
    linkPrec.classList.add("disabilitato");
    linkPrec.removeAttribute("href");
  }

  if (indice < libri.length - 1) {
    linkSucc.href = `libro.html?id=${indice + 1}`;
  } else {
    // All'ultimo libro (indice 8) disabilita il tasto Successivo
    linkSucc.classList.add("disabilitato");
    linkSucc.removeAttribute("href");
  }

  // Gestione del pulsante "+ Segna come letto"
  const btnStatoLetto = document.getElementById("btn-segna-letto");

  function aggiornaTestoBottone() {
    if (isLibroLetto(libro.id)) {
      btnStatoLetto.textContent = "Letto ✓ (clicca per rimuovere)";
      btnStatoLetto.classList.add("stato-letto");
    } else {
      btnStatoLetto.textContent = "+ Segna come letto";
      btnStatoLetto.classList.remove("stato-letto");
    }
  }

  btnStatoLetto.addEventListener("click", () => {
    toggleLibroLetto(libro.id);
    aggiornaTestoBottone();
    aggiornaBadgeLista();
  });

  aggiornaTestoBottone();
}
```

### D. Pagina 4: Lista di Lettura (`lista.html`)

```javascript
function inizializzaListaLettura() {
  const contenitoreLista = document.getElementById("contenitore-lista");
  if (!contenitoreLista) return;

  const barraProgresso = document.getElementById("barra-progresso");
  const testoProgresso = document.getElementById("testo-progresso");
  const btnSvuota = document.getElementById("btn-svuota-lista");

  function disegnaLista() {
    const letti = ottieniLibriLetti();
    // Calcola la percentuale arrotondata (es. 3 / 9 * 100 = 33%)
    const percentuale = Math.round((letti.length / libri.length) * 100);

    testoProgresso.textContent = `Hai letto ${letti.length} libri su ${libri.length} (${percentuale}%)`;
    barraProgresso.style.width = `${percentuale}%`; // Allarga la barra verde CSS

    contenitoreLista.innerHTML = "";

    if (letti.length === 0) {
      contenitoreLista.innerHTML = `
        <div class="box-vuoto">
          <p>Non hai ancora segnato nessun libro come letto.</p>
          <a href="libri.html" class="btn-primario">Vai al catalogo libri</a>
        </div>
      `;
      btnSvuota.style.display = "none";
      return;
    }

    btnSvuota.style.display = "inline-block";

    // Filtra l'array originale così i libri letti compaiono sempre nell'ordine da 1 a 9
    const libriSalvati = libri.filter(libro => letti.includes(libro.id));

    libriSalvati.forEach(libro => {
      const riga = document.createElement("div");
      riga.className = "riga-lista";
      riga.innerHTML = `
        <div class="info-riga">
          <div class="cornice-ovale mini-ovale">
            <img src="${libro.sfondo}" alt="${libro.titolo}">
          </div>
          <div>
            <h3>${libro.titolo}</h3>
            <p>${libro.luogo}</p>
          </div>
        </div>
        <div class="azioni-riga">
          <a href="libro.html?id=${libro.id}" class="btn-primario">Apri scheda</a>
          <button type="button" class="btn-rimuovi" data-id="${libro.id}">Rimuovi</button>
        </div>
      `;

      riga.querySelector(".btn-rimuovi").addEventListener("click", () => {
        toggleLibroLetto(libro.id);
        aggiornaBadgeLista();
        disegnaLista();
      });

      contenitoreLista.appendChild(riga);
    });
  }

  // Svuota completamente salvando un array vuoto []
  btnSvuota.addEventListener("click", () => {
    salvaLibriLetti([]);
    aggiornaBadgeLista();
    disegnaLista();
  });

  disegnaLista();
}
```

### E. Pagina 5: Form Club dei Lettori (`contatti.html`)

```javascript
function inizializzaFormContatti() {
  const form = document.getElementById("form-club");
  if (!form) return;

  const selectLibro = document.getElementById("libro-preferito");
  const areaErrore = document.getElementById("messaggio-errore");
  const areaConferma = document.getElementById("messaggio-conferma");

  // Genera le <option> della tendina leggendole dall'array libri
  libri.forEach(libro => {
    const opzione = document.createElement("option");
    opzione.value = libro.titolo;
    opzione.textContent = libro.titolo;
    selectLibro.appendChild(opzione);
  });

  form.addEventListener("submit", evento => {
    // Blocca il comportamento predefinito del form (ricaricare la pagina)
    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const libroScelto = selectLibro.value;
    const commento = document.getElementById("commento").value.trim();
    const consenso = document.getElementById("consenso").checked;

    areaErrore.style.display = "none";
    areaConferma.style.display = "none";

    // Raccoglie eventuali errori in un array
    const errori = [];
    if (nome.length < 2) {
      errori.push("Inserisci un nome valido (almeno 2 caratteri).");
    }
    if (!email.includes("@") || !email.includes(".")) {
      errori.push("Inserisci un indirizzo email valido.");
    }
    if (!libroScelto) {
      errori.push("Seleziona il tuo libro preferito della saga.");
    }
    if (commento.length < 10) {
      errori.push("Scrivi un commento di almeno 10 caratteri.");
    }
    if (!consenso) {
      errori.push("Devi accettare il regolamento del club dei lettori.");
    }

    // Se c'è almeno un errore, li mostra tutti e interrompe la funzione
    if (errori.length > 0) {
      areaErrore.innerHTML = errori.join("<br>");
      areaErrore.style.display = "block";
      return;
    }

    // Stampa il riepilogo creando nodi DOM e usando .textContent
    // (molto più sicuro di innerHTML sui dati scritti dall'utente, perché evita HTML/script indesiderati)
    areaConferma.innerHTML = "";
    const titoloConferma = document.createElement("h3");
    titoloConferma.textContent = "Messaggio inviato con successo!";

    const pUtente = document.createElement("p");
    pUtente.textContent = `Grazie ${nome} (${email}).`;

    const pLibro = document.createElement("p");
    pLibro.textContent = `Libro preferito selezionato: ${libroScelto}.`;

    const pCommento = document.createElement("p");
    pCommento.textContent = `Il tuo commento: "${commento}"`;

    areaConferma.append(titoloConferma, pUtente, pLibro, pCommento);
    areaConferma.style.display = "block";
    form.reset(); // Ripulisce i campi del form
  });
}

// DOMContentLoaded aspetta che tutta la pagina HTML sia caricata prima di eseguire JS
document.addEventListener("DOMContentLoaded", () => {
  aggiornaBadgeLista();
  inizializzaCatalogo();
  inizializzaPaginaLibro();
  inizializzaListaLettura();
  inizializzaFormContatti();
});
```

---

## 4. Struttura HTML commentata delle 5 pagine

Tutte e 5 le pagine condividono lo stesso schema di base:
- `<meta name="viewport" content="width=device-width, initial-scale=1.0">` → Adatta lo zoom ai telefoni/tablet.
- `<nav id="navbar">` → Barra fissa in alto con i link alle 5 pagine e `<span id="badge-lista">` aggiornato da JS.
- `<main>` → Contenuto specifico della singola pagina.
- `<footer>` → Piè di pagina comune.
- `<script src="dati.js"></script>` prima di `<script src="script.js"></script>` → L'ordine è fondamentale perché `script.js` usa la variabile `libri` definita in `dati.js`.

Particolarità di ogni pagina:
1. **`index.html`**:
   - Usa `<section class="vista-autori">` con 3 blocchi affiancati tramite Flexbox: colonna di sinistra (cammei 1-4), centro (box dei due autori), colonna di destra (cammei 5-9).
   - Ogni cammeo è un link `<a class="cammeo-btn" href="libro.html?id=...">`.
2. **`libri.html`**:
   - Contiene `<input id="campo-ricerca">`, i `<button class="filtro-btn" data-filtro="...">` (l'attributo `data-filtro` viene letto da JS con `bottone.dataset.filtro`) e il `<div id="griglia-catalogo">` vuoto che viene riempito da JS.
3. **`libro.html`**:
   - Ha la seconda barra `.barra-libri` con i 9 link rapidi `id="btn-libro-0"` ... `id="btn-libro-8"`.
   - Contiene `<article id="sezione-libro">` con gli elementi segnaposto (`#libro-titolo`, `#libro-autore`, `#libro-luogo`, `#libro-trama`, `#libro-approfondimento`) riempiti da JS in base a `?id=`.
4. **`lista.html`**:
   - Ha la barra di avanzamento formata da due `div` annidati (`.barra-esterna` fissa al 100% e `#barra-progresso` la cui `width` in `%` cambia con JS) e `<div id="contenitore-lista">` riempito da JS.
5. **`contatti.html`**:
   - Ha `<form id="form-club" novalidate>`: l'attributo `novalidate` disattiva i fumetti standard del browser in modo che sia la nostra funzione JavaScript a validare i campi e mostrare tutti gli errori insieme in `#messaggio-errore`.

---

## 5. `stile.css` — Concetti CSS più importanti da ricordare

1. **`* { box-sizing: border-box; margin: 0; padding: 0; }`**: azzera i margini di default del browser e fa sì che `padding` e `border` non aumentino la larghezza totale dei box.
2. **Velatura con `body::before`**: pseudo-elemento fisso (`position: fixed; inset: 0;`) messo dietro al contenuto (`z-index: 0`, mentre `main` ha `z-index: 1`) per attenuare leggermente le immagini di sfondo e rendere leggibile il testo.
3. **Flexbox e CSS Grid**:
   - **Flexbox** (`display: flex`): usato per `nav`, `.vista-autori`, `.centro-autori`, `.riga-lista` e `.form-club`.
   - **CSS Grid** (`display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));`): usato in `.griglia-catalogo` su `libri.html` per creare colonne automatiche che vanno a capo da sole in base alla larghezza dello schermo.
4. **Cammei ovali (`.cornice-ovale`)**: `border-radius: 50%` crea l'ovale, `overflow: hidden` taglia ciò che esce, `object-fit: cover` e `transform: scale(1.55)` ingrandiscono il centro dell'immagine escludendo i bordi laterali.
5. **CSS Sprite (`.sprite-autore`)**: i due ritratti usano la stessa immagine `autori-griglia.png` allargata (`background-size: 205% 100%`) e spostata a sinistra (`2% 50%`) per Lucinda o a destra (`98% 50%`) per Harry.
6. **Scheda libro trasparente e `.tema-scuro`**:
   - `.scheda-libro` non ha sfondo né bordi (`background: transparent; border: none;`), e usa `text-shadow` color crema per staccare il testo scuro dagli sfondi chiari.
   - Quando è attiva la classe `body.tema-scuro` (su *Orlando*), `body.tema-scuro::before` applica una velatura scura e le scritte diventano `#fffcf5` con ombra nera.
7. **Responsive (`@media (max-width: 768px)`)**: sotto i 768px dispone i cammei in orizzontale e riduce i padding così il sito rimane ordinato anche su schermi piccoli.
