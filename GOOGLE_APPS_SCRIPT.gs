/**
 * Google Apps Script per il catalogo collaborativo "Le 7 sorelle".
 * Il progetto Apps Script deve essere creato DENTRO il foglio Google
 * (Estensioni > Apps Script), così getActiveSpreadsheet() individua il foglio.
 *
 * Moderazione: nel foglio, cambia la colonna STATO da IN_ATTESA ad APPROVATO.
 * Solo le righe APPROVATO vengono restituite al sito pubblico.
 */

const NOME_FOGLIO = "Proposte";
const CHIAVE_EMAIL_DESTINATARIO = "EMAIL_DESTINATARIO";
const INTESTAZIONI = ["ID", "Data inserimento", "Titolo", "Autore", "Genere", "Ambientazione", "Descrizione", "Stato"];

function ottieniEmailDestinatario_() {
  const email = PropertiesService.getScriptProperties().getProperty(CHIAVE_EMAIL_DESTINATARIO);
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    throw new Error("Configura la proprietà script EMAIL_DESTINATARIO prima di attivare l'invio email.");
  }
  return email.trim();
}

function ottieniFoglio_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) throw new Error("Nessun foglio Google collegato allo script.");
  let foglio = spreadsheet.getSheetByName(NOME_FOGLIO);
  if (!foglio) foglio = spreadsheet.insertSheet(NOME_FOGLIO);
  if (foglio.getLastRow() === 0) {
    foglio.getRange(1, 1, 1, INTESTAZIONI.length).setValues([INTESTAZIONI]);
    foglio.setFrozenRows(1);
    foglio.getRange(1, 1, 1, INTESTAZIONI.length).setFontWeight("bold").setBackground("#2c221e").setFontColor("#fffcf5");
    foglio.autoResizeColumns(1, INTESTAZIONI.length);
  }
  return foglio;
}

function setupFoglio() {
  const foglio = ottieniFoglio_();
  foglio.getRange(1, 1, 1, INTESTAZIONI.length).setValues([INTESTAZIONI]);
  foglio.setFrozenRows(1);
  foglio.getRange(1, 1, 1, INTESTAZIONI.length).setFontWeight("bold").setBackground("#2c221e").setFontColor("#fffcf5");
  foglio.getRange("B:B").setNumberFormat("dd/MM/yyyy HH:mm");
  foglio.setColumnWidths(1, INTESTAZIONI.length, 150);
  foglio.setColumnWidth(3, 220);
  foglio.setColumnWidth(7, 360);
  foglio.setColumnWidth(8, 130);
  const convalidaStato = SpreadsheetApp.newDataValidation()
    .requireValueInList(["IN_ATTESA", "APPROVATO", "RIFIUTATO"], true)
    .setAllowInvalid(false)
    .build();
  if (foglio.getMaxRows() > 1) {
    foglio.getRange(2, 8, foglio.getMaxRows() - 1, 1).setDataValidation(convalidaStato);
  }
  if (!foglio.getFilter()) foglio.getRange(1, 1, Math.max(foglio.getMaxRows(), 2), INTESTAZIONI.length).createFilter();
  return "Foglio pronto. Le nuove proposte saranno inserite con stato IN_ATTESA.";
}

function autorizzaInvioEmail() {
  ottieniEmailDestinatario_();
  const quota = MailApp.getRemainingDailyQuota();
  return "Invio email autorizzato. Invii disponibili oggi: " + quota;
}

function doGet(e) {
  const callback = String((e && e.parameter && e.parameter.callback) || "");
  if (!/^[A-Za-z_$][A-Za-z0-9_$]{0,80}$/.test(callback)) {
    return ContentService.createTextOutput("callback({ok:false,libri:[]});")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }

  try {
    const foglio = ottieniFoglio_();
    const ultimaRiga = foglio.getLastRow();
    const libriApprovati = [];
    if (ultimaRiga >= 2) {
      const righe = foglio.getRange(2, 1, ultimaRiga - 1, INTESTAZIONI.length).getValues();
      righe.forEach(riga => {
        if (String(riga[7]).trim().toUpperCase() !== "APPROVATO") return;
        libriApprovati.push({
          id: String(riga[0]),
          titolo: testoDaFoglio_(riga[2]),
          autore: testoDaFoglio_(riga[3]),
          genere: testoDaFoglio_(riga[4]),
          ambientazione: testoDaFoglio_(riga[5]),
          descrizione: testoDaFoglio_(riga[6])
        });
      });
    }
    // JSONP: i caratteri speciali vengono codificati per evitare che un testo
    // inserito nel foglio possa interrompere il tag <script> del sito.
    const risposta = JSON.stringify({ ok: true, libri: libriApprovati })
      .replace(/</g, "\\u003c")
      .replace(/>/g, "\\u003e")
      .replace(/\u2028/g, "\\u2028")
      .replace(/\u2029/g, "\\u2029");
    return ContentService.createTextOutput(callback + "(" + risposta + ");")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  } catch (errore) {
    const risposta = JSON.stringify({ ok: false, libri: [], messaggio: "Servizio temporaneamente non disponibile." });
    return ContentService.createTextOutput(callback + "(" + risposta + ");")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
}

function doPost(e) {
  const parametri = (e && e.parameter) ? e.parameter : {};
  const requestId = String(parametri.requestId || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 100);
  if (String(parametri.action || "") === "club_comment") {
    return gestisciCommentoClub_(parametri, requestId);
  }
  let ok = false;
  let messaggio = "";

  try {
    if (String(parametri.action || "") !== "submit") throw new Error("Richiesta non riconosciuta.");
    if (String(parametri.website || "").trim() !== "") throw new Error("Proposta non valida.");
    if (String(parametri.accettazioneRegolamento || "") !== "si") throw new Error("Per inviare la proposta devi accettare il Regolamento.");

    const titolo = pulisciTesto_(parametri.titolo, 120);
    const autore = pulisciTesto_(parametri.autore, 100);
    const genere = pulisciTesto_(parametri.genere, 60);
    const ambientazione = pulisciTesto_(parametri.ambientazione, 100);
    const descrizione = pulisciTesto_(parametri.descrizione, 1000);

    if (titolo.length < 2 || autore.length < 2 || descrizione.length < 10) {
      throw new Error("Controlla titolo, autore e descrizione: alcuni campi sono troppo brevi.");
    }

    const blocco = LockService.getScriptLock();
    blocco.waitLock(10000);
    try {
      const foglio = ottieniFoglio_();
      const ultimaRiga = foglio.getLastRow();
      if (ultimaRiga >= 2) {
        const righe = foglio.getRange(2, 3, ultimaRiga - 1, 6).getValues();
        const titoloNormalizzato = normalizza_(titolo);
        const autoreNormalizzato = normalizza_(autore);
        const duplicato = righe.some(riga => {
          const statoEsistente = String(riga[5] || "").trim().toUpperCase();
          if (statoEsistente === "RIFIUTATO") return false;
          return normalizza_(String(riga[0])) === titoloNormalizzato &&
            normalizza_(String(riga[1])) === autoreNormalizzato;
        });
        if (duplicato) throw new Error("Questo titolo risulta già proposto. Grazie per aver controllato il catalogo.");
      }

      // Le colonne dei testi vengono formattate come testo semplice prima
      // della scrittura, così input che iniziano con =, +, - o @ non diventano formule.
      const nuovaRiga = foglio.getLastRow() + 1;
      foglio.getRange(nuovaRiga, 3, 1, 5).setNumberFormat("@");
      foglio.getRange(nuovaRiga, 1, 1, INTESTAZIONI.length).setValues([[
        Utilities.getUuid(), new Date(),
        proteggiTestoFoglio_(titolo), proteggiTestoFoglio_(autore),
        proteggiTestoFoglio_(genere), proteggiTestoFoglio_(ambientazione),
        proteggiTestoFoglio_(descrizione), "IN_ATTESA"
      ]]);
      ok = true;
      messaggio = "Proposta salvata e in attesa di approvazione.";
    } finally {
      blocco.releaseLock();
    }

    // La proposta resta salvata anche se il servizio email non è disponibile.
    try {
      MailApp.sendEmail({
        to: ottieniEmailDestinatario_(),
        subject: "Nuova proposta per il catalogo",
        body: [
          "È arrivata una nuova proposta, salvata nel foglio con stato IN_ATTESA.",
          "",
          "Titolo: " + titolo,
          "Autore: " + autore,
          "Genere: " + (genere || "non specificato"),
          "Ambientazione: " + (ambientazione || "non specificata"),
          "Descrizione: " + descrizione
        ].join("\n")
      });
    } catch (erroreEmail) {
      Logger.log("La proposta è stata salvata, ma l'email di notifica non è stata inviata.");
    }
  } catch (errore) {
    ok = false;
    messaggio = errore && errore.message ? errore.message : "Errore durante il salvataggio.";
  }

  return rispostaPost_("risposta-proposta-sette-sorelle", requestId, ok, messaggio);
}

function gestisciCommentoClub_(parametri, requestId) {
  let ok = false;
  let messaggio = "";
  try {
    if (String(parametri.website || "").trim() !== "") throw new Error("Commento non valido.");
    if (String(parametri.accettazioneRegolamento || "") !== "si") throw new Error("Per inviare il commento devi accettare il Regolamento.");

    const nome = pulisciTesto_(parametri.nome, 80);
    const email = String(parametri.email || "").replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, 254);
    const libro = pulisciTesto_(parametri.libroPreferito, 120);
    const commento = pulisciTesto_(parametri.commento, 2000);
    if (nome.length < 2) throw new Error("Inserisci un nome valido (almeno 2 caratteri).");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Inserisci un indirizzo email valido.");
    if (!libro) throw new Error("Seleziona il tuo libro preferito della saga.");
    if (commento.length < 10) throw new Error("Scrivi un commento di almeno 10 caratteri.");

    MailApp.sendEmail({
      to: ottieniEmailDestinatario_(),
      replyTo: email,
      subject: "Nuovo commento - Club dei Lettori",
      body: [
        "È arrivato un nuovo commento dal Club dei Lettori.",
        "",
        "Nome: " + nome,
        "Email del lettore: " + email,
        "Libro preferito: " + libro,
        "",
        "Commento:",
        commento
      ].join("\n")
    });
    ok = true;
    messaggio = "Commento inviato correttamente. Grazie per aver partecipato al Club dei Lettori.";
  } catch (errore) {
    messaggio = errore && errore.message ? errore.message : "Errore durante l'invio del commento.";
  }
  return rispostaPost_("risposta-club-sette-sorelle", requestId, ok, messaggio);
}

function rispostaPost_(tipo, requestId, ok, messaggio) {
  const risposta = { tipo: tipo, requestId: requestId, ok: ok, messaggio: messaggio };
  const json = JSON.stringify(risposta).replace(/</g, "\\u003c");
  return HtmlService.createHtmlOutput(
    "<!doctype html><html><head><meta charset='utf-8'></head><body><script>window.top.postMessage(" + json + ", '*');</script></body></html>"
  ).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function pulisciTesto_(valore, massimo) {
  return String(valore || "").replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, massimo);
}

function proteggiTestoFoglio_(testo) {
  // Il prefisso apostrofo impedisce che un input pubblico venga interpretato
  // da Google Sheets come formula. In lettura viene rimosso dal sito.
  return /^[=+\-@]/.test(testo) ? "'" + testo : testo;
}

function testoDaFoglio_(valore) {
  const testo = String(valore || "");
  return /^'[=+\-@]/.test(testo) ? testo.slice(1) : testo;
}

function normalizza_(testo) {
  return String(testo || "").trim().toLocaleLowerCase().replace(/\s+/g, " ");
}
