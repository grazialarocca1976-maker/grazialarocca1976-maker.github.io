/*
 * JavaScript del progetto Le 7 sorelle.
 * I nove libri originali sono definiti in dati.js.
 * Le proposte approvate vengono lette da Google Sheets tramite Google Apps Script.
 * La lista personale resta salvata nel browser con localStorage.
 */

const CHIAVE_LETTI = "sette_sorelle_libri_letti";
const CHIAVE_CACHE_COMMUNITY = "sette_sorelle_libri_community_cache";

// Dopo aver pubblicato Google Apps Script, incolla qui l'URL che termina con /exec.
// Lasciare la stringa vuota permette comunque di provare il sito con i 9 libri originali.
const URL_GOOGLE_APPS_SCRIPT = "https://script.google.com/macros/s/AKfycbxjBMkW65M_9DgHHMXUMk1XBUoIIyA5xRjf6SlXsQnl77AJVbsSZ4WiVMnHAEEwWkcj/exec";


let catalogoCompleto = libri.slice();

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
    console.warn("Non è stato possibile salvare la lista di lettura.", errore);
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

function convertiPropostaInLibro(proposta) {
  const id = String(proposta.id || "").trim();
  if (!id) return null;
  const titolo = String(proposta.titolo || "").trim();
  const autore = String(proposta.autore || "").trim();
  if (!titolo || !autore) return null;

  const dettagli = [];
  if (proposta.genere) dettagli.push(`Genere: ${proposta.genere}`);
  if (proposta.ambientazione) dettagli.push(`Ambientazione: ${proposta.ambientazione}`);

  return {
    id: `community-${id}`,
    titolo,
    titoloBreve: titolo,
    autore,
    sezione: "community",
    luogo: dettagli.join(" · ") || "Libro proposto dalla comunità dei lettori",
    trama: String(proposta.descrizione || "").trim(),
    approfondimento: "Questo titolo è stato proposto da un visitatore e approvato per la pubblicazione nel catalogo.",
    sfondo: "copertina-generica.svg",
    isCommunity: true
  };
}

function leggiCacheCommunity() {
  try {
    const dati = JSON.parse(localStorage.getItem(CHIAVE_CACHE_COMMUNITY) || "[]");
    return Array.isArray(dati) ? dati : [];
  } catch (errore) {
    return [];
  }
}

function caricaLibriCommunity() {
  return new Promise(risolvi => {
    const usaCache = () => {
      catalogoCompleto = libri.concat(leggiCacheCommunity().map(convertiPropostaInLibro).filter(Boolean));
      risolvi();
    };

    if (!URL_GOOGLE_APPS_SCRIPT) {
      usaCache();
      return;
    }

    const nomeCallback = `riceviLibriCommunity_${Date.now()}`;
    let concluso = false;
    const script = document.createElement("script");
    const timeout = window.setTimeout(() => termina(false), 7000);

    function termina(ricevuti) {
      if (concluso) return;
      concluso = true;
      window.clearTimeout(timeout);
      delete window[nomeCallback];
      script.remove();
      if (ricevuti && Array.isArray(ricevuti)) {
        try {
          localStorage.setItem(CHIAVE_CACHE_COMMUNITY, JSON.stringify(ricevuti));
        } catch (errore) {
          console.warn("Cache dei libri online non disponibile.", errore);
        }
        catalogoCompleto = libri.concat(ricevuti.map(convertiPropostaInLibro).filter(Boolean));
      } else {
        usaCache();
        return;
      }
      risolvi();
    }

    window[nomeCallback] = risposta => {
      if (risposta && risposta.ok && Array.isArray(risposta.libri)) termina(risposta.libri);
      else termina(false);
    };

    script.onerror = () => termina(false);
    script.src = `${URL_GOOGLE_APPS_SCRIPT}?action=list&callback=${nomeCallback}&_=${Date.now()}`;
    document.head.appendChild(script);
  });
}

function creaElemento(tag, classe, testo) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (testo !== undefined) elemento.textContent = testo;
  return elemento;
}

function disegnaSchedaCatalogo(libro, letti, griglia, disegnaCatalogo) {
  const letto = letti.includes(libro.id);
  const card = creaElemento("article", "card-catalogo");
  const cornice = creaElemento("div", "cornice-ovale cornice-catalogo");
  const immagine = document.createElement("img");
  immagine.src = libro.sfondo || "copertina-generica.svg";
  immagine.alt = `Copertina di ${libro.titolo}`;
  cornice.appendChild(immagine);

  const titolo = creaElemento("h2", "", libro.titolo);
  const autore = creaElemento("p", "autore-etichetta", libro.autore);
  const luogo = creaElemento("p", "luogo-etichetta", libro.luogo);
  const azioni = creaElemento("div", "azioni-card");

  if (libro.isCommunity) {
    const etichetta = creaElemento("span", "etichetta-community", "Proposto dai lettori");
    card.append(cornice, etichetta, titolo, autore, luogo);
  } else {
    card.append(cornice, titolo, autore, luogo);
  }

  const apri = creaElemento("a", "btn-primario", "Apri pagina libro");
  apri.href = libro.isCommunity
    ? `libro.html?community=${encodeURIComponent(String(libro.id).replace("community-", ""))}`
    : `libro.html?id=${libro.id}`;

  const segnato = creaElemento("button", letto ? "btn-secondario stato-letto" : "btn-secondario", letto ? "Letto ✓" : "+ Segna letto");
  segnato.type = "button";
  segnato.addEventListener("click", () => {
    toggleLibroLetto(libro.id);
    aggiornaBadgeLista();
    disegnaCatalogo();
  });

  azioni.append(apri, segnato);
  card.appendChild(azioni);
  griglia.appendChild(card);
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
    const risultati = catalogoCompleto.filter(libro => {
      const contenuto = `${libro.titolo} ${libro.luogo} ${libro.autore}`.toLowerCase();
      if (!contenuto.includes(testo)) return false;
      if (filtroAttivo === "principale") return libro.sezione === "principale";
      if (filtroAttivo === "conclusione") return libro.sezione === "conclusione";
      if (filtroAttivo === "letti") return letti.includes(libro.id);
      if (filtroAttivo === "community") return libro.isCommunity === true;
      return true;
    });

    griglia.replaceChildren();
    contatore.textContent = risultati.length === 1 ? "1 libro trovato" : `${risultati.length} libri trovati`;

    if (risultati.length === 0) {
      griglia.appendChild(creaElemento("p", "messaggio-vuoto", "Nessun libro corrisponde alla ricerca selezionata."));
      return;
    }
    risultati.forEach(libro => disegnaSchedaCatalogo(libro, letti, griglia, disegnaCatalogo));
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
  let libro = null;
  const idCommunity = parametri.get("community");

  if (idCommunity) {
    libro = catalogoCompleto.find(elemento => elemento.isCommunity && elemento.id === `community-${idCommunity}`);
  } else {
    const indice = Number.parseInt(parametri.get("id"), 10);
    if (!Number.isNaN(indice) && indice >= 0) libro = libri.find(elemento => elemento.id === indice);
  }

  if (!libro) {
    sezione.replaceChildren(creaElemento("h1", "", "Libro non disponibile"), creaElemento("p", "", "La scheda richiesta non è presente nel catalogo approvato."));
    return;
  }

  document.title = `${libro.titolo} - Le 7 sorelle`;
  document.getElementById("libro-titolo").textContent = libro.titolo;
  document.getElementById("libro-autore").textContent = `Autore: ${libro.autore}`;
  document.getElementById("libro-luogo").textContent = libro.luogo;
  document.getElementById("libro-trama").textContent = libro.trama;
  document.getElementById("libro-approfondimento").textContent = libro.approfondimento;
  document.body.style.backgroundImage = `url("${libro.sfondo || "copertina-generica.svg"}")`;
  document.body.classList.toggle("tema-scuro", Boolean(libro.temaScuro));

  const pulsanteCorrente = document.getElementById(`btn-libro-${libro.id}`);
  if (pulsanteCorrente) pulsanteCorrente.classList.add("attivo");

  const precedente = document.getElementById("link-precedente");
  const successivo = document.getElementById("link-successivo");
  if (libro.isCommunity) {
    precedente.hidden = true;
    successivo.hidden = true;
    const barra = document.querySelector(".barra-libri");
    if (barra) barra.hidden = true;
  } else {
    const indice = libro.id;
    if (indice > 0) precedente.href = `libro.html?id=${indice - 1}`;
    else { precedente.classList.add("disabilitato"); precedente.removeAttribute("href"); }
    if (indice < libri.length - 1) successivo.href = `libro.html?id=${indice + 1}`;
    else { successivo.classList.add("disabilitato"); successivo.removeAttribute("href"); }
  }

  const statoLetto = document.getElementById("btn-segna-letto");
  function aggiornaPulsante() {
    const letto = isLibroLetto(libro.id);
    statoLetto.textContent = letto ? "Letto ✓ (clicca per rimuovere)" : "+ Segna come letto";
    statoLetto.classList.toggle("stato-letto", letto);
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
    const libriLettiPresenti = catalogoCompleto.filter(libro => letti.includes(libro.id));
    const percentuale = catalogoCompleto.length ? Math.round((libriLettiPresenti.length / catalogoCompleto.length) * 100) : 0;
    testo.textContent = `Hai letto ${libriLettiPresenti.length} libri su ${catalogoCompleto.length} (${percentuale}%)`;
    barra.style.width = `${percentuale}%`;
    contenitore.replaceChildren();

    if (libriLettiPresenti.length === 0) {
      const vuoto = creaElemento("div", "box-vuoto");
      vuoto.append(creaElemento("p", "", "Non hai ancora segnato nessun libro come letto."));
      const catalogo = creaElemento("a", "btn-primario", "Vai al catalogo libri");
      catalogo.href = "libri.html";
      vuoto.appendChild(catalogo);
      contenitore.appendChild(vuoto);
      svuota.style.display = "none";
      return;
    }

    svuota.style.display = "inline-block";
    libriLettiPresenti.forEach(libro => {
      const riga = creaElemento("div", "riga-lista");
      const info = creaElemento("div", "info-riga");
      const cornice = creaElemento("div", "cornice-ovale mini-ovale");
      const immagine = document.createElement("img");
      immagine.src = libro.sfondo || "copertina-generica.svg";
      immagine.alt = `Copertina di ${libro.titolo}`;
      cornice.appendChild(immagine);
      const testoLibro = document.createElement("div");
      testoLibro.append(creaElemento("h3", "", libro.titolo), creaElemento("p", "", libro.luogo));
      info.append(cornice, testoLibro);
      const azioni = creaElemento("div", "azioni-riga");
      const apri = creaElemento("a", "btn-primario", "Apri scheda");
      apri.href = libro.isCommunity
        ? `libro.html?community=${encodeURIComponent(String(libro.id).replace("community-", ""))}`
        : `libro.html?id=${libro.id}`;
      const rimuovi = creaElemento("button", "btn-rimuovi", "Rimuovi");
      rimuovi.type = "button";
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
  const stato = document.getElementById("stato-collegamento-club");
  const richiesta = document.getElementById("request-id-club");
  let invioInCorso = false;

  catalogoCompleto.forEach(libro => {
    const opzione = document.createElement("option");
    opzione.value = libro.titolo;
    opzione.textContent = libro.titolo;
    selectLibro.appendChild(opzione);
  });

  if (URL_GOOGLE_APPS_SCRIPT) {
    form.action = URL_GOOGLE_APPS_SCRIPT;
    stato.textContent = "Invio email configurato.";
    stato.classList.add("stato-online");
  } else {
    stato.textContent = "Il servizio di invio email non è ancora configurato.";
  }

  let timerInvio = null;
  window.addEventListener("message", evento => {
    if (
      evento.origin !== "https://script.google.com" &&
      !evento.origin.endsWith(".googleusercontent.com")
    ) return;
    const dati = evento.data;
    if (!dati || dati.tipo !== "risposta-club-sette-sorelle" || dati.requestId !== richiesta.value) return;

    invioInCorso = false;
    if (timerInvio) window.clearTimeout(timerInvio);
    const pulsante = form.querySelector('button[type="submit"]');
    pulsante.disabled = false;
    pulsante.textContent = "Invia commento";
    if (dati.ok) {
      areaConferma.textContent = "Commento inviato correttamente. Grazie per aver partecipato al Club dei Lettori.";
      areaConferma.style.display = "block";
      areaErrore.style.display = "none";
      form.reset();
    } else {
      areaErrore.textContent = dati.messaggio || "Non è stato possibile inviare il commento. Riprova più tardi.";
      areaErrore.style.display = "block";
    }
  });

  form.addEventListener("submit", evento => {
    areaConferma.style.display = "none";
    if (!URL_GOOGLE_APPS_SCRIPT) {
      evento.preventDefault();
      areaErrore.textContent = "Il servizio di invio email non è ancora configurato.";
      areaErrore.style.display = "block";
      return;
    }
    if (invioInCorso) {
      evento.preventDefault();
      return;
    }

    evento.preventDefault();
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const libroScelto = selectLibro.value;
    const commento = document.getElementById("commento").value.trim();
    const consenso = document.getElementById("consenso").checked;
    const errori = [];
    if (nome.length < 2) errori.push("Inserisci un nome valido (almeno 2 caratteri).");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errori.push("Inserisci un indirizzo email valido.");
    if (!libroScelto) errori.push("Seleziona il tuo libro preferito della saga.");
    if (commento.length < 10) errori.push("Scrivi un commento di almeno 10 caratteri.");
    if (!consenso) errori.push("Devi accettare il regolamento del club dei lettori.");
    areaErrore.textContent = errori.join(" ");
    areaErrore.style.display = errori.length ? "block" : "none";
    if (errori.length) return;

    richiesta.value = (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID()
      : `richiesta-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    invioInCorso = true;
    const pulsante = form.querySelector('button[type="submit"]');
    pulsante.disabled = true;
    pulsante.textContent = "Invio in corso…";
    form.submit();
    timerInvio = window.setTimeout(() => {
      if (!invioInCorso) return;
      invioInCorso = false;
      pulsante.disabled = false;
      pulsante.textContent = "Invia commento";
      areaErrore.textContent = "Non abbiamo ricevuto conferma dal servizio. Controlla la connessione e riprova.";
      areaErrore.style.display = "block";
    }, 20000);
  });
}

function inizializzaFormProposta() {
  const form = document.getElementById("form-proposta");
  if (!form) return;
  const errore = document.getElementById("errore-proposta");
  const conferma = document.getElementById("conferma-proposta");
  const stato = document.getElementById("stato-collegamento");
  const iframe = document.getElementById("risposta-google");
  const richiesta = document.getElementById("request-id");
  let invioInCorso = false;

  if (URL_GOOGLE_APPS_SCRIPT) {
    form.action = URL_GOOGLE_APPS_SCRIPT;
    stato.textContent = "Collegamento online configurato. Le proposte saranno controllate prima della pubblicazione.";
    stato.classList.add("stato-online");
  } else {
    stato.textContent = "Il collegamento a Google Sheets deve ancora essere configurato. Il modulo è pronto, ma non invia ancora dati.";
  }

  let timerInvio = null;

  window.addEventListener("message", evento => {
    // Accetta la risposta soltanto dall'iframe usato per l'invio del modulo.
    if (
      evento.origin !== "https://script.google.com" &&
      !evento.origin.endsWith(".googleusercontent.com")
    ) return;
    const dati = evento.data;
    if (!dati || dati.tipo !== "risposta-proposta-sette-sorelle" || dati.requestId !== richiesta.value) return;
    invioInCorso = false;
    if (timerInvio) window.clearTimeout(timerInvio);
    const pulsante = form.querySelector('button[type="submit"]');
    pulsante.disabled = false;
    pulsante.textContent = "Invia proposta";
    if (dati.ok) {
      conferma.textContent = "Proposta ricevuta! È stata salvata e rimarrà in attesa di approvazione. Sarà visibile nel catalogo soltanto dopo il controllo.";
      conferma.style.display = "block";
      errore.style.display = "none";
      form.reset();
    } else {
      errore.textContent = dati.messaggio || "Non è stato possibile inviare la proposta. Riprova più tardi.";
      errore.style.display = "block";
    }
  });

  form.addEventListener("submit", evento => {
    errore.style.display = "none";
    conferma.style.display = "none";
    if (!URL_GOOGLE_APPS_SCRIPT) {
      evento.preventDefault();
      errore.textContent = "Prima di inviare le proposte, il proprietario del sito deve collegare il foglio Google seguendo le istruzioni nel file ISTRUZIONI_GOOGLE_SHEETS.md.";
      errore.style.display = "block";
      return;
    }
    if (invioInCorso) {
      evento.preventDefault();
      return;
    }
    const titolo = document.getElementById("titolo-proposta").value.trim();
    const autore = document.getElementById("autore-proposta").value.trim();
    const descrizione = document.getElementById("descrizione-proposta").value.trim();
    if (titolo.length < 2 || autore.length < 2 || descrizione.length < 10) {
      evento.preventDefault();
      errore.textContent = "Controlla i campi: titolo e autore devono contenere almeno 2 caratteri e la descrizione almeno 10.";
      errore.style.display = "block";
      return;
    }
    richiesta.value = (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID()
      : `richiesta-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    invioInCorso = true;
    const pulsante = form.querySelector('button[type="submit"]');
    pulsante.disabled = true;
    pulsante.textContent = "Invio in corso…";
    // Il form viene inviato a un iframe nascosto: in questo modo Apps Script può
    // rispondere senza richiedere una chiamata fetch soggetta ai blocchi CORS.
    timerInvio = window.setTimeout(() => {
      if (!invioInCorso) return;
      invioInCorso = false;
      pulsante.disabled = false;
      pulsante.textContent = "Invia proposta";
      errore.textContent = "Non abbiamo ricevuto conferma dal servizio. Controlla la connessione e riprova.";
      errore.style.display = "block";
    }, 20000);
  });
}

function inizializzaMenu() {
  const pulsante = document.getElementById("menu-toggle");
  const collegamenti = document.getElementById("nav-links");
  if (!pulsante || !collegamenti) return;
  pulsante.addEventListener("click", () => {
    const aperto = pulsante.getAttribute("aria-expanded") === "true";
    pulsante.setAttribute("aria-expanded", String(!aperto));
    pulsante.setAttribute("aria-label", aperto ? "Apri il menu" : "Chiudi il menu");
    collegamenti.classList.toggle("menu-aperto", !aperto);
  });
}

function aggiornaDataFooter() {
  const oggi = new Date();
  const elemento = document.getElementById("data-oggi");
  const anno = document.getElementById("anno-copyright");
  if (elemento) {
    elemento.dateTime = oggi.toISOString().slice(0, 10);
    elemento.textContent = oggi.toLocaleDateString("it-IT", { day: "2-digit", month: "long", year: "numeric" });
  }
  if (anno) anno.textContent = oggi.getFullYear();
}

document.addEventListener("DOMContentLoaded", async () => {
  inizializzaMenu();
  aggiornaDataFooter();
  await caricaLibriCommunity();
  aggiornaBadgeLista();
  inizializzaCatalogo();
  inizializzaPaginaLibro();
  inizializzaListaLettura();
  inizializzaFormContatti();
  inizializzaFormProposta();
});
