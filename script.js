/*
 * Fonti W3Schools per i pattern tecnici usati:
 * localStorage: https://www.w3schools.com/jsref/prop_win_localstorage.asp
 * JSON: https://www.w3schools.com/js/js_json_parse.asp
 * Array.filter: https://www.w3schools.com/jsref/jsref_filter.asp
 * DOM EventListener: https://www.w3schools.com/js/js_htmldom_eventlistener.asp
 * DOM createElement/classList: https://www.w3schools.com/jsref/met_document_createelement.asp
 * Form validation: https://www.w3schools.com/js/js_validation.asp
 *
 * I nomi delle funzioni, i dati dei libri e il collegamento fra le pagine
 * sono specifici di questo progetto e non provengono da uno snippet esterno completo.
 */

const CHIAVE_LETTI = "sette_sorelle_libri_letti";

function ottieniLibriLetti() {
  try {
    const testoSalvato = localStorage.getItem(CHIAVE_LETTI);
    if (!testoSalvato) return [];

    const letti = JSON.parse(testoSalvato);
    return Array.isArray(letti) ? letti : [];
  } catch (errore) {
    return [];
  }
}

function salvaLibriLetti(libriLetti) {
  try {
    localStorage.setItem(CHIAVE_LETTI, JSON.stringify(libriLetti));
  } catch (errore) {
    // Il browser può bloccare localStorage quando il sito è aperto da file o in modalità privata.
  }
}

function isLibroLetto(idLibro) {
  return ottieniLibriLetti().includes(idLibro);
}

function toggleLibroLetto(idLibro) {
  const letti = ottieniLibriLetti();
  const indice = letti.indexOf(idLibro);

  if (indice === -1) {
    letti.push(idLibro);
    salvaLibriLetti(letti);
    return true;
  }

  letti.splice(indice, 1);
  salvaLibriLetti(letti);
  return false;
}

function aggiornaBadgeLista() {
  const badge = document.getElementById("badge-lista");
  if (badge) badge.textContent = ottieniLibriLetti().length;
}

function inizializzaCatalogo() {
  const griglia = document.getElementById("griglia-catalogo");
  if (!griglia) return;

  const ricerca = document.getElementById("campo-ricerca");
  const contatore = document.getElementById("contatore-risultati");
  const filtri = document.querySelectorAll(".filtro-btn");
  let filtroAttivo = "tutti";

  function disegnaCatalogo() {
    const testo = ricerca.value.trim().toLowerCase();
    const letti = ottieniLibriLetti();

    const risultati = libri.filter(libro => {
      const corrispondeTesto =
        libro.titolo.toLowerCase().includes(testo) ||
        libro.luogo.toLowerCase().includes(testo) ||
        libro.autore.toLowerCase().includes(testo);

      if (!corrispondeTesto) return false;
      if (filtroAttivo === "principale") return libro.sezione === "principale";
      if (filtroAttivo === "conclusione") return libro.sezione === "conclusione";
      if (filtroAttivo === "letti") return letti.includes(libro.id);
      return true;
    });

    griglia.replaceChildren();

    if (risultati.length === 0) {
      const vuoto = document.createElement("p");
      vuoto.className = "messaggio-vuoto";
      vuoto.textContent = "Nessun libro corrisponde alla ricerca selezionata.";
      griglia.appendChild(vuoto);
      contatore.textContent = "0 libri trovati";
      return;
    }

    contatore.textContent =
      risultati.length === 1 ? "1 libro trovato" : `${risultati.length} libri trovati`;

    risultati.forEach(libro => {
      const letto = letti.includes(libro.id);
      const card = document.createElement("article");
      card.className = "card-catalogo";

      const cornice = document.createElement("div");
      cornice.className = "cornice-ovale cornice-catalogo";
      const immagine = document.createElement("img");
      immagine.src = libro.sfondo;
      immagine.alt = libro.titolo;
      cornice.appendChild(immagine);

      const titolo = document.createElement("h2");
      titolo.textContent = libro.titolo;

      const autore = document.createElement("p");
      autore.className = "autore-etichetta";
      autore.textContent = libro.autore;

      const luogo = document.createElement("p");
      luogo.className = "luogo-etichetta";
      luogo.textContent = libro.luogo;

      const azioni = document.createElement("div");
      azioni.className = "azioni-card";

      const apri = document.createElement("a");
      apri.className = "btn-primario";
      apri.href = `libro.html?id=${libro.id}`;
      apri.textContent = "Apri pagina libro";

      const segnato = document.createElement("button");
      segnato.type = "button";
      segnato.className = letto ? "btn-secondario stato-letto" : "btn-secondario";
      segnato.textContent = letto ? "Letto ✓" : "+ Segna letto";
      segnato.addEventListener("click", () => {
        toggleLibroLetto(libro.id);
        aggiornaBadgeLista();
        disegnaCatalogo();
      });

      azioni.append(apri, segnato);
      card.append(cornice, titolo, autore, luogo, azioni);
      griglia.appendChild(card);
    });
  }

  ricerca.addEventListener("input", disegnaCatalogo);

  filtri.forEach(filtro => {
    filtro.addEventListener("click", () => {
      filtri.forEach(elemento => elemento.classList.remove("attivo"));
      filtro.classList.add("attivo");
      filtroAttivo = filtro.dataset.filtro;
      disegnaCatalogo();
    });
  });

  disegnaCatalogo();
}

function inizializzaPaginaLibro() {
  const sezione = document.getElementById("sezione-libro");
  if (!sezione) return;

  const parametri = new URLSearchParams(window.location.search);
  let indice = Number.parseInt(parametri.get("id"), 10);

  if (Number.isNaN(indice) || indice < 0 || indice >= libri.length) indice = 0;

  const libro = libri[indice];
  document.title = `${libro.titolo} - Le 7 sorelle`;
  document.getElementById("libro-titolo").textContent = libro.titolo;
  document.getElementById("libro-autore").textContent = `Autore: ${libro.autore}`;
  document.getElementById("libro-luogo").textContent = libro.luogo;
  document.getElementById("libro-trama").textContent = libro.trama;
  document.getElementById("libro-approfondimento").textContent = libro.approfondimento;

  document.body.style.backgroundImage = `url("${libro.sfondo}")`;
  document.body.classList.toggle("tema-scuro", Boolean(libro.temaScuro));

  const pulsanteCorrente = document.getElementById(`btn-libro-${indice}`);
  if (pulsanteCorrente) pulsanteCorrente.classList.add("attivo");

  const precedente = document.getElementById("link-precedente");
  const successivo = document.getElementById("link-successivo");

  if (indice > 0) {
    precedente.href = `libro.html?id=${indice - 1}`;
  } else {
    precedente.classList.add("disabilitato");
    precedente.removeAttribute("href");
  }

  if (indice < libri.length - 1) {
    successivo.href = `libro.html?id=${indice + 1}`;
  } else {
    successivo.classList.add("disabilitato");
    successivo.removeAttribute("href");
  }

  const statoLetto = document.getElementById("btn-segna-letto");

  function aggiornaPulsante() {
    if (isLibroLetto(libro.id)) {
      statoLetto.textContent = "Letto ✓ (clicca per rimuovere)";
      statoLetto.classList.add("stato-letto");
    } else {
      statoLetto.textContent = "+ Segna come letto";
      statoLetto.classList.remove("stato-letto");
    }
  }

  statoLetto.addEventListener("click", () => {
    toggleLibroLetto(libro.id);
    aggiornaPulsante();
    aggiornaBadgeLista();
  });

  aggiornaPulsante();
}

function inizializzaListaLettura() {
  const contenitore = document.getElementById("contenitore-lista");
  if (!contenitore) return;

  const barra = document.getElementById("barra-progresso");
  const testo = document.getElementById("testo-progresso");
  const svuota = document.getElementById("btn-svuota-lista");

  function disegnaLista() {
    const letti = ottieniLibriLetti();
    const percentuale = Math.round((letti.length / libri.length) * 100);

    testo.textContent = `Hai letto ${letti.length} libri su ${libri.length} (${percentuale}%)`;
    barra.style.width = `${percentuale}%`;
    contenitore.replaceChildren();

    if (letti.length === 0) {
      const vuoto = document.createElement("div");
      vuoto.className = "box-vuoto";

      const descrizione = document.createElement("p");
      descrizione.textContent = "Non hai ancora segnato nessun libro come letto.";

      const catalogo = document.createElement("a");
      catalogo.className = "btn-primario";
      catalogo.href = "libri.html";
      catalogo.textContent = "Vai al catalogo libri";

      vuoto.append(descrizione, catalogo);
      contenitore.appendChild(vuoto);
      svuota.style.display = "none";
      return;
    }

    svuota.style.display = "inline-block";

    libri
      .filter(libro => letti.includes(libro.id))
      .forEach(libro => {
        const riga = document.createElement("div");
        riga.className = "riga-lista";

        const info = document.createElement("div");
        info.className = "info-riga";

        const cornice = document.createElement("div");
        cornice.className = "cornice-ovale mini-ovale";
        const immagine = document.createElement("img");
        immagine.src = libro.sfondo;
        immagine.alt = libro.titolo;
        cornice.appendChild(immagine);

        const testoLibro = document.createElement("div");
        const titolo = document.createElement("h3");
        titolo.textContent = libro.titolo;
        const luogo = document.createElement("p");
        luogo.textContent = libro.luogo;
        testoLibro.append(titolo, luogo);
        info.append(cornice, testoLibro);

        const azioni = document.createElement("div");
        azioni.className = "azioni-riga";

        const apri = document.createElement("a");
        apri.className = "btn-primario";
        apri.href = `libro.html?id=${libro.id}`;
        apri.textContent = "Apri scheda";

        const rimuovi = document.createElement("button");
        rimuovi.type = "button";
        rimuovi.className = "btn-rimuovi";
        rimuovi.textContent = "Rimuovi";
        rimuovi.addEventListener("click", () => {
          toggleLibroLetto(libro.id);
          aggiornaBadgeLista();
          disegnaLista();
        });

        azioni.append(apri, rimuovi);
        riga.append(info, azioni);
        contenitore.appendChild(riga);
      });
  }

  svuota.addEventListener("click", () => {
    salvaLibriLetti([]);
    aggiornaBadgeLista();
    disegnaLista();
  });

  disegnaLista();
}

function inizializzaFormContatti() {
  const form = document.getElementById("form-club");
  if (!form) return;

  const selectLibro = document.getElementById("libro-preferito");
  const areaErrore = document.getElementById("messaggio-errore");
  const areaConferma = document.getElementById("messaggio-conferma");

  libri.forEach(libro => {
    const opzione = document.createElement("option");
    opzione.value = libro.titolo;
    opzione.textContent = libro.titolo;
    selectLibro.appendChild(opzione);
  });

  form.addEventListener("submit", evento => {
    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const libroScelto = selectLibro.value;
    const commento = document.getElementById("commento").value.trim();
  
    const errori = [];

    if (nome.length < 2) errori.push("Inserisci un nome valido (almeno 2 caratteri).");
    if (!email.includes("@") || !email.includes(".")) {
      errori.push("Inserisci un indirizzo email valido.");
    }
    if (!libroScelto) errori.push("Seleziona il tuo libro preferito della saga.");
    if (commento.length < 10) errori.push("Scrivi un commento di almeno 10 caratteri.");
    

    areaErrore.replaceChildren();
    areaConferma.replaceChildren();
    areaErrore.style.display = "none";
    areaConferma.style.display = "none";

    if (errori.length > 0) {
      errori.forEach((errore, indice) => {
        areaErrore.appendChild(document.createTextNode(errore));
        if (indice < errori.length - 1) areaErrore.appendChild(document.createElement("br"));
      });
      areaErrore.style.display = "block";
      return;
    }

    const titolo = document.createElement("h3");
    titolo.textContent = "Messaggio inviato con successo!";

    const utente = document.createElement("p");
    utente.textContent = `Grazie ${nome} (${email}).`;

    const libro = document.createElement("p");
    libro.textContent = `Libro preferito selezionato: ${libroScelto}.`;

    const testoCommento = document.createElement("p");
    testoCommento.textContent = `Il tuo commento: "${commento}"`;

    areaConferma.append(titolo, utente, libro, testoCommento);
    areaConferma.style.display = "block";
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  aggiornaBadgeLista();
  inizializzaCatalogo();
  inizializzaPaginaLibro();
  inizializzaListaLettura();
  inizializzaFormContatti();
});
