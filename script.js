// STATO GLOBALE DEL GIOCO
let map;
let secondiAttuali = 0;
let minutiAttuali = 30;
let oraAttuale = 8; 
let giorniSettimana = ["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato", "Domenica"];
let giornoIndice = 0; // Inizia da Lunedì

let stagioneAttuale = "Inverno"; 
let meteoAttuale = "Soleggiato"; // Può essere: Soleggiato, Piovoso, Nevoso, Nebbioso
let budgetGTT = 50000;
let passeggeriTotali = 0; // Contatore PAX globali

// Array per gli eventi speciali attivi a Torino
let eventoAttivo = { nome: "Nessuno", zona: "Nessuna", lineeCoinvolte: [] };

// La tua flotta acquistata inizialmente
let flottaAcquistata = [
    { id: 1, modello: "Irisbus Citelis 18m (Ser. 790 - 797)", tipo: "Gasolio", lunghezza: "18m Snodato", stato: "In Deposito", deposito: "Rimessa Tortona (Tram e Bus)" },
    { id: 2, modello: "Irisbus Citelis 18m (Ser. 800 - 874)", tipo: "Gasolio", lunghezza: "18m Snodato", stato: "In Deposito", deposito: "Rimessa Gerbido (Bus Snodati)" },
    { id: 3, modello: "Irisbus Citelis 18m GNC (Ser. 1310 - 1313)", tipo: "Gas naturale compresso", lunghezza: "18m Snodato", stato: "In Deposito", deposito: "Rimessa Gerbido (Bus Snodati)" },
    { id: 4, modello: "Irisbus Citelis 12m (Ser. 3000 - 3099)", tipo: "Gasolio", lunghezza: "12m", stato: "In Deposito", deposito: "Rimessa Nizza (Bus)" }
];

const depositiGTT = [
    { nome: "Stabilimento Tortona/Manin (Tram e Bus)", coordinate: [45.0783, 7.7042], postiMax: 120, tipo: "Misto" },
    { nome: "Stabilimento Gerbido (Bus)", coordinate: [45.0285, 7.6184], postiMax: 200, tipo: "Bus" },
    { nome: "Stabilimento San Paolo (Tram e Bus)", coordinate: [45.0611, 7.6425], postiMax: 150, tipo: "Misto" },
    { nome: "Stabilimento Nizza (Tram e Bus)", coordinate: [45.0392, 7.6622], postiMax: 110, tipo: "Misto" },
    { nome: "Stabilimento Venaria (Tram e Bus)", coordinate: [45.1124, 7.6438], postiMax: 180, tipo: "Misto" }
];

const lineeGTT = [
    // METROPOLITANA
    { numero: "M1", tipo: "Metro", categoria: "linea-metro", stato: "Regolare", percorso: "Fermi - Bengasi" },

    // TRAM
    { numero: "3", tipo: "Tram", categoria: "linea-tram", stato: "Regolare", percorso: "Piazza Hermada - Piazzale Vallette" },
    { numero: "4", tipo: "Tram", categoria: "linea-tram", stato: "Regolare", percorso: "Strada del Drosso - Via delle Querce" },
    { numero: "9", tipo: "Tram", categoria: "linea-tram", stato: "Regolare", percorso: "Piazza Stampalia - Corso Massimo D'Azeglio" },
    { numero: "10", tipo: "Tram", categoria: "linea-tram", stato: "Regolare", percorso: "Piazza Statuto - Corso Settembrini / Piazzale Caio Mario" },
    { numero: "13", tipo: "Tram", categoria: "linea-tram", stato: "Regolare", percorso: "Piazza Campanella - Piazza Gran Madre" },
    { numero: "15", tipo: "Tram", categoria: "linea-tram", stato: "Regolare", percorso: "Via Brissogne - Piazza Coriolano" },
    { numero: "16 CD", tipo: "Tram", categoria: "linea-tram", stato: "Regolare", percorso: "Piazza Sabotino (Circolare Destra)" },
    { numero: "16 CS", tipo: "Tram", categoria: "linea-tram", stato: "Regolare", percorso: "Piazza Sabotino (Circolare Sinistra)" },
    { numero: "7", tipo: "Tram", categoria: "linea-tram", stato: "Solo festivi", percorso: "Piazza Castello (Circolare Storica)" },
    { numero: "9/", tipo: "Tram", categoria: "linea-tram", stato: "Regolare", percorso: "Piazza Bernini - Allianz Stadium" },

    // BUS URBANI (Screenshot 1 & 2)
    { numero: "2", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Ponchielli - Via Corradino" },
    { numero: "5", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Bertani (Cimitero Parco) - Piazza Arbarello" },
    { numero: "6", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Hermada - Piazza Carlo Felice" },
    { numero: "8", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Mezzaluna (San Mauro) - Corso Bolzano" },
    { numero: "9/", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Bernini - Juventus Stadium" },
    { numero: "11", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Leopardi (Venaria Reale) - Corso Stati Uniti" },
    { numero: "12", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Allason - Corso Vittorio Emanuele II" },
    { numero: "13+", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Statuto - Piazza Vittorio Veneto" },
    { numero: "14", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Amendola (Nichelino) - Piazza Solferino" },
    { numero: "17", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Ospedale di Rivoli - Via Ventimiglia" },
    { numero: "17/", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Crea (Grugliasco) - Via Ventimiglia" },
    { numero: "18", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Sofia - Piazzale Caio Mario" },
    { numero: "19", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Corso Cadore - Corso Bolzano" },
    { numero: "21", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Scialoja - Piazza Baldissera" },
    { numero: "22", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Corso Sebastopoli - Strada Cascinette" },
    { numero: "24", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Vigliani - Strada Cascinette" },
    { numero: "27", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Anglesio - Via XX Settembre" },
    { numero: "29", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazzale Vallette - Piazza Solferino" },
    { numero: "30", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Gozzano (Chieri) - Corso San Maurizio" },
    { numero: "32", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Robotti (Alpignano) - Corso Tassoni" },
    { numero: "33", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Corso Papa Giovanni XXIII (Collegno) - Corso Vittorio Emanuele II - Piazzale Adua" },
    { numero: "34", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Cimitero Parco / Strada Torino (Beinasco) - Via Ventimiglia" },
    { numero: "35", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Amendola (Nichelino) - Via Artom" },
    { numero: "36", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Martiri della Libertà (Rivoli) - Piazza Massaua" },
    { numero: "38", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazzale Caio Mario - Corso Maroncelli - Via Minghetti (Collegno)" },
    { numero: "39", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Baden Baden (Moncalieri) - Piazzale Caio Mario" },
    { numero: "40", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazzale Caio Mario - Piazza Massaua" },
    { numero: "41", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Pannunzio (Stazione Lingotto) - Via Orbassano (Borgaretto)" },
    { numero: "42", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Marsigli - Via Ventimiglia" },
    { numero: "43", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Gorizia (Rivalta) - Via Goito (Moncalieri)" },
    { numero: "44", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Portalupi (Collegno) - Via Don Borio (Grugliasco)" },
    { numero: "45", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Carducci (Santena) - Piazza Carducci - Corso Maroncelli" },
    { numero: "45/", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Cosma e Damiano (Santena) - Piazza Carducci" },
    { numero: "46", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Lombardore (Leinì) - Corso Bolzano" },
    { numero: "47", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Freguglia (Cavoretto) - Piazza Carducci" },
    { numero: "48", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Ospedale San Luigi (Orbassano) - Via Orbassano (Borgaretto)" },
    { numero: "49", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Lombardia (Settimo Torinese) - Corso Bolzano" },
    { numero: "50", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via delle Querce - Ospedale San Giovanni Bosco - Corso XI Febbraio" },
    { numero: "51", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Corso Vercelli (Park Stura) - Corso Bolzano" },
    { numero: "52", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Scialoja - Piazzale Adua" },
    { numero: "53", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Ospedale San Vincenzo - Corso San Maurizio" },
    { numero: "54", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Corso Gabetti - Strada Mongreno - Strada del Mainero - Piazzale Adua" },
    { numero: "55", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Moncalieri (Grugliasco) - Corso Farini" },
    { numero: "56", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Corso Tirreno (Grugliasco) - Largo Tabacchi" },
    { numero: "57", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "San Mauro - Corso Bolzano" },
    { numero: "58", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Allason - Via Bertola" },
    { numero: "58/", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Grosso - Via Bertola" },
    { numero: "59", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Largo Oropa (Druento) - Piazza Solferino" },
    { numero: "59/", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazzale Vallette - Piazza Solferino" },
    { numero: "60", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Paris - Corso Inghilterra" },
    { numero: "61", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Mezzaluna (San Mauro) - Corso Vittorio Emanuele II" },
    { numero: "62", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Sofia - Piazzale Caio Mario" },
    { numero: "63", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Negarville - Piazza Solferino" },
    { numero: "63/", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazzale Caio Mario - Stazione Lingotto" },
    { numero: "64", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Napoli (Grugliasco) - Corso Vittorio Emanuele II" },
    { numero: "65", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Servais - Corso Bolzano" },
    { numero: "66", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Crea (Grugliasco) - Corso Farini" },
    { numero: "67", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Marconi (Moncalieri) - Piazza Arbarello - Via Scialoja" },
    { numero: "68", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Cafasso - Via Frejus" },
    { numero: "68+", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Corso Tortona - Piazza Carlo Felice" },
    { numero: "69", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Italia (Borgaro) - Via Fossata" },
    { numero: "70", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Failla (Moncalieri) - Corso San Maurizio" },
    { numero: "71", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Farinelli - Via Servais" },
    { numero: "72", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Corso Machiavelli (Venaria Reale) - Via Bertola" },
    { numero: "72/", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Corso Machiavelli (Venaria Reale) - Via Bertola" },
    { numero: "73", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Bonsignore - Piazza Zara" },
    { numero: "74", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Gorini - Via Ventimiglia" },
    { numero: "75", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazzale Vallette - Largo Tabacchi" },
    { numero: "76", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Olevano (Grugliasco) - Viale Partigiani (Collegno)" },
    { numero: "77", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Sandre (Venaria Reale) - Corso Cadore" },
    { numero: "78", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Largo Casale - Strada Alta di Mongreno" },
    { numero: "79/", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Tranvia Sassi-Superga (Servizio sostitutivo) / Via Cordova (Baldissero Torinese)" },
    { numero: "80", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Caduti per la Libertà (Moncalieri) - Strada Moncalvo" },
    { numero: "81", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via delle Primule (Moncalieri) - Corso Maroncelli" },
    { numero: "82", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Caduti per la Libertà (Moncalieri) - Strada Carpice (Moncalieri)" },
    { numero: "83", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Goito - Movicentro (Trofarello) - Strada Bauducchi (Moncalieri) - Villastellone" },
    { numero: "84", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Corradino - Strada Carpice (Moncalieri)" },
    { numero: "86/", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Di Vittorio (Venaria Reale) - Via Claviere (Pianezza)" },
    { numero: "88", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Cattaneo - Via Crea (Grugliasco)" },
    { numero: "89", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Moriondo (Rivalta) - Via Crea (Grugliasco)" },
    { numero: "89/", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Portalupi (Collegno) - Via Crea (Grugliasco)" },
    { numero: "90", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via delle Querce - Via Biscaretti" },
    { numero: "91", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via della Cella - Piazzale Caio Mario" },
    { numero: "92", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Ospedale Giovanni Bosco - Piazzale Caio Mario" },
    { numero: "93/", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Mochino (San Mauro) - Corso Tazzoli" },
    { numero: "94", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Statuto - Via Biscaretti" },
    { numero: "95", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Stazione Lingotto - Corso Tazzoli - Via Rivalta (Grugliasco)" },
    { numero: "95/", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Stazione Lingotto - Via Anselmetti - Via Biscaretti - Via Faccfoli" },
    { numero: "96", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Amendola (Nichelino) - Corso Tazzoli" },
    { numero: "97", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Martiri della Libertà (Rivoli) - Via Biscaretti" },
    { numero: "98", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Portalupi (Collegno) - Via Biscaretti" },
    { numero: "99", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Carducci (Santena) - Via Plava" },
    { numero: "102", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Navetta Cimitero Parco" },
    { numero: "132", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Robotti (Alpignano) - Via De Amicis (Collegno)" },
    { numero: "159A", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Stampalia - Via Piave (Pianezza)" },
    { numero: "159B", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Stampalia - Via Gramsci (Pianezza)" },

    // LINEE SPECIALI, STAR E NAVETTE (Screenshot 2 & 3)
    { numero: "Star 1", tipo: "Star", categoria: "linea-bus", stato: "Regolare", percorso: "Corso Farini - Via Nino Bixio" },
    { numero: "Star 2", tipo: "Star", categoria: "linea-bus", stato: "Regolare", percorso: "Corso Bolzano - Corso D'Azeglio" },
    { numero: "CP1", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via De Amicis - Via Musinè (Pianezza)" },
    { numero: "SE1", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Corso Vercelli (Park Stura) - Via Lombardia (Settimo Torinese)" },
    { numero: "SE2", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Corso Vercelli (Park Stura) - Via Lombardia (Settimo Torinese)" },
    { numero: "VE1", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Viale Giordano Bruno (Venaria Cimitero) - Via Monte Ortigara" },
    { numero: "VE2", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Ospedale Nuovo Venaria - Via Iseppon" },
    { numero: "Rivoli Express", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Piazza Castello - Porta Susa - Castello di Rivoli" },
    { numero: "Venaria Express", tipo: "Bus", categoria: "linea-bus", stato: "Regolare", percorso: "Via Fiochetto - Reggia di Venaria Reale" },

    // RETE NOTTURNA (NIGHT BUSTER - Screenshot 2)
    { numero: "NB 1 arancione", tipo: "Notturno", categoria: "linea-bus", stato: "Regolare", percorso: "Notturno: piazza Vittorio Veneto - piazza Massaua" },
    { numero: "NB 4 rossa", tipo: "Notturno", categoria: "linea-bus", stato: "Regolare", percorso: "Notturno: piazza Vittorio Veneto - via delle Querce" },
    { numero: "NB 4 azzurra", tipo: "Notturno", categoria: "linea-bus", stato: "Regolare", percorso: "Notturno: piazza Vittorio Veneto - piazzale Caio Mario" },
    { numero: "NB 5 viola", tipo: "Notturno", categoria: "linea-bus", stato: "Regolare", percorso: "Notturno: piazza Vittorio Veneto - piazza Cattaneo" },
    { numero: "NB 8 oro", tipo: "Notturno", categoria: "linea-bus", stato: "Regolare", percorso: "Notturno: piazza Vittorio Veneto - piazza Sofia" },
    { numero: "NB 10 gialla", tipo: "Notturno", categoria: "linea-bus", stato: "Regolare", percorso: "Notturno: piazza Vittorio Veneto - via Massari" },
    { numero: "NB 15 rosa", tipo: "Notturno", categoria: "linea-bus", stato: "Regolare", percorso: "Notturno: piazza Vittorio Veneto - via Brissogne" },
    { numero: "NB 60 argento", tipo: "Notturno", categoria: "linea-bus", stato: "Regolare", percorso: "Notturno: piazza Vittorio Veneto - piazza Manno" },
    { numero: "NB 68 verde", tipo: "Notturno", categoria: "linea-bus", stato: "Regolare", percorso: "Notturno: piazza Vittorio Veneto - via Cafasso" }
];
// TIMER DI GIOCO (Scorre ogni secondo reale)
setInterval(() => {
    secondiAttuali++;
    if (secondiAttuali >= 60) {
        secondiAttuali = 0;
        minutiAttuali++;
    }
    if (minutiAttuali >= 60) {
        minutiAttuali = 0;
        oraAttuale++;
    }
    if (oraAttuale >= 24) {
        oraAttuale = 0;
        giornoIndice = (giornoIndice + 1) % 7;
    }

    // Guadagno passeggeri e soldi passivi basato sui mezzi attivi in strada
    // MODIFICALO COSÌ:
lineeGTT.forEach(l => {
    let attivi = l.mezziAttivi || 0; // Protezione anti-NaN
    if (l.stato === "Regolare" && attivi > 0) {
        passeggeriTotali += attivi * 3;
        budgetGTT += attivi * 2; 
    }
});

    // Cambiamento meteo casuale ogni 5 minuti di gioco
    if (minutiAttuali % 5 === 0 && secondiAttuali === 0) {
        const meteoLista = ["Soleggiato", "Piovoso", "Nebbiioso", "Soleggiato"];
        meteoAttuale = meteoLista[Math.floor(Math.random() * meteoLista.length)];
    }

    // Aggiorna i testi nella barra superiore
    document.getElementById("display-giorno").innerText = `📅 ${giorniSettimana[giornoIndice]}`;
    document.getElementById("display-orologio").innerText = `🕒 ${String(oraAttuale).padStart(2, '0')}:${String(minutiAttuali).padStart(2, '0')}:${String(secondiAttuali).padStart(2, '0')}`;
    document.getElementById("display-meteo").innerText = meteoAttuale === "Soleggiato" ? "☀️ Soleggiato" : meteoAttuale === "Piovoso" ? "🌧️ Piovoso" : "🌫️ Nebbioso";
    document.getElementById("display-budget").innerText = `💰 €${budgetGTT.toLocaleString('it-IT')}`;
    document.getElementById("display-pax").innerText = `👥 PAX: ${passeggeriTotali.toLocaleString('it-IT')}`;
}, 1000);

// FUNZIONE DI SALVATAGGIO
function salvaPartita() {
    const salvataggio = {
        budget: budgetGTT,
        pax: passeggeriTotali,
        flotta: flottaAcquistata,
        linee: lineeGTT.map(l => ({ numero: l.numero, mezziAttivi: l.mezziAttivi, lunghezza: l.lunghezza }))
    };
    localStorage.setItem("GTT_Simulator_Save", JSON.stringify(salvataggio));
    alert("💾 Centrale Operativa Salvata con Successo!");
}

function inizializzaMappa() {
    // 1. Controlliamo ESATTAMENTE se il div esiste nella pagina
    const containerMappa = document.getElementById('mappa');
    if (!containerMappa) {
        console.error("Errore: Il div con id='mappa' non esiste ancora nel DOM!");
        return; 
    }

    // 2. Se la mappa era già agganciata al div, resettala completamente
    if (map !== undefined && map !== null) { 
        map.remove(); 
    }

    try {
        // 3. Inizializza l'oggetto mappa
        map = L.map('mappa').setView([45.0703, 7.6869], 12);

        // 4. Carica la grafica stradale
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);

        // 5. Carica i marker dei depositi
      // 5. Carica i marker dei depositi
depositiGTT.forEach(dep => {
    let marker = L.marker(dep.coordinate).addTo(map);
    
    // Uniamo il popup subito al marker
    marker.bindPopup(""); 

    marker.on('click', () => {
        let mezziOspitati = flottaAcquistata.filter(b => b.deposito === dep.nome);
        let listaMezziHTML = mezziOspitati.map(m => `<li>🚌 [ID: ${m.id}] ${m.modello} (${m.lunghezza})</li>`).join("");
        
        if (mezziOspitati.length === 0) {
            listaMezziHTML = "<li><i>Nessun mezzo parcheggiato al momento</i></li>";
        }

        let contenutoPopup = `
            <div style="font-family: 'Segoe UI', sans-serif; min-width: 220px;">
                <h4 style="margin:0 0 5px 0; color: #004a99;">🏭 ${dep.nome}</h4>
                <p style="margin: 3px 0; font-size: 0.8rem;"><b>Posti Occupati:</b> ${mezziOspitati.length} / ${dep.postiMax}</p>
                <hr style="border: 1px dashed #cbd5e1; margin: 6px 0;">
                <p style="margin: 0 0 4px 0; font-size: 0.8rem; font-weight: bold; color: #475569;">Mezzi all'interno:</p>
                <ul style="margin: 0; padding-left: 15px; font-size: 0.75rem; max-height: 100px; overflow-y: auto;">
                    ${listaMezziHTML}
                </ul>
            </div>
        `;
        
        // Aggiorna il contenuto e lo apre in modo sicuro ad ogni click
        marker.setPopupContent(contenutoPopup).openPopup();
    });
});
    } catch (error) {
        // Gestione degli errori se qualcosa va storto con Leaflet
        console.error("Errore durante il caricamento di Leaflet:", error);
    }
} // Chiusura finale della funzione inizializzaMappa

function caricaLinee() {
    const filtro = document.getElementById("filtro-categoria")?.value || "Tutte";
    const elenco = document.getElementById("elenco-linee");
    if (!elenco) return;
    elenco.innerHTML = ""; 

    const esNotteFonda = (oraAttuale >= 1 && oraAttuale <= 5);

    const titoloSezione = document.querySelector("#stato-linee h3");
    if (titoloSezione) {
        titoloSezione.innerHTML = `STATO LINEE`;
    }

    lineeGTT.forEach((l, index) => {
        if (filtro !== "Tutte" && l.tipo !== filtro) return;

        if (filtro === "Tutte") {
            // Se non è notte fonda, le linee notturne sono FUORI SERVIZIO
            if (!esNotteFonda && l.tipo === "Notturno") {
                l.stato = "Fuori Servizio";
            } else if (esNotteFonda && l.tipo === "Notturno" && l.stato === "Fuori Servizio") {
                l.stato = "Regolare";
            }
        }

        // Calcolo capienza in base alla lunghezza impostata
        let capienzaUnitaria = l.lunghezza === "18m Snodato" ? 140 : l.tipo === "Tram" ? 180 : l.tipo === "Metro" ? 440 : 85;

        // COSTRUZIONE CONTROLLI FILTRATI PER TIPOLOGIA DI MEZZO
        let controlliHTML = '';

        if (l.tipo === "Metro") {
            // Metro: Nessun pulsante, nessuna lunghezza
            controlliHTML = `<span style="color: #64748b; font-size: 0.8rem; font-style: italic;">🚇 Guida Automatica VAL</span>`;
        } else if (l.stato === "Fuori Servizio") {
            // Linee Notturne di giorno: Controlli disabilitati
            controlliHTML = `<span style="color: #94a3b8; font-size: 0.85rem; font-weight: bold;">🚫 Linea non attiva a quest'ora</span>`;
        } else if (l.tipo === "Tram") {
            // Tram: Sì tasti + e -, NO scelta lunghezza
            controlliHTML = `
                <div style="display: flex; align-items: center; gap: 5px;">
                    <button onclick="cambiaFlotta(${index}, -1)" style="padding: 3px 10px; background: #ef4444; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">-</button>
                    <button onclick="cambiaFlotta(${index}, 1)" style="padding: 3px 10px; background: #22c55e; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">+</button>
                </div>
                <span style="font-size: 0.8rem; color: #475569; font-weight: bold;">🚋 Binario Standard</span>
            `;
        } else {
            // Autobus Urbani e Notturni: Hanno tutto (Tasti + Scelta Lunghezza)
            controlliHTML = `
                <div style="display: flex; align-items: center; gap: 5px;">
                    <button onclick="cambiaFlotta(${index}, -1)" style="padding: 3px 10px; background: #ef4444; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">-</button>
                    <button onclick="cambiaFlotta(${index}, 1)" style="padding: 3px 10px; background: #22c55e; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">+</button>
                </div>
                <select onchange="cambiaTipoMezzo(${index}, this.value)" style="padding: 3px; font-size: 0.8rem; border-radius: 4px; border: 1px solid #cbd5e1; background: white;">
                    <option value="12m" ${l.lunghezza === "12m" ? "selected" : ""}>🚌 12m Standard</option>
                    <option value="18m Snodato" ${l.lunghezza === "18m Snodato" ? "selected" : ""}>🪗 18m Snodato</option>
                </select>
            `;
        }

        // Classi CSS per lo stato visivo della Card
        let allarmeClass = l.stato === "Regolare" ? "linea-regolare" : l.stato === "Fuori Servizio" ? "" : "linea-allarme";
        let cardSfondo = l.stato === "Fuori Servizio" ? "#f1f5f9" : "white";

        const card = document.createElement("div");
        card.className = `linea-card ${allarmeClass}`;
        card.style.background = cardSfondo;
        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <h4 style="margin:0; color: #004a99; font-size: 0.95rem;">${l.tipo === 'Tram' ? '🚋' : l.tipo === 'Metro' ? '🚇' : '🚌'} Linea ${l.numero}</h4>
                <span style="background: ${l.stato === 'Regolare' ? '#e6f4ea' : l.stato==='Fuori Servizio' ? '#e2e8f0' : '#fce8e6'}; color: ${l.stato === 'Regolare' ? '#137333' : l.stato==='Fuori Servizio'?'#64748b':'#c5221f'}; font-weight: bold; padding: 2px 6px; border-radius: 4px; font-size: 0.75rem;">
                    ${l.stato}
                </span>
            </div>
           
<p style="margin: 2px 0; font-size: 0.8rem; color: #475569;"><strong>Percorso:</strong> ${l.percorso}</p>
<p style="margin: 2px 0; font-size: 0.8rem; color: #475569;"><strong>Mezzi in Servizio:</strong> ${l.mezziAttivi || 0} (${l.tipo === 'Tram' ? 'Tram' : (l.lunghezza || '12m')})</p>
<p style="margin: 2px 0; font-size: 0.8rem; color: #475569;"><strong>Capacità Attuale:</strong> ${(l.mezziAttivi || 0) * capienzaUnitaria} passeggeri</p>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 8px; border-top: 1px dashed #e2e8f0; padding-top: 6px;">
                ${controlliHTML}
            </div>
        `;
        elenco.appendChild(card);
    });
    if (typeof aggiornaInterfacciaNegozio === 'function') aggiornaInterfacciaNegozio();

}

function aggiornaInterfacciaNegozio() {
    let containerNegozio = document.getElementById("contenuto-negozio");
    if (!containerNegozio) return;

    let htmlDepositi = "<h4>🏫 POSTI DISPONIBILI NELLE RIMESSE TORINESI</h4><div style='display:flex; flex-wrap:wrap; gap:10px; margin-bottom:15px;'>";
    depositiGTT.forEach(dep => {
        let occupati = flottaAcquistata.filter(b => b.deposito === dep.nome).length;
        htmlDepositi += `
            <div style="background:#f8fafc; padding:8px; border:1px solid #cbd5e1; border-radius:4px; font-size:0.75rem; flex:1; min-width:140px;">
                <b>${dep.nome.split(" ")[1]}</b><br>
                Posti: <b>${occupati} / ${dep.postiMax}</b>
            </div>
        `;
    });
    htmlDepositi += "</div>";

    const catalogoBus = [
        { modello: "Irisbus Citelis 12m (Ser. 3000 - 3099)", tipo: "Gasolio ⛽", lunghezza: "12m", prezzo: 2100 },
        { modello: "Irisbus Citelis 12m (Ser. 3300 - 3380)", tipo: "Gasolio ⛽", lunghezza: "12m", prezzo: 2300 },
        { modello: "Mercedes-Benz Conecto 12m GNC", tipo: "Gas naturale compresso 🍃", lunghezza: "12m", prezzo: 4200 },
        { modello: "Mercedes-Benz Conecto 12m", tipo: "Gasolio ⛽", lunghezza: "12m", prezzo: 4000 },
        { modello: "BYD K9UB-DW (Ser. 9000 - 9059)", tipo: "Elettrica ⚡", lunghezza: "12m", prezzo: 4900 },
        { modello: "BYD K9UD (Ser. 9060 - 9119)", tipo: "Elettrica ⚡", lunghezza: "12m", prezzo: 5200 },
        { modello: "Iveco Bus E-Way 12m", tipo: "Elettrica ⚡", lunghezza: "12m", prezzo: 5800 },
        { modello: "Irisbus Citelis 18m (Ser. 790 - 797)", tipo: "Gasolio ⛽", lunghezza: "18m Snodato", prezzo: 2900 },
        { modello: "Irisbus Citelis 18m (Ser. 800 - 874)", tipo: "Gasolio ⛽", lunghezza: "18m Snodato", prezzo: 3100 },
        { modello: "Mercedes-Benz Conecto 18m", tipo: "Gasolio ⛽", lunghezza: "18m Snodato", prezzo: 5200 },
        { modello: "Iveco Bus Urbanway 18m GNC", tipo: "Gas naturale compresso 🍃", lunghezza: "18m Snodato", prezzo: 6900 },
        { modello: "Tram Serie 2800", tipo: "Elettrica 600 V CC 🚇", lunghezza: "20 m", prezzo: 3000 },
        { modello: "Tram Serie 6000", tipo: "Elettrica 600 V CC 🚇", lunghezza: "34 m Snodato", prezzo: 7500 },
        { modello: "Tram Serie 8000", tipo: "Elettrica 600 V CC ✨", lunghezza: "28 m Snodato", prezzo: 9500 }
    ];

    let htmlCatalogo = "<h4>🛒 LISTINO MEZZI COMPLETO GTT</h4><div style='display:flex; flex-direction:column; gap:5px;'>";
    catalogoBus.forEach(bus => {
        let selectId = `select-dep-${bus.modello.replace(/[^a-zA-Z0-9]/g, '-')}`;
        htmlCatalogo += `
            <div style="background:#f8fafc; padding:6px; border-bottom:1px solid #cbd5e1; display:flex; justify-content:space-between; align-items:center; font-size:0.8rem;">
                <div>
                    <b>${bus.modello}</b> <small>(${bus.lunghezza})</small><br><span style="color:#0284c7; font-size:0.75em;">${bus.tipo}</span>
                </div>
                <div>
                    <span style="font-weight:bold; color:#16a34a; margin-right:5px;">€${bus.prezzo}</span>
                    <select id="${selectId}" style="font-size:0.7rem; padding:1px;">
                        ${depositiGTT.map(d => `<option value="${d.nome}">${d.nome.split(" ")[1]}</option>`).join("")}
                    </select>
                    <button onclick="compraBus('${bus.modello}', '${bus.tipo}', '${bus.lunghezza}', ${bus.prezzo})" style="padding:2px 6px; margin-left:3px; background:#004a99; color:white; border:none; border-radius:3px; cursor:pointer; font-size:0.75rem;">Compra</button>
                </div>
            </div>
        `;
    });
    htmlCatalogo += "</div>";

    containerNegozio.innerHTML = htmlDepositi + htmlCatalogo;
}

function compraBus(modello, tipo, lunghezza, prezzo) {
    if (budgetGTT < prezzo) {
        alert("❌ Budget insufficiente!");
        return;
    }

    let selectId = `select-dep-${modello.replace(/[^a-zA-Z0-9]/g, '-')}`;
    const selectElem = document.getElementById(selectId);
    if (!selectElem) return;

    const depositoScelto = selectElem.value;
    const datiDep = depositiGTT.find(d => d.nome === depositoScelto);
    let occupati = flottaAcquistata.filter(b => b.deposito === depositoScelto).length;

    if (occupati >= datiDep.postiMax) {
        alert(`❌ Il deposito selezionato è pieno (${datiDep.postiMax}/${datiDep.postiMax})!`);
        return;
    }

    budgetGTT -= prezzo;
    flottaAcquistata.push({
        id: flottaAcquistata.length + 1,
        modello: modello,
        tipo: tipo,
        lunghezza: lunghezza,
        stato: "In Deposito",
        deposito: depositoScelto
    });

    alert(`✅ Acquistato: ${modello}\nAssegnato a: ${datiDep.nome}`);
    aggiornaInterfacciaNegozio();
    caricaLinee();
}
// FUNZIONE PER AUMENTARE O DIMINUIRE I MEZZI (Pulsanti + e -)
function cambiaFlotta(index, delta) {
    let linea = lineeGTT[index];
    
    if (delta > 0) {
        // 1. Calcoliamo quanti veicoli della stessa identica tipologia sono già in strada
        let giaInServizio = lineeGTT.reduce((somma, l) => {
            if (linea.tipo === "Tram" && l.tipo === "Tram") return somma + l.mezziAttivi;
            if (linea.tipo !== "Tram" && l.tipo !== "Tram" && l.lunghezza === linea.lunghezza) return somma + l.mezziAttivi;
            return somma;
        }, 0);

        // 2. Calcoliamo quanti ne abbiamo comprati in totale nel concessionario
        let compratiTotali = flottaAcquistata.filter(veicolo => {
            if (linea.tipo === "Tram") return veicolo.tipo.includes("Tram");
            return !veicolo.tipo.includes("Tram") && veicolo.lunghezza === linea.lunghezza;
        }).length;

        // 3. Controllo bloccante
        if (giaInServizio >= compratiTotali) {
            let nomeCategoria = linea.tipo === "Tram" ? "Tram" : `Autobus da ${linea.lunghezza}`;
            alert(`❌ Deposito vuoto! Non hai ${nomeCategoria} liberi. Comprane altri o disasgnali da altre linee. (In uso: ${giaInServizio}/${compratiTotali})`);
            return;
        }
    }

    linea.mezziAttivi += delta;
    if (linea.mezziAttivi < 0) linea.mezziAttivi = 0;
    caricaLinee();
}

// FUNZIONE PER CAMBIARE IL TIPO DI AUTOBUS (Menu a tendina)
function cambiaTipoMezzo(index, nuovaLunghezza) {
    // 1. Assegniamo la nuova lunghezza ("12m" o "18m Snodato") alla linea
    lineeGTT[index].lunghezza = nuovaLunghezza;
    
    // 2. AGGIORNIAMO LA SCHERMATA: ricalcolerà automaticamente la capienza max!
    caricaLinee();
}
// ==========================================
// SIMULATORE AUTOMATICO DI GUASTI E RITARDI
// ==========================================
// ==========================================
// SIMULATORE AUTOMATICO DI GUASTI E RITARDI
// ==========================================
function avviaSimulatoreGuasti() {
    setInterval(() => {
        const feed = document.getElementById("feed-avvisi");
        if (!feed) return;
       const oraFormattata = oraAttuale.toString().padStart(2, '0');
       const minutiFormattati = minutiAttuali.toString().padStart(2, '0');
       const oraLog = `${oraFormattata}:${minutiFormattati}`;

        // 30% di probabilità di attivare un grande evento se non ce n'è già uno attivo
        if (Math.random() < 0.3 && eventoAttivo.nome === "Nessuno") {
            const dadiEventi = [
                { nome: "⚽ Partita Juventus (Allianz Stadium)", zona: "Venaria/Vallette", linee: ["72", "3"] },
                { nome: "🎤 Concerto (Inalpi Arena)", zona: "Santa Rita", linee: ["4", "10", "17"] },
                { nome: "⚽ Partita Torino (Stadio Olimpico)", zona: "Santa Rita", linee: ["4", "10", "17"] }
            ];
            
            eventoAttivo = dadiEventi[Math.floor(Math.random() * dadiEventi.length)];
            
            // Mettiamo in allarme le linee dell'evento
            lineeGTT.forEach(l => {
                if (eventoAttivo.linee.includes(l.numero)) {
                    l.stato = "⚠️ Affollamento Evento";
                }
            });

            const cardEv = document.createElement("div");
            cardEv.style.cssText = "background: #eff6ff; border-left: 4px solid #3b82f6; padding: 10px; margin-bottom: 8px; border-radius: 4px; font-size: 0.85rem;";
            cardEv.innerHTML = `<strong>[${oraLog}] 📢 EVENTO A TORINO:</strong> ${eventoAttivo.nome}. Elevato afflusso passeggeri in zona ${eventoAttivo.zona}. Potenziare subito le linee interessate!`;
            feed.insertBefore(cardEv, feed.firstChild);
            caricaLinee();

            // L'evento finisce da solo dopo 50 secondi
            setTimeout(() => {
                lineeGTT.forEach(l => {
                    if (eventoAttivo.linee.includes(l.numero) && l.stato === "⚠️ Affollamento Evento") {
                        l.stato = "Regolare";
                    }
                });
                const cardFine = document.createElement("div");
                cardFine.style.cssText = "background: #f0fdf4; border-left: 4px solid #22c55e; padding: 8px; margin-bottom: 8px; border-radius: 4px; font-size: 0.85rem;";
                cardFine.innerHTML = `<strong>[${oraLog}] ✅ Evento Terminato:</strong> Il flusso di spettatori della manifestazione si è esaurito.`;
                feed.insertBefore(cardFine, feed.firstChild);
                eventoAttivo = { nome: "Nessuno", zona: "Nessuna", lineeCoinvolte: [] };
                caricaLinee();
            }, 50000);

            return; // Esci per questo turno
        }

        // GUASTI ORDINARI DI LINEA (Se non è scattato un grande evento)
        const indiceCasuale = Math.floor(Math.random() * lineeGTT.length);
        const linea = lineeGTT[indiceCasuale];
        if (linea.stato !== "Regolare") return;

        const motivi = ["Traffico intenso", "Guasto tecnico porte", "Manifestazione in Piazza Castello"];
        const motivoScelto = motivi[Math.floor(Math.random() * motivi.length)];
        
        linea.stato = "🚨 Rallentata";
        
        const cardGuasto = document.createElement("div");
        cardGuasto.style.cssText = "background: #fff0f0; border-left: 4px solid #d93025; padding: 8px; margin-bottom: 8px; border-radius: 4px; font-size: 0.85rem;";
        cardGuasto.innerHTML = `<strong>[${oraLog}] 🚨 Linea ${linea.numero}:</strong> ${motivoScelto}`;
        feed.insertBefore(cardGuasto, feed.firstChild);
        caricaLinee();

        // Si risolve da solo dopo 20 secondi
        setTimeout(() => {
            if (linea.stato === "🚨 Rallentata") {
                linea.stato = "Regolare";
                caricaLinee();
            }
        }, 20000);

    }, 30000);
}

// AVVIO GENERALE
window.onload = () => {
    inizializzaMappa();
    caricaLinee();
    avviaSimulatoreGuasti();
    
    const btnNegozio = document.querySelector("button[onclick*='modal-negozio']");
    if(btnNegozio) {
        btnNegozio.removeAttribute("onclick");
        btnNegozio.addEventListener("click", () => {
            document.getElementById('modal-negozio').style.display = 'flex';
            aggiornaInterfacciaNegozio();
        });
    }
};
