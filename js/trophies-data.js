// Tutti i 55 Trofei di Grand Theft Auto VI (GTA VI) in Ordine Cronologico
// Include: capitolo principale, flag isExtra (appare anche nella sezione Extra),
// contatori progressivi modificabili (1, 2, 3...), sotto-obiettivi e pin precisi sulla mappa di Leonida!

window.GTA6_TROPHIES = [
  // ═══════════════ CAPITOLO 1 ═══════════════
  {
    id: "t01", num: 1, en: "Just Like Paradise", it: "Come in paradiso",
    tier: "Bronzo", type: "STORIA", primaryChapter: "1", isExtra: false,
    chapterLabel: "Capitolo 1 — 1ª Missione", character: "Jason",
    where: "Leonida Keys (Key Lento) — Chi dorme…",
    shortDesc: "Completa la prima missione principale 'Chi dorme…'.",
    howTo: "Trofeo automatico di trama, impossibile da mancare. Si sblocca subito al termine della prima missione principale del Capitolo 1 nelle Leonida Keys.",
    pins: [{ x: 57.5, y: 86.0, name: "Key Lento — Chi dorme…", info: "Inizio Capitolo 1 (Leonida Keys)", cat: "story" }]
  },
  {
    id: "t02", num: 2, en: "Baited My Tackle", it: "Esca preparata",
    tier: "Bronzo", type: "SECONDARIA", primaryChapter: "1", isExtra: true,
    chapterLabel: "Dal Capitolo 1 (dopo 'Feng Shui')", character: "Jason",
    where: "Ovest di Key Lento (icona viola pesca)",
    shortDesc: "Batti Cal in una sfida di pesca a ovest di Key Lento.",
    howTo: "Dopo aver completato la missione principale 'Feng Shui (Meet Cal)' nel Capitolo 1, Cal ti invierà un SMS che segna una sfida di pesca con icona viola appena a ovest di Key Lento. Vinci la sfida per sbloccare il trofeo (disponibile anche in qualsiasi capitolo successivo o post-storia).",
    pins: [{ x: 53.0, y: 86.8, name: "Sfida Pesca di Cal", info: "Icona viola a ovest di Key Lento (dopo 'Feng Shui')", cat: "side" }]
  },
  {
    id: "t03", num: 3, en: "Stick Fiddler", it: "Smanettone",
    tier: "Bronzo", type: "ATTIVITÀ", primaryChapter: "1", isExtra: true,
    chapterLabel: "Dal Capitolo 1 (o Qualsiasi Cap.)", character: "Entrambi",
    where: "Console TV JoySystem a casa / Cabinati Arcade",
    shortDesc: "Completa tutti i livelli di almeno 1 dei 4 giochi arcade.",
    howTo: "Puoi scegliere liberamente uno dei 4 videogiochi: Tenebrae Lux, Street Trash III o Time Jackers Rewind sulla console JoySystem della TV di casa (già accessibile nel Cap. 1 durante/dopo 'Feng Shui'), oppure Bang For Your Buck sui cabinati nei locali di Leonida. Basta finire tutti i livelli una volta, senza fare le sfide bonus.",
    progress: { target: 1, unit: "gioco completato", step: 1 },
    subtasks: [
      "Tenebrae Lux (Console TV di casa)",
      "Street Trash III (Console TV di casa)",
      "Time Jackers Rewind (Console TV di casa)",
      "Bang For Your Buck (Cabinati Arcade a Leonida)"
    ],
    pins: [
      { x: 58.2, y: 85.4, name: "Casa di Jason (JoySystem TV)", info: "Gioca a Tenebrae Lux, Street Trash III o Time Jackers Rewind", cat: "activity" },
      { x: 85.5, y: 54.0, name: "Cabinati Arcade — Vice City", info: "Bang For Your Buck disponibile nei locali e sale giochi", cat: "activity" }
    ]
  },
  {
    id: "t04", num: 4, en: "In The Beginning…", it: "In principio…",
    tier: "Bronzo", type: "FREE-ROAM", primaryChapter: "1", isExtra: true,
    chapterLabel: "Dal Capitolo 1 (Qualsiasi Cap.)", character: "Entrambi",
    where: "Vice City — Ocean Beach (Ocean View Rooftop Bar)",
    shortDesc: "Bevi un Apple Martini con vista su Ocean Beach.",
    howTo: "Raggiungi l'Ocean View Rooftop Bar sul lungomare di Ocean Beach (isola est di Vice City), ordina un Apple Martini al bancone e bevilo restando accanto al bar. Si sblocca in pochi secondi in qualunque momento del gioco.",
    pins: [{ x: 86.2, y: 55.2, name: "Ocean View Rooftop Bar", info: "Compra e bevi un Apple Martini al bancone con vista mare", cat: "misc" }]
  },
  {
    id: "t05", num: 5, en: "Ten Pin", it: "Strike!",
    tier: "Bronzo", type: "FREE-ROAM", primaryChapter: "1", isExtra: true,
    chapterLabel: "Dal Capitolo 1 (Qualsiasi Cap.)", character: "Entrambi",
    where: "Lungomare di Ocean Beach / Centro Vice City",
    shortDesc: "Colpisci 10 pedoni con calci dalla moto entro 60 secondi.",
    howTo: "Guida una moto qualsiasi lungo un marciapiede affollato (Ocean Beach Promenade è il posto migliore) e colpisci 10 passanti con il calcio melee dalla moto in meno di 60 secondi.",
    progress: { target: 10, unit: "pedoni colpiti", step: 1 },
    pins: [{ x: 85.8, y: 52.8, name: "Ocean Beach Promenade", info: "Marciapiede affollato ideale per colpire 10 pedoni in moto in 60s", cat: "misc" }]
  },
  {
    id: "t06", num: 6, en: "Catch Me If You Can", it: "Prova a prendermi",
    tier: "Bronzo", type: "FREE-ROAM", primaryChapter: "1", isExtra: true,
    chapterLabel: "Dal Capitolo 1 (Qualsiasi Cap.)", character: "Entrambi",
    where: "VCIA (Aeroporto Vice City) — Gate E3/E4",
    shortDesc: "Ruba un aereo passeggeri collegato a un gate al VCIA e decolla.",
    howTo: "NON funziona sugli aerei parcheggiati in pista: devi rubare un grande aereo passeggeri agganciato a un finger/gate d'imbarco (il più facile è ai Terminal E3/E4). Sfonda la recinzione dell'aeroporto, sali dalle scale accanto al finger, entra in cabina al piano superiore, fai retromarcia in pista, decolla e vola almeno 1 km lontano dal VCIA.",
    pins: [{ x: 56.5, y: 57.6, name: "VCIA — Terminal E3/E4", info: "Ruba l'aereo collegato al gate, decolla e vola 1 km lontano", cat: "misc" }]
  },
  {
    id: "t07", num: 7, en: "Challenging Tank", it: "Pelle coriacea",
    tier: "Bronzo", type: "FREE-ROAM", primaryChapter: "1", isExtra: true,
    chapterLabel: "Dal Capitolo 1 (Qualsiasi Cap.)", character: "Entrambi",
    where: "Mariana County — Mile Zero Air Station (isola SO)",
    shortDesc: "Ruba un carro armato Rhino alla base militare e fai fuoco.",
    howTo: "Raggiungi Mile Zero Air Station sull'isola all'estremo sud-ovest di Mariana County. Entra dal cancello principale o usando lo stunt jump a sud-est, vai nella zona sud della base dove stazionano i carri armati Rhino, sali a bordo e spara ai nemici finché il trofeo non si sblocca.",
    pins: [{ x: 27.6, y: 89.2, name: "Mile Zero Air Station (Rhino Tank)", info: "Zona sud della base militare: sali sul Rhino e spara ai nemici", cat: "misc" }]
  },
  {
    id: "t08", num: 8, en: "The Truth Is Out There", it: "La verità è là fuori",
    tier: "Bronzo", type: "FREE-ROAM", primaryChapter: "1", isExtra: true,
    chapterLabel: "Dal Capitolo 1 (Easter Egg — Solo, dopo le 02:00)", character: "Solo",
    where: "Kelly County — Strada a NO dello Starlet Motel",
    shortDesc: "Completa l'Easter Egg dell'UFO nel bosco di notte.",
    howTo: "Recati DA SOLO lungo la strada a nord-ovest dello Starlet Motel (Kelly County) di notte dopo le 02:00. Cerca un'auto ferma con le luci lampeggianti a bordo strada (lo spawn è casuale: se non c'è, allontanati e ritorna). Segui il sentiero nel bosco verso la luce blu dell'UFO, parla con la donna rapita e riaccompagnala alla sua auto.",
    pins: [{ x: 43.2, y: 36.2, name: "Easter Egg UFO (NO Starlet Motel)", info: "Di notte dopo le 02:00, da solo: cerca l'auto lampeggiante", cat: "misc" }]
  },
  {
    id: "t09", num: 9, en: "Paradise Lost", it: "Paradiso perduto",
    tier: "Bronzo", type: "STORIA", primaryChapter: "1", isExtra: false,
    chapterLabel: "Fine Capitolo 1 (sblocco inizio Cap. 2)", character: "Entrambi",
    where: "Trama principale — Missione 'What's in the Bag?'",
    shortDesc: "Completa interamente il Capitolo 1.",
    howTo: "Trofeo automatico di trama, impossibile da mancare. Si sblocca subito dopo aver completato la prima missione del Capitolo 2 ('What's in the Bag?'). Nota: la meditazione opzionale del Cap. 1 a casa di Jason NON serve per alcun trofeo.",
    pins: [{ x: 56.0, y: 84.0, name: "Fine Capitolo 1", info: "Sblocco automatico dopo 'What's in the Bag?'", cat: "story" }]
  },

  // ═══════════════ CAPITOLO 2 ═══════════════
  {
    id: "t10", num: 10, en: "Trust", it: "Mi fido",
    tier: "Bronzo", type: "STORIA", primaryChapter: "2", isExtra: false,
    chapterLabel: "Capitolo 2 — Missione principale", character: "Entrambi",
    where: "Kelly County — Missione 'Colazione on the road'",
    shortDesc: "Completa la missione principale 'Colazione on the road'.",
    howTo: "Trofeo automatico legato alla storia principale nel Capitolo 2 ('Colazione on the road — Check on Jason'), poco prima di sbloccare il Free-Roam in coppia con 'Coffee Break'.",
    pins: [{ x: 45.0, y: 37.8, name: "Colazione on the road (Kelly County)", info: "Missione principale Capitolo 2", cat: "story" }]
  },
  {
    id: "t11", num: 11, en: "Let’s Go Bowling", it: "Giochiamo a bowling",
    tier: "Bronzo", type: "RAPINA", primaryChapter: "2", isExtra: true,
    chapterLabel: "Capitolo 2 (dopo 'Coffee Break') • Rigiocabile", character: "Entrambi",
    where: "Port Gellhorn (Kelly County) — Kingpin Bowling",
    shortDesc: "Ruba tutti e 3 gli oggetti chiave al Kingpin Bowling e fuggi.",
    howTo: "Missione opzionale 'Hit Kingpin Bowling' (Operazione Gang). Raccogli tutti e 3 i bottini chiave: 1) Orologio di lusso nell'ufficio sud-est (icona oro); 2) Fucile unico 'Gutterball Moreland 850' sul tavolo nell'angolo nord-est; 3) Cassaforte nell'ufficio del corridoio nord-est (codice 0300 o bomba adesiva). Il trofeo scatta dopo aver seminato la polizia. Non mancabile: se ne lasci qualcuno puoi tornare al respawn.",
    progress: { target: 3, unit: "bottini chiave", step: 1 },
    subtasks: [
      "Orologio di lusso (ufficio sud-est)",
      "Fucile unico 'Gutterball Moreland 850' (angolo nord-est)",
      "Cassaforte corridoio nord-est (codice 0300)"
    ],
    pins: [{ x: 31.8, y: 37.2, name: "Kingpin Bowling (Port Gellhorn)", info: "3 bottini chiave + codice cassaforte 0300", cat: "heist" }]
  },
  {
    id: "t12", num: 12, en: "Hot Together", it: "Coppia di fuggitivi",
    tier: "Bronzo", type: "FREE-ROAM", primaryChapter: "2", isExtra: true,
    chapterLabel: "Dal Capitolo 2 ('Coffee Break') • Auto nel Cap. 4", character: "Coppia",
    where: "Consigliato: Tunnel ferroviario a nord di Ambrosia",
    shortDesc: "Semina un livello ricercato a 4 stelle insieme al partner.",
    howTo: "Chiama il partner dal menu rapido, raggiungi 4 stelle di ricercato e scappa uscendo anche dalla zona rossa 'heat'. Metodo facilissimo: entra in moto nel tunnel ferroviario a nord di Ambrosia (Kelly County), dove polizia ed elicottero non riescono a seguirti. Nota: si sblocca comunque in automatico facendo i caveau bancari nel Cap. 4.",
    pins: [{ x: 54.0, y: 33.2, name: "Tunnel Ferroviario Nord Ambrosia", info: "Nascondiglio perfetto per seminare 4 stelle con il partner", cat: "misc" }]
  },
  {
    id: "t13", num: 13, en: "Personal Best", it: "Record personale",
    tier: "Bronzo", type: "FREE-ROAM", primaryChapter: "2", isExtra: true,
    chapterLabel: "Dal Capitolo 2 ('Coffee Break') in poi", character: "Coppia",
    where: "Palestre / Fitness Club di Vice City (o casa post-storia)",
    shortDesc: "Porta al massimo la statistica Forza sia con Jason che con Lucia.",
    howTo: "Acquista un abbonamento in palestra (filtro Mappa » Attività » icona manubrio) e chiama SEMPRE il partner prima di allenarti: mentre fai esercizi con uno, l'altro si allena automaticamente raddoppiando i progressi. Puoi controllare il livello in Touchpad » Jason & Lucia » Forza.",
    progress: { target: 2, unit: "protagonisti al max", step: 1 },
    subtasks: ["Forza al massimo con Jason", "Forza al massimo con Lucia"],
    pins: [
      { x: 85.2, y: 54.2, name: "Fitness Club — Ocean Beach", info: "Allenati sempre in coppia per raddoppiare la progressione Forza", cat: "activity" },
      { x: 69.2, y: 55.8, name: "Fitness Club — Downtown Vice City", info: "Palestra centrale (o attrezzi di casa nel Post-Game)", cat: "activity" }
    ]
  },
  {
    id: "t14", num: 14, en: "Fair Game", it: "Bersagli leciti",
    tier: "Bronzo", type: "SECONDARIA", primaryChapter: "2", isExtra: true,
    chapterLabel: "Dal Capitolo 2 ('Coffee Break') — SOLO JASON", character: "Jason",
    where: "Lummox County — Questline di Bret Vogel ('Veteran Hunted')",
    shortDesc: "Caccia un animale unico Snapmatic per Bret Vogel.",
    howTo: "Giocando con Jason, dopo 'Coffee Break' riceverai un SMS da Bret Vogel che segna 'Veteran Hunted' in Lummox County (ottiene il fucile Killtelligence SM-69). Completa i suoi Target Deck (ne servono 15/15 per il 100%) o caccia subito 1 dei 9 animali Snapmatic unici di cui ti manda indizi, fotografa la carcassa e chiamalo per il ritiro.",
    progress: { target: 15, unit: "Target Deck di Bret (100%)", step: 1 },
    pins: [
      { x: 48.0, y: 21.5, name: "Bret Vogel — Lummox County", info: "Questline caccia esclusiva di Jason (15 Target Deck + 9 animali unici)", cat: "side" },
      { x: 52.5, y: 18.2, name: "Mount Kalaga — Zone Caccia", info: "Area ricca di fauna e animali Snapmatic unici", cat: "side" }
    ]
  },
  {
    id: "t15", num: 15, en: "Gunslinger", it: "Pistolero",
    tier: "Bronzo", type: "ATTIVITÀ", primaryChapter: "2", isExtra: true,
    chapterLabel: "Dal Capitolo 2 in poi (ottimale con Focus Lv. 3–4)", character: "Entrambi",
    where: "Ambrosia — Gang Operation 'Irons Building Supply'",
    shortDesc: "Abbatti 5 nemici in un singolo utilizzo di Combat Focus.",
    howTo: "Potenzia il Focus (cibo/doccia + consuma Adrenalina), indossa giubbotto antiproiettile e usa un fucile a pompa da distanza ravvicinata (1 colpo al corpo = kill). Luogo ideale: Gang Operation 'Irons Building Supply' ad Ambrosia — sali sul tetto dalla scala, 6 biker arriveranno raggruppati insieme. Attiva il rallentatore e abbattine 5. Fai un salvataggio manuale prima! Non conta su polizia/civili.",
    progress: { target: 5, unit: "nemici in 1 Focus", step: 1 },
    pins: [{ x: 54.4, y: 36.8, name: "Irons Building Supply (Ambrosia)", info: "6 biker vicinissimi sul tetto: usa pompa + Adrenalina + Focus", cat: "gang" }]
  },
  {
    id: "t16", num: 16, en: "The Lone Rider", it: "Il centauro solitario",
    tier: "Bronzo", type: "SECONDARIA", primaryChapter: "2", isExtra: true,
    chapterLabel: "Avvio Cap. 2 ('Coffee Break') » Finale Cap. 3+", character: "Entrambi",
    where: "Kelly County — Thrillbilly Mudclub (Missioni di Billy)",
    shortDesc: "Completa tutte e 5 le missioni della questline di Billy.",
    howTo: "Si attiva automaticamente dopo 'Coffee Break' al Thrillbilly Mudclub nel nord di Kelly County. Completa tutti e 5 gli incarichi fino a 'Hometown Heroes' (disponibili anche nel Post-Game).",
    progress: { target: 5, unit: "missioni di Billy", step: 1 },
    subtasks: [
      "1. Thrillbillies (Check Out the Mud Club)",
      "2. Twist Wrist, Smash, Grab",
      "3. Mall Rats (da solo, dal Cap. 3)",
      "4. The Impaler (Steal the Impaler)",
      "5. Hometown Heroes — Sblocca Trofeo!"
    ],
    pins: [{ x: 40.8, y: 29.2, name: "Thrillbilly Mudclub (Billy)", info: "Base delle 5 missioni secondarie di Billy e delle 8 gare sterrate", cat: "side" }]
  },
  {
    id: "t17", num: 17, en: "T**s Ass Drug Money", it: "T***e, culi, bei soldoni",
    tier: "Bronzo", type: "STORIA", primaryChapter: "2", isExtra: false,
    chapterLabel: "Fine Capitolo 2 (sblocco inizio Cap. 3)", character: "Entrambi",
    where: "Vice City — Missione 'Welcome to Vice City'",
    shortDesc: "Completa interamente il Capitolo 2.",
    howTo: "Trofeo automatico di trama, impossibile da mancare. Si sblocca completando la prima missione principale del Capitolo 3 ('Welcome to Vice City').",
    pins: [{ x: 68.5, y: 54.5, name: "Ingresso Vice City (Fine Cap. 2)", info: "Sblocco automatico dopo 'Welcome to Vice City'", cat: "story" }]
  },

  // ═══════════════ CAPITOLO 3 ═══════════════
  {
    id: "t18", num: 18, en: "Little Boxes", it: "Posto riservato",
    tier: "Bronzo", type: "FREE-ROAM", primaryChapter: "3", isExtra: true,
    chapterLabel: "Avvio Cap. 2 ('Daily Driver') » Tutti gli 8 dal Cap. 3", character: "Entrambi",
    where: "App Vice City Real Estate sullo smartphone ($160.000 totali)",
    shortDesc: "Acquista tutti gli 8 garage comprabili tramite app.",
    howTo: "Dopo 'Daily Driver' (Cap. 2) si installa l'app Vice City Real Estate. Per il trofeo servono tutti gli 8 garage acquistabili ($160.000 totali). L'8° garage ('Store n' Bolt') si sblocca solo nel Cap. 3 dopo 'Dubious Provenance'.",
    progress: { target: 8, unit: "garage acquistati", step: 1 },
    subtasks: [
      "Mitchell Auto Center — $4.000",
      "Persistence Road Garage — $7.600",
      "7th Avenue Garage — $12.000",
      "Store n' Bolt — $16.800 (dal Cap. 3)",
      "Wyatt Motors — $21.600",
      "Vela Rota Driver Garage — $24.000",
      "Bonita Court Garage — $34.000",
      "Atlantic Court Garage — $40.000"
    ],
    pins: [
      { x: 67.0, y: 56.5, name: "Garage Vice City (App Real Estate)", info: "8 garage acquistabili da smartphone ($160k totali)", cat: "misc" },
      { x: 32.5, y: 36.2, name: "Port Gellhorn — Garage Storia", info: "Sbloccato con Daily Driver (+ posti extra)", cat: "misc" }
    ]
  },
  {
    id: "t19", num: 19, en: "On the Spot", it: "Ci metto un secondo",
    tier: "Bronzo", type: "FREE-ROAM", primaryChapter: "3", isExtra: true,
    chapterLabel: "Avvio Cap. 2 ('Moses') » Completamento Cap. 3+", character: "Entrambi",
    where: "Officina di Moses (Port Gellhorn) o Pay 'n' Spray",
    shortDesc: "Registra 10 veicoli sull'app Scooter Bros.",
    howTo: "Dopo 'Moses' (Cap. 2) ottieni l'app Scooter Bros. Compra abbastanza garage (vedi #18 Posto riservato) per avere almeno 10 posti liberi, poi porta auto o moto economiche rubate da Moses a Port Gellhorn (o in qualsiasi Pay 'n' Spray dal Cap. 3) e seleziona 'Respray' » 'Register'.",
    progress: { target: 10, unit: "veicoli registrati", step: 1 },
    pins: [
      { x: 31.2, y: 35.8, name: "Officina di Moses (Port Gellhorn)", info: "Respray » Register per registrare i veicoli su Scooter Bros", cat: "misc" },
      { x: 68.0, y: 53.0, name: "Pay 'n' Spray — Vice City", info: "Dal Cap. 3 registra anche veicoli con Standard Tracker", cat: "misc" }
    ]
  },
  {
    id: "t20", num: 20, en: "Spin On This!", it: "Centrifugami questo!",
    tier: "Bronzo", type: "SECONDARIA", primaryChapter: "3", isExtra: true,
    chapterLabel: "Dal Capitolo 3 ('Here, Kitty Kitty') — SOLO JASON", character: "Jason",
    where: "Vice City — Laboratori sintetici (icone viola)",
    shortDesc: "Distruggi i laboratori sintetici e completa la finale di Tyrone.",
    howTo: "Esclusivo di Jason! Dopo la missione 'Here, Kitty Kitty' nel Cap. 3 compaiono icone viola dei Synthetic Labs a Vice City ('Take Out Kitty Litter'). Distruggili finché Tyrone non ti affida la missione conclusiva 'Spin On This (Shut Down the Labs)'.",
    progress: { target: 2, unit: "fasi di Tyrone", step: 1 },
    subtasks: ["1. Take Out Kitty Litter (Distruggi i laboratori)", "2. Spin On This (Shut Down the Labs)"],
    pins: [{ x: 64.2, y: 52.8, name: "Laboratori Sintetici (Tyrone)", info: "Solo Jason: distruggi i Kitty Litter Labs a Vice City", cat: "side" }]
  },
  {
    id: "t21", num: 21, en: "This Was No Boat Accident", it: "Ci serve una barca più grossa",
    tier: "Bronzo", type: "SECONDARIA", primaryChapter: "3", isExtra: true,
    chapterLabel: "Avvio Cap. 1 ('Island Dreams') » Finale nel Cap. 3", character: "Jason",
    where: "Key Lento — Negozio di Kenton (icona verde 'KR') & Relitti",
    shortDesc: "Completa le immersioni dei tesori e la missione finale di Kenton.",
    howTo: "Iniziabile dal Cap. 1 dopo 'Island Dreams' al negozio di Kenton (KR) a Key Lento. Usa il metal detector sott'acqua sui relitti (icone forziere viola). Nota: dopo il Cap. 1 Kenton sparisce temporaneamente ma torna nei Cap. 2–3 (chiama Brian con Jason per accelerare) fino alla finale 'Maritime Dispute'.",
    progress: { target: 3, unit: "missioni di Kenton", step: 1 },
    subtasks: [
      "1. Search the Dive Sites (Primi 3 relitti + successivi)",
      "2. Check in with Kenton",
      "3. Maritime Dispute (dal Cap. 3) — Sblocca Trofeo!"
    ],
    pins: [
      { x: 56.8, y: 86.5, name: "Negozio di Kenton (KR — Key Lento)", info: "Centro delle immersioni e missione finale Maritime Dispute", cat: "side" },
      { x: 49.5, y: 84.5, name: "Siti di Immersione / Relitti", info: "33 relitti subacquei totali richiesti per il 100%", cat: "side" }
    ]
  },
  {
    id: "t22", num: 22, en: "Sneakthief", it: "Mani di fata",
    tier: "Bronzo", type: "RAPINA", primaryChapter: "3", isExtra: true,
    chapterLabel: "Dal Capitolo 3 ('Yasmani's Jewelry Jobs')", character: "Entrambi",
    where: "Vice City — Richardson Jewelry & Diamonds",
    shortDesc: "Rapina una gioielleria in stealth senza far scattare l'allarme.",
    howTo: "Dopo 'Yasmani's Jewelry Jobs' hai la Snap Gun nell'inventario. Vai sul retro di Richardson Jewelry & Diamonds a Vice City, scassina silenziosamente la porta con la Snap Gun (NON sfondarla), trova il biglietto col codice della cassaforte, svuotala, distruggi le riprese di sicurezza e disattiva l'allarme prima di uscire.",
    pins: [{ x: 70.2, y: 54.0, name: "Richardson Jewelry & Diamonds", info: "Entra dal retro con Snap Gun, svuota cassaforte, distruggi video e allarme", cat: "heist" }]
  },
  {
    id: "t23", num: 23, en: "Retail Therapy", it: "Shopping compulsivo",
    tier: "Bronzo", type: "RAPINA", primaryChapter: "3", isExtra: true,
    chapterLabel: "Dal Cap. 2 ('Coffee Break') • Ottimale nel Cap. 3", character: "Coppia",
    where: "Nord di Vice City — Le 3 Gioiellerie vicine",
    shortDesc: "Rapina 3 negozi di fila con il partner senza perdere le stelle.",
    howTo: "Chiama il partner, equipaggia giubbotto antiproiettile, bombe adesive e Adrenalina. Colpisci 3 negozi rapinabili di fila (icone verdi — le 3 gioiellerie a nord di Vice City sono vicinissime!) mantenendo SEMPRE il ricercato lampeggiante rosso/blu. Svuota qualche vetrina e la cassaforte sul retro; se non scatta dopo 30s, colpisci un 4° negozio.",
    progress: { target: 3, unit: "negozi di fila", step: 1 },
    pins: [{ x: 68.5, y: 48.8, name: "3 Gioiellerie Nord Vice City", info: "Rapinale in sequenza con il partner mantenendo le stelle lampeggianti", cat: "heist" }]
  },
  {
    id: "t24", num: 24, en: "Bad Luck, I Guess", it: "Sfortuna, forse",
    tier: "Bronzo", type: "RAPINA", primaryChapter: "3", isExtra: true,
    chapterLabel: "Dal Capitolo 3 ('Credit Check') — SOLO LUCIA", character: "Lucia",
    where: "Vice City — Little Cuba (Payday Loans del Prologo)",
    shortDesc: "Rapina di nuovo il Payday Loans del Prologo con Lucia e fuggi a piedi.",
    howTo: "Dopo 'Credit Check' vai DA SOLA con Lucia (senza Jason!) al Payday Loans di Little Cuba rapinato nel Prologo. Punta l'arma alla cassa, elimina la sicurezza, sfonda la porta, svuota tutte e 3 le casse e FUGGI A PIEDI fuori dalla zona di ricerca della polizia (non usare alcun veicolo!).",
    pins: [{ x: 62.6, y: 54.6, name: "Payday Loans — Little Cuba", info: "Solo Lucia, svuota le 3 casse e scappa esclusivamente A PIEDI", cat: "heist" }]
  },
  {
    id: "t25", num: 25, en: "Capital Offense", it: "Corsia preferenziale",
    tier: "Bronzo", type: "FREE-ROAM", primaryChapter: "3", isExtra: true,
    chapterLabel: "Dal Capitolo 3 ('Clonin' Keys, Makin' Gs')", character: "Entrambi",
    where: "Sud di Vice City — Showroom automobilistico",
    shortDesc: "Ruba la Banshee blu dallo showroom sfondando la vetrina.",
    howTo: "Omaggio a GTA III! Dopo aver sbloccato il Key Cloner nella missione 'Clonin' Keys, Makin' Gs', entra nello showroom a sud di Vice City, hackera specificamente la Banshee BLU (non altre auto!), accelera sfondando la vetrina e guida lungo la strada finché non appare il trofeo.",
    pins: [{ x: 68.0, y: 63.2, name: "Showroom Banshee Blu (Sud Vice City)", info: "Usa Key Cloner sulla Banshee BLU e sfonda la vetrina!", cat: "misc" }]
  },
  {
    id: "t26", num: 26, en: "Supply & Demand", it: "Domanda e offerta",
    tier: "Bronzo", type: "SECONDARIA", primaryChapter: "3", isExtra: true,
    chapterLabel: "Dal Capitolo 3 ('Clonin' Keys, Makin' Gs')", character: "Entrambi",
    where: "Vice City — Garage di Randy (Wish List 16 auto)",
    shortDesc: "Completa la Wish List e la missione finale 'Delivery Day' per Randy.",
    howTo: "Usa l'app WAiNK per scansionare le sportive e vedere se sono nella Wish List di Randy (16 auto, tracciabili in Mappa » Rapine » Randy's Wish List). Rubale col Key Cloner e consegnale intatte ($35k+ l'una — ti farà completare gratis anche i $200k veicoli ricettati del 100%!) fino a 'Delivery Day'.",
    progress: { target: 5, unit: "missioni di Randy", step: 1 },
    subtasks: [
      "1. Randy's Wish List (Consegne auto sportive)",
      "2. Steal the Coquette D10",
      "3. Dale Mamba (Steal Declasse Mamba GT)",
      "4. Mansion Thrax (Steal Truffade Thrax)",
      "5. Delivery Day (Meet Randy) — Sblocca Trofeo!"
    ],
    pins: [{ x: 65.5, y: 58.0, name: "Garage di Randy (Vice City)", info: "Consegna le auto della Wish List fino a 'Delivery Day'", cat: "side" }]
  },
  {
    id: "t27", num: 27, en: "Road to Rehabilitation", it: "Percorso di riabilitazione",
    tier: "Bronzo", type: "SECONDARIA", primaryChapter: "3", isExtra: true,
    chapterLabel: "Dal Capitolo 3 — SOLO LUCIA", character: "Lucia",
    where: "Belville (Leonard County) — Casa di Andy",
    shortDesc: "Completa tutte e 5 le missioni secondarie di Andy con Lucia.",
    howTo: "Questline esclusiva di Lucia! Durante il Capitolo 3 Andy ti chiamerà e ti invierà il suo indirizzo a Belville. Completa tutte e 5 le missioni fino a 'Puff Puff Pass' (tutte disponibili anche post-storia).",
    progress: { target: 5, unit: "missioni di Andy", step: 1 },
    subtasks: [
      "1. Climbing the Cellerichain (Parti 1–3)",
      "2. Pay the Cellerica Fee",
      "3. Peach! (Cellerica Initiation)",
      "4. Read the Label (Retrieve the Van)",
      "5. Puff Puff Pass — Sblocca Trofeo!"
    ],
    pins: [{ x: 64.0, y: 39.5, name: "Casa di Andy (Belville)", info: "Solo Lucia: 5 missioni Cellerica fino a 'Puff Puff Pass'", cat: "side" }]
  },
  {
    id: "t28", num: 28, en: "Dime on the Dollar", it: "Un centesimo dopo l’altro",
    tier: "Bronzo", type: "RAPINA", primaryChapter: "3", isExtra: true,
    chapterLabel: "Dal Capitolo 3 ('Credit Check') • Rapido nel Cap. 4", character: "Entrambi",
    where: "Ricettatore Yasmani (Vice City paga le tariffe migliori)",
    shortDesc: "Guadagna $250.000 riciclando banconote segnate (Marked Bills).",
    howTo: "Dopo 'Credit Check' ottieni il Dye Pack Jammer. Rapina Banche e Payday Loans e consegna le banconote segnate a Yasmani (paga meglio di tutti). È cumulativo e lo otterrai quasi subito nel Cap. 4 svaligiando i Caveau Bancari (fino a $205.000 a colpo!).",
    progress: { target: 250, unit: "mila $ riciclati", step: 10 },
    pins: [{ x: 66.8, y: 55.2, name: "Ricettatore Yasmani (Vice City)", info: "Porta qui le Marked Bills per la massima resa fino a $250.000", cat: "heist" }]
  },
  {
    id: "t29", num: 29, en: "Break the Bank", it: "Sbanca tutto",
    tier: "Bronzo", type: "STORIA", primaryChapter: "3", isExtra: false,
    chapterLabel: "Capitolo 3 — Gran Colpo finale", character: "Entrambi",
    where: "Vice City — Missione 'Il colpo del cartello'",
    shortDesc: "Completa il grande colpo 'Il colpo del cartello'.",
    howTo: "Trofeo automatico di storia al completamento del grande colpo alla Sinfrontera National Bank nella chiusura del Capitolo 3.",
    pins: [{ x: 71.2, y: 56.2, name: "Il colpo del cartello (Vice City)", info: "Grande colpo principale del Capitolo 3", cat: "story" }]
  },
  {
    id: "t30", num: 30, en: "Vice City, Baby!", it: "Vice City, baby!",
    tier: "Bronzo", type: "STORIA", primaryChapter: "3", isExtra: false,
    chapterLabel: "Fine Capitolo 3 (sblocco inizio Cap. 4)", character: "Entrambi",
    where: "Ocean Beach — Missioni 'Ocean Beach' & 'Another Life'",
    shortDesc: "Completa interamente il Capitolo 3.",
    howTo: "Trofeo automatico di storia, impossibile da mancare. Si sblocca completando le prime due missioni del Capitolo 4 ('Ocean Beach' e 'Another Life').",
    pins: [{ x: 85.4, y: 53.5, name: "Ocean Beach (Fine Cap. 3)", info: "Sblocco automatico all'inizio del Capitolo 4", cat: "story" }]
  },

  // ═══════════════ CAPITOLO 4 ═══════════════
  {
    id: "t31", num: 31, en: "Family Matters", it: "Questioni di famiglia",
    tier: "Bronzo", type: "STORIA", primaryChapter: "4", isExtra: false,
    chapterLabel: "Capitolo 4 — Missione principale", character: "Entrambi",
    where: "Vice City — Missione 'Un gioco da ragazzi'",
    shortDesc: "Completa la missione principale 'Un gioco da ragazzi'.",
    howTo: "Trofeo automatico di storia nel Capitolo 4: si sblocca completando 'Un gioco da ragazzi (Rescue Rafa from Kidnappers)'.",
    pins: [{ x: 69.5, y: 51.5, name: "Un gioco da ragazzi (Vice City)", info: "Missione principale Capitolo 4", cat: "story" }]
  },
  {
    id: "t32", num: 32, en: "DWNFALL", it: "DWNFALL",
    tier: "Bronzo", type: "STORIA", primaryChapter: "4", isExtra: false,
    chapterLabel: "Capitolo 4 — Missione principale", character: "Entrambi",
    where: "Vice City — Missione 'Le star'",
    shortDesc: "Completa la missione principale 'Le star'.",
    howTo: "Trofeo automatico legato alla progressione della storia nel Capitolo 4 ('Le star — Help With The Launch Party').",
    pins: [{ x: 84.8, y: 51.2, name: "Le star (Vice Beach)", info: "Missione principale Capitolo 4", cat: "story" }]
  },
  {
    id: "t33", num: 33, en: "Hi-Jacked", it: "Muscoli in volo",
    tier: "Bronzo", type: "STORIA", primaryChapter: "4", isExtra: false,
    chapterLabel: "Capitolo 4 — Colpo all'Aeroporto", character: "Entrambi",
    where: "VCIA — Missione 'Ultima chiamata al VCIA'",
    shortDesc: "Completa il colpo principale 'Ultima chiamata al VCIA'.",
    howTo: "Trofeo automatico di trama al termine del grande colpo all'aeroporto internazionale di Vice City ('Ultima chiamata al VCIA — Airport Heist').",
    pins: [{ x: 56.0, y: 58.6, name: "Ultima chiamata al VCIA (Aeroporto)", info: "Colpo all'aeroporto del Capitolo 4", cat: "story" }]
  },
  {
    id: "t34", num: 34, en: "A Classic Blitz Play", it: "Un classico blitz",
    tier: "Bronzo", type: "RAPINA", primaryChapter: "4", isExtra: true,
    chapterLabel: "Cap. 4 (Auto in 'That's Where The Money Is…') • Anche Cap. 3", character: "Entrambi",
    where: "Vice City — Furgoni blindati vicino alle grandi banche",
    shortDesc: "Rapina un furgone blindato e semina la zona 'heat'.",
    howTo: "Si sblocca AUTOMATICAMENTE durante la missione opzionale di fine Cap. 4 'That's Where The Money Is…' (che introduce i caveau bancari). Puoi anche anticiparlo nel Cap. 3 bloccando un furgone blindato a Vice City, piazzando una bomba adesiva sul portellone posteriore e seminando la zona rossa 'heat'.",
    pins: [{ x: 70.5, y: 56.8, name: "Furgoni Blindati (Downtown VC)", info: "Automatico in 'That's Where The Money Is…' o con bomba adesiva", cat: "heist" }]
  },
  {
    id: "t35", num: 35, en: "Maximum Withdrawal", it: "Prelievo massimo",
    tier: "Argento", type: "RAPINA", primaryChapter: "4", isExtra: true,
    chapterLabel: "Fine Capitolo 4 ('That's Where The Money Is…') » Post-Game", character: "Coppia",
    where: "8 Grandi Banche di Vice City (ne servono 5 / 8 per il 100%)",
    shortDesc: "Svaligia 5 Caveau Bancari con il partner e fuggi.",
    howTo: "Dopo 'That's Where The Money Is…', compra soffiate sui furgoni blindati da Yasmani ($10.000). Pedina il furgone fino alla grande banca, entra nel caveau appena la guardia lo apre, passa una borsa al partner e fuggi dalle 4 stelle su una moto veloce, poi cambia veicolo. Fruttano fino a $205.000 a colpo! Per il 100% vanno svaligiati tutti e 8.",
    progress: { target: 8, unit: "caveau (5 trofeo / 8 100%)", step: 1 },
    subtasks: [
      "1. Fleeca — VCIA ($100k–$150k)",
      "2. Fleeca — Tequesta ($65k–$110k)",
      "3. Lombank — Downtown ($135k–$205k)",
      "4. Fleeca — Downtown ($100k–$150k)",
      "5. Lombank — Ocean Beach ($135k–$205k)",
      "6. Grande Banca #6 (Vice City)",
      "7. Grande Banca #7 (Vice City)",
      "8. Grande Banca #8 (Vice City)"
    ],
    pins: [
      { x: 57.5, y: 58.2, name: "Caveau: Fleeca VCIA", info: "Bottino $100k–$150k — porta il partner", cat: "heist" },
      { x: 66.5, y: 59.8, name: "Caveau: Fleeca Tequesta", info: "Bottino $65k–$110k", cat: "heist" },
      { x: 71.4, y: 56.0, name: "Caveau: Lombank & Fleeca Downtown", info: "Bottino fino a $205k", cat: "heist" },
      { x: 85.8, y: 55.6, name: "Caveau: Lombank Ocean Beach", info: "Bottino fino a $205k", cat: "heist" }
    ]
  },
  {
    id: "t36", num: 36, en: "Top Of The World, Ma", it: "Sulla vetta del mondo, ma’",
    tier: "Bronzo", type: "STORIA", primaryChapter: "4", isExtra: false,
    chapterLabel: "Fine Capitolo 4 — Ultima missione", character: "Entrambi",
    where: "Vice City — Missione 'Starting From Zero'",
    shortDesc: "Completa interamente il Capitolo 4.",
    howTo: "Trofeo automatico di storia al termine dell'ultima missione del Capitolo 4 ('Starting From Zero').",
    pins: [{ x: 72.5, y: 54.0, name: "Starting From Zero (Fine Cap. 4)", info: "Sblocco automatico chiusura Capitolo 4", cat: "story" }]
  },

  // ═══════════════ CAPITOLO 5 ═══════════════
  {
    id: "t37", num: 37, en: "Snow Storm", it: "Coltre bianca",
    tier: "Bronzo", type: "STORIA", primaryChapter: "5", isExtra: false,
    chapterLabel: "Capitolo 5 — Missione principale", character: "Entrambi",
    where: "Leonida — Missione 'Operazione Savage Glory'",
    shortDesc: "Completa 'Operazione Savage Glory' nel Capitolo 5.",
    howTo: "Trofeo automatico della storia durante il Capitolo 5. Completarla sblocca anche 2 garage gratuiti di storia: NE 15th Street Garage (2 posti) e Pegassi Residences Garage (3 posti).",
    pins: [{ x: 73.0, y: 50.5, name: "Operazione Savage Glory (Cap. 5)", info: "Sblocca trofeo + 2 garage extra gratuiti", cat: "story" }]
  },
  {
    id: "t38", num: 38, en: "You Gotta Know When to Get Off", it: "Devi sapere quando scendere",
    tier: "Oro", type: "STORIA", primaryChapter: "5", isExtra: false,
    chapterLabel: "Fine Capitolo 5 — Missione Finale", character: "Entrambi",
    where: "Leonida — Missione 'The End of the Road'",
    shortDesc: "Completa l'ultima missione della campagna principale.",
    howTo: "Trofeo d'Oro automatico! Completata la storia verrai riportato in Free-Roam con tutta Leonida aperta, tutti i personaggi secondari disponibili e si sbloccherà la Checklist ufficiale in Progress » Stats » 100% Completion.",
    pins: [{ x: 69.0, y: 57.5, name: "The End of the Road (Finale Storia)", info: "Trofeo d'Oro + sblocco Checklist 100% in Free-Roam", cat: "story" }]
  },

  // ═══════════════ POST-GAME & EXTRA (QUALSIASI CAPITOLO) ═══════════════
  {
    id: "t39", num: 39, en: "The Goodtime State", it: "Lo Stato del divertimento",
    tier: "Bronzo", type: "FREE-ROAM", primaryChapter: "post", isExtra: true,
    chapterLabel: "Qualsiasi Cap. » Post-Game (in aereo)", character: "Entrambi",
    where: "Intera mappa dello Stato di Leonida",
    shortDesc: "Dirada completamente tutta la nebbia dalla mappa di Leonida.",
    howTo: "Prendi un aereo veloce (es. al VCIA o negli aeroporti secondari) e sorvola sistematicamente tutte le zone ancora coperte dalla nebbia nera fino a rivelare il 100% della mappa, isole comprese.",
    progress: { target: 5, unit: "contee esplorate", step: 1 },
    subtasks: ["Mariana County & Leonida Keys", "Vice-Dale County (Vice City)", "Kelly County", "Leonard County", "Lummox County"],
    pins: [{ x: 52.0, y: 45.0, name: "Centro Leonida (Esplorazione Totale)", info: "Sorvola tutte e 5 le contee e le isole per rimuovere la nebbia", cat: "misc" }]
  },
  {
    id: "t40", num: 40, en: "Whip It Good", it: "Quattro(cento) ruote",
    tier: "Bronzo", type: "COLLEZIONABILI", primaryChapter: "post", isExtra: true,
    chapterLabel: "Dal Cap. 1 » Post-Game (WAiNK)", character: "Entrambi",
    where: "Strade trafficate, porti e aeroporti di tutta Leonida",
    shortDesc: "Scopri 100 veicoli su 557 scansionandoli con l'app WAiNK.",
    howTo: "Non serve guidarli! Posizionati lungo una strada trafficata di Vice City, apri WAiNK e scansiona auto, moto, barche, elicotteri e aerei. Per il 100% servono 200/277 modelli base, quindi arriverà naturalmente.",
    progress: { target: 200, unit: "veicoli WAiNK (100 trofeo / 200 100%)", step: 5 },
    pins: [{ x: 70.0, y: 55.0, name: "Viali Trafficati Vice City", info: "Scansiona auto, moto, barche e aerei con l'app WAiNK", cat: "collectible" }]
  },
  {
    id: "t41", num: 41, en: "Treat Yo Self", it: "Trattati bene",
    tier: "Bronzo", type: "FREE-ROAM", primaryChapter: "post", isExtra: true,
    chapterLabel: "Dal Cap. 1 » Post-Game", character: "Entrambi",
    where: "Tutti i negozi di Leonida (Ammu-Nation, Mod Shop, Tatuaggi…)",
    shortDesc: "Spendi $100.000 cumulativi nei negozi di Leonida.",
    howTo: "Spendi un totale di $100.000 tra Ammu-Nation (24), Mod Shop (14), Pay 'n' Spray (19), negozi vestiti (67), calzature (17), saloni (18), tatuatori (11) ed elettronica (15). Armi, modifiche auto e tatuaggi sono il modo più veloce.",
    progress: { target: 100, unit: "mila $ spesi", step: 5 },
    pins: [{ x: 71.0, y: 53.5, name: "Distretto Shopping & Mod Shop VC", info: "Armi, tuning auto e tatuaggi accelerano i $100.000", cat: "misc" }]
  },
  {
    id: "t42", num: 42, en: "Master of None", it: "Tuttofare",
    tier: "Bronzo", type: "ATTIVITÀ", primaryChapter: "post", isExtra: true,
    chapterLabel: "Dal Cap. 1 » Post-Game", character: "Entrambi",
    where: "Tutta Leonida (Filtro Mappa: Attività — manubrio blu)",
    shortDesc: "Prova almeno una volta ciascuna delle 9 categorie di attività.",
    howTo: "Completa almeno 1 volta ognuna delle 9 attività monitorate in Progress » Activities. Spuntale mano a mano qui sotto: lavorando agli altri trofei si sblocca praticamente da solo!",
    progress: { target: 9, unit: "attività provate", step: 1 },
    subtasks: [
      "1. Pesca (Fishing)",
      "2. Caccia (Hunting)",
      "3. Golf / Mini Golf",
      "4. Poligono di tiro (Shooting Range)",
      "5. Biliardo (batti 1 avversario)",
      "6. Basket (fai canestro)",
      "7. Videogiochi (gioca 1 arcade)",
      "8. Vinci 1 Gara / Race Challenge / Drone Race",
      "9. Fai 1 Acrobazia di ogni tipo (Jump, Bridge, Knife, Base)"
    ],
    pins: [{ x: 81.5, y: 48.0, name: "Leaf Links Golf & Attività VC", info: "Usa filtro mappa blu per trovare tutte le 9 attività", cat: "activity" }]
  },
  {
    id: "t43", num: 43, en: "Positive Mental Attitude", it: "Mentalità positiva",
    tier: "Bronzo", type: "COLLEZIONABILI", primaryChapter: "post", isExtra: true,
    chapterLabel: "Dal Cap. 2 » Post-Game (Jason + Lucia)", character: "Coppia",
    where: "10 Spot di Meditazione in Mariana, Kelly, Lummox e Leonard",
    shortDesc: "Medita in tutti gli spot di meditazione di Leonida (18 meditazioni).",
    howTo: "Ci sono 18 meditazioni in 10 luoghi (puoi fare ogni luogo con sia Jason che Lucia = +2). Il 10° spot (Ascent Mountain) appare sulla mappa solo dopo aver completato gli altri! La meditazione del Cap. 1 a casa di Jason NON è richiesta.",
    progress: { target: 18, unit: "meditazioni (15 per 100%)", step: 1 },
    subtasks: [
      "Smooth Sand — Ovest Capri (Mariana) [Jason+Lucia]",
      "Swamp — Buckskin Swamp molo torre (Kelly) [J+L]",
      "Worn Stone — Camp Moonflower (Kelly) [J+L]",
      "Red Rocks — Manifest Canyon (Kelly) [J+L]",
      "Water Wheel — Sud Moreau mulino (Lummox) [J+L]",
      "Jutting Cliff — Mount Kalaga (Lummox) [J+L]",
      "Waterfall — NO Tallaloko cascata (Lummox) [J+L]",
      "Seaside — Spiaggia est Waning Sands (Leonard) [J+L]",
      "Ascent Mountain — Spot finale Lummox (appare ultimo!)"
    ],
    pins: [
      { x: 34.5, y: 72.8, name: "Meditazione: Smooth Sand (Capri)", info: "Banco di sabbia a ovest di Capri", cat: "meditation" },
      { x: 47.5, y: 46.8, name: "Meditazione: Buckskin Swamp", info: "Molo di legno vicino alla torre di guardia", cat: "meditation" },
      { x: 45.2, y: 48.8, name: "Meditazione: Worn Stone", info: "Riva dell'Emerald River a Camp Moonflower", cat: "meditation" },
      { x: 30.8, y: 46.2, name: "Meditazione: Red Rocks", info: "Incrocio binari e autostrada a Manifest Canyon", cat: "meditation" },
      { x: 45.5, y: 23.8, name: "Meditazione: Water Wheel (Moreau)", info: "Mulino in rovina a sud di Moreau", cat: "meditation" },
      { x: 51.8, y: 19.6, name: "Meditazione: Jutting Cliff (Mt. Kalaga)", info: "Torre affacciata sulla miniera", cat: "meditation" },
      { x: 58.2, y: 15.8, name: "Meditazione: Waterfall (Tallaloko)", info: "A nord-ovest di Tallaloko sopra la cascata", cat: "meditation" },
      { x: 75.5, y: 36.2, name: "Meditazione: Seaside (Waning Sands)", info: "Scoglio sulla spiaggia a est di Waning Sands", cat: "meditation" },
      { x: 50.0, y: 17.0, name: "Meditazione #10: Ascent Mountain", info: "Appare sulla mappa dopo aver completato tutte le altre!", cat: "meditation" }
    ]
  },
  {
    id: "t44", num: 44, en: "Pest Control", it: "Disinfestazione",
    tier: "Bronzo", type: "RAPINA", primaryChapter: "post", isExtra: true,
    chapterLabel: "Dal Cap. 1 » Post-Game", character: "Entrambi",
    where: "Tutta Leonida — Icone gialle (9 Gang / 39 Operazioni totali)",
    shortDesc: "Rapina almeno 1 Operazione Illegale per ognuna delle 9 gang.",
    howTo: "Le Operazioni Illegali compaiono con icona gialla quando ti avvicini. Per questo trofeo ne basta 1 per ciascuna delle 9 gang (controlla Progress » Gangs), MA per il 100% devi ripulire tutte e 39 le operazioni: usa lo slider qui sotto per segnare 1, 2, 3… fino a 39!",
    progress: { target: 39, unit: "operazioni gang (9 gang / 39 per 100%)", step: 1 },
    pins: [
      { x: 54.4, y: 36.8, name: "Operazioni Gang — Ambrosia / Kelly", info: "Icone gialle (39 operazioni totali divise in 9 gang)", cat: "gang" },
      { x: 64.5, y: 53.5, name: "Operazioni Gang — Vice City", info: "Monitora ogni gang in Progress » Gangs", cat: "gang" },
      { x: 32.2, y: 37.5, name: "Operazioni Gang — Port Gellhorn", info: "Include Kingpin Bowling (#11)", cat: "gang" }
    ]
  },
  {
    id: "t45", num: 45, en: "Strangers & Freaks", it: "Sconosciuti e folli",
    tier: "Argento", type: "SECONDARIA", primaryChapter: "post", isExtra: true,
    chapterLabel: "Dal Cap. 1 » Post-Game (tutte in Free-Roam)", character: "Entrambi",
    where: "Tutta Leonida — 8 serie valide tra le 9 confermate",
    shortDesc: "Completa 8 filoni di missioni di Sconosciuti e Folli validi.",
    howTo: "ATTENZIONE: Andy, Billy, Tyrone, Kenton e Moses NON contano per questo trofeo! Completa 8 qualsiasi tra le 9 serie confermate qui sotto (tutte completabili anche dopo la storia).",
    progress: { target: 8, unit: "serie Sconosciuti completate", step: 1 },
    subtasks: [
      "Kirk — Skunk Ape / Mr. Mangrove (Cap. 1+, notte)",
      "Kyle — McKittrick Farm & Chemicals (Cap. 2+)",
      "Alvan — Gellhorn's Missing Tourists (Cap. 2+)",
      "Yago — Street Races & Brother to Brother (Cap. 3+)",
      "Papa Audacity — Unknown Stuntman (Cap. 3+)",
      "Pilot Pete — The Last Mile (Cap. 4+, solo Jason)",
      "Dr. Merle — No Flushers / Frank's Waffles (Qualsiasi Cap.)",
      "Freddie — Retest Freddie's Defenses (Qualsiasi Cap.)",
      "Dodos Rising — Protesters (Chimp, Orca, Fracking)"
    ],
    pins: [
      { x: 47.0, y: 69.0, name: "Kirk (Skunk Ape — Grassrivers)", info: "Missioni notturne Skunk Apeology 101", cat: "side" },
      { x: 39.5, y: 39.0, name: "Kyle (McKittrick Farm — Kelly)", info: "3 missioni fino a 'Buddy?'", cat: "side" },
      { x: 33.5, y: 39.5, name: "Alvan (Port Gellhorn)", info: "Gellhorn's Missing Tourists", cat: "side" },
      { x: 67.5, y: 51.5, name: "Yago (Vice City — Street Races)", info: "Attivabile dopo 'Dealer's Choice' nel Cap. 3", cat: "side" },
      { x: 60.5, y: 23.0, name: "Pilot Pete (Solo Jason — Cap. 4+)", info: "Consegne aeree da Southpoint Airfield", cat: "side" }
    ]
  },
  {
    id: "t46", num: 46, en: "Don’t Touch My Deck", it: "Non toccare il mio mazzo",
    tier: "Argento", type: "COLLEZIONABILI", primaryChapter: "post", isExtra: true,
    chapterLabel: "Dal Cap. 1 » Post-Game (alcune porte Cap. 3)", character: "Entrambi",
    where: "Tutta Leonida — 18 Set (480 carte) • Vai nel tab 'Carte'!",
    shortDesc: "Completa 3 set di Carte Collezionabili (15 set per il 100%).",
    howTo: "Ci sono 18 Set per 480 carte uniche (set più veloci: Backyard Wrestling 12 carte, Delights Dancers 18 carte). Vai nel tab 'CARTE (480)' in basso o sulla Mappa Interattiva per vedere TUTTE le posizioni precise carta per carta e spuntarle! Puoi vendere le carte nei Pawn Shop senza perdere il conteggio.",
    progress: { target: 15, unit: "set completati (3 trofeo / 15 100%)", step: 1 },
    pins: [
      { x: 56.5, y: 72.5, name: "Carte Collezionabili — Hamlet / Mariana", info: "Apri il tab 'Carte' o filtra 'Carte' sulla Mappa per tutti i 480 punti!", cat: "collectible" },
      { x: 70.5, y: 54.5, name: "Carte Collezionabili — Vice City", info: "18 set completi consultabili e spuntabili nell'app", cat: "collectible" }
    ]
  },
  {
    id: "t47", num: 47, en: "You WAiNKer!", it: "Scansionamelo tutto!",
    tier: "Argento", type: "COLLEZIONABILI", primaryChapter: "post", isExtra: true,
    chapterLabel: "Dal Cap. 1 » Post-Game", character: "Entrambi",
    where: "Tutta Leonida — 108 punti scansionabili (ne servono 100)",
    shortDesc: "Scansiona 100 luoghi con l'app WAiNK camminando a piedi.",
    howTo: "Quando cammini a piedi vicino a un punto scansionabile compare un avviso su schermo: apri WAiNK e scansiona. Ci sono 108 luoghi in 5 categorie (31 Landmarks, 35 Curiosities, 23 Sculptures, 4 Peewees Billboards, 15 No Flusher Tags): ne bastano 100 qualsiasi.",
    progress: { target: 100, unit: "luoghi WAiNK scansionati", step: 1 },
    pins: [
      { x: 71.0, y: 55.5, name: "WAiNK Scans — Vice City", info: "Landmarks, Sculptures, Curiosities e No Flusher Tags", cat: "collectible" },
      { x: 46.0, y: 73.5, name: "WAiNK Scans — Mariana & Keys", info: "Cammina a piedi per ricevere il popup di scansione", cat: "collectible" }
    ]
  },
  {
    id: "t48", num: 48, en: "Earn Cash, Not Kudos", it: "Guadagna i soldi, non la gloria",
    tier: "Bronzo", type: "ATTIVITÀ", primaryChapter: "post", isExtra: true,
    chapterLabel: "Dal Cap. 2 » Post-Game", character: "Entrambi",
    where: "6 Circuiti / Serie in tutta Leonida (40 gare uniche)",
    shortDesc: "Vinci 20 gare uniche diverse (30 richieste per il 100%).",
    howTo: "Ci sono 40 gare uniche in 6 serie: vinci una gara in una località per sbloccare la successiva. Ne servono 20 per il trofeo e 30 per il 100% (puoi saltare le 10 più difficili).",
    progress: { target: 30, unit: "gare vinte (20 trofeo / 30 100%)", step: 1 },
    subtasks: [
      "Hit 'N Run VC — 9 gare (Vice City, Cap. 3)",
      "Animal Crackers — 8 gare (Lummox & Mariana)",
      "Gellhorn Int. Raceway — 11 gare (Sud Port Gellhorn)",
      "Boone Speedway — 2 gare (SO Hamlet)",
      "Ambrosia Raceway — 2 gare (Nord Ambrosia)",
      "Thrillbilly Mud Club — 8 gare (Kelly County, Cap. 2)"
    ],
    pins: [
      { x: 67.8, y: 51.2, name: "Hit 'N Run VC (9 Gare)", info: "Salton, La Perle, Ocean Beach, Gloriana Key", cat: "activity" },
      { x: 34.5, y: 41.5, name: "Gellhorn Int. Raceway (11 Gare)", info: "Sud di Port Gellhorn (serie Keep it PG)", cat: "activity" },
      { x: 55.2, y: 73.2, name: "Boone Speedway (2 Gare)", info: "Sud-ovest di Hamlet", cat: "activity" },
      { x: 54.0, y: 34.8, name: "Ambrosia Raceway (2 Gare)", info: "Nord di Ambrosia — Demolition Races", cat: "activity" },
      { x: 40.8, y: 29.5, name: "Thrillbilly Mud Club (8 Gare)", info: "6 Dirt Track + 2 Oval Track", cat: "activity" }
    ]
  },
  {
    id: "t49", num: 49, en: "Top Fun", it: "Top Fun",
    tier: "Bronzo", type: "ATTIVITÀ", primaryChapter: "post", isExtra: true,
    chapterLabel: "Dal Cap. 1 » Post-Game", character: "Entrambi",
    where: "14 Località da sud a nord (Hamlet » Millport, incl. Dalton Island)",
    shortDesc: "Vinci 1 gara Top Fun Drone in ogni località (42 totali per 100%).",
    howTo: "Ogni località ha 3 prove a tempo (14 × 3 = 42 totali). Batti il par time nelle prime 2 per sbloccare la 3ª (sulla 3ª basta tagliare il traguardo con qualsiasi tempo per il 100%!). Tieni sempre lo stick sinistro in avanti. Usa taxi per spostarti velocemente (Dalton Island richiede barca/velivolo).",
    progress: { target: 14, unit: "località droni completate", step: 1 },
    subtasks: [
      "1. Hamlet", "2. Watson Bay", "3. Capri", "4. Buckskin Swamp",
      "5. Balsero", "6. Downtown", "7. Dalton Island (barca/aereo)",
      "8. Vice Beach", "9. Waning Sands", "10. Ambrosia",
      "11. Port Gellhorn", "12. Draper Island", "13. Moreau Sawmill", "14. Millport"
    ],
    pins: [
      { x: 56.5, y: 72.2, name: "Drone #1 — Hamlet", info: "3 prove a tempo", cat: "drone" },
      { x: 47.5, y: 76.5, name: "Drone #2 — Watson Bay", info: "3 prove a tempo", cat: "drone" },
      { x: 37.0, y: 72.5, name: "Drone #3 — Capri", info: "3 prove a tempo", cat: "drone" },
      { x: 47.8, y: 46.2, name: "Drone #4 — Buckskin Swamp", info: "3 prove a tempo", cat: "drone" },
      { x: 66.0, y: 42.5, name: "Drone #5 — Balsero", info: "3 prove a tempo", cat: "drone" },
      { x: 71.0, y: 56.5, name: "Drone #6 — Downtown", info: "3 prove a tempo", cat: "drone" },
      { x: 77.0, y: 63.5, name: "Drone #7 — Dalton Island", info: "Solo in barca o velivolo!", cat: "drone" },
      { x: 85.2, y: 49.0, name: "Drone #8 — Vice Beach", info: "3 prove a tempo", cat: "drone" },
      { x: 73.5, y: 36.5, name: "Drone #9 — Waning Sands", info: "3 prove a tempo", cat: "drone" },
      { x: 54.0, y: 36.5, name: "Drone #10 — Ambrosia", info: "3 prove a tempo", cat: "drone" },
      { x: 31.5, y: 36.5, name: "Drone #11 — Port Gellhorn", info: "3 prove a tempo", cat: "drone" },
      { x: 24.5, y: 30.5, name: "Drone #12 — Draper Island", info: "3 prove a tempo", cat: "drone" },
      { x: 45.5, y: 22.5, name: "Drone #13 — Moreau Sawmill", info: "3 prove a tempo", cat: "drone" },
      { x: 62.5, y: 21.0, name: "Drone #14 — Millport", info: "3 prove a tempo", cat: "drone" }
    ]
  },
  {
    id: "t50", num: 50, en: "The Shootist", it: "Cecchino",
    tier: "Argento", type: "ATTIVITÀ", primaryChapter: "post", isExtra: true,
    chapterLabel: "Dal Cap. 1 » Post-Game (aumenta Focus!)", character: "Lucia / Entrambi",
    where: "Griffin Shooting Range (NO VC) & Rodgers Ranch (NE Gellhorn)",
    shortDesc: "Ottieni tutte le 42 Medaglie d'Oro nei 2 Poligoni di Tiro.",
    howTo: "Compra il Waiver Pass ($5) al bancone in entrambi i poligoni (armi noleggiabili a $10). Griffin (6 percorsi = 18 ori): usa Lucia perché corre più veloce. Rodgers Ranch (6 percorsi = 24 ori): colpisci 1–2 volte al corpo e poi in testa senza mancare colpi per far salire il moltiplicatore. Aumenta permanentemente il Focus!",
    progress: { target: 42, unit: "medaglie d'oro", step: 1 },
    subtasks: [
      "Griffin: 3-Point Range (3 Ori)", "Griffin: Hook Range (3 Ori)",
      "Griffin: Loop Range (3 Ori)", "Griffin: Maze Range (3 Ori)",
      "Griffin: Compound Range (3 Ori)", "Griffin: Villa Range (3 Ori)",
      "Rodgers: Market Range (4 Ori)", "Rodgers: Zombie Range (4 Ori)",
      "Rodgers: Hunting Range (4 Ori)", "Rodgers: Saloon Range (4 Ori)",
      "Rodgers: Cops & Robbers (4 Ori)", "Rodgers: Alien Range (4 Ori)"
    ],
    pins: [
      { x: 63.8, y: 44.8, name: "Griffin Shooting Range (18 Ori)", info: "NO Vice City — 6 percorsi dinamici (consigliata Lucia)", cat: "activity" },
      { x: 37.2, y: 32.0, name: "Rodgers Ranch Shooting Range (24 Ori)", info: "NE Port Gellhorn — 6 percorsi a moltiplicatore", cat: "activity" }
    ]
  },
  {
    id: "t51", num: 51, en: "Cunning Stunts", it: "Stunt da capogiro",
    tier: "Argento", type: "ATTIVITÀ", primaryChapter: "post", isExtra: true,
    chapterLabel: "Dal Cap. 1 » Post-Game", character: "Entrambi",
    where: "Tutta Leonida — 397 Acrobazie totali (250 trofeo / 300 100%)",
    shortDesc: "Completa 250 Acrobazie (mix libero tra 4 categorie).",
    howTo: "Scegli liberamente tra: 130 Stunt Jumps, 202 Under the Bridges (le più veloci in elicottero/aereo!), 40 Knife Flights e 25 Base Jumps. Basta completare l'acrobazia una volta senza fare le sfide secondarie. Per il 100% servono 300/397.",
    progress: { target: 300, unit: "acrobazie (250 trofeo / 300 100%)", step: 5 },
    pins: [
      { x: 76.5, y: 52.0, name: "Ponti di Vice City (Under the Bridges)", info: "202 ponti totali: la categoria più rapida per arrivare a 250–300!", cat: "activity" },
      { x: 56.5, y: 86.2, name: "Ponti delle Leonida Keys", info: "Serie continua di ponti veloci da attraversare in elicottero", cat: "activity" }
    ]
  },
  {
    id: "t52", num: 52, en: "One Last Thing", it: "Un’ultima cosa…",
    tier: "Bronzo", type: "ATTIVITÀ", primaryChapter: "post", isExtra: true,
    chapterLabel: "Dal Cap. 1 » Post-Game", character: "Entrambi",
    where: "Menu Progress » Challenges (80 Sfide in 8 categorie)",
    shortDesc: "Completa 50 Sfide su 80 (70 richieste per il 100%).",
    howTo: "Tienilo tra gli ultimi obiettivi: moltissime sfide si sbloccano da sole mentre completi il resto. Avendo 80 sfide totali e servendone 70 per il 100%, puoi saltare liberamente le 10 più scomode.",
    progress: { target: 70, unit: "sfide (50 trofeo / 70 100%)", step: 1 },
    pins: [{ x: 60.0, y: 52.0, name: "Progress » Challenges (80 Sfide)", info: "Completa 50 per il trofeo e 70 per il 100%", cat: "activity" }]
  },
  {
    id: "t53", num: 53, en: "Actions Speak Louder", it: "Contano i fatti",
    tier: "Bronzo", type: "FREE-ROAM", primaryChapter: "post", isExtra: true,
    chapterLabel: "Dal Cap. 1 » Post-Game", character: "Entrambi",
    where: "Ovunque a Leonida (Attiva HUD Profilo Criminale)",
    shortDesc: "Compi 500 azioni che influenzano il Profilo Criminale.",
    howTo: "Attiva le notifiche del Profilo Criminale in Impostazioni » UI » HUD. Ogni rapina, fuga pulita o scontro fa avanzare il contatore: arriva quasi sempre da solo verso il 100%. Evita il grado permanente 'Irredeemable' finché non hai finito i trofei.",
    progress: { target: 500, unit: "azioni Profilo Criminale", step: 10 },
    pins: [{ x: 69.5, y: 56.0, name: "Profilo Criminale (Tutta Leonida)", info: "500 azioni cumulative tra rapine e incontri", cat: "misc" }]
  },
  {
    id: "t54", num: 54, en: "A Long Road", it: "Una lunga strada",
    tier: "Oro", type: "100% / FINE", primaryChapter: "post", isExtra: false,
    chapterLabel: "Post-Game — Checklist 100%", character: "Entrambi",
    where: "Menu Progress » Stats » 100% Completion",
    shortDesc: "Raggiungi il 100% nella Checklist ufficiale di completamento.",
    howTo: "Si sblocca dopo la storia (tutto ciò che hai già fatto conta!). Equivale a ~60% del gioco totale. Vai nel tab '100%' in basso per spuntare e modificare ogni singola voce (39 Gang, 22 Banche, 8 Caveau, 33 Relitti, 42 Ori Poligono, 42 Droni, 15 Cacce Bret, 300 Stunt, 200 Veicoli, 100 Animali, 70 Sfide…).",
    progress: { target: 100, unit: "% completamento", step: 1 },
    pins: [{ x: 69.0, y: 55.0, name: "Checklist 100% — Leonida", info: "Apri il tab '100%' in basso per tracciare tutte le voci", cat: "story" }]
  },
  {
    id: "t55", num: 55, en: "Vice Got a Price!", it: "Il vizio ha un prezzo!",
    tier: "Platino", type: "PLATINO", primaryChapter: "post", isExtra: false,
    chapterLabel: "Traguardo Finale — Platino", character: "Entrambi",
    where: "PlayStation 5 (1000G su Xbox Series X|S)",
    shortDesc: "Congratulazioni! Sei una leggenda della Leonida.",
    howTo: "Si sblocca automaticamente non appena hai spuntato tutti gli altri 54 trofei single-player di Grand Theft Auto VI! Nessun trofeo online e nessun DLC richiesto.",
    pins: [{ x: 86.0, y: 54.5, name: "PLATINO — Il vizio ha un prezzo!", info: "Leggenda della Leonida (55/55 Trofei)", cat: "story" }]
  }
];

// Checklist Completa 100% ('A Long Road') — tutta interattiva con barra 1, 2, 3...
window.GTA6_CHECKLIST_100 = [
  { id: "c_story",  cat: "Storia & Incarichi", title: "Storia Principale (Cap. 1–5)", target: 5, unit: "capitoli", step: 1 },
  { id: "c_opt",    cat: "Storia & Incarichi", title: "Incarichi Opzionali (icone viola / nere-rosa)", target: 100, unit: "incarichi", step: 1 },
  { id: "c_gang",   cat: "Storia & Incarichi", title: "Operazioni Illegali delle Gang", target: 39, unit: "operazioni", step: 1 },
  { id: "c_bank",   cat: "Storia & Incarichi", title: "Rapine in Banca (14 Piccole + 8 Grandi)", target: 22, unit: "banche", step: 1 },
  { id: "c_payday", cat: "Storia & Incarichi", title: "Rapine Payday Loans", target: 7, unit: "negozi", step: 1 },
  { id: "c_smash",  cat: "Storia & Incarichi", title: "Smash 'N' Grabs (34 su 35)", target: 34, unit: "colpi", step: 1 },
  { id: "c_stick",  cat: "Storia & Incarichi", title: "Stick Ups (50 su 91)", target: 50, unit: "rapine", step: 1 },
  { id: "c_vault",  cat: "Storia & Incarichi", title: "Caveau Bancari (Large Banks)", target: 8, unit: "caveau", step: 1 },
  { id: "c_narc",   cat: "Storia & Incarichi", title: "Narcotici ricettati ($100k)", target: 100, unit: "mila $", step: 5 },
  { id: "c_jewel",  cat: "Storia & Incarichi", title: "Gioielli ricettati ($100k)", target: 100, unit: "mila $", step: 5 },
  { id: "c_bills",  cat: "Storia & Incarichi", title: "Banconote Segnate ricettate ($250k)", target: 250, unit: "mila $", step: 10 },
  { id: "c_vehf",   cat: "Storia & Incarichi", title: "Veicoli ricettati ($200k — Randy!)", target: 200, unit: "mila $", step: 10 },

  { id: "c_kenton", cat: "Esplorazione & Attività", title: "Set Tesori di Kenton (5 su 7)", target: 5, unit: "set", step: 1 },
  { id: "c_under",  cat: "Esplorazione & Attività", title: "Relitti Subacquei (Underwater Discoveries)", target: 33, unit: "relitti", step: 1 },
  { id: "c_cards",  cat: "Esplorazione & Attività", title: "Set Carte Collezionabili (15 su 18)", target: 15, unit: "set", step: 1 },
  { id: "c_waink",  cat: "Esplorazione & Attività", title: "Luoghi WAiNK scansionati (100 su 108)", target: 100, unit: "scan", step: 1 },
  { id: "c_mags",   cat: "Esplorazione & Attività", title: "Riviste, Libri & Book Swaps (30 su 34)", target: 30, unit: "oggetti", step: 1 },
  { id: "c_med",    cat: "Esplorazione & Attività", title: "Meditazioni (15 su 18)", target: 15, unit: "meditazioni", step: 1 },
  { id: "c_flam",   cat: "Esplorazione & Attività", title: "Cocaine Flamingos distrutti (100 su 125)", target: 100, unit: "fenicotteri", step: 1 },
  { id: "c_play",   cat: "Esplorazione & Attività", title: "Playlist Uniche completate", target: 2, unit: "playlist", step: 1 },
  { id: "c_style",  cat: "Esplorazione & Attività", title: "Stili, Tatuaggi & Orologi scoperti (70 su 79)", target: 70, unit: "stili", step: 1 },
  { id: "c_race",   cat: "Esplorazione & Attività", title: "Gare Uniche vinte (30 su 40)", target: 30, unit: "gare", step: 1 },
  { id: "c_rchal",  cat: "Esplorazione & Attività", title: "Ori Race Challenge (10 su 13)", target: 10, unit: "ori", step: 1 },
  { id: "c_shoot",  cat: "Esplorazione & Attività", title: "Medaglie d'Oro Poligoni di Tiro", target: 42, unit: "ori", step: 1 },
  { id: "c_vg",     cat: "Esplorazione & Attività", title: "Videogiochi giocati", target: 4, unit: "giochi", step: 1 },
  { id: "c_pool",   cat: "Esplorazione & Attività", title: "Avversari Biliardo battuti (5 su 7)", target: 5, unit: "vittorie", step: 1 },
  { id: "c_golf",   cat: "Esplorazione & Attività", title: "Campi Mini Golf giocati (2 su 3)", target: 2, unit: "campi", step: 1 },
  { id: "c_bask",   cat: "Esplorazione & Attività", title: "Canestri Basket (90 su 100)", target: 90, unit: "canestri", step: 1 },
  { id: "c_drone",  cat: "Esplorazione & Attività", title: "Gare Top Fun Droni completate", target: 42, unit: "droni", step: 1 },
  { id: "c_stunt",  cat: "Esplorazione & Attività", title: "Acrobazie completate (300 su 397)", target: 300, unit: "stunt", step: 5 },
  { id: "c_chal",   cat: "Esplorazione & Attività", title: "Sfide completate (70 su 80)", target: 70, unit: "sfide", step: 1 },
  { id: "c_bret",   cat: "Esplorazione & Attività", title: "Target Deck di Bret Vogel (Caccia)", target: 15, unit: "deck", step: 1 },

  { id: "c_veh",    cat: "Scoperte", title: "Veicoli Base scansionati WAiNK (200 su 277)", target: 200, unit: "veicoli", step: 5 },
  { id: "c_weap",   cat: "Scoperte", title: "Armi Standard trovate (50 su 66)", target: 50, unit: "armi", step: 1 },
  { id: "c_anim",   cat: "Scoperte", title: "Animali studiati col Binocolo (100 su 255)", target: 100, unit: "animali", step: 1 }
];
