// Elenco dei libri della saga con tutte le informazioni mostrate nelle pagine
const libri = [
  {
    id: 0,
    titoloBreve: "1. Le sette sorelle",
    titolo: "1. Le sette sorelle (La storia di Maia)",
    autore: "Lucinda Riley",
    sezione: "principale",
    luogo: "Ambientazione: Lago di Ginevra e Rio de Janeiro",
    trama: "Maia, la maggiore e più riservata delle sorelle D'Aplièse, parte per il Brasile seguendo le coordinate lasciate dal padre adottivo Pa' Salt dopo la sua improvvisa scomparsa.",
    approfondimento: "A Rio de Janeiro ripercorre la storia della sua bisnonna Izabela Bonifacio negli anni Venti, intrecciando il proprio destino con la progettazione e la costruzione della statua del Cristo Redentore.",
    sfondo: "maia.png"
  },
  {
    id: 1,
    titoloBreve: "2. Ally nella tempesta",
    titolo: "2. Ally nella tempesta",
    autore: "Lucinda Riley",
    sezione: "principale",
    luogo: "Ambientazione: Mare del Nord e Norvegia",
    trama: "Velista esperta e flautista di talento, Ally si prepara a una prestigiosa regata quando la morte di Pa' Salt e una tragedia personale sconvolgono la sua vita.",
    approfondimento: "Gli indizi lasciati dal padre la conducono tra i fiordi della Norvegia, dove scopre il legame musicale della sua famiglia con la celebre prima esecuzione del Peer Gynt di Edvard Grieg.",
    sfondo: "ally.png"
  },
  {
    id: 2,
    titoloBreve: "3. La ragazza nell'ombra",
    titolo: "3. La ragazza nell'ombra (Star)",
    autore: "Lucinda Riley",
    sezione: "principale",
    luogo: "Ambientazione: Londra e Lake District (Inghilterra)",
    trama: "Silenziosa e protettiva verso la sorella CeCe, Star decide per la prima volta di seguire la propria strada partendo da una libreria antiquaria di Londra.",
    approfondimento: "La ricerca delle sue radici la porta nelle campagne inglesi del Lake District, svelando la storia di Flora MacNichol, una giovane donna indipendente dell'epoca edoardiana vicina a Beatrix Potter.",
    sfondo: "star.png"
  },
  {
    id: 3,
    titoloBreve: "4. La ragazza delle perle",
    titolo: "4. La ragazza delle perle (CeCe)",
    autore: "Lucinda Riley",
    sezione: "principale",
    luogo: "Ambientazione: Thailandia e Outback australiano",
    trama: "Rimasta sola a Londra dopo l'allontanamento di Star, CeCe lascia l'accademia d'arte e intraprende un lungo viaggio che la porta fino al cuore rosso dell'Australia.",
    approfondimento: "Tra le spiagge di Broome e le distese dell'Outback scopre la vicenda di Kitty McBride, una giovane scozzese che nel primo Novecento costruì un impero legato al commercio delle perle.",
    sfondo: "cece.png"
  },
  {
    id: 4,
    titoloBreve: "5. La ragazza della luna",
    titolo: "5. La ragazza della luna (Tiggy)",
    autore: "Lucinda Riley",
    sezione: "principale",
    luogo: "Ambientazione: Highlands scozzesi e Granada (Spagna)",
    trama: "Zoologa dal cuore generoso e dotata di una profonda empatia verso gli animali, Tiggy accetta un incarico in una remota tenuta delle Highlands scozzesi.",
    approfondimento: "Lì incontra Chilly, un anziano guaritore che conosce il suo passato e la guida verso le grotte del Sacromonte a Granada, patria della sua antenata Lucía, leggendaria ballerina di flamenco.",
    sfondo: "tiggy.png"
  },
  {
    id: 5,
    titoloBreve: "6. La ragazza del sole",
    titolo: "6. La ragazza del sole (Electra)",
    autore: "Lucinda Riley",
    sezione: "principale",
    luogo: "Ambientazione: New York e Kenya",
    trama: "Top model celebre in tutto il mondo ma segnata da profonde fragilità interiori, Electra sembra avere tutto ma fatica ad accettare la perdita del padre adottivo.",
    approfondimento: "L'incontro inatteso con la nonna biologica Stella le permette di riscoprire la storia della sua famiglia nel Kenya coloniale degli anni Quaranta e di ritrovare finalmente se stessa.",
    sfondo: "electra.png"
  },
  {
    id: 6,
    titoloBreve: "7. La sorella perduta",
    titolo: "7. La sorella perduta (Merope)",
    autore: "Lucinda Riley",
    sezione: "principale",
    luogo: "Ambientazione: Nuova Zelanda, Canada e Irlanda",
    trama: "Prima di riunirsi sullo yacht Titan per commemorare Pa' Salt, le sei sorelle decidono di unire le forze per rintracciare la settima sorella mai adottata.",
    approfondimento: "L'unico indizio è il disegno di un anello a forma di stella con uno smeraldo, che le conduce dall'altra parte del mondo fino alle verdi scogliere d'Irlanda e alle lotte per l'indipendenza irlandese.",
    sfondo: "merope.png"
  },
  {
    id: 7,
    titoloBreve: "8. Atlas. La storia di Pa' Salt",
    titolo: "8. Atlas: La storia di Pa' Salt",
    autore: "Lucinda Riley e Harry Whittaker",
    sezione: "conclusione",
    luogo: "Ambientazione: Parigi, Russia, Grecia e Lago di Ginevra",
    trama: "Il capitolo conclusivo della saga svela finalmente l'identità segreta di Pa' Salt, il misterioso miliardario che ha adottato le sei sorelle da ogni angolo del pianeta.",
    approfondimento: "Dalle rivoluzioni del primo Novecento fino alla nascita di Atlantis, la storia attraversa decenni di segreti, grandi amori e sacrifici che uniscono per sempre il destino delle sette sorelle.",
    sfondo: "atlas.png"
  },
  {
    id: 8,
    titoloBreve: "9. Orlando",
    titolo: "9. Orlando",
    autore: "Harry Whittaker",
    sezione: "conclusione",
    temaScuro: true,
    luogo: "Ambientazione: Norfolk (Inghilterra)",
    trama: "Durante le festività natalizie del 1989 a Wharton Park, Orlando si imbatte in un vecchio diario nascosto che rischia di riportare a galla un segreto di famiglia.",
    approfondimento: "Ambientato durante la Seconda Guerra Mondiale, il romanzo racconta una storia di coraggio e redenzione ambientata nella campagna inglese, firmata da Harry Whittaker.",
    sfondo: "orlando.png"
  }
];
