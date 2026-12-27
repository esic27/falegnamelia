/* Falegnamelia · generato da prepara.py: per cambiare i testi si cambia la sorgente */
window.FALEGNAMELIA = window.FALEGNAMELIA || {};
FALEGNAMELIA.tutorial = {
 "file": "giunzioni-tutorial.json",
 "progetto": "Falegnamelia",
 "aggiornato": "2026-12-25",
 "regola_verifica": "Ogni passo, misura ed errore ha la sua fonte scritta in riferimenti.",
 "voci": {
  "mezzo-legno": {
   "breve": "Due pezzi assottigliati della metà dello spessore, uno sopra l’altro: l’angolo resta a filo.",
   "attrezzi": [
    {
     "nome": "Truschino",
     "banco": [
      "truschino"
     ]
    },
    {
     "nome": "Squadra e cutter",
     "nota": "il cutter segna più netto della matita",
     "fonte": [
      "fww-mezzo"
     ],
     "banco": [
      "squadra",
      "cutter"
     ]
    },
    {
     "nome": "Sega giapponese",
     "banco": [
      "sega-giapponese"
     ]
    },
    {
     "nome": "Scalpello largo e mazzuolo",
     "fonte": [
      "fww-mezzo"
     ],
     "banco": [
      "scalpelli",
      "mazzuolo"
     ]
    },
    {
     "nome": "Una morsa",
     "banco": [
      "morsa"
     ]
    },
    {
     "nome": "Morsetti",
     "banco": [
      "morsetti-f",
      "morsetti-molla"
     ]
    },
    {
     "nome": "Colla vinilica",
     "materiali": [
      "colla-vinilica"
     ]
    }
   ],
   "passi": [
    {
     "testo": "Appoggia un pezzo sull’altro: la sua larghezza ti dice dove va la spalla. Segnala col cutter e la squadra.",
     "fonte": [
      "fww-mezzo"
     ]
    },
    {
     "testo": "Col truschino segna la metà dello spessore, sui fianchi e sulla testa.",
     "fonte": [
      "fww-mezzo",
      "toh-mezzo"
     ]
    },
    {
     "testo": "Sega la spalla fino alla linea di metà, dal lato dello scarto, guardando tutti e due i bordi.",
     "fonte": [
      "fww-mezzo"
     ]
    },
    {
     "testo": "Pezzo in piedi nella morsa: sega la guancia sulla linea di metà, prima in diagonale da un bordo, poi giri il pezzo e fai l’altro.",
     "fonte": [
      "fww-mezzo"
     ]
    },
    {
     "testo": "Pareggia la guancia con lo scalpello largo, dai bordi verso il centro, fino alle linee.",
     "fonte": [
      "fww-mezzo",
      "axm-mezzo"
     ]
    },
    {
     "testo": "Fai lo stesso sull’altro pezzo e prova a secco: le guance combaciano e l’angolo è a 90 gradi.",
     "fonte": [
      "toh-mezzo"
     ]
    },
    {
     "testo": "Colla su tutte e due le guance e un morsetto: stringi quanto basta perché il giunto si chiuda.",
     "fonte": [
      "toh-mezzo"
     ]
    }
   ],
   "misure": [
    {
     "testo": "Profondità: metà dello spessore, su tutti e due i pezzi.",
     "fonte": [
      "toh-mezzo"
     ]
    },
    {
     "testo": "La spalla sta a una larghezza dell’altro pezzo dalla testa.",
     "fonte": [
      "fww-mezzo"
     ]
    },
    {
     "testo": "Il segno del cutter: profondo circa 1,5 mm.",
     "fonte": [
      "fww-mezzo"
     ]
    }
   ],
   "riuscito": [
    {
     "testo": "I due pezzi sono a filo, sopra e sotto.",
     "fonte": [
      "toh-mezzo"
     ]
    },
    {
     "testo": "L’angolo è a 90 gradi.",
     "fonte": [
      "toh-mezzo"
     ]
    },
    {
     "testo": "Tra le guance non ci sono fessure.",
     "fonte": [
      "fww-mezzo"
     ]
    }
   ],
   "errori": [
    {
     "se": "Lo scavo è troppo profondo",
     "rimedio": "Segna la metà col truschino e prova prima su un avanzo.",
     "fonte": [
      "toh-mezzo"
     ]
    },
    {
     "se": "Il legno si scheggia sotto lo scalpello",
     "rimedio": "Lavora dai due bordi verso il centro, non di filata da un bordo all’altro.",
     "fonte": [
      "axm-mezzo"
     ]
    },
    {
     "se": "La spalla scende sotto la guancia",
     "rimedio": "Mentre seghi guarda tutti e due i bordi del pezzo, non solo quello davanti.",
     "fonte": [
      "fww-mezzo"
     ]
    },
    {
     "se": "La colla non tiene",
     "rimedio": "Il morsetto troppo stretto spreme via la colla: stringi solo finché il giunto si chiude.",
     "fonte": [
      "toh-mezzo"
     ]
    }
   ],
   "riferimenti": [
    {
     "id": "toh-mezzo",
     "tipo": "web",
     "titolo": "Creating Half-Lap Joints",
     "editore": "This Old House",
     "url": "https://www.thisoldhouse.com/woodworking/creating-half-lap-joints",
     "consultato": "2026-12-25"
    },
    {
     "id": "fww-mezzo",
     "tipo": "web",
     "titolo": "Cutting the Half-Lap",
     "editore": "Fine Woodworking",
     "url": "https://www.finewoodworking.com/project-guides/joinery/cutting-the-half-lap",
     "consultato": "2026-12-25"
    },
    {
     "id": "axm-mezzo",
     "tipo": "web",
     "titolo": "How to make a halving joint",
     "editore": "Axminster Tools",
     "url": "https://www.axminstertools.com/ideas-advice/how-to-make-a-halving-joint",
     "consultato": "2026-12-25"
    }
   ]
  },
  "quartabuono": {
   "breve": "Due pezzi tagliati a 45 gradi che si toccano in diagonale e chiudono un angolo retto, come nelle cornici.",
   "attrezzi": [
    {
     "nome": "Cassetta per tagli a 45°",
     "nota": "con la sega dentro la sua fessura",
     "fonte": [
      "toh-cassetta",
      "bv-cassetta"
     ],
     "banco": [
      "cassetta"
     ]
    },
    {
     "nome": "Sega giapponese",
     "banco": [
      "sega-giapponese"
     ]
    },
    {
     "nome": "Matita e squadra",
     "banco": [
      "matita",
      "squadra"
     ]
    },
    {
     "nome": "Colla vinilica",
     "materiali": [
      "colla-vinilica"
     ]
    },
    {
     "nome": "Nastro di carta",
     "nota": "per tenere chiusi gli angoli",
     "fonte": [
      "rk-quarta2"
     ]
    },
    {
     "nome": "Un morsetto a nastro",
     "nota": "la fascia che stringe tutto il giro",
     "fonte": [
      "rk-quarta2"
     ]
    }
   ],
   "passi": [
    {
     "testo": "Segna le lunghezze: i pezzi uno di fronte all’altro devono venire identici.",
     "fonte": [
      "rk-quarta"
     ]
    },
    {
     "testo": "Pezzo nella cassetta, premuto contro la sponda di dietro; la sega nella fessura a 45 gradi, dal lato dello scarto, con colpi corti.",
     "fonte": [
      "toh-cassetta",
      "bv-cassetta"
     ]
    },
    {
     "testo": "Prima dei pezzi buoni, fai una cornicetta di prova con degli avanzi: se gli angoli non chiudono, correggi adesso.",
     "fonte": [
      "rk-quarta"
     ]
    },
    {
     "testo": "Prova a secco e passa il dito sullo spigolo: una differenza di lunghezza la senti prima di vederla.",
     "fonte": [
      "fh-quarta"
     ]
    },
    {
     "testo": "Colla sulle due teste tagliate: il legno la beve, quindi ripassa dove torna asciutto.",
     "fonte": [
      "rk-quarta2"
     ]
    },
    {
     "testo": "Chiudi col nastro di carta o con la fascia e controlla che le due diagonali siano uguali.",
     "fonte": [
      "rk-quarta2"
     ]
    },
    {
     "testo": "Lascialo fermo mezz’ora prima di toccarlo.",
     "fonte": [
      "fh-quarta"
     ]
    }
   ],
   "misure": [
    {
     "testo": "Ogni pezzo a 45 gradi: due insieme fanno 90.",
     "fonte": [
      "rk-quarta"
     ]
    },
    {
     "testo": "L’errore si raddoppia: due pezzi a 44 gradi lasciano l’angolo storto di 2.",
     "fonte": [
      "rk-quarta"
     ]
    },
    {
     "testo": "La colla fa presa in 5–10 minuti.",
     "fonte": [
      "fh-quarta"
     ]
    },
    {
     "testo": "Sulle teste la colla tiene poco: se il pezzo deve reggere, rinforza con linguetta, lamelle o spine.",
     "fonte": [
      "rk-quarta2"
     ]
    }
   ],
   "riuscito": [
    {
     "testo": "Gli angoli si chiudono senza fessure, davanti e dietro.",
     "fonte": [
      "rk-quarta2"
     ]
    },
    {
     "testo": "Le diagonali sono uguali.",
     "fonte": [
      "rk-quarta2"
     ]
    },
    {
     "testo": "Passando il dito non senti scalini.",
     "fonte": [
      "fh-quarta"
     ]
    }
   ],
   "errori": [
    {
     "se": "Gli angoli restano aperti",
     "rimedio": "L’angolo non è a 45 o le lunghezze sono diverse: rifai la cornicetta di prova.",
     "fonte": [
      "rk-quarta"
     ]
    },
    {
     "se": "Coi morsetti normali i pezzi scivolano",
     "rimedio": "Su un angolo a 45 servono poco: usa il nastro o la fascia.",
     "fonte": [
      "rk-quarta2"
     ]
    },
    {
     "se": "Resta una fessura sottilissima",
     "rimedio": "Strofinala col gambo liscio di un cacciavite: le fibre schiacciate la chiudono.",
     "fonte": [
      "fh-quarta"
     ]
    },
    {
     "se": "Il giunto è debole",
     "rimedio": "Le teste bevono la colla: dalla abbondante e ripassa dove si asciuga.",
     "fonte": [
      "rk-quarta2"
     ]
    }
   ],
   "riferimenti": [
    {
     "id": "rk-quarta",
     "tipo": "web",
     "titolo": "Five Tips for Making Mitered Picture Frames",
     "editore": "Rockler",
     "url": "https://rockler.com/learn/five-tips-for-making-mitered-picture-frames",
     "consultato": "2026-12-25"
    },
    {
     "id": "toh-cassetta",
     "tipo": "web",
     "titolo": "How to Cut Miters",
     "editore": "This Old House",
     "url": "https://www.thisoldhouse.com/woodworking/how-to-cut-miters",
     "consultato": "2026-12-25"
    },
    {
     "id": "bv-cassetta",
     "tipo": "web",
     "titolo": "How to Use a Miter Box",
     "editore": "Bob Vila",
     "url": "https://www.bobvila.com/articles/how-to-use-a-miter-box/",
     "consultato": "2026-12-25"
    },
    {
     "id": "fh-quarta",
     "tipo": "web",
     "titolo": "Make a Perfect Miter Joint",
     "editore": "Family Handyman",
     "url": "https://familyhandyman.com/woodworking/miter-joint-clamp",
     "consultato": "2026-12-25"
    },
    {
     "id": "rk-quarta2",
     "tipo": "web",
     "titolo": "Building with Miter Joints",
     "editore": "Rockler",
     "url": "https://rockler.com/learn/building-with-miter-joints",
     "consultato": "2026-12-25"
    }
   ]
  },
  "coda-di-rondine": {
   "breve": "Code a forma di coda di rondine in una tavola e perni nell’altra, che si incastrano: tutto a mano, con sega e scalpello.",
   "attrezzi": [
    {
     "nome": "Truschino",
     "banco": [
      "truschino"
     ]
    },
    {
     "nome": "Falsa squadra",
     "nota": "per la pendenza delle code",
     "fonte": [
      "rk-coda"
     ]
    },
    {
     "nome": "Matita e cutter",
     "banco": [
      "matita",
      "cutter"
     ]
    },
    {
     "nome": "Sega giapponese",
     "nota": "una a denti fini",
     "fonte": [
      "rk-coda"
     ],
     "banco": [
      "sega-giapponese"
     ]
    },
    {
     "nome": "Scalpelli e mazzuolo",
     "banco": [
      "scalpelli",
      "mazzuolo"
     ]
    },
    {
     "nome": "Una morsa",
     "banco": [
      "morsa"
     ]
    },
    {
     "nome": "Morsetti",
     "banco": [
      "morsetti-f",
      "morsetti-molla"
     ]
    },
    {
     "nome": "Colla vinilica",
     "materiali": [
      "colla-vinilica"
     ]
    }
   ],
   "passi": [
    {
     "testo": "Pareggia in squadra le teste delle due tavole e segna su ognuna la faccia bella.",
     "fonte": [
      "rk-coda"
     ]
    },
    {
     "testo": "Col truschino tira la linea di base su tutte e due: lo spessore dell’altra tavola, più un pelo.",
     "fonte": [
      "rk-coda"
     ]
    },
    {
     "testo": "Disegna le code sulla prima tavola con la falsa squadra, pendenza 1 a 6.",
     "fonte": [
      "rk-coda"
     ]
    },
    {
     "testo": "Sega i fianchi delle code dal lato dello scarto, appena fuori dalla linea, fino alla linea di base e non oltre.",
     "fonte": [
      "rk-coda",
      "wc-coda"
     ]
    },
    {
     "testo": "Togli lo scarto tra le code con lo scalpello dritto, metà da una faccia e metà dall’altra.",
     "fonte": [
      "wc-coda"
     ]
    },
    {
     "testo": "Appoggia le code sulla testa dell’altra tavola e ricalca il contorno col cutter: sono i perni.",
     "fonte": [
      "rk-coda"
     ]
    },
    {
     "testo": "Sega i perni dal lato dello scarto e svuota tra un perno e l’altro come prima.",
     "fonte": [
      "rk-coda"
     ]
    },
    {
     "testo": "Prova: si chiude con colpetti della mano. Se stringe, pareggia solo i perni, mai le code.",
     "fonte": [
      "rk-coda"
     ]
    }
   ],
   "misure": [
    {
     "testo": "Pendenza delle code: 1 a 6, circa 10 gradi.",
     "fonte": [
      "rk-coda"
     ]
    },
    {
     "testo": "Linea di base: lo spessore dell’altra tavola più circa 0,8 mm.",
     "fonte": [
      "rk-coda"
     ]
    }
   ],
   "riuscito": [
    {
     "testo": "Si chiude con la mano, senza forzare.",
     "fonte": [
      "rk-coda"
     ]
    },
    {
     "testo": "Non si vedono fessure.",
     "fonte": [
      "rk-coda"
     ]
    }
   ],
   "errori": [
    {
     "se": "Restano fessure",
     "rimedio": "Hai tolto troppo: sega appena fuori dalla linea e prova spesso.",
     "fonte": [
      "rk-coda"
     ]
    },
    {
     "se": "La sega segue la linea a matita",
     "rimedio": "Appoggiala appena fuori, dal lato dello scarto.",
     "fonte": [
      "wc-coda"
     ]
    },
    {
     "se": "Hai tagliato oltre la linea di base",
     "rimedio": "Fermati sulla linea, su tutte e due le facce.",
     "fonte": [
      "wc-coda"
     ]
    },
    {
     "se": "Una tavola si crepa al montaggio",
     "rimedio": "Era troppo stretto: pareggia i perni prima di incollare.",
     "fonte": [
      "rk-coda"
     ]
    }
   ],
   "riferimenti": [
    {
     "id": "rk-coda",
     "tipo": "web",
     "titolo": "How to Handcut Dovetail Joints",
     "editore": "Rockler",
     "url": "https://www.rockler.com/learn/how-to-hand-cut-dovetails",
     "consultato": "2026-12-25"
    },
    {
     "id": "wc-coda",
     "tipo": "web",
     "titolo": "Demystifying Hand-Cut Dovetails",
     "editore": "Woodcraft",
     "url": "https://www.woodcraft.com/blogs/cabinetry-furniture-making/demystifying-hand-cut-dovetails",
     "consultato": "2026-12-25"
    }
   ]
  },
  "incastro-a-dita": {
   "breve": "Dita dritte, tutte uguali, che si incastrano ad angolo. Di solito si fa con una dima; a mano si può, con pazienza.",
   "attrezzi": [
    {
     "nome": "Truschino",
     "banco": [
      "truschino"
     ]
    },
    {
     "nome": "Matita e squadra",
     "banco": [
      "matita",
      "squadra"
     ]
    },
    {
     "nome": "Sega giapponese",
     "banco": [
      "sega-giapponese"
     ]
    },
    {
     "nome": "Scalpelli e mazzuolo",
     "banco": [
      "scalpelli",
      "mazzuolo"
     ]
    },
    {
     "nome": "Una morsa",
     "banco": [
      "morsa"
     ]
    },
    {
     "nome": "Colla vinilica",
     "materiali": [
      "colla-vinilica"
     ]
    }
   ],
   "passi": [
    {
     "testo": "Prepara i due pezzi piani e in squadra, già alla misura finale. Scegli una faccia e un bordo di riferimento.",
     "fonte": [
      "fww-dita"
     ]
    },
    {
     "testo": "Col truschino segna la linea di base su tutti e due i pezzi.",
     "fonte": [
      "fww-dita"
     ]
    },
    {
     "testo": "Dividi la larghezza in dita uguali e segnale a matita sul primo pezzo, misurando sempre dal bordo di riferimento.",
     "fonte": [
      "fww-dita"
     ]
    },
    {
     "testo": "Sega i fianchi di ogni dito dal lato dello scarto: la lama sfiora la linea.",
     "fonte": [
      "fww-dita"
     ]
    },
    {
     "testo": "Togli il fondo con lo scalpello, metà da una faccia e metà dall’altra, fermandoti sulla linea di base.",
     "fonte": [
      "fww-dita",
      "wc-coda"
     ]
    },
    {
     "testo": "Ricalca le dita del primo pezzo sul secondo e taglialo al contrario: dove uno ha un dito, l’altro ha un vuoto.",
     "fonte": [
      "rk-coda",
      "fww-dita"
     ]
    },
    {
     "testo": "Prova e pareggia con lo scalpello finché entra senza forzare.",
     "fonte": [
      "fww-dita",
      "wc-dita"
     ]
    }
   ],
   "misure": [
    {
     "testo": "Linea di base: lo spessore dell’altro pezzo, così le dita vengono a filo.",
     "fonte": [
      "wc-dita"
     ]
    }
   ],
   "riuscito": [
    {
     "testo": "Entra senza forzare.",
     "fonte": [
      "wc-dita"
     ]
    },
    {
     "testo": "Le dita sono a filo con le facce.",
     "fonte": [
      "wc-dita"
     ]
    }
   ],
   "errori": [
    {
     "se": "Le dita sporgono o rientrano",
     "rimedio": "La linea di base non è lo spessore dell’altro pezzo: rifai il segno.",
     "fonte": [
      "wc-dita"
     ]
    },
    {
     "se": "L’incastro balla",
     "rimedio": "Un incastro largo non tiene nemmeno con la colla: meglio rifare il pezzo.",
     "fonte": [
      "wc-dita"
     ]
    },
    {
     "se": "La sega segue la linea a matita",
     "rimedio": "Appoggiala appena fuori, dal lato dello scarto.",
     "fonte": [
      "wc-coda"
     ]
    }
   ],
   "riferimenti": [
    {
     "id": "rk-dita",
     "tipo": "web",
     "titolo": "Cutting Box Joints",
     "editore": "Rockler",
     "url": "https://www.rockler.com/learn/cutting-box-joints",
     "consultato": "2026-12-25"
    },
    {
     "id": "fww-dita",
     "tipo": "web",
     "titolo": "Box joint woes (forum, risposte dei lettori)",
     "editore": "Fine Woodworking",
     "url": "https://finewoodworking.com/forum/box-joint-woes",
     "consultato": "2026-12-25"
    },
    {
     "id": "wc-coda",
     "tipo": "web",
     "titolo": "Demystifying Hand-Cut Dovetails",
     "editore": "Woodcraft",
     "url": "https://www.woodcraft.com/blogs/cabinetry-furniture-making/demystifying-hand-cut-dovetails",
     "consultato": "2026-12-25"
    },
    {
     "id": "rk-coda",
     "tipo": "web",
     "titolo": "How to Handcut Dovetail Joints",
     "editore": "Rockler",
     "url": "https://www.rockler.com/learn/how-to-hand-cut-dovetails",
     "consultato": "2026-12-25"
    },
    {
     "id": "wc-dita",
     "tipo": "web",
     "titolo": "Box Joint Basics",
     "editore": "Woodcraft",
     "url": "https://woodcraft.com/blog_entries/box-joint-basics",
     "consultato": "2026-12-25"
    }
   ]
  },
  "battuta": {
   "breve": "Un gradino lungo il bordo o sulla testa: l’altro pezzo ci si appoggia dentro.",
   "attrezzi": [
    {
     "nome": "Truschino",
     "banco": [
      "truschino"
     ]
    },
    {
     "nome": "Scalpello largo e mazzuolo",
     "nota": "per la spalla, da 25 mm o più",
     "fonte": [
      "fww-battuta"
     ],
     "banco": [
      "scalpelli",
      "mazzuolo"
     ]
    },
    {
     "nome": "Squadra",
     "banco": [
      "squadra"
     ]
    },
    {
     "nome": "Colla vinilica",
     "materiali": [
      "colla-vinilica"
     ]
    },
    {
     "nome": "Viti o chiodi",
     "nota": "in testa la colla tiene poco",
     "fonte": [
      "rk-battuta"
     ],
     "materiali": [
      "viti",
      "chiodi"
     ]
    },
    {
     "nome": "Rifilatore",
     "nota": "la strada veloce",
     "fonte": [
      "rk-battuta"
     ],
     "banco": [
      "rifilatore"
     ]
    }
   ],
   "passi": [
    {
     "testo": "Misura lo spessore del pezzo che ci entra: è la larghezza della battuta.",
     "fonte": [
      "rk-battuta"
     ]
    },
    {
     "testo": "Col truschino segna la larghezza sulla faccia e la profondità sul fianco.",
     "fonte": [
      "pw-battuta",
      "fww-battuta"
     ]
    },
    {
     "testo": "Metti lo scalpello largo nel segno della larghezza e dai un colpo di mazzuolo: è la spalla.",
     "fonte": [
      "fww-battuta"
     ]
    },
    {
     "testo": "Con lo scalpello a bisello in giù solleva lo scarto poco alla volta, senza scendere sotto la linea di profondità.",
     "fonte": [
      "pw-battuta"
     ]
    },
    {
     "testo": "Quasi alla linea, gira lo scalpello a bisello in su e pareggia il resto.",
     "fonte": [
      "pw-battuta"
     ]
    },
    {
     "testo": "Controlla con la squadra che fondo e spalla siano a 90 gradi.",
     "fonte": [
      "pw-battuta"
     ]
    },
    {
     "testo": "Colla, e se la battuta è sulla testa aggiungi viti o chiodi: lì la colla tiene poco.",
     "fonte": [
      "rk-battuta"
     ]
    }
   ],
   "anche": {
    "testo": "Col rifilatore: monta una fresa per battute della larghezza giusta, regola la profondità e passa lungo il bordo.",
    "fonte": [
     "rk-battuta"
    ]
   },
   "misure": [
    {
     "testo": "Larghezza: lo spessore del pezzo che ci entra.",
     "fonte": [
      "rk-battuta"
     ]
    },
    {
     "testo": "Profondità: da metà a due terzi della larghezza.",
     "fonte": [
      "rk-battuta"
     ]
    }
   ],
   "riuscito": [
    {
     "testo": "Il pezzo entra e resta a filo.",
     "fonte": [
      "rk-battuta"
     ]
    },
    {
     "testo": "Fondo e spalla sono a 90 gradi.",
     "fonte": [
      "pw-battuta"
     ]
    }
   ],
   "errori": [
    {
     "se": "Sei sceso sotto la linea",
     "rimedio": "Togli poco alla volta e, vicino alla linea, solo a bisello in su.",
     "fonte": [
      "pw-battuta"
     ]
    },
    {
     "se": "Fondo e spalla non sono in squadra",
     "rimedio": "Controlla con la squadra e ripassa con lo scalpello.",
     "fonte": [
      "pw-battuta"
     ]
    },
    {
     "se": "A mano è lentissimo",
     "rimedio": "È normale: per le battute lunghe usa il rifilatore.",
     "fonte": [
      "fww-battuta"
     ]
    }
   ],
   "riferimenti": [
    {
     "id": "rk-battuta",
     "tipo": "web",
     "titolo": "Making Rabbet Joints",
     "editore": "Rockler",
     "url": "https://www.rockler.com/learn/making-rabbet-joints",
     "consultato": "2026-12-25"
    },
    {
     "id": "pw-battuta",
     "tipo": "web",
     "titolo": "Making Rabbets with Woodworking Hand Tools",
     "editore": "Popular Woodworking",
     "url": "https://popularwoodworking.com/techniques/hand-tools-techniques/making-rabbets-with-woodworking-hand-tools",
     "consultato": "2026-12-25"
    },
    {
     "id": "fww-battuta",
     "tipo": "web",
     "titolo": "Three Ways to Cut a Rabbet Joint",
     "editore": "Fine Woodworking",
     "url": "https://www.finewoodworking.com/project-guides/joinery/handwork-three-ways-to-cut-a-rabbet-joint",
     "consultato": "2026-12-25"
    }
   ]
  },
  "tenone-e-mortasa": {
   "breve": "Un tenone ricavato in testa a un pezzo entra in una mortasa scavata nell’altro: il giunto a T dei telai.",
   "attrezzi": [
    {
     "nome": "Truschino",
     "banco": [
      "truschino"
     ]
    },
    {
     "nome": "Squadra e cutter",
     "banco": [
      "squadra",
      "cutter"
     ]
    },
    {
     "nome": "Trapano e punta da legno",
     "nota": "non più larga della mortasa",
     "fonte": [
      "rk-tenone"
     ],
     "banco": [
      "trapano",
      "punte-legno"
     ]
    },
    {
     "nome": "Scalpelli e mazzuolo",
     "banco": [
      "scalpelli",
      "mazzuolo"
     ]
    },
    {
     "nome": "Sega giapponese",
     "banco": [
      "sega-giapponese"
     ]
    },
    {
     "nome": "Una morsa",
     "banco": [
      "morsa"
     ]
    },
    {
     "nome": "Morsetti",
     "banco": [
      "morsetti-f",
      "morsetti-molla"
     ]
    },
    {
     "nome": "Colla vinilica",
     "materiali": [
      "colla-vinilica"
     ]
    }
   ],
   "passi": [
    {
     "testo": "Prima la mortasa, poi il tenone: è più facile adattare il tenone alla mortasa che il contrario.",
     "fonte": [
      "rk-tenone"
     ]
    },
    {
     "testo": "Regola il truschino sulla larghezza dello scalpello e segna la mortasa: larga circa un terzo dello spessore.",
     "fonte": [
      "axm-tenone"
     ]
    },
    {
     "testo": "Col trapano fai una fila di fori accostati dentro la mortasa, fermandoti poco prima delle estremità.",
     "fonte": [
      "rk-tenone"
     ]
    },
    {
     "testo": "Pulisci con lo scalpello: pareti dritte e testate a piombo, col pezzo fermo sopra una gamba del banco.",
     "fonte": [
      "axm-tenone",
      "rk-tenone"
     ]
    },
    {
     "testo": "Sul tenone segna spalle e guance col cutter e col truschino, senza cambiare la regolazione.",
     "fonte": [
      "rk-tenone",
      "axm-tenone"
     ]
    },
    {
     "testo": "Pezzo in piedi nella morsa: sega le guance fino alla spalla dal lato dello scarto, poi sega le spalle.",
     "fonte": [
      "rk-tenone"
     ]
    },
    {
     "testo": "Smussa appena la punta del tenone e prova: entra con una spinta della mano. Se stringe, pareggia le guance.",
     "fonte": [
      "rk-tenone",
      "axm-tenone"
     ]
    },
    {
     "testo": "Incollalo giusto, non stretto: la colla gonfia un po’ il legno.",
     "fonte": [
      "rk-tenone"
     ]
    }
   ],
   "misure": [
    {
     "testo": "Mortasa larga circa un terzo dello spessore del pezzo.",
     "fonte": [
      "axm-tenone"
     ]
    },
    {
     "testo": "Tenone lungo circa due terzi dello spessore dell’altro pezzo.",
     "fonte": [
      "axm-tenone"
     ]
    },
    {
     "testo": "Mortasa 3 mm più profonda del tenone.",
     "fonte": [
      "axm-tenone"
     ]
    },
    {
     "testo": "Con lo scalpello fermati 2 mm prima dei segni, e pareggia alla fine.",
     "fonte": [
      "axm-tenone"
     ]
    }
   ],
   "riuscito": [
    {
     "testo": "Il tenone entra con una spinta della mano, senza mazzuolo.",
     "fonte": [
      "axm-tenone"
     ]
    },
    {
     "testo": "Il giunto è in squadra.",
     "fonte": [
      "rk-tenone"
     ]
    }
   ],
   "errori": [
    {
     "se": "Il tenone è venuto troppo sottile",
     "rimedio": "Sega fuori dalla linea e lascialo grosso: poi lo assottigli con lo scalpello.",
     "fonte": [
      "rk-tenone"
     ]
    },
    {
     "se": "Le pareti della mortasa vengono storte",
     "rimedio": "Guida lo scalpello appoggiandolo a un blocchetto in squadra.",
     "fonte": [
      "rk-tenone"
     ]
    },
    {
     "se": "Per farlo entrare serve il mazzuolo",
     "rimedio": "Non forzare: pareggia le guance del tenone.",
     "fonte": [
      "rk-tenone"
     ]
    }
   ],
   "riferimenti": [
    {
     "id": "rk-tenone",
     "tipo": "web",
     "titolo": "Hand Cut Mortise and Tenon Joints",
     "editore": "Rockler",
     "url": "https://www.rockler.com/learn/hand-cut-mortise-tenon-joints",
     "consultato": "2026-12-25"
    },
    {
     "id": "axm-tenone",
     "tipo": "web",
     "titolo": "How to make a mortice and tenon joint",
     "editore": "Axminster Tools",
     "url": "https://www.axminstertools.com/ideas-advice/how-to-make-a-motice-tenon-joint/",
     "consultato": "2026-12-25"
    }
   ]
  },
  "tenone-libero": {
   "breve": "Due mortase uguali, una per pezzo, e una spina piatta che le unisce: un tenone fatto a parte.",
   "attrezzi": [
    {
     "nome": "Matita e squadra",
     "banco": [
      "matita",
      "squadra"
     ]
    },
    {
     "nome": "Trapano e punta da legno",
     "banco": [
      "trapano",
      "punte-legno"
     ]
    },
    {
     "nome": "Scalpelli e mazzuolo",
     "banco": [
      "scalpelli",
      "mazzuolo"
     ]
    },
    {
     "nome": "Pialla",
     "nota": "per la spina",
     "fonte": [
      "pw-spina"
     ],
     "banco": [
      "pialla"
     ]
    },
    {
     "nome": "Sega giapponese",
     "banco": [
      "sega-giapponese"
     ]
    },
    {
     "nome": "Morsetti",
     "banco": [
      "morsetti-f",
      "morsetti-molla"
     ]
    },
    {
     "nome": "Colla vinilica",
     "materiali": [
      "colla-vinilica"
     ]
    }
   ],
   "passi": [
    {
     "testo": "Metti i pezzi come andranno e tira una sola linea di centro, a cavallo del giunto.",
     "fonte": [
      "pw-spina"
     ]
    },
    {
     "testo": "Segna le facce esterne e lavora sempre con quella faccia dalla stessa parte.",
     "fonte": [
      "pw-spina"
     ]
    },
    {
     "testo": "Fai le due mortase, uguali: una fila di fori accostati col trapano, poi pulisci con lo scalpello.",
     "fonte": [
      "rk-spina",
      "rk-tenone"
     ]
    },
    {
     "testo": "Pialla un listello finché entra nella mortasa senza ballare e senza forzare.",
     "fonte": [
      "pw-spina"
     ]
    },
    {
     "testo": "Taglialo largo poco meno della lunghezza della mortasa e arrotonda gli spigoli come i fondi.",
     "fonte": [
      "pw-spina",
      "wc-spina2"
     ]
    },
    {
     "testo": "Taglia le spine 1,5 mm più corte delle due mortase insieme e fai un solco lungo ognuna, per l’aria e la colla.",
     "fonte": [
      "wc-spina2",
      "wc-spina"
     ]
    },
    {
     "testo": "Prova a secco, poi colla nelle mortase e sulla spina, e stringi.",
     "fonte": [
      "wc-spina"
     ]
    }
   ],
   "anche": {
    "testo": "Con una fresatrice verticale e la sua guida parallela le mortase vengono identiche: la larghezza la decide la fresa, la profondità il fermo; scendi di 3 mm a passata.",
    "fonte": [
     "pw-spina"
    ]
   },
   "misure": [
    {
     "testo": "Spina 1,5 mm più corta delle due mortase insieme.",
     "fonte": [
      "wc-spina2"
     ]
    },
    {
     "testo": "Arrotondamento: raggio metà dello spessore della spina.",
     "fonte": [
      "wc-spina"
     ]
    },
    {
     "testo": "Nei pezzi spessi, due spine affiancate tengono di più.",
     "fonte": [
      "pw-spina"
     ]
    }
   ],
   "riuscito": [
    {
     "testo": "La spina entra a frizione, con la mano.",
     "fonte": [
      "wc-spina"
     ]
    },
    {
     "testo": "Tiene come un tenone e mortasa.",
     "fonte": [
      "pw-spina"
     ]
    }
   ],
   "errori": [
    {
     "se": "La spina balla o non entra",
     "rimedio": "Pialla un altro listello: deve entrare senza ballare e senza forzare.",
     "fonte": [
      "pw-spina"
     ]
    },
    {
     "se": "Il giunto non si chiude",
     "rimedio": "Aria e colla non hanno sfogo: fai il solco lungo la spina.",
     "fonte": [
      "wc-spina"
     ]
    },
    {
     "se": "Le mortase non coincidono",
     "rimedio": "Hai girato un pezzo: tieni sempre la faccia segnata dalla stessa parte.",
     "fonte": [
      "pw-spina"
     ]
    }
   ],
   "riferimenti": [
    {
     "id": "pw-spina",
     "tipo": "web",
     "titolo": "Loose Tenon Joinery",
     "editore": "Popular Woodworking",
     "url": "https://www.popularwoodworking.com/projects/loose-tenon-joinery/",
     "consultato": "2026-12-25"
    },
    {
     "id": "rk-spina",
     "tipo": "web",
     "titolo": "Loose Tenon Options for Joinery",
     "editore": "Rockler",
     "url": "https://www.rockler.com/learn/loose-tenon-options-for-joinery",
     "consultato": "2026-12-25"
    },
    {
     "id": "rk-tenone",
     "tipo": "web",
     "titolo": "Hand Cut Mortise and Tenon Joints",
     "editore": "Rockler",
     "url": "https://www.rockler.com/learn/hand-cut-mortise-tenon-joints",
     "consultato": "2026-12-25"
    },
    {
     "id": "wc-spina2",
     "tipo": "web",
     "titolo": "Slot Mortising Jig",
     "editore": "Woodcraft",
     "url": "https://www.woodcraft.com/blogs/shop-knowledge-guides/slot-mortising-jig",
     "consultato": "2026-12-25"
    },
    {
     "id": "wc-spina",
     "tipo": "web",
     "titolo": "Joinery Class: Loose-Tenon Joinery",
     "editore": "Woodcraft",
     "url": "https://www.woodcraft.com/blogs/cabinetry-furniture-making/joinery-class-loose-tenon-joinery",
     "consultato": "2026-12-25"
    }
   ]
  },
  "scanalatura": {
   "breve": "Un canale di traverso nella tavola, largo come il ripiano che ci entra.",
   "attrezzi": [
    {
     "nome": "Matita e squadra",
     "banco": [
      "matita",
      "squadra"
     ]
    },
    {
     "nome": "Un listello dritto e due morsetti",
     "nota": "guidano la sega",
     "fonte": [
      "fww-scan"
     ],
     "banco": [
      "morsetti-f"
     ]
    },
    {
     "nome": "Sega giapponese",
     "banco": [
      "sega-giapponese"
     ]
    },
    {
     "nome": "Scalpelli e mazzuolo",
     "banco": [
      "scalpelli",
      "mazzuolo"
     ]
    },
    {
     "nome": "Rifilatore",
     "nota": "un’altra strada",
     "fonte": [
      "rk-scan"
     ],
     "banco": [
      "rifilatore"
     ]
    }
   ],
   "passi": [
    {
     "testo": "Segna la posizione partendo dal bordo di sotto; la larghezza prendila dal ripiano stesso, appoggiandolo.",
     "fonte": [
      "fww-scan",
      "ws-scan"
     ]
    },
    {
     "testo": "Fissa coi morsetti un listello dritto sulla linea, con lo scarto dalla parte della sega: lei ci scorre contro.",
     "fonte": [
      "fww-scan"
     ]
    },
    {
     "testo": "Sega le due pareti fino alla linea di fondo e controlla di esserci arrivato anche dall’altro lato.",
     "fonte": [
      "fww-scan"
     ]
    },
    {
     "testo": "Togli lo scarto con lo scalpello più largo che entra tra i due tagli, poco alla volta, dai due lati.",
     "fonte": [
      "fww-scan",
      "ws-scan"
     ]
    },
    {
     "testo": "Spiana il fondo con lo scalpello infilato in un blocchetto di legno, che sporge da sotto quanto la profondità.",
     "fonte": [
      "fww-scan2"
     ]
    },
    {
     "testo": "Prova il ripiano: entra con un po’ di pressione, senza il mazzuolo.",
     "fonte": [
      "fww-scan"
     ]
    }
   ],
   "anche": {
    "testo": "Col rifilatore e una fresa dritta: la guida va fissata spostata di metà della base. Nel massello bastano 3 mm di profondità, 6 mm nei pannelli.",
    "fonte": [
     "rk-scan"
    ]
   },
   "misure": [
    {
     "testo": "Larghezza: quella del ripiano.",
     "fonte": [
      "ws-scan"
     ]
    },
    {
     "testo": "Profondità: 3 mm nel massello, 6 mm nei pannelli; raramente serve più di 12 mm.",
     "fonte": [
      "rk-scan"
     ]
    },
    {
     "testo": "Listello guida spesso circa 2 cm: più alto tocca il manico della sega.",
     "fonte": [
      "fww-scan"
     ]
    }
   ],
   "riuscito": [
    {
     "testo": "Il ripiano entra con un po’ di pressione.",
     "fonte": [
      "fww-scan"
     ]
    },
    {
     "testo": "Non balla di lato.",
     "fonte": [
      "ws-scan"
     ]
    }
   ],
   "errori": [
    {
     "se": "Il ripiano non scende fino in fondo",
     "rimedio": "Una parete pende verso il fondo: controlla con la squadra e pareggia.",
     "fonte": [
      "fww-scan"
     ]
    },
    {
     "se": "È troppo stretta",
     "rimedio": "Assottiglia il ripiano, non la scanalatura.",
     "fonte": [
      "ws-scan"
     ]
    },
    {
     "se": "È troppo larga",
     "rimedio": "Infila un cuneo nella fessura, da sotto, e rifilalo a filo.",
     "fonte": [
      "fww-scan"
     ]
    },
    {
     "se": "Si stacca il legno sull’altro lato",
     "rimedio": "Lavora dai due lati, mai di filata.",
     "fonte": [
      "fww-scan"
     ]
    }
   ],
   "riferimenti": [
    {
     "id": "fww-scan",
     "tipo": "web",
     "titolo": "An (Almost) Foolproof Method for Hand-Cut Dadoes",
     "editore": "Fine Woodworking",
     "url": "https://www.finewoodworking.com/project-guides/joinery/an-almost-foolproof-method-for-hand-cut-dadoes",
     "consultato": "2026-12-25"
    },
    {
     "id": "ws-scan",
     "tipo": "web",
     "titolo": "Hand-Cut Dadoes",
     "editore": "Woodsmith",
     "url": "https://www.woodsmith.com/article/hand-cut-dadoes-tools-router-plane/",
     "consultato": "2026-12-25"
    },
    {
     "id": "fww-scan2",
     "tipo": "web",
     "titolo": "Easy Dadoes with Basic Hand Tools",
     "editore": "Fine Woodworking",
     "url": "https://www.finewoodworking.com/2013/01/25/easy-dadoes-with-basic-hand-tools",
     "consultato": "2026-12-25"
    },
    {
     "id": "rk-scan",
     "tipo": "web",
     "titolo": "Using a Router to Cut Dado Joints",
     "editore": "Rockler",
     "url": "https://rockler.com/learn/using-router-to-cut-dado-joints",
     "consultato": "2026-12-25"
    }
   ]
  },
  "maschio-e-femmina": {
   "breve": "Un canale lungo il bordo di un pezzo e una lingua sul bordo dell’altro, che ci entra.",
   "attrezzi": [
    {
     "nome": "Rifilatore",
     "nota": "con una fresa a disco per scanalare",
     "fonte": [
      "pw-mf"
     ],
     "banco": [
      "rifilatore"
     ]
    },
    {
     "nome": "Morsetti",
     "nota": "per tenere fermo il pezzo",
     "banco": [
      "morsetti-f"
     ]
    },
    {
     "nome": "Matita",
     "banco": [
      "matita"
     ]
    },
    {
     "nome": "Avanzi dello stesso legno",
     "nota": "per le prove",
     "fonte": [
      "pw-mf"
     ]
    }
   ],
   "passi": [
    {
     "testo": "Prima la femmina, cioè il canale; poi il maschio, da adattare al canale.",
     "fonte": [
      "wwj-mf"
     ]
    },
    {
     "testo": "Canale al centro: fai due passate, una per faccia, girando il pezzo; così viene centrato per forza.",
     "fonte": [
      "wwj-mf"
     ]
    },
    {
     "testo": "Scendi poco alla volta: 3–6 mm per passata.",
     "fonte": [
      "wwj-mf"
     ]
    },
    {
     "testo": "Il maschio: togli il legno sopra e sotto, una passata per faccia.",
     "fonte": [
      "wwj-mf"
     ]
    },
    {
     "testo": "Prova su un avanzo prima dei pezzi buoni.",
     "fonte": [
      "pw-mf"
     ]
    },
    {
     "testo": "Deve entrare con un po’ di attrito, senza forza. Se è duro ripeti la stessa passata; se balla, rifai il maschio.",
     "fonte": [
      "wwj-mf",
      "pw-mf"
     ]
    }
   ],
   "misure": [
    {
     "testo": "Maschio spesso circa un terzo della tavola: su 19 mm, 6 mm per 6 mm.",
     "fonte": [
      "pw-mf"
     ]
    },
    {
     "testo": "Canale poco meno di 1 mm più profondo del maschio.",
     "fonte": [
      "wwj-mf"
     ]
    },
    {
     "testo": "Un maschio lungo 12 mm o più si rompe facilmente alla base.",
     "fonte": [
      "pw-mf"
     ]
    },
    {
     "testo": "Se lo incolli, basta un canale di 3 mm.",
     "fonte": [
      "pw-mf"
     ]
    },
    {
     "testo": "Le perline non si incollano: quando il legno si ritira, strapperebbe il maschio.",
     "fonte": [
      "wiki-mf"
     ]
    }
   ],
   "riuscito": [
    {
     "testo": "Entra con un po’ di attrito, senza forza.",
     "fonte": [
      "wwj-mf"
     ]
    },
    {
     "testo": "Non balla nel canale.",
     "fonte": [
      "pw-mf"
     ]
    }
   ],
   "errori": [
    {
     "se": "Il maschio è troppo grosso",
     "rimedio": "Ripassalo sulla fresa alla stessa altezza.",
     "fonte": [
      "wwj-mf"
     ]
    },
    {
     "se": "Il maschio balla nel canale",
     "rimedio": "Rifallo, dopo una prova su un avanzo.",
     "fonte": [
      "pw-mf"
     ]
    },
    {
     "se": "La fresa strappa il legno",
     "rimedio": "Togli poco a ogni passata.",
     "fonte": [
      "wwj-mf"
     ]
    },
    {
     "se": "Il rifilatore traballa sul bordo stretto",
     "rimedio": "Usa la fresa a disco col cuscinetto, che si appoggia al bordo.",
     "fonte": [
      "pw-mf"
     ]
    }
   ],
   "riferimenti": [
    {
     "id": "wiki-mf",
     "tipo": "web",
     "titolo": "Tongue and groove",
     "editore": "Wikipedia (inglese)",
     "url": "https://en.wikipedia.org/wiki/Tongue_and_groove",
     "consultato": "2026-12-25"
    },
    {
     "id": "wwj-mf",
     "tipo": "web",
     "titolo": "Three Tongue-and-Groove Routing Options",
     "editore": "Woodworker’s Journal",
     "url": "https://www.woodworkersjournal.com/three-tongue-groove-routing-options/",
     "consultato": "2026-12-25"
    },
    {
     "id": "pw-mf",
     "tipo": "web",
     "titolo": "Tongue & Groove Joinery",
     "editore": "Popular Woodworking",
     "url": "https://popularwoodworking.com/techniques/tongue-groove-joinery",
     "consultato": "2026-12-25"
    }
   ]
  },
  "linguetta": {
   "breve": "Un canale uguale nei due pezzi e una linguetta di legno, fatta a parte, che li unisce.",
   "attrezzi": [
    {
     "nome": "Rifilatore",
     "nota": "con una fresa a disco per scanalare",
     "fonte": [
      "fww-ling"
     ],
     "banco": [
      "rifilatore"
     ]
    },
    {
     "nome": "Matita",
     "banco": [
      "matita"
     ]
    },
    {
     "nome": "Sega giapponese",
     "banco": [
      "sega-giapponese"
     ]
    },
    {
     "nome": "Morsetti",
     "banco": [
      "morsetti-f",
      "morsetti-molla"
     ]
    },
    {
     "nome": "Colla vinilica",
     "materiali": [
      "colla-vinilica"
     ]
    }
   ],
   "passi": [
    {
     "testo": "Metti i pezzi come andranno e disegna un triangolo a matita sopra: dice quali bordi fresare e da che parte.",
     "fonte": [
      "ws-ling"
     ]
    },
    {
     "testo": "Monta la fresa a disco: col gambo più grosso che il rifilatore accetta e il diametro più piccolo che trovi.",
     "fonte": [
      "fww-ling"
     ]
    },
    {
     "testo": "Regola l’altezza: il canale va al centro dello spessore.",
     "fonte": [
      "ws-ling",
      "wc-ling"
     ]
    },
    {
     "testo": "Fresa il canale nei due bordi, sempre con la faccia segnata in su.",
     "fonte": [
      "wc-ling"
     ]
    },
    {
     "testo": "Prepara la linguetta: spessa come il canale, larga poco meno dei due canali insieme.",
     "fonte": [
      "ws-ling"
     ]
    },
    {
     "testo": "Prova a secco, poi colla e morsetti; quando è asciutta, rifila quello che sporge.",
     "fonte": [
      "ws-ling"
     ]
    }
   ],
   "misure": [
    {
     "testo": "Canale profondo al massimo circa 12 mm.",
     "fonte": [
      "ws-ling"
     ]
    },
    {
     "testo": "Con due canali da 12 mm, linguetta larga poco meno di 25 mm: non deve toccare il fondo.",
     "fonte": [
      "ws-ling"
     ]
    },
    {
     "testo": "Negli angoli a 45 gradi la vena della linguetta va di traverso al taglio.",
     "fonte": [
      "wc-ling"
     ]
    },
    {
     "testo": "Una fresa grande su un gambo piccolo è pericolosa.",
     "fonte": [
      "fww-ling"
     ]
    }
   ],
   "riuscito": [
    {
     "testo": "La linguetta entra senza forzare e il giunto si chiude del tutto.",
     "fonte": [
      "ws-ling",
      "wc-ling"
     ]
    },
    {
     "testo": "Le facce restano a filo.",
     "fonte": [
      "ws-ling"
     ]
    }
   ],
   "errori": [
    {
     "se": "Il giunto non si chiude",
     "rimedio": "La linguetta tocca il fondo: accorciala.",
     "fonte": [
      "ws-ling"
     ]
    },
    {
     "se": "Le facce non sono a filo",
     "rimedio": "Il canale non è al centro: rifresa con la stessa faccia in su.",
     "fonte": [
      "wc-ling"
     ]
    },
    {
     "se": "Il legno si strappa dove esce la fresa",
     "rimedio": "Appoggia un blocchetto di scarto dove la fresa esce.",
     "fonte": [
      "ws-ling"
     ]
    }
   ],
   "riferimenti": [
    {
     "id": "wiki-mf",
     "tipo": "web",
     "titolo": "Tongue and groove",
     "editore": "Wikipedia (inglese)",
     "url": "https://en.wikipedia.org/wiki/Tongue_and_groove",
     "consultato": "2026-12-25"
    },
    {
     "id": "ws-ling",
     "tipo": "web",
     "titolo": "Spline Joinery on the Router Table",
     "editore": "Woodsmith",
     "url": "https://www.woodsmith.com/article/spline-joinery-on-the-router-table/",
     "consultato": "2026-12-25"
    },
    {
     "id": "fww-ling",
     "tipo": "web",
     "titolo": "Spline Joinery",
     "editore": "Fine Woodworking",
     "url": "https://finewoodworking.com/1994/12/01/spline-joinery",
     "consultato": "2026-12-25"
    },
    {
     "id": "wc-ling",
     "tipo": "web",
     "titolo": "Splined Miter Joint",
     "editore": "Woodcraft",
     "url": "https://www.woodcraft.com/blogs/shop-knowledge-guides/splined-miters",
     "consultato": "2026-12-25"
    }
   ]
  },
  "pettine": {
   "breve": "Dita a punta in testa a pezzi corti, incollate testa contro testa: così il legno diventa lungo quanto serve. Si fa in fabbrica.",
   "fabbrica": true,
   "attrezzi": [
    {
     "nome": "Una fresa da pettine e una macchina apposta",
     "nota": "a mano si fa di rado",
     "fonte": [
      "wiki-pettine"
     ]
    }
   ],
   "passi": [
    {
     "testo": "Si parte da pezzi corti di legno essiccato, anche ritagli.",
     "fonte": [
      "cwc-pettine"
     ]
    },
    {
     "testo": "Dal legno si tolgono i difetti che lo indeboliscono.",
     "fonte": [
      "cwc-pettine"
     ]
    },
    {
     "testo": "Una fresa apposta taglia il pettine in testa a ogni pezzo.",
     "fonte": [
      "cwc-pettine",
      "wiki-pettine"
     ]
    },
    {
     "testo": "Sulle dita va una colla strutturale.",
     "fonte": [
      "cwc-pettine"
     ]
    },
    {
     "testo": "I pezzi si incollano testa contro testa e diventano un pezzo lungo, anche 12 metri.",
     "fonte": [
      "cwc-pettine"
     ]
    },
    {
     "testo": "Viene più dritto del legno intero: le venature dei pezzi si mescolano e si imbarca meno.",
     "fonte": [
      "cwc-pettine"
     ]
    }
   ],
   "misure": [
    {
     "testo": "A mano si fa di rado: è lungo e si sbaglia facilmente.",
     "fonte": [
      "wiki-pettine"
     ]
    },
    {
     "testo": "Serve una fresa da pettine o una toupie.",
     "fonte": [
      "wiki-pettine"
     ]
    },
    {
     "testo": "Lo trovi nei montanti delle pareti in legno e dentro le travi lamellari.",
     "fonte": [
      "cwc-pettine"
     ]
    }
   ],
   "riuscito": [],
   "errori": [],
   "riferimenti": [
    {
     "id": "cwc-pettine",
     "tipo": "web",
     "titolo": "Fingerjoined lumber",
     "editore": "Canadian Wood Council",
     "url": "https://cwc.ca/wp-content/uploads/2019/03/Fingerjoined-Lumber.pdf",
     "consultato": "2026-12-25"
    },
    {
     "id": "wiki-pettine",
     "tipo": "web",
     "titolo": "Finger joint",
     "editore": "Wikipedia (inglese)",
     "url": "https://en.wikipedia.org/wiki/Finger_joint",
     "consultato": "2026-12-25"
    }
   ]
  },
  "spine-tonde": {
   "breve": "Spine tonde di legno incollate in fori allineati nei due pezzi.",
   "attrezzi": [
    {
     "nome": "Trapano e punta da legno",
     "nota": "quella con la punta centrale va bene per cominciare",
     "fonte": [
      "kreg-spine"
     ],
     "banco": [
      "trapano",
      "punte-legno"
     ]
    },
    {
     "nome": "Spine di legno",
     "materiali": [
      "spine"
     ]
    },
    {
     "nome": "Una dima per spine",
     "nota": "o i segnaposto, per centrare i fori",
     "fonte": [
      "kreg-spine"
     ]
    },
    {
     "nome": "Matita e squadra",
     "banco": [
      "matita",
      "squadra"
     ]
    },
    {
     "nome": "Colla vinilica",
     "materiali": [
      "colla-vinilica"
     ]
    },
    {
     "nome": "Morsetti",
     "banco": [
      "morsetti-f",
      "morsetti-molla"
     ]
    }
   ],
   "passi": [
    {
     "testo": "Metti i pezzi come andranno e segna dove vanno le spine, con squadra e matita su tutti e due.",
     "fonte": [
      "kreg-spine"
     ]
    },
    {
     "testo": "Fora con la dima, alla profondità giusta: un giro di nastro sulla punta fa da fermo.",
     "fonte": [
      "kreg-spine",
      "rk-spine"
     ]
    },
    {
     "testo": "Senza dima: infila i segnaposto nei fori del primo pezzo e premici contro l’altro: le punte segnano dove forare.",
     "fonte": [
      "kreg-spine",
      "rk-spine"
     ]
    },
    {
     "testo": "Prova a secco.",
     "fonte": [
      "rk-spine"
     ]
    },
    {
     "testo": "Colla nei fori e sulle spine, poca: deve coprire, non colare.",
     "fonte": [
      "kreg-spine"
     ]
    },
    {
     "testo": "Unisci, stringi coi morsetti con pressione uguale e lascia asciugare quanto dice la colla, di solito 24 ore.",
     "fonte": [
      "kreg-spine"
     ]
    }
   ],
   "misure": [
    {
     "testo": "Tavole da 18–19 mm: spine da 6 o 8 mm.",
     "fonte": [
      "rk-spine"
     ]
    },
    {
     "testo": "Ogni foro un po’ più profondo di metà spina, per la colla.",
     "fonte": [
      "rk-spine"
     ]
    },
    {
     "testo": "Fori ad almeno 6 mm dai bordi.",
     "fonte": [
      "rk-spine"
     ]
    },
    {
     "testo": "Larghezza sotto i 10 cm: almeno due spine; 15–20 cm: tre.",
     "fonte": [
      "kreg-spine"
     ]
    }
   ],
   "riuscito": [
    {
     "testo": "A secco le spine entrano giuste in tutti e due i pezzi.",
     "fonte": [
      "kreg-spine"
     ]
    },
    {
     "testo": "Le facce sono allineate e il giunto non balla.",
     "fonte": [
      "kreg-spine"
     ]
    }
   ],
   "errori": [
    {
     "se": "I fori non coincidono",
     "rimedio": "Usa la dima o i segnaposto.",
     "fonte": [
      "kreg-spine"
     ]
    },
    {
     "se": "La spina è troppo dura",
     "rimedio": "Carteggiala appena.",
     "fonte": [
      "kreg-spine"
     ]
    },
    {
     "se": "Il giunto non si chiude",
     "rimedio": "I fori sono corti: un po’ più profondi di metà spina.",
     "fonte": [
      "rk-spine"
     ]
    },
    {
     "se": "Le spine sono troppo grosse",
     "rimedio": "Indeboliscono il legno intorno: su 18–19 mm resta su 6–8 mm.",
     "fonte": [
      "rk-spine"
     ]
    }
   ],
   "riferimenti": [
    {
     "id": "kreg-spine",
     "tipo": "web",
     "titolo": "How to Make Dowel Joints",
     "editore": "Kreg Tool",
     "url": "https://learn.kregtool.com/learn/how-to-make-dowel-joints",
     "consultato": "2026-12-25"
    },
    {
     "id": "rk-spine",
     "tipo": "web",
     "titolo": "Building a Dowel Joint",
     "editore": "Rockler",
     "url": "https://rockler.com/learn/building-a-dowel-joint",
     "consultato": "2026-12-25"
    }
   ]
  },
  "lamella": {
   "breve": "Una pastiglia di legno pressato a forma di biscotto, incollata in due fessure uguali: la colla la gonfia e il giunto si stringe.",
   "attrezzi": [
    {
     "nome": "Fresatrice per lamelle",
     "nota": "fa la fessura da 4 mm",
     "fonte": [
      "lamello"
     ]
    },
    {
     "nome": "Lamelle",
     "materiali": [
      "lamelle"
     ]
    },
    {
     "nome": "Colla vinilica",
     "nota": "non epossidica né poliuretanica",
     "fonte": [
      "fww-lamella"
     ],
     "materiali": [
      "colla-vinilica"
     ]
    },
    {
     "nome": "Morsetti",
     "banco": [
      "morsetti-f",
      "morsetti-molla"
     ]
    },
    {
     "nome": "Matita",
     "banco": [
      "matita"
     ]
    }
   ],
   "passi": [
    {
     "testo": "Metti i pezzi come andranno e tira un segno a matita a cavallo del giunto, uno per lamella.",
     "fonte": [
      "wc-lamella"
     ]
    },
    {
     "testo": "Regola la fresatrice sulla misura della lamella, 0, 10 o 20: la fessura va poco più giù di metà lamella.",
     "fonte": [
      "fww-lamella",
      "wc-lamella"
     ]
    },
    {
     "testo": "Allinea il segno della macchina a quello a matita, accendi, aspetta che giri al massimo e spingi.",
     "fonte": [
      "wc-lamella"
     ]
    },
    {
     "testo": "Fai le fessure anche sull’altro pezzo e prova a secco con le lamelle dentro.",
     "fonte": [
      "wc-lamella"
     ]
    },
    {
     "testo": "Colla nelle fessure e sulle lamelle, chiudi e stringi coi morsetti: la lamella si gonfia e stringe il giunto.",
     "fonte": [
      "fww-lamella"
     ]
    }
   ],
   "misure": [
    {
     "testo": "La fessura è larga 4 mm.",
     "fonte": [
      "lamello"
     ]
    },
    {
     "testo": "Lamella 0 per le cornici, 10 per i mobili, 20 per i pannelli grandi.",
     "fonte": [
      "wc-lamella"
     ]
    },
    {
     "testo": "Una lamella ogni 20 cm circa, la prima a 7–8 cm dalle teste.",
     "fonte": [
      "wc-lamella"
     ]
    },
    {
     "testo": "Fessura ad almeno 5 mm dalla faccia: più vicino, la lamella gonfiandosi fa un bozzo.",
     "fonte": [
      "fww-lamella"
     ]
    }
   ],
   "riuscito": [
    {
     "testo": "A secco i pezzi si chiudono allineati.",
     "fonte": [
      "wc-lamella"
     ]
    },
    {
     "testo": "Dopo la colla il giunto è stretto.",
     "fonte": [
      "fww-lamella"
     ]
    }
   ],
   "errori": [
    {
     "se": "Le lamelle non entrano più",
     "rimedio": "Si gonfiano con l’umidità: tienile in un barattolo chiuso.",
     "fonte": [
      "fww-lamella"
     ]
    },
    {
     "se": "Il bordo si scheggia",
     "rimedio": "Aspetta che la fresa giri al massimo prima di spingere.",
     "fonte": [
      "wc-lamella"
     ]
    },
    {
     "se": "Il giunto non tiene",
     "rimedio": "Con epossidica, cianoacrilica o poliuretanica non funziona: usa la vinilica.",
     "fonte": [
      "fww-lamella"
     ]
    }
   ],
   "riferimenti": [
    {
     "id": "fww-lamella",
     "tipo": "web",
     "titolo": "Biscuit-Joint Basics",
     "editore": "Fine Woodworking",
     "url": "https://www.finewoodworking.com/project-guides/joinery/biscuit-joint-basics",
     "consultato": "2026-12-25",
     "autore": "Tom Begnal"
    },
    {
     "id": "wc-lamella",
     "tipo": "web",
     "titolo": "Mastering the Biscuit Joint",
     "editore": "Woodcraft",
     "url": "https://www.woodcraft.com/blogs/cabinetry-furniture-making/biscuit-joining-basics",
     "consultato": "2026-12-25"
    },
    {
     "id": "lamello",
     "tipo": "web",
     "titolo": "Sistema Lamello",
     "editore": "Lamello",
     "url": "https://lamello.com/it/prodotti/sistema-lamello",
     "consultato": "2026-12-25"
    }
   ]
  },
  "vite-a-tasca": {
   "breve": "Una vite infilata di sbieco da un foro a tasca nel primo pezzo, che entra nel secondo: nell’altro pezzo non si fora.",
   "attrezzi": [
    {
     "nome": "Dima per fori a tasca",
     "nota": "con la sua punta a gradino",
     "fonte": [
      "kreg-tasca"
     ]
    },
    {
     "nome": "Trapano avvitatore",
     "nota": "con la frizione",
     "fonte": [
      "kreg-tasca3"
     ],
     "banco": [
      "trapano"
     ]
    },
    {
     "nome": "Viti per fori a tasca",
     "nota": "hanno la testa piatta sotto",
     "fonte": [
      "kreg-tasca"
     ]
    },
    {
     "nome": "Inserti",
     "banco": [
      "inserti"
     ]
    },
    {
     "nome": "Morsetti",
     "banco": [
      "morsetti-f",
      "morsetti-molla"
     ]
    }
   ],
   "passi": [
    {
     "testo": "Regola la dima e il fermo sulla punta secondo lo spessore del legno: ci sono i segni incisi.",
     "fonte": [
      "kreg-tasca3"
     ]
    },
    {
     "testo": "Fora solo il primo pezzo: la punta entra a 15 gradi e lascia un gradino in fondo alla tasca.",
     "fonte": [
      "kreg-tasca"
     ]
    },
    {
     "testo": "Un foro vicino a ogni estremità, poi uno ogni 15–20 cm.",
     "fonte": [
      "kreg-tasca2"
     ]
    },
    {
     "testo": "Stringi i due pezzi con un morsetto, così non scivolano mentre avviti.",
     "fonte": [
      "kreg-tasca3"
     ]
    },
    {
     "testo": "Avvita col trapano a frizione bassa: la testa piatta si appoggia al gradino e tira il giunto.",
     "fonte": [
      "kreg-tasca3",
      "kreg-tasca"
     ]
    }
   ],
   "misure": [
    {
     "testo": "La punta entra a 15 gradi.",
     "fonte": [
      "kreg-tasca"
     ]
    },
    {
     "testo": "Tavola da 19 mm: fermo a circa 16 mm.",
     "fonte": [
      "kreg-tasca3"
     ]
    },
    {
     "testo": "Tavola da 12 mm: viti da 19–25 mm.",
     "fonte": [
      "kreg-tasca3"
     ]
    },
    {
     "testo": "La colla non è obbligatoria; il morsetto si toglie appena avvitato.",
     "fonte": [
      "kreg-tasca3"
     ]
    }
   ],
   "riuscito": [
    {
     "testo": "La testa della vite sta nella tasca e il giunto è chiuso.",
     "fonte": [
      "kreg-tasca"
     ]
    },
    {
     "testo": "I pezzi non si sono spostati.",
     "fonte": [
      "kreg-tasca3"
     ]
    }
   ],
   "errori": [
    {
     "se": "La punta è uscita dall’altra parte",
     "rimedio": "Avvicina il fermo alla punta e prova su un avanzo.",
     "fonte": [
      "kreg-tasca3"
     ]
    },
    {
     "se": "La vite gira a vuoto",
     "rimedio": "Frizione più bassa; quando rimonti ne serve ancora meno.",
     "fonte": [
      "kreg-tasca3"
     ]
    },
    {
     "se": "Il giunto si sposta mentre avviti",
     "rimedio": "Stringi prima col morsetto.",
     "fonte": [
      "kreg-tasca3"
     ]
    }
   ],
   "riferimenti": [
    {
     "id": "kreg-tasca",
     "tipo": "web",
     "titolo": "How Pocket-Hole Joints Work",
     "editore": "Kreg Tool",
     "url": "https://learn.kregtool.com/learn/how-pocket-hole-joints-work/",
     "consultato": "2026-12-25"
    },
    {
     "id": "kreg-tasca3",
     "tipo": "web",
     "titolo": "Answers to Pocket-Hole Questions",
     "editore": "Kreg Tool",
     "url": "https://learn.kregtool.com/learn/answers-to-pocket-hole-questions/",
     "consultato": "2026-12-25"
    },
    {
     "id": "kreg-tasca2",
     "tipo": "web",
     "titolo": "Tips for Pocket-Hole Spacing",
     "editore": "Kreg Tool",
     "url": "https://learn.kregtool.com/learn/tips-for-pocket-hole-spacing/",
     "consultato": "2026-12-25"
    }
   ]
  },
  "eccentrico": {
   "breve": "Un perno avvitato in un pezzo e un eccentrico nell’altro che, girando, lo aggancia.",
   "attrezzi": [
    {
     "nome": "Trapano avvitatore",
     "banco": [
      "trapano"
     ]
    },
    {
     "nome": "Punta a tazza da 15 mm",
     "nota": "per l’eccentrico",
     "fonte": [
      "hwt-ecc"
     ]
    },
    {
     "nome": "Punte da legno",
     "nota": "per il perno",
     "banco": [
      "punte-legno"
     ]
    },
    {
     "nome": "Cacciavite",
     "nota": "per girare l’eccentrico",
     "fonte": [
      "wiki-ecc"
     ],
     "banco": [
      "inserti"
     ]
    },
    {
     "nome": "Matita e squadra",
     "banco": [
      "matita",
      "squadra"
     ]
    },
    {
     "nome": "Eccentrici e perni",
     "nota": "le misure sono sulla loro scheda",
     "fonte": [
      "hdh-ecc"
     ]
    }
   ],
   "passi": [
    {
     "testo": "Segna sul primo pezzo il centro del foro grande: a 24 o 34 mm dal bordo, secondo il perno che usi.",
     "fonte": [
      "hwt-ecc",
      "hdh-ecc"
     ]
    },
    {
     "testo": "Fora da 15 mm, profondo 13,5 mm in un pannello da 18 (14 mm in uno da 19).",
     "fonte": [
      "hwt-ecc"
     ]
    },
    {
     "testo": "Nel bordo, in linea con quel centro, fai il foro da 8 mm per il perno, fino al foro grande.",
     "fonte": [
      "hwt-ecc"
     ]
    },
    {
     "testo": "Sulla faccia dell’altro pezzo fora e avvita il perno: il foro è da 5, 7 o 8 mm, secondo il perno.",
     "fonte": [
      "hdh-ecc",
      "wiki-ecc"
     ]
    },
    {
     "testo": "Infila l’eccentrico nel foro grande e avvicina i pezzi: la testa del perno entra nell’eccentrico.",
     "fonte": [
      "wiki-ecc"
     ]
    },
    {
     "testo": "Gira l’eccentrico col cacciavite: aggancia la testa del perno.",
     "fonte": [
      "wiki-ecc"
     ]
    }
   ],
   "misure": [
    {
     "testo": "Foro dell’eccentrico: 15 mm.",
     "fonte": [
      "hwt-ecc",
      "hdh-ecc"
     ]
    },
    {
     "testo": "Profondità: 13,5 mm su 18 mm, 14 mm su 19 mm.",
     "fonte": [
      "hwt-ecc"
     ]
    },
    {
     "testo": "Dal centro del foro al bordo: 24 o 34 mm, lo decide il perno.",
     "fonte": [
      "hwt-ecc",
      "hdh-ecc"
     ]
    },
    {
     "testo": "I fori del perno cambiano col modello: guarda la scheda di quello che compri.",
     "fonte": [
      "hdh-ecc",
      "hwt-ecc2"
     ]
    }
   ],
   "riuscito": [
    {
     "testo": "Girando, l’eccentrico aggancia il perno e i pezzi restano uniti.",
     "fonte": [
      "wiki-ecc"
     ]
    }
   ],
   "errori": [],
   "riferimenti": [
    {
     "id": "wiki-ecc",
     "tipo": "web",
     "titolo": "Butt joint · Cam fasteners",
     "editore": "Wikipedia (inglese)",
     "url": "https://en.wikipedia.org/wiki/Butt_joint",
     "consultato": "2026-12-25"
    },
    {
     "id": "hwt-ecc",
     "tipo": "web",
     "titolo": "Häfele Minifix 15, scatola del connettore (scheda prodotto)",
     "editore": "HWT Pro",
     "url": "https://www.hwt-pro.com/en/furniture-fittings/furniture-connectors/minifix-connectors/154/haefele-connector-housing-minifix-15-die-cast-zinc-without-cover-edge-for-wood-thickness-13-mm",
     "consultato": "2026-12-25"
    },
    {
     "id": "hdh-ecc",
     "tipo": "web",
     "titolo": "Häfele 262.26.353, Minifix (scheda prodotto)",
     "editore": "Home Decor Hardware",
     "url": "https://homedecorhardware.com/hf-262-26-353.html",
     "consultato": "2026-12-25"
    },
    {
     "id": "hwt-ecc2",
     "tipo": "web",
     "titolo": "Häfele Minifix 15, set completo (scheda prodotto)",
     "editore": "HWT Pro",
     "url": "https://www.hwt-pro.com/en/furniture-fittings/furniture-connectors/minifix-connectors/4022/haefele-furniture-connector-complete-set-minifix-15-mm-eccentric-connector-for-furniture",
     "consultato": "2026-12-25"
    }
   ]
  }
 },
 "disegni": {
  "mezzo-legno": [
   "<svg class=\"iso passo-dis\" viewBox=\"-97 -121 380 380\" role=\"img\" aria-label=\"Il secondo pezzo appoggiato di traverso sulla testa del primo: il suo bordo dà la spalla, segnata anche sul fianco\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-24.0 L207.8,96.0 L145.5,132.0 L-62.4,12.0Z\"/><path class=\"fe\" d=\"M207.8,120.0 L145.5,156.0 L145.5,132.0 L207.8,96.0Z\"/><path class=\"fl\" d=\"M145.5,156.0 L-62.4,36.0 L-62.4,12.0 L145.5,132.0Z\"/><path class=\"ft\" d=\"M207.8,0.0 L270.2,36.0 L93.5,138.0 L31.2,102.0Z\"/><path class=\"fr\" d=\"M270.2,60.0 L93.5,162.0 L93.5,138.0 L270.2,36.0Z\"/><path class=\"fe\" d=\"M93.5,162.0 L31.2,126.0 L31.2,102.0 L93.5,138.0Z\"/><path class=\"mk\" d=\"M83.1,96.0 L83.1,120.0\"/><path class=\"dim\" d=\"M25.6,105.2 L-3.7,122.2\"/><path class=\"dim\" d=\"M87.9,141.2 L58.6,158.2\"/><path class=\"dim\" d=\"M0.0,120.0 L62.4,156.0\"/><path class=\"dimt\" d=\"M-3.0,123.0 L3.0,117.0\"/><path class=\"dimt\" d=\"M59.4,159.0 L65.4,153.0\"/><text class=\"q\" x=\"25.2\" y=\"154.0\" text-anchor=\"end\">la sua larghezza</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-105 -124 380 380\" role=\"img\" aria-label=\"Il truschino appoggiato sopra segna la metà dello spessore sulla testa e sul fianco; la parte gialla si toglie\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-24.0 L145.5,60.0 L83.1,96.0 L-62.4,12.0Z\"/><path class=\"fe\" d=\"M145.5,84.0 L83.1,120.0 L83.1,96.0 L145.5,60.0Z\"/><path class=\"fl\" d=\"M83.1,120.0 L-62.4,36.0 L-62.4,12.0 L83.1,96.0Z\"/><path class=\"ft\" d=\"M145.5,72.0 L207.8,108.0 L145.5,144.0 L83.1,108.0Z\"/><path class=\"fe\" d=\"M207.8,120.0 L145.5,156.0 L145.5,144.0 L207.8,108.0Z\"/><path class=\"fl\" d=\"M145.5,156.0 L83.1,120.0 L83.1,108.0 L145.5,144.0Z\"/><path class=\"sc1\" d=\"M145.5,60.0 L207.8,96.0 L145.5,132.0 L83.1,96.0Z\"/><path class=\"fe\" d=\"M207.8,108.0 L145.5,144.0 L145.5,132.0 L207.8,96.0Z\"/><path class=\"sc3\" d=\"M145.5,144.0 L83.1,108.0 L83.1,96.0 L145.5,132.0Z\"/><path class=\"mk\" d=\"M145.5,60.0 L83.1,96.0\"/><path class=\"mk\" d=\"M83.1,96.0 L83.1,108.0\"/><path class=\"mk\" d=\"M83.1,108.0 L145.5,144.0\"/><path class=\"mk\" d=\"M207.8,108.0 L145.5,144.0\"/><path class=\"fo\" d=\"M139.3,94.8 L189.1,66.0 L232.8,91.2 L182.9,120.0Z\"/><path class=\"fo2\" d=\"M232.8,106.8 L182.9,135.6 L182.9,120.0 L232.8,91.2Z\"/><path class=\"fo2\" d=\"M182.9,135.6 L139.3,110.4 L139.3,94.8 L182.9,120.0Z\"/><path class=\"fo\" d=\"M179.8,54.6 L190.2,48.6 L200.6,54.6 L190.2,60.6Z\"/><path class=\"fo2\" d=\"M200.6,150.6 L190.2,156.6 L190.2,60.6 L200.6,54.6Z\"/><path class=\"fo2\" d=\"M190.2,156.6 L179.8,150.6 L179.8,54.6 L190.2,60.6Z\"/><text class=\"qs\" x=\"75.1\" y=\"120.0\" text-anchor=\"end\">metà</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-260 -201 525 525\" role=\"img\" aria-label=\"La sega sulla linea della spalla, dal lato giallo, scende fino alla linea di metà\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-24.0 L145.5,60.0 L83.1,96.0 L-62.4,12.0Z\"/><path class=\"fe\" d=\"M145.5,84.0 L83.1,120.0 L83.1,96.0 L145.5,60.0Z\"/><path class=\"fl\" d=\"M83.1,120.0 L-62.4,36.0 L-62.4,12.0 L83.1,96.0Z\"/><path class=\"ft\" d=\"M145.5,72.0 L207.8,108.0 L145.5,144.0 L83.1,108.0Z\"/><path class=\"fe\" d=\"M207.8,120.0 L145.5,156.0 L145.5,144.0 L207.8,108.0Z\"/><path class=\"fl\" d=\"M145.5,156.0 L83.1,120.0 L83.1,108.0 L145.5,144.0Z\"/><path class=\"sc1\" d=\"M145.5,60.0 L207.8,96.0 L145.5,132.0 L83.1,96.0Z\"/><path class=\"fe\" d=\"M207.8,108.0 L145.5,144.0 L145.5,132.0 L207.8,96.0Z\"/><path class=\"sc3\" d=\"M145.5,144.0 L83.1,108.0 L83.1,96.0 L145.5,132.0Z\"/><path class=\"mk\" d=\"M145.5,60.0 L83.1,96.0\"/><path class=\"mk\" d=\"M83.1,96.0 L83.1,108.0\"/><path class=\"mk\" d=\"M83.1,108.0 L145.5,144.0\"/><path class=\"mk\" d=\"M207.8,108.0 L145.5,144.0\"/><path class=\"taglio\" d=\"M126.8,70.8 L83.1,96.0 L83.1,108.0\"/><path class=\"ac\" d=\"M161.1,55.8 L-70.8,122.9 L-62.3,78.4 L174.2,-12.3Z\"/><path class=\"dimt3\" d=\"M153.0,58.1 L153.8,54.2\"/><path class=\"dimt3\" d=\"M143.9,60.8 L144.7,56.8\"/><path class=\"dimt3\" d=\"M134.9,63.4 L135.6,59.5\"/><path class=\"dimt3\" d=\"M125.8,66.0 L126.5,62.1\"/><path class=\"dimt3\" d=\"M116.7,68.6 L117.5,64.7\"/><path class=\"dimt3\" d=\"M107.6,71.3 L108.4,67.3\"/><path class=\"dimt3\" d=\"M98.6,73.9 L99.3,70.0\"/><path class=\"dimt3\" d=\"M89.5,76.5 L90.2,72.6\"/><path class=\"dimt3\" d=\"M80.4,79.1 L81.2,75.2\"/><path class=\"dimt3\" d=\"M71.3,81.8 L72.1,77.8\"/><path class=\"dimt3\" d=\"M62.3,84.4 L63.0,80.5\"/><path class=\"dimt3\" d=\"M53.2,87.0 L53.9,83.1\"/><path class=\"dimt3\" d=\"M44.1,89.7 L44.9,85.7\"/><path class=\"dimt3\" d=\"M35.0,92.3 L35.8,88.4\"/><path class=\"dimt3\" d=\"M26.0,94.9 L26.7,91.0\"/><path class=\"dimt3\" d=\"M16.9,97.5 L17.6,93.6\"/><path class=\"dimt3\" d=\"M7.8,100.2 L8.6,96.2\"/><path class=\"dimt3\" d=\"M-1.3,102.8 L-0.5,98.9\"/><path class=\"dimt3\" d=\"M-10.3,105.4 L-9.6,101.5\"/><path class=\"dimt3\" d=\"M-19.4,108.0 L-18.7,104.1\"/><path class=\"dimt3\" d=\"M-28.5,110.7 L-27.7,106.7\"/><path class=\"dimt3\" d=\"M-37.6,113.3 L-36.8,109.4\"/><path class=\"dimt3\" d=\"M-46.6,115.9 L-45.9,112.0\"/><path class=\"dimt3\" d=\"M-55.7,118.6 L-55.0,114.6\"/><path class=\"dimt3\" d=\"M-64.8,121.2 L-64.0,117.3\"/><path class=\"met2\" d=\"M-100.5,103.1 L-100.2,100.5 L-99.5,98.1 L-98.5,96.0 L-97.3,94.2 L-95.7,92.8 L-94.0,91.8 L-71.8,85.4 L-69.9,84.9 L-67.9,84.9 L-65.8,85.3 L-63.8,86.3 L-61.9,87.6 L-60.1,89.4 L-58.5,91.5 L-57.1,93.9 L-56.0,96.5 L-55.3,99.2 L-54.9,101.9 L-54.8,104.7 L-55.1,107.3 L-55.8,109.7 L-56.8,111.8 L-58.0,113.6 L-59.6,115.0 L-61.3,116.0 L-83.5,122.4 L-85.4,122.9 L-87.4,122.9 L-89.5,122.4 L-91.5,121.5 L-93.5,120.1 L-95.3,118.4 L-96.9,116.3 L-98.2,113.9 L-99.3,111.3 L-100.0,108.6 L-100.4,105.8Z\"/><path class=\"man\" d=\"M-251.9,145.6 L-251.5,142.5 L-250.7,139.7 L-249.6,137.1 L-248.1,135.0 L-246.2,133.4 L-244.2,132.2 L-94.9,89.0 L-92.7,88.5 L-90.3,88.4 L-87.9,89.0 L-85.5,90.1 L-83.2,91.7 L-81.1,93.8 L-79.2,96.2 L-77.6,99.1 L-76.3,102.1 L-75.4,105.3 L-74.9,108.6 L-74.9,111.8 L-75.2,114.9 L-76.0,117.7 L-77.2,120.2 L-78.7,122.4 L-80.5,124.0 L-82.6,125.1 L-231.8,168.3 L-234.1,168.9 L-236.4,168.9 L-238.9,168.4 L-241.3,167.3 L-243.6,165.7 L-245.7,163.6 L-247.6,161.1 L-249.2,158.3 L-250.4,155.2 L-251.3,152.0 L-251.8,148.8Z\"/><path class=\"mant\" d=\"M-224.5,158.1 L-225.3,160.9 L-226.4,163.4 L-227.9,165.6 L-229.7,167.2 L-231.8,168.3 L-234.1,168.9 L-236.4,169.0 L-238.9,168.4 L-241.3,167.3 L-243.6,165.7 L-245.7,163.6 L-247.6,161.1 L-249.2,158.3 L-250.4,155.3 L-251.3,152.0 L-251.8,148.8 L-251.9,145.6 L-251.5,142.5 L-250.7,139.6 L-249.6,137.1 L-248.1,135.0 L-246.2,133.4 L-244.2,132.2 L-241.9,131.6 L-239.5,131.6 L-237.1,132.2 L-234.7,133.3 L-232.4,134.9 L-230.3,137.0 L-228.4,139.4 L-226.8,142.3 L-225.5,145.3 L-224.7,148.5 L-224.2,151.8 L-224.1,155.0Z\"/><path class=\"frc\" d=\"M152.2,-46.8 L56.7,-19.1\"/><path class=\"frh\" d=\"M51.4,-17.6 L56.6,-22.2 L58.3,-16.4Z\"/><text class=\"qs\" x=\"155.5\" y=\"158.0\" text-anchor=\"start\">fino a metà</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-369 -527 579 579\" role=\"img\" aria-label=\"Il pezzo in piedi nella morsa e la sega sulla linea di metà della testa: taglia la guancia fino alla spalla\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"met\" d=\"M1.0,-149.1 L105.7,-88.6 L81.0,-74.2 L-23.8,-134.8Z\"/><path class=\"met2\" d=\"M105.7,-22.6 L81.0,-8.2 L81.0,-74.2 L105.7,-88.6Z\"/><path class=\"met3\" d=\"M81.0,-8.2 L-23.8,-68.8 L-23.8,-134.8 L81.0,-74.2Z\"/><path class=\"fl\" d=\"M-19.1,11.0 L-19.1,-143.0 L38.1,-110.0 L38.1,44.0Z\"/><path class=\"fe\" d=\"M0.0,-154.0 L57.2,-121.0 L38.1,-110.0 L-19.1,-143.0Z\"/><path class=\"fr\" d=\"M57.2,-121.0 L57.2,33.0 L38.1,44.0 L38.1,-110.0Z\"/><path class=\"fl\" d=\"M-9.5,-148.5 L-9.5,-214.5 L47.6,-181.5 L47.6,-115.5Z\"/><path class=\"fe\" d=\"M0.0,-220.0 L57.2,-187.0 L47.6,-181.5 L-9.5,-214.5Z\"/><path class=\"fr\" d=\"M57.2,-187.0 L57.2,-121.0 L47.6,-115.5 L47.6,-181.5Z\"/><path class=\"sc3\" d=\"M-19.1,-143.0 L-19.1,-209.0 L38.1,-176.0 L38.1,-110.0Z\"/><path class=\"fe\" d=\"M-9.5,-214.5 L47.6,-181.5 L38.1,-176.0 L-19.1,-209.0Z\"/><path class=\"sc2\" d=\"M47.6,-181.5 L47.6,-115.5 L38.1,-110.0 L38.1,-176.0Z\"/><path class=\"met\" d=\"M-42.9,-123.8 L61.9,-63.3 L37.2,-49.0 L-67.6,-109.5Z\"/><path class=\"met2\" d=\"M61.9,2.8 L37.2,17.1 L37.2,-49.0 L61.9,-63.3Z\"/><path class=\"met3\" d=\"M37.2,17.1 L-67.6,-43.5 L-67.6,-109.5 L37.2,-49.0Z\"/><path class=\"mk\" d=\"M-19.1,-143.0 L38.1,-110.0\"/><path class=\"mk\" d=\"M47.6,-115.5 L38.1,-110.0\"/><path class=\"mk\" d=\"M-9.5,-214.5 L47.6,-181.5\"/><path class=\"mk\" d=\"M47.6,-115.5 L47.6,-181.5\"/><path class=\"ac\" d=\"M61.9,-168.9 L-150.7,-352.8 L-142.8,-384.6 L73.9,-217.4Z\"/><path class=\"dimt3\" d=\"M54.5,-175.2 L55.2,-178.1\"/><path class=\"dimt3\" d=\"M46.2,-182.4 L46.9,-185.2\"/><path class=\"dimt3\" d=\"M37.9,-189.6 L38.6,-192.4\"/><path class=\"dimt3\" d=\"M29.6,-196.8 L30.3,-199.6\"/><path class=\"dimt3\" d=\"M21.3,-204.0 L21.9,-206.8\"/><path class=\"dimt3\" d=\"M12.9,-211.2 L13.6,-214.0\"/><path class=\"dimt3\" d=\"M4.6,-218.4 L5.3,-221.2\"/><path class=\"dimt3\" d=\"M-3.7,-225.6 L-3.0,-228.4\"/><path class=\"dimt3\" d=\"M-12.0,-232.8 L-11.3,-235.6\"/><path class=\"dimt3\" d=\"M-20.3,-240.0 L-19.7,-242.8\"/><path class=\"dimt3\" d=\"M-28.7,-247.2 L-28.0,-250.0\"/><path class=\"dimt3\" d=\"M-37.0,-254.4 L-36.3,-257.2\"/><path class=\"dimt3\" d=\"M-45.3,-261.6 L-44.6,-264.4\"/><path class=\"dimt3\" d=\"M-53.6,-268.8 L-52.9,-271.6\"/><path class=\"dimt3\" d=\"M-61.9,-276.0 L-61.2,-278.8\"/><path class=\"dimt3\" d=\"M-70.3,-283.2 L-69.6,-286.0\"/><path class=\"dimt3\" d=\"M-78.6,-290.4 L-77.9,-293.2\"/><path class=\"dimt3\" d=\"M-86.9,-297.6 L-86.2,-300.4\"/><path class=\"dimt3\" d=\"M-95.2,-304.8 L-94.5,-307.6\"/><path class=\"dimt3\" d=\"M-103.5,-312.0 L-102.8,-314.8\"/><path class=\"dimt3\" d=\"M-111.9,-319.2 L-111.2,-322.0\"/><path class=\"dimt3\" d=\"M-120.2,-326.4 L-119.5,-329.2\"/><path class=\"dimt3\" d=\"M-128.5,-333.6 L-127.8,-336.4\"/><path class=\"dimt3\" d=\"M-136.8,-340.8 L-136.1,-343.6\"/><path class=\"dimt3\" d=\"M-145.1,-348.0 L-144.4,-350.8\"/><path class=\"met2\" d=\"M-177.8,-378.5 L-177.6,-380.2 L-177.0,-382.1 L-176.1,-384.1 L-174.9,-386.2 L-173.5,-388.2 L-171.9,-390.3 L-170.1,-392.1 L-168.3,-393.9 L-166.4,-395.4 L-164.6,-396.6 L-162.8,-397.4 L-161.1,-398.0 L-159.7,-398.2 L-158.4,-398.0 L-157.4,-397.5 L-137.1,-379.9 L-136.4,-379.1 L-136.0,-377.9 L-136.0,-376.4 L-136.3,-374.7 L-136.9,-372.9 L-137.8,-370.9 L-138.9,-368.8 L-140.4,-366.7 L-142.0,-364.7 L-143.7,-362.8 L-145.6,-361.1 L-147.4,-359.6 L-149.3,-358.4 L-151.1,-357.5 L-152.7,-356.9 L-154.2,-356.8 L-155.4,-356.9 L-156.4,-357.4 L-176.8,-375.0 L-177.4,-375.9 L-177.8,-377.1Z\"/><path class=\"man\" d=\"M-316.6,-495.5 L-316.3,-497.5 L-315.6,-499.7 L-314.5,-502.1 L-313.1,-504.5 L-311.4,-507.0 L-309.6,-509.4 L-307.5,-511.6 L-305.3,-513.6 L-303.1,-515.4 L-300.9,-516.8 L-298.8,-517.9 L-296.8,-518.5 L-295.1,-518.7 L-293.6,-518.5 L-292.5,-517.9 L-155.7,-399.6 L-154.9,-398.5 L-154.4,-397.1 L-154.4,-395.4 L-154.7,-393.4 L-155.4,-391.2 L-156.5,-388.8 L-157.9,-386.4 L-159.5,-383.9 L-161.4,-381.6 L-163.5,-379.3 L-165.7,-377.3 L-167.9,-375.6 L-170.1,-374.1 L-172.2,-373.1 L-174.1,-372.4 L-175.9,-372.2 L-177.3,-372.4 L-178.5,-373.0 L-315.3,-491.4 L-316.1,-492.4 L-316.6,-493.8Z\"/><path class=\"mant\" d=\"M-179.5,-379.1 L-179.8,-377.1 L-179.8,-375.4 L-179.3,-374.0 L-178.5,-373.0 L-177.3,-372.4 L-175.9,-372.2 L-174.1,-372.4 L-172.2,-373.1 L-170.1,-374.1 L-167.9,-375.6 L-165.7,-377.3 L-163.5,-379.3 L-161.4,-381.6 L-159.5,-383.9 L-157.9,-386.4 L-156.5,-388.8 L-155.4,-391.2 L-154.7,-393.4 L-154.4,-395.4 L-154.4,-397.1 L-154.9,-398.5 L-155.7,-399.6 L-156.8,-400.2 L-158.3,-400.4 L-160.0,-400.1 L-162.0,-399.5 L-164.1,-398.4 L-166.3,-397.0 L-168.5,-395.2 L-170.7,-393.2 L-172.8,-391.0 L-174.7,-388.6 L-176.3,-386.2 L-177.7,-383.7 L-178.8,-381.3Z\"/><path class=\"frc\" d=\"M53.8,-272.3 L-34.4,-348.6\"/><path class=\"frh\" d=\"M-38.7,-352.2 L-31.9,-350.4 L-35.9,-345.8Z\"/><text class=\"qn\" x=\"52.1\" y=\"-143.0\" text-anchor=\"start\">poi giri il pezzo</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-76 -116 426 426\" role=\"img\" aria-label=\"Lo scalpello largo, piatto sulla guancia, pareggia dai bordi verso il centro\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-26.0 L157.6,65.0 L90.1,104.0 L-67.5,13.0Z\"/><path class=\"fe\" d=\"M157.6,91.0 L90.1,130.0 L90.1,104.0 L157.6,65.0Z\"/><path class=\"fl\" d=\"M90.1,130.0 L-67.5,39.0 L-67.5,13.0 L90.1,104.0Z\"/><path class=\"ft\" d=\"M157.6,78.0 L225.2,117.0 L157.6,156.0 L90.1,117.0Z\"/><path class=\"fe\" d=\"M225.2,130.0 L157.6,169.0 L157.6,156.0 L225.2,117.0Z\"/><path class=\"fl\" d=\"M157.6,169.0 L90.1,130.0 L90.1,117.0 L157.6,156.0Z\"/><path class=\"ac2\" d=\"M79.6,140.4 L97.6,150.8 L97.1,155.7 L79.1,145.3Z\"/><path class=\"ac\" d=\"M157.9,106.1 L175.9,116.5 L97.6,150.8 L79.6,140.4Z\"/><path class=\"ac\" d=\"M175.9,116.5 L175.4,121.4 L97.1,155.7 L97.6,150.8Z\"/><path class=\"met2\" d=\"M65.4,152.3 L65.4,150.7 L65.7,149.2 L66.2,147.9 L66.8,146.8 L67.7,146.0 L68.7,145.4 L84.3,138.6 L85.5,138.3 L86.7,138.3 L88.0,138.6 L89.2,139.2 L90.5,140.1 L91.7,141.2 L92.8,142.5 L93.8,144.0 L94.5,145.6 L95.2,147.3 L95.5,149.0 L95.7,150.7 L95.7,152.3 L95.4,153.8 L95.0,155.1 L94.3,156.2 L93.4,157.0 L92.4,157.6 L76.8,164.5 L75.6,164.8 L74.4,164.8 L73.1,164.4 L71.9,163.8 L70.6,163.0 L69.4,161.9 L68.3,160.5 L67.4,159.1 L66.6,157.4 L66.0,155.7 L65.5,154.0Z\"/><path class=\"man\" d=\"M-47.0,196.7 L-47.0,193.8 L-46.5,191.0 L-45.6,188.6 L-44.4,186.6 L-42.8,185.0 L-40.9,184.0 L65.3,137.4 L67.4,136.8 L69.6,136.8 L72.0,137.4 L74.3,138.5 L76.7,140.1 L78.9,142.2 L80.9,144.6 L82.6,147.4 L84.1,150.4 L85.2,153.5 L86.0,156.7 L86.3,159.8 L86.2,162.8 L85.8,165.5 L84.9,167.9 L83.6,169.9 L82.0,171.5 L80.2,172.5 L-26.0,219.1 L-28.1,219.7 L-30.4,219.6 L-32.7,219.1 L-35.1,218.0 L-37.4,216.4 L-39.6,214.3 L-41.6,211.9 L-43.4,209.1 L-44.9,206.1 L-46.0,203.0 L-46.7,199.8Z\"/><path class=\"mant\" d=\"M-20.0,209.3 L-20.4,212.1 L-21.3,214.5 L-22.6,216.5 L-24.2,218.1 L-26.0,219.1 L-28.1,219.7 L-30.4,219.6 L-32.7,219.1 L-35.1,218.0 L-37.4,216.4 L-39.6,214.3 L-41.6,211.9 L-43.4,209.1 L-44.8,206.1 L-46.0,203.0 L-46.7,199.8 L-47.0,196.7 L-47.0,193.7 L-46.5,191.0 L-45.6,188.6 L-44.4,186.6 L-42.8,185.0 L-40.9,184.0 L-38.8,183.4 L-36.6,183.5 L-34.2,184.0 L-31.9,185.1 L-29.5,186.7 L-27.3,188.8 L-25.3,191.2 L-23.5,194.0 L-22.1,197.0 L-21.0,200.1 L-20.2,203.3 L-19.9,206.4Z\"/><path class=\"frc\" d=\"M67.5,137.8 L103.2,117.2\"/><path class=\"frh\" d=\"M108.1,114.4 L104.1,120.2 L101.1,114.9Z\"/><text class=\"qs\" x=\"167.6\" y=\"168.0\" text-anchor=\"start\">dai bordi al centro</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-65 -177 397 397\" role=\"img\" aria-label=\"Il secondo pezzo, scavato uguale, scende sul primo senza colla: le guance combaciano\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-22.0 L133.4,55.0 L76.2,88.0 L-57.2,11.0Z\"/><path class=\"fe\" d=\"M133.4,77.0 L76.2,110.0 L76.2,88.0 L133.4,55.0Z\"/><path class=\"fl\" d=\"M76.2,110.0 L-57.2,33.0 L-57.2,11.0 L76.2,88.0Z\"/><path class=\"ft\" d=\"M133.4,66.0 L190.5,99.0 L133.4,132.0 L76.2,99.0Z\"/><path class=\"fe\" d=\"M190.5,110.0 L133.4,143.0 L133.4,132.0 L190.5,99.0Z\"/><path class=\"fl\" d=\"M133.4,143.0 L76.2,110.0 L76.2,99.0 L133.4,132.0Z\"/><path class=\"ft\" d=\"M266.7,-99.0 L323.9,-66.0 L190.5,11.0 L133.4,-22.0Z\"/><path class=\"fr\" d=\"M323.9,-44.0 L190.5,33.0 L190.5,11.0 L323.9,-66.0Z\"/><path class=\"fe\" d=\"M190.5,33.0 L133.4,0.0 L133.4,-22.0 L190.5,11.0Z\"/><path class=\"ft\" d=\"M133.4,-22.0 L190.5,11.0 L133.4,44.0 L76.2,11.0Z\"/><path class=\"fr\" d=\"M190.5,22.0 L133.4,55.0 L133.4,44.0 L190.5,11.0Z\"/><path class=\"fe\" d=\"M133.4,55.0 L76.2,22.0 L76.2,11.0 L133.4,44.0Z\"/><path class=\"frc\" d=\"M200.1,27.5 L200.1,98.9\"/><path class=\"frh\" d=\"M200.1,104.5 L197.0,98.2 L203.1,98.2Z\"/><text class=\"qs\" x=\"210.1\" y=\"21.5\" text-anchor=\"start\">a secco</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-126 -155 458 458\" role=\"img\" aria-label=\"Il giunto incollato, stretto da un morsetto quanto basta perché si chiuda\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"met\" d=\"M130.5,101.8 L214.3,150.2 L202.9,156.8 L119.1,108.4Z\"/><path class=\"met2\" d=\"M214.3,163.3 L202.9,170.0 L202.9,156.8 L214.3,150.2Z\"/><path class=\"met3\" d=\"M202.9,170.0 L119.1,121.6 L119.1,108.4 L202.9,156.8Z\"/><path class=\"met\" d=\"M201.0,143.6 L208.6,148.0 L199.1,153.5 L191.5,149.1Z\"/><path class=\"met2\" d=\"M208.6,161.2 L199.1,166.7 L199.1,153.5 L208.6,148.0Z\"/><path class=\"met3\" d=\"M199.1,166.7 L191.5,162.2 L191.5,149.1 L199.1,153.5Z\"/><path class=\"ft\" d=\"M266.7,-22.0 L323.9,11.0 L190.5,88.0 L133.4,55.0Z\"/><path class=\"fr\" d=\"M323.9,33.0 L190.5,110.0 L190.5,88.0 L323.9,11.0Z\"/><path class=\"fe\" d=\"M190.5,110.0 L133.4,77.0 L133.4,55.0 L190.5,88.0Z\"/><path class=\"ft\" d=\"M0.0,-22.0 L133.4,55.0 L76.2,88.0 L-57.2,11.0Z\"/><path class=\"fe\" d=\"M133.4,77.0 L76.2,110.0 L76.2,88.0 L133.4,55.0Z\"/><path class=\"fl\" d=\"M76.2,110.0 L-57.2,33.0 L-57.2,11.0 L76.2,88.0Z\"/><path class=\"ft\" d=\"M133.4,66.0 L190.5,99.0 L133.4,132.0 L76.2,99.0Z\"/><path class=\"fe\" d=\"M190.5,110.0 L133.4,143.0 L133.4,132.0 L190.5,99.0Z\"/><path class=\"fl\" d=\"M133.4,143.0 L76.2,110.0 L76.2,99.0 L133.4,132.0Z\"/><path class=\"ft\" d=\"M133.4,55.0 L190.5,88.0 L133.4,121.0 L76.2,88.0Z\"/><path class=\"fr\" d=\"M190.5,99.0 L133.4,132.0 L133.4,121.0 L190.5,88.0Z\"/><path class=\"fe\" d=\"M133.4,132.0 L76.2,99.0 L76.2,88.0 L133.4,121.0Z\"/><path class=\"met\" d=\"M130.5,55.6 L214.3,104.0 L202.9,110.6 L119.1,62.2Z\"/><path class=\"met2\" d=\"M214.3,115.0 L202.9,121.6 L202.9,110.6 L214.3,104.0Z\"/><path class=\"met3\" d=\"M202.9,121.6 L119.1,73.2 L119.1,62.2 L202.9,110.6Z\"/><path class=\"met2\" d=\"M129.3,74.6 L129.5,74.2 L129.7,73.8 L130.1,73.5 L130.5,73.2 L131.1,72.9 L131.7,72.7 L132.3,72.5 L133.0,72.5 L133.7,72.5 L134.4,72.5 L135.1,72.7 L135.7,72.9 L136.2,73.2 L136.7,73.5 L137.0,73.8 L137.3,74.2 L137.4,74.6 L137.4,84.9 L137.3,85.3 L137.0,85.7 L136.7,86.0 L136.2,86.3 L135.7,86.6 L135.1,86.8 L134.4,87.0 L133.7,87.0 L133.0,87.0 L132.3,87.0 L131.7,86.8 L131.1,86.6 L130.5,86.3 L130.1,86.0 L129.7,85.7 L129.5,85.3 L129.3,84.9Z\"/><path class=\"met\" d=\"M121.3,84.1 L121.7,82.9 L122.4,81.7 L123.4,80.7 L124.8,79.8 L126.4,79.0 L128.2,78.4 L130.2,77.9 L132.3,77.7 L134.4,77.7 L136.5,77.9 L138.5,78.4 L140.3,79.0 L141.9,79.8 L143.3,80.7 L144.4,81.7 L145.1,82.9 L145.4,84.1 L145.4,88.6 L145.1,89.8 L144.4,91.0 L143.3,92.0 L141.9,93.0 L140.3,93.7 L138.5,94.3 L136.5,94.8 L134.4,95.0 L132.3,95.0 L130.2,94.8 L128.2,94.3 L126.4,93.7 L124.8,93.0 L123.4,92.0 L122.4,91.0 L121.7,89.8 L121.3,88.6Z\"/><path class=\"met\" d=\"M124.8,89.7 L123.4,88.7 L122.4,87.7 L121.7,86.5 L121.3,85.3 L121.3,84.1 L121.7,82.9 L122.4,81.7 L123.4,80.7 L124.8,79.8 L126.4,79.0 L128.2,78.4 L130.2,77.9 L132.3,77.7 L134.4,77.7 L136.5,77.9 L138.5,78.4 L140.3,79.0 L141.9,79.8 L143.3,80.7 L144.4,81.7 L145.1,82.9 L145.4,84.1 L145.4,85.3 L145.1,86.5 L144.4,87.7 L143.3,88.7 L141.9,89.7 L140.3,90.4 L138.5,91.0 L136.5,91.5 L134.4,91.7 L132.3,91.7 L130.2,91.5 L128.2,91.0 L126.4,90.4Z\"/><path class=\"met\" d=\"M201.0,88.6 L208.6,93.0 L199.1,98.5 L191.5,94.1Z\"/><path class=\"met2\" d=\"M208.6,161.2 L199.1,166.7 L199.1,98.5 L208.6,93.0Z\"/><path class=\"met3\" d=\"M199.1,166.7 L191.5,162.2 L191.5,94.1 L199.1,98.5Z\"/><path class=\"man\" d=\"M126.7,32.7 L126.9,32.0 L127.3,31.4 L127.8,30.8 L128.6,30.2 L129.5,29.8 L130.5,29.5 L131.6,29.2 L132.8,29.1 L134.0,29.1 L135.1,29.2 L136.2,29.5 L137.2,29.8 L138.1,30.2 L138.9,30.8 L139.5,31.4 L139.9,32.0 L140.1,32.7 L140.1,64.1 L139.9,64.8 L139.5,65.4 L138.9,66.0 L138.1,66.5 L137.2,67.0 L136.2,67.3 L135.1,67.6 L134.0,67.7 L132.8,67.7 L131.6,67.6 L130.5,67.3 L129.5,67.0 L128.6,66.5 L127.8,66.0 L127.3,65.4 L126.9,64.8 L126.7,64.1Z\"/><path class=\"mant\" d=\"M128.6,35.8 L127.9,35.2 L127.3,34.6 L126.9,34.0 L126.7,33.3 L126.7,32.7 L126.9,32.0 L127.3,31.4 L127.9,30.8 L128.6,30.3 L129.5,29.8 L130.5,29.5 L131.6,29.2 L132.8,29.1 L134.0,29.1 L135.1,29.2 L136.2,29.5 L137.2,29.8 L138.1,30.3 L138.9,30.8 L139.5,31.4 L139.9,32.0 L140.1,32.7 L140.1,33.3 L139.9,34.0 L139.5,34.6 L138.9,35.2 L138.1,35.8 L137.2,36.2 L136.2,36.5 L135.1,36.8 L134.0,36.9 L132.8,36.9 L131.6,36.8 L130.5,36.5 L129.5,36.2Z\"/><path class=\"collab\" d=\"M78.5,101.0 L82.6,104.6 L87.6,106.9 L92.9,108.5 L97.7,110.9 L101.8,114.6 L106.0,118.1 L111.0,120.3 L116.3,121.9 L121.0,124.5 L125.1,128.3 L129.9,130.7\"/><path class=\"colla\" d=\"M78.5,101.0 L82.6,104.6 L87.6,106.9 L92.9,108.5 L97.7,110.9 L101.8,114.6 L106.0,118.1 L111.0,120.3 L116.3,121.9 L121.0,124.5 L125.1,128.3 L129.9,130.7\"/><text class=\"qs\" x=\"66.2\" y=\"124.0\" text-anchor=\"end\">stringi quanto basta</text></svg>"
  ],
  "quartabuono": [
   "<svg class=\"iso passo-dis\" viewBox=\"-162 -118 380 380\" role=\"img\" aria-label=\"Due listelli con i tagli a 45 gradi segnati a matita: i due pezzi uno di fronte all’altro hanno la stessa lunghezza\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M-17.3,-30.0 L190.5,90.0 L147.2,115.0 L-60.6,-5.0Z\"/><path class=\"fe\" d=\"M190.5,110.0 L147.2,135.0 L147.2,115.0 L190.5,90.0Z\"/><path class=\"fl\" d=\"M147.2,135.0 L-60.6,15.0 L-60.6,-5.0 L147.2,115.0Z\"/><path class=\"mk\" d=\"M-43.3,5.0 L43.3,5.0\"/><path class=\"mk\" d=\"M129.9,55.0 L129.9,105.0\"/><path class=\"dim\" d=\"M-46.7,7.0 L-64.6,17.3\"/><path class=\"dim\" d=\"M126.5,107.0 L108.6,117.3\"/><path class=\"dim\" d=\"M-62.4,16.0 L110.9,116.0\"/><path class=\"dimt\" d=\"M-65.4,19.0 L-59.4,13.0\"/><path class=\"dimt\" d=\"M107.9,119.0 L113.9,113.0\"/><text class=\"q\" x=\"14.2\" y=\"80.0\" text-anchor=\"middle\">uguale</text><path class=\"ft\" d=\"M-86.6,10.0 L121.2,130.0 L77.9,155.0 L-129.9,35.0Z\"/><path class=\"fe\" d=\"M121.2,150.0 L77.9,175.0 L77.9,155.0 L121.2,130.0Z\"/><path class=\"fl\" d=\"M77.9,175.0 L-129.9,55.0 L-129.9,35.0 L77.9,155.0Z\"/><path class=\"mk\" d=\"M-112.6,45.0 L-26.0,45.0\"/><path class=\"mk\" d=\"M60.6,95.0 L60.6,145.0\"/><path class=\"dim\" d=\"M-116.0,47.0 L-133.9,57.3\"/><path class=\"dim\" d=\"M57.2,147.0 L39.3,157.3\"/><path class=\"dim\" d=\"M-131.6,56.0 L41.6,156.0\"/><path class=\"dimt\" d=\"M-134.6,59.0 L-128.6,53.0\"/><path class=\"dimt\" d=\"M38.6,159.0 L44.6,153.0\"/><text class=\"q\" x=\"-55.0\" y=\"120.0\" text-anchor=\"middle\">uguale</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-304 -304 722 722\" role=\"img\" aria-label=\"Il listello nella cassetta, premuto contro la sponda di dietro, e la sega nella fessura a 45 gradi\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"fo\" d=\"M12.1,-27.0 L254.6,113.0 L150.7,173.0 L-91.8,33.0Z\"/><path class=\"fe\" d=\"M254.6,127.0 L150.7,187.0 L150.7,173.0 L254.6,113.0Z\"/><path class=\"fo2\" d=\"M150.7,187.0 L-91.8,47.0 L-91.8,33.0 L150.7,173.0Z\"/><path class=\"fo\" d=\"M12.1,-73.0 L254.6,67.0 L239.0,76.0 L-3.5,-64.0Z\"/><path class=\"fe\" d=\"M254.6,113.0 L239.0,122.0 L239.0,76.0 L254.6,67.0Z\"/><path class=\"fo2\" d=\"M239.0,122.0 L-3.5,-18.0 L-3.5,-64.0 L239.0,76.0Z\"/><path class=\"ft\" d=\"M13.9,-28.0 L221.7,92.0 L178.4,117.0 L-29.4,-3.0Z\"/><path class=\"fe\" d=\"M221.7,112.0 L178.4,137.0 L178.4,117.0 L221.7,92.0Z\"/><path class=\"fl\" d=\"M178.4,137.0 L-29.4,17.0 L-29.4,-3.0 L178.4,117.0Z\"/><path class=\"fo\" d=\"M-76.2,-22.0 L166.3,118.0 L150.7,127.0 L-91.8,-13.0Z\"/><path class=\"fe\" d=\"M166.3,164.0 L150.7,173.0 L150.7,127.0 L166.3,118.0Z\"/><path class=\"fo2\" d=\"M150.7,173.0 L-91.8,33.0 L-91.8,-13.0 L150.7,127.0Z\"/><path class=\"fh\" d=\"M164.5,32.8 L168.9,35.3 L200.1,35.3 L195.7,32.8Z\"/><path class=\"fh\" d=\"M19.1,32.8 L23.4,35.3 L-7.8,35.3 L-12.1,32.8Z\"/><path class=\"mk\" d=\"M166.3,60.0 L79.7,60.0\"/><path class=\"ac\" d=\"M178.1,64.0 L-95.2,8.4 L-85.2,-24.6 L193.5,13.5Z\"/><path class=\"dimt3\" d=\"M168.6,62.1 L169.5,59.2\"/><path class=\"dimt3\" d=\"M157.9,59.9 L158.8,57.0\"/><path class=\"dimt3\" d=\"M147.2,57.7 L148.1,54.8\"/><path class=\"dimt3\" d=\"M136.5,55.5 L137.4,52.6\"/><path class=\"dimt3\" d=\"M125.8,53.4 L126.7,50.4\"/><path class=\"dimt3\" d=\"M115.1,51.2 L116.0,48.3\"/><path class=\"dimt3\" d=\"M104.4,49.0 L105.3,46.1\"/><path class=\"dimt3\" d=\"M93.7,46.8 L94.6,43.9\"/><path class=\"dimt3\" d=\"M83.0,44.6 L83.9,41.7\"/><path class=\"dimt3\" d=\"M72.3,42.5 L73.2,39.6\"/><path class=\"dimt3\" d=\"M61.6,40.3 L62.5,37.4\"/><path class=\"dimt3\" d=\"M50.9,38.1 L51.8,35.2\"/><path class=\"dimt3\" d=\"M40.2,35.9 L41.1,33.0\"/><path class=\"dimt3\" d=\"M29.5,33.8 L30.4,30.8\"/><path class=\"dimt3\" d=\"M18.8,31.6 L19.7,28.7\"/><path class=\"dimt3\" d=\"M8.2,29.4 L9.0,26.5\"/><path class=\"dimt3\" d=\"M-2.5,27.2 L-1.7,24.3\"/><path class=\"dimt3\" d=\"M-13.2,25.1 L-12.3,22.1\"/><path class=\"dimt3\" d=\"M-23.9,22.9 L-23.0,20.0\"/><path class=\"dimt3\" d=\"M-34.6,20.7 L-33.7,17.8\"/><path class=\"dimt3\" d=\"M-45.3,18.5 L-44.4,15.6\"/><path class=\"dimt3\" d=\"M-56.0,16.3 L-55.1,13.4\"/><path class=\"dimt3\" d=\"M-66.7,14.2 L-65.8,11.3\"/><path class=\"dimt3\" d=\"M-77.4,12.0 L-76.5,9.1\"/><path class=\"dimt3\" d=\"M-88.1,9.8 L-87.2,6.9\"/><path class=\"met2\" d=\"M-119.6,-2.8 L-119.5,-4.3 L-119.4,-6.1 L-119.2,-8.1 L-118.8,-10.3 L-118.4,-12.6 L-118.0,-14.9 L-117.5,-17.1 L-116.9,-19.3 L-116.3,-21.2 L-115.8,-23.0 L-115.2,-24.4 L-114.7,-25.5 L-114.2,-26.3 L-113.8,-26.6 L-113.5,-26.6 L-87.4,-21.3 L-87.1,-20.8 L-87.0,-20.0 L-86.9,-18.8 L-87.0,-17.3 L-87.1,-15.5 L-87.4,-13.5 L-87.7,-11.3 L-88.1,-9.0 L-88.6,-6.7 L-89.1,-4.5 L-89.6,-2.3 L-90.2,-0.4 L-90.8,1.4 L-91.3,2.8 L-91.8,3.9 L-92.3,4.7 L-92.7,5.0 L-93.0,5.0 L-119.2,-0.3 L-119.4,-0.8 L-119.5,-1.6Z\"/><path class=\"man\" d=\"M-296.1,-36.6 L-296.0,-38.4 L-295.8,-40.5 L-295.6,-42.9 L-295.2,-45.5 L-294.7,-48.2 L-294.1,-50.9 L-293.5,-53.6 L-292.9,-56.1 L-292.2,-58.5 L-291.6,-60.5 L-290.9,-62.2 L-290.3,-63.5 L-289.7,-64.4 L-289.3,-64.8 L-288.9,-64.8 L-113.0,-29.0 L-112.7,-28.5 L-112.5,-27.5 L-112.5,-26.1 L-112.5,-24.3 L-112.7,-22.2 L-113.0,-19.8 L-113.4,-17.2 L-113.9,-14.5 L-114.4,-11.8 L-115.0,-9.1 L-115.7,-6.6 L-116.3,-4.3 L-117.0,-2.2 L-117.7,-0.5 L-118.3,0.8 L-118.8,1.7 L-119.3,2.1 L-119.7,2.1 L-295.6,-33.7 L-295.8,-34.3 L-296.0,-35.2Z\"/><path class=\"mant\" d=\"M-292.2,-40.1 L-292.9,-38.0 L-293.5,-36.3 L-294.1,-35.0 L-294.7,-34.1 L-295.2,-33.7 L-295.6,-33.7 L-295.8,-34.3 L-296.0,-35.2 L-296.1,-36.6 L-296.0,-38.4 L-295.8,-40.6 L-295.6,-42.9 L-295.2,-45.5 L-294.7,-48.2 L-294.1,-50.9 L-293.5,-53.6 L-292.9,-56.1 L-292.2,-58.5 L-291.6,-60.5 L-290.9,-62.2 L-290.3,-63.5 L-289.7,-64.4 L-289.3,-64.8 L-288.9,-64.8 L-288.6,-64.3 L-288.4,-63.3 L-288.4,-61.9 L-288.4,-60.1 L-288.6,-58.0 L-288.9,-55.6 L-289.3,-53.0 L-289.7,-50.3 L-290.3,-47.6 L-290.9,-44.9 L-291.6,-42.4Z\"/><path class=\"frc\" d=\"M167.6,-25.7 L54.3,-48.8\"/><path class=\"frh\" d=\"M48.8,-49.9 L55.6,-51.7 L54.4,-45.7Z\"/><text class=\"qs\" x=\"262.6\" y=\"67.0\" text-anchor=\"start\">contro la sponda</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-190 -189 380 380\" role=\"img\" aria-label=\"Una piccola cornice di prova fatta con gli avanzi, per controllare il taglio\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M-158.7,-51.5 L57.8,-109.8 L37.7,-78.1 L-103.7,-40.0Z\"/><path class=\"fr\" d=\"M57.8,-91.6 L37.7,-59.9 L37.7,-78.1 L57.8,-109.8Z\"/><path class=\"fr\" d=\"M37.7,-59.9 L-103.7,-21.8 L-103.7,-40.0 L37.7,-78.1Z\"/><path class=\"fl\" d=\"M-103.7,-21.8 L-158.7,-33.3 L-158.7,-51.5 L-103.7,-40.0Z\"/><path class=\"ft\" d=\"M57.8,-109.8 L158.7,15.1 L103.7,3.6 L37.7,-78.1Z\"/><path class=\"fl\" d=\"M158.7,33.3 L103.7,21.8 L103.7,3.6 L158.7,15.1Z\"/><path class=\"fl\" d=\"M103.7,21.8 L37.7,-59.9 L37.7,-78.1 L103.7,3.6Z\"/><path class=\"ft\" d=\"M-57.8,73.4 L-158.7,-51.5 L-103.7,-40.0 L-37.7,41.7Z\"/><path class=\"fl\" d=\"M-57.8,91.6 L-158.7,-33.3 L-158.7,-51.5 L-57.8,73.4Z\"/><path class=\"fr\" d=\"M-37.7,59.9 L-57.8,91.6 L-57.8,73.4 L-37.7,41.7Z\"/><path class=\"ft\" d=\"M158.7,15.1 L-57.8,73.4 L-37.7,41.7 L103.7,3.6Z\"/><path class=\"fr\" d=\"M158.7,33.3 L-57.8,91.6 L-57.8,73.4 L158.7,15.1Z\"/><text class=\"qs\" x=\"-51.6\" y=\"107.7\" text-anchor=\"start\">con gli avanzi</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-75 -163 473 473\" role=\"img\" aria-label=\"I due pezzi accostati a secco; il dito passa sopra la giunta per sentire gli scalini\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-24.0 L93.2,91.4 L57.6,147.7 L-66.6,-6.1Z\"/><path class=\"fr\" d=\"M93.2,115.4 L57.6,171.7 L57.6,147.7 L93.2,91.4Z\"/><path class=\"fl\" d=\"M57.6,171.7 L-66.6,17.9 L-66.6,-6.1 L57.6,147.7Z\"/><path class=\"ft\" d=\"M359.6,19.6 L390.6,58.1 L57.6,147.7 L93.2,91.4Z\"/><path class=\"fr\" d=\"M390.6,82.1 L57.6,171.7 L57.6,147.7 L390.6,58.1Z\"/><path class=\"frc\" d=\"M46.1,108.6 L99.2,119.7\"/><path class=\"frh\" d=\"M104.7,120.9 L97.9,122.6 L99.2,116.6Z\"/><text class=\"qs\" x=\"69.6\" y=\"159.7\" text-anchor=\"start\">passa il dito</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-128 -216 597 597\" role=\"img\" aria-label=\"La colla sulla testa tagliata a 45 gradi, ripassata dove il legno la beve\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-24.0 L93.2,91.4 L57.6,147.7 L-66.6,-6.1Z\"/><path class=\"fr\" d=\"M93.2,115.4 L57.6,171.7 L57.6,147.7 L93.2,91.4Z\"/><path class=\"fl\" d=\"M57.6,171.7 L-66.6,17.9 L-66.6,-6.1 L57.6,147.7Z\"/><path class=\"ft\" d=\"M429.9,34.4 L460.9,72.9 L127.9,162.5 L163.5,106.1Z\"/><path class=\"fr\" d=\"M460.9,96.9 L127.9,186.5 L127.9,162.5 L460.9,72.9Z\"/><path class=\"collab\" d=\"M93.0,105.9 L89.4,109.6 L86.9,114.1 L85.3,119.1 L83.0,123.7 L79.5,127.6 L75.8,131.3 L73.2,135.7 L71.5,140.6 L69.4,145.4 L66.1,149.3 L62.3,153.0 L60.3,157.7\"/><path class=\"colla\" d=\"M93.0,105.9 L89.4,109.6 L86.9,114.1 L85.3,119.1 L83.0,123.7 L79.5,127.6 L75.8,131.3 L73.2,135.7 L71.5,140.6 L69.4,145.4 L66.1,149.3 L62.3,153.0 L60.3,157.7\"/><path class=\"collab\" d=\"M90.1,103.7 L86.6,107.4 L84.1,111.8 L82.5,116.8 L80.3,121.4 L76.9,125.2 L73.2,128.9 L70.5,133.2 L68.7,138.1 L66.8,142.8 L63.1,146.5\"/><path class=\"colla\" d=\"M90.1,103.7 L86.6,107.4 L84.1,111.8 L82.5,116.8 L80.3,121.4 L76.9,125.2 L73.2,128.9 L70.5,133.2 L68.7,138.1 L66.8,142.8 L63.1,146.5\"/><path class=\"bianco\" d=\"M-120.3,15.8 L-119.5,13.4 L-118.1,11.2 L-116.1,9.2 L-113.5,7.4 L-110.3,5.8 L-106.8,4.7 L-102.9,3.9 L-98.9,3.4 L-94.8,3.4 L-90.7,3.9 L-86.9,4.7 L-83.3,5.8 L-80.2,7.4 L-77.6,9.2 L-75.5,11.2 L-74.1,13.4 L-73.4,15.8 L-73.4,102.2 L-74.1,104.5 L-75.5,106.7 L-77.6,108.8 L-80.2,110.6 L-83.3,112.1 L-86.9,113.3 L-90.7,114.1 L-94.8,114.5 L-98.9,114.5 L-102.9,114.1 L-106.8,113.3 L-110.3,112.1 L-113.5,110.6 L-116.1,108.8 L-118.1,106.7 L-119.5,104.5 L-120.3,102.2Z\"/><path class=\"bianco2\" d=\"M-113.5,26.6 L-116.1,24.8 L-118.1,22.7 L-119.5,20.5 L-120.3,18.2 L-120.3,15.8 L-119.5,13.5 L-118.1,11.2 L-116.1,9.2 L-113.5,7.4 L-110.3,5.8 L-106.8,4.7 L-102.9,3.9 L-98.9,3.4 L-94.8,3.4 L-90.7,3.9 L-86.9,4.7 L-83.3,5.8 L-80.2,7.4 L-77.6,9.2 L-75.5,11.2 L-74.1,13.5 L-73.4,15.8 L-73.4,18.2 L-74.1,20.5 L-75.5,22.7 L-77.6,24.8 L-80.2,26.6 L-83.3,28.1 L-86.9,29.3 L-90.7,30.1 L-94.8,30.5 L-98.9,30.5 L-102.9,30.1 L-106.8,29.3 L-110.3,28.1Z\"/><path class=\"bianco2\" d=\"M-105.6,-9.9 L-105.3,-10.8 L-104.8,-11.6 L-104.0,-12.3 L-103.1,-13.0 L-101.9,-13.6 L-100.6,-14.1 L-99.1,-14.3 L-97.6,-14.5 L-96.1,-14.5 L-94.5,-14.3 L-93.1,-14.1 L-91.8,-13.6 L-90.6,-13.0 L-89.6,-12.3 L-88.8,-11.6 L-88.3,-10.8 L-88.0,-9.9 L-88.0,17.4 L-88.3,18.3 L-88.8,19.1 L-89.6,19.9 L-90.6,20.6 L-91.8,21.1 L-93.1,21.6 L-94.5,21.9 L-96.1,22.0 L-97.6,22.0 L-99.1,21.9 L-100.6,21.6 L-101.9,21.1 L-103.1,20.6 L-104.0,19.9 L-104.8,19.1 L-105.3,18.3 L-105.6,17.4Z\"/><path class=\"bianco2\" d=\"M-103.1,-5.8 L-104.1,-6.5 L-104.8,-7.3 L-105.3,-8.1 L-105.6,-9.0 L-105.6,-9.9 L-105.3,-10.7 L-104.8,-11.6 L-104.1,-12.4 L-103.1,-13.0 L-101.9,-13.6 L-100.6,-14.0 L-99.1,-14.3 L-97.6,-14.5 L-96.1,-14.5 L-94.5,-14.3 L-93.1,-14.0 L-91.8,-13.6 L-90.6,-13.0 L-89.6,-12.4 L-88.8,-11.6 L-88.3,-10.7 L-88.0,-9.9 L-88.0,-9.0 L-88.3,-8.1 L-88.8,-7.3 L-89.6,-6.5 L-90.6,-5.8 L-91.8,-5.3 L-93.1,-4.8 L-94.5,-4.5 L-96.1,-4.4 L-97.6,-4.4 L-99.1,-4.5 L-100.6,-4.8 L-101.9,-5.3Z\"/><text class=\"qs\" x=\"69.6\" y=\"185.7\" text-anchor=\"start\">ripassa</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-242 -115 380 380\" role=\"img\" aria-label=\"La cornice chiusa dalla fascia che stringe tutto il giro; le due diagonali sono uguali\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"cavo\" d=\"M0.7,-9.1 L93.1,105.2\"/><path class=\"cavo\" d=\"M-197.3,44.2 L0.7,-9.1\"/><path class=\"ft\" d=\"M-195.4,36.6 L0.0,-16.0 L-19.0,14.1 L-143.3,47.5Z\"/><path class=\"fr\" d=\"M0.0,0.0 L-19.0,30.1 L-19.0,14.1 L0.0,-16.0Z\"/><path class=\"fr\" d=\"M-19.0,30.1 L-143.3,63.5 L-143.3,47.5 L-19.0,14.1Z\"/><path class=\"fl\" d=\"M-143.3,63.5 L-195.4,52.6 L-195.4,36.6 L-143.3,47.5Z\"/><path class=\"ft\" d=\"M0.0,-16.0 L91.1,96.8 L39.0,85.8 L-19.0,14.1Z\"/><path class=\"fl\" d=\"M91.1,112.8 L39.0,101.8 L39.0,85.8 L91.1,96.8Z\"/><path class=\"fl\" d=\"M39.0,101.8 L-19.0,30.1 L-19.0,14.1 L39.0,85.8Z\"/><path class=\"ft\" d=\"M-104.3,149.4 L-195.4,36.6 L-143.3,47.5 L-85.3,119.3Z\"/><path class=\"fl\" d=\"M-104.3,165.4 L-195.4,52.6 L-195.4,36.6 L-104.3,149.4Z\"/><path class=\"fr\" d=\"M-85.3,135.3 L-104.3,165.4 L-104.3,149.4 L-85.3,119.3Z\"/><path class=\"ft\" d=\"M91.1,96.8 L-104.3,149.4 L-85.3,119.3 L39.0,85.8Z\"/><path class=\"fr\" d=\"M91.1,112.8 L-104.3,165.4 L-104.3,149.4 L91.1,96.8Z\"/><path class=\"cavo\" d=\"M93.1,105.2 L-105.0,158.5\"/><path class=\"cavo\" d=\"M-105.0,158.5 L-197.3,44.2\"/><path class=\"dim\" d=\"M0.0,-16.0 L-104.3,149.4\"/><path class=\"dim\" d=\"M91.1,96.8 L-195.4,36.6\"/><text class=\"q\" x=\"-39.3\" y=\"33.6\" text-anchor=\"middle\">=</text><text class=\"q\" x=\"13.2\" y=\"78.7\" text-anchor=\"middle\">=</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-242 -103 380 380\" role=\"img\" aria-label=\"La cornice ferma nella fascia per mezz’ora\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"cavo\" d=\"M0.7,-9.1 L93.1,105.2\"/><path class=\"cavo\" d=\"M-197.3,44.2 L0.7,-9.1\"/><path class=\"ft\" d=\"M-195.4,36.6 L0.0,-16.0 L-19.0,14.1 L-143.3,47.5Z\"/><path class=\"fr\" d=\"M0.0,0.0 L-19.0,30.1 L-19.0,14.1 L0.0,-16.0Z\"/><path class=\"fr\" d=\"M-19.0,30.1 L-143.3,63.5 L-143.3,47.5 L-19.0,14.1Z\"/><path class=\"fl\" d=\"M-143.3,63.5 L-195.4,52.6 L-195.4,36.6 L-143.3,47.5Z\"/><path class=\"ft\" d=\"M0.0,-16.0 L91.1,96.8 L39.0,85.8 L-19.0,14.1Z\"/><path class=\"fl\" d=\"M91.1,112.8 L39.0,101.8 L39.0,85.8 L91.1,96.8Z\"/><path class=\"fl\" d=\"M39.0,101.8 L-19.0,30.1 L-19.0,14.1 L39.0,85.8Z\"/><path class=\"ft\" d=\"M-104.3,149.4 L-195.4,36.6 L-143.3,47.5 L-85.3,119.3Z\"/><path class=\"fl\" d=\"M-104.3,165.4 L-195.4,52.6 L-195.4,36.6 L-104.3,149.4Z\"/><path class=\"fr\" d=\"M-85.3,135.3 L-104.3,165.4 L-104.3,149.4 L-85.3,119.3Z\"/><path class=\"ft\" d=\"M91.1,96.8 L-104.3,149.4 L-85.3,119.3 L39.0,85.8Z\"/><path class=\"fr\" d=\"M91.1,112.8 L-104.3,165.4 L-104.3,149.4 L91.1,96.8Z\"/><path class=\"cavo\" d=\"M93.1,105.2 L-105.0,158.5\"/><path class=\"cavo\" d=\"M-105.0,158.5 L-197.3,44.2\"/><text class=\"q\" x=\"-90.3\" y=\"169.4\" text-anchor=\"start\">30 minuti</text><text class=\"qn\" x=\"-90.3\" y=\"185.4\" text-anchor=\"start\">fermo, poi lo tocchi</text></svg>"
  ],
  "coda-di-rondine": [
   "<svg class=\"iso passo-dis\" viewBox=\"-293 -158 467 467\" role=\"img\" aria-label=\"Le due tavole con le teste in squadra e il ricciolo a matita sulla faccia bella\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-20.0 L95.3,35.0 L8.7,85.0 L-86.6,30.0Z\"/><path class=\"fe\" d=\"M95.3,55.0 L8.7,105.0 L8.7,85.0 L95.3,35.0Z\"/><path class=\"fl\" d=\"M8.7,105.0 L-86.6,50.0 L-86.6,30.0 L8.7,85.0Z\"/><path class=\"ft\" d=\"M-112.6,45.0 L-17.3,100.0 L-103.9,150.0 L-199.2,95.0Z\"/><path class=\"fe\" d=\"M-17.3,120.0 L-103.9,170.0 L-103.9,150.0 L-17.3,100.0Z\"/><path class=\"fl\" d=\"M-103.9,170.0 L-199.2,115.0 L-199.2,95.0 L-103.9,150.0Z\"/><path class=\"mk\" d=\"M-23.3,36.3 L-24.3,36.9 L-25.7,37.2 L-27.3,37.2 L-28.9,36.9 L-30.2,36.3 L-31.1,35.4 L-31.5,34.3 L-31.1,33.1 L-30.0,32.1 L-28.2,31.3 L-26.0,31.0 L-23.7,31.0 L-21.5,31.6 L-19.7,32.7 L-18.6,34.0 L-18.5,35.6 L-19.3,37.1 L-21.0,38.4 L-23.5,39.3 L-26.4,39.7 L-29.5,39.4 L-32.3,38.5 L-34.4,37.0 L-35.5,35.2 L-35.5,33.2 L-34.2,31.3 L-31.8,29.8 L-28.5,28.8 L-24.7,28.5 L-21.0,29.0\"/><path class=\"mk\" d=\"M-135.8,101.3 L-136.9,101.9 L-138.2,102.2 L-139.8,102.2 L-141.4,101.9 L-142.8,101.3 L-143.7,100.4 L-144.0,99.3 L-143.6,98.1 L-142.5,97.1 L-140.8,96.3 L-138.6,96.0 L-136.3,96.0 L-134.1,96.6 L-132.3,97.7 L-131.2,99.0 L-131.0,100.6 L-131.8,102.1 L-133.6,103.4 L-136.1,104.3 L-139.0,104.7 L-142.1,104.4 L-144.9,103.5 L-147.0,102.0 L-148.1,100.2 L-148.1,98.2 L-146.8,96.3 L-144.4,94.8 L-141.1,93.8 L-137.3,93.5 L-133.6,94.0\"/><path class=\"mk\" d=\"M-1.7,79.0 L8.7,85.0\"/><path class=\"mk\" d=\"M8.7,85.0 L19.1,79.0\"/><text class=\"qs\" x=\"-174.5\" y=\"127.0\" text-anchor=\"end\">faccia bella</text><text class=\"qs\" x=\"18.7\" y=\"117.0\" text-anchor=\"start\">teste in squadra</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-200 -120 380 380\" role=\"img\" aria-label=\"Il truschino appoggiato alla testa tira la linea di base: lo spessore dell’altra tavola più un pelo\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-26.0 L123.8,45.5 L11.3,110.5 L-112.6,39.0Z\"/><path class=\"fe\" d=\"M123.8,71.5 L11.3,136.5 L11.3,110.5 L123.8,45.5Z\"/><path class=\"fl\" d=\"M11.3,136.5 L-112.6,65.0 L-112.6,39.0 L11.3,110.5Z\"/><path class=\"mk\" d=\"M100.2,31.9 L-12.4,96.8\"/><path class=\"mk\" d=\"M-12.4,96.8 L-12.4,122.8\"/><path class=\"fo2\" d=\"M140.7,98.2 L129.5,104.7 L129.5,91.7 L140.7,85.2Z\"/><path class=\"fo2\" d=\"M27.0,45.5 L27.0,32.5 L129.5,91.7 L129.5,104.7Z\"/><path class=\"fo\" d=\"M27.0,32.5 L38.3,26.0 L140.7,85.2 L129.5,91.7Z\"/><path class=\"fo2\" d=\"M123.8,89.7 L69.8,120.9 L69.8,66.3 L123.8,35.1Z\"/><path class=\"fo2\" d=\"M55.2,112.5 L55.2,57.9 L69.8,66.3 L69.8,120.9Z\"/><path class=\"fo\" d=\"M55.2,57.9 L109.2,26.6 L123.8,35.1 L69.8,66.3Z\"/><path class=\"dim\" d=\"M-17.7,125.9 L-45.2,141.8\"/><path class=\"dim\" d=\"M6.0,139.5 L-21.5,155.4\"/><path class=\"dim\" d=\"M-41.7,139.8 L-18.0,153.4\"/><path class=\"dimt\" d=\"M-44.7,142.8 L-38.7,136.8\"/><path class=\"dimt\" d=\"M-21.0,156.4 L-15.0,150.4\"/><text class=\"q\" x=\"-37.8\" y=\"162.6\" text-anchor=\"end\">spessore + un pelo</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-155 -91 380 380\" role=\"img\" aria-label=\"Le code disegnate in testa alla tavola con la pendenza 1 a 6; tra una coda e l’altra, in giallo, lo scarto\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"fe\" d=\"M124.7,72.0 L124.7,40.0 L-13.9,120.0 L-13.9,152.0Z\"/><path class=\"ft\" d=\"M124.7,40.0 L-13.9,120.0 L-83.1,80.0 L55.4,0.0Z\"/><path class=\"fl\" d=\"M-13.9,120.0 L-13.9,152.0 L-83.1,112.0 L-83.1,80.0Z\"/><path class=\"sc1\" d=\"M152.4,56.0 L134.4,66.4 L102.1,53.1 L124.7,40.0Z\"/><path class=\"fe\" d=\"M152.4,88.0 L134.4,98.4 L134.4,66.4 L152.4,56.0Z\"/><path class=\"sc3\" d=\"M134.4,98.4 L102.1,85.1 L102.1,53.1 L134.4,66.4Z\"/><path class=\"ft\" d=\"M134.4,66.4 L92.8,90.4 L69.7,71.7 L102.1,53.1Z\"/><path class=\"fe\" d=\"M134.4,98.4 L92.8,122.4 L92.8,90.4 L134.4,66.4Z\"/><path class=\"fl\" d=\"M92.8,122.4 L69.7,103.7 L69.7,71.7 L92.8,90.4Z\"/><path class=\"sc1\" d=\"M92.8,90.4 L73.4,101.6 L41.1,88.3 L69.7,71.7Z\"/><path class=\"fe\" d=\"M92.8,122.4 L73.4,133.6 L73.4,101.6 L92.8,90.4Z\"/><path class=\"sc3\" d=\"M73.4,133.6 L41.1,120.3 L41.1,88.3 L73.4,101.6Z\"/><path class=\"ft\" d=\"M73.4,101.6 L31.9,125.6 L8.8,106.9 L41.1,88.3Z\"/><path class=\"fe\" d=\"M73.4,133.6 L31.9,157.6 L31.9,125.6 L73.4,101.6Z\"/><path class=\"fl\" d=\"M31.9,157.6 L8.8,138.9 L8.8,106.9 L31.9,125.6Z\"/><path class=\"sc1\" d=\"M31.9,125.6 L13.9,136.0 L-13.9,120.0 L8.8,106.9Z\"/><path class=\"fe\" d=\"M31.9,157.6 L13.9,168.0 L13.9,136.0 L31.9,125.6Z\"/><path class=\"sc3\" d=\"M13.9,168.0 L-13.9,152.0 L-13.9,120.0 L13.9,136.0Z\"/><text class=\"q\" x=\"23.9\" y=\"178.0\" text-anchor=\"start\">1 : 6</text><text class=\"qn\" x=\"23.9\" y=\"194.0\" text-anchor=\"start\">circa 10°</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-446 -474 756 756\" role=\"img\" aria-label=\"La sega lungo il fianco di una coda, dal lato giallo, fino alla linea di base\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"fe\" d=\"M124.7,72.0 L124.7,40.0 L-13.9,120.0 L-13.9,152.0Z\"/><path class=\"ft\" d=\"M124.7,40.0 L-13.9,120.0 L-83.1,80.0 L55.4,0.0Z\"/><path class=\"fl\" d=\"M-13.9,120.0 L-13.9,152.0 L-83.1,112.0 L-83.1,80.0Z\"/><path class=\"sc1\" d=\"M152.4,56.0 L134.4,66.4 L102.1,53.1 L124.7,40.0Z\"/><path class=\"fe\" d=\"M152.4,88.0 L134.4,98.4 L134.4,66.4 L152.4,56.0Z\"/><path class=\"sc3\" d=\"M134.4,98.4 L102.1,85.1 L102.1,53.1 L134.4,66.4Z\"/><path class=\"ft\" d=\"M134.4,66.4 L92.8,90.4 L69.7,71.7 L102.1,53.1Z\"/><path class=\"fe\" d=\"M134.4,98.4 L92.8,122.4 L92.8,90.4 L134.4,66.4Z\"/><path class=\"fl\" d=\"M92.8,122.4 L69.7,103.7 L69.7,71.7 L92.8,90.4Z\"/><path class=\"sc1\" d=\"M92.8,90.4 L73.4,101.6 L41.1,88.3 L69.7,71.7Z\"/><path class=\"fe\" d=\"M92.8,122.4 L73.4,133.6 L73.4,101.6 L92.8,90.4Z\"/><path class=\"sc3\" d=\"M73.4,133.6 L41.1,120.3 L41.1,88.3 L73.4,101.6Z\"/><path class=\"ft\" d=\"M73.4,101.6 L31.9,125.6 L8.8,106.9 L41.1,88.3Z\"/><path class=\"fe\" d=\"M73.4,133.6 L31.9,157.6 L31.9,125.6 L73.4,101.6Z\"/><path class=\"fl\" d=\"M31.9,157.6 L8.8,138.9 L8.8,106.9 L31.9,125.6Z\"/><path class=\"sc1\" d=\"M31.9,125.6 L13.9,136.0 L-13.9,120.0 L8.8,106.9Z\"/><path class=\"fe\" d=\"M31.9,157.6 L13.9,168.0 L13.9,136.0 L31.9,125.6Z\"/><path class=\"sc3\" d=\"M13.9,168.0 L-13.9,152.0 L-13.9,120.0 L13.9,136.0Z\"/><path class=\"taglio\" d=\"M102.1,53.1 L134.4,66.4\"/><path class=\"ac\" d=\"M190.0,95.7 L-165.8,-140.1 L-152.7,-187.5 L210.0,23.3Z\"/><path class=\"dimt3\" d=\"M177.6,87.5 L178.8,83.4\"/><path class=\"dimt3\" d=\"M163.7,78.3 L164.8,74.1\"/><path class=\"dimt3\" d=\"M149.8,69.1 L150.9,64.9\"/><path class=\"dimt3\" d=\"M135.8,59.8 L137.0,55.7\"/><path class=\"dimt3\" d=\"M121.9,50.6 L123.1,46.4\"/><path class=\"dimt3\" d=\"M108.0,41.4 L109.1,37.2\"/><path class=\"dimt3\" d=\"M94.1,32.2 L95.2,28.0\"/><path class=\"dimt3\" d=\"M80.1,22.9 L81.3,18.8\"/><path class=\"dimt3\" d=\"M66.2,13.7 L67.4,9.5\"/><path class=\"dimt3\" d=\"M52.3,4.5 L53.5,0.3\"/><path class=\"dimt3\" d=\"M38.4,-4.7 L39.5,-8.9\"/><path class=\"dimt3\" d=\"M24.5,-14.0 L25.6,-18.2\"/><path class=\"dimt3\" d=\"M10.5,-23.2 L11.7,-27.4\"/><path class=\"dimt3\" d=\"M-3.4,-32.4 L-2.2,-36.6\"/><path class=\"dimt3\" d=\"M-17.3,-41.7 L-16.2,-45.8\"/><path class=\"dimt3\" d=\"M-31.2,-50.9 L-30.1,-55.1\"/><path class=\"dimt3\" d=\"M-45.2,-60.1 L-44.0,-64.3\"/><path class=\"dimt3\" d=\"M-59.1,-69.3 L-57.9,-73.5\"/><path class=\"dimt3\" d=\"M-73.0,-78.6 L-71.9,-82.7\"/><path class=\"dimt3\" d=\"M-86.9,-87.8 L-85.8,-92.0\"/><path class=\"dimt3\" d=\"M-100.9,-97.0 L-99.7,-101.2\"/><path class=\"dimt3\" d=\"M-114.8,-106.2 L-113.6,-110.4\"/><path class=\"dimt3\" d=\"M-128.7,-115.5 L-127.5,-119.7\"/><path class=\"dimt3\" d=\"M-142.6,-124.7 L-141.5,-128.9\"/><path class=\"dimt3\" d=\"M-156.6,-133.9 L-155.4,-138.1\"/><path class=\"met2\" d=\"M-206.5,-171.6 L-206.4,-173.7 L-205.8,-176.2 L-204.9,-179.0 L-203.6,-182.1 L-202.0,-185.2 L-200.2,-188.4 L-198.1,-191.6 L-195.9,-194.5 L-193.6,-197.3 L-191.3,-199.7 L-189.1,-201.7 L-187.0,-203.2 L-185.0,-204.2 L-183.4,-204.7 L-182.0,-204.6 L-181.0,-203.9 L-146.9,-181.4 L-146.3,-180.2 L-146.1,-178.5 L-146.2,-176.4 L-146.8,-173.9 L-147.7,-171.1 L-148.9,-168.0 L-150.6,-164.9 L-152.4,-161.7 L-154.5,-158.5 L-156.7,-155.6 L-159.0,-152.8 L-161.3,-150.4 L-163.5,-148.4 L-165.6,-146.9 L-167.6,-145.9 L-169.2,-145.4 L-170.6,-145.5 L-171.6,-146.2 L-205.6,-168.7 L-206.3,-169.9Z\"/><path class=\"man\" d=\"M-437.9,-320.6 L-437.7,-323.1 L-437.1,-326.1 L-436.0,-329.4 L-434.5,-333.0 L-432.6,-336.8 L-430.4,-340.5 L-427.9,-344.2 L-425.3,-347.8 L-422.6,-351.0 L-419.9,-353.8 L-417.3,-356.2 L-414.8,-358.0 L-412.5,-359.2 L-410.5,-359.7 L-408.9,-359.6 L-407.7,-358.9 L-178.7,-207.1 L-178.0,-205.7 L-177.7,-203.8 L-177.9,-201.2 L-178.5,-198.3 L-179.6,-195.0 L-181.1,-191.4 L-183.0,-187.6 L-185.2,-183.8 L-187.6,-180.1 L-190.2,-176.6 L-193.0,-173.4 L-195.7,-170.6 L-198.3,-168.2 L-200.8,-166.4 L-203.1,-165.2 L-205.1,-164.7 L-206.7,-164.8 L-207.9,-165.5 L-436.8,-317.3 L-437.6,-318.6Z\"/><path class=\"mant\" d=\"M-208.1,-174.4 L-208.8,-171.4 L-208.9,-168.9 L-208.6,-166.9 L-207.9,-165.5 L-206.7,-164.8 L-205.1,-164.7 L-203.1,-165.2 L-200.8,-166.4 L-198.3,-168.2 L-195.7,-170.6 L-193.0,-173.4 L-190.2,-176.6 L-187.6,-180.1 L-185.2,-183.8 L-183.0,-187.6 L-181.1,-191.4 L-179.6,-195.0 L-178.5,-198.3 L-177.9,-201.3 L-177.7,-203.8 L-178.0,-205.7 L-178.7,-207.1 L-180.0,-207.9 L-181.6,-208.0 L-183.5,-207.4 L-185.8,-206.2 L-188.3,-204.4 L-190.9,-202.1 L-193.7,-199.3 L-196.4,-196.0 L-199.0,-192.5 L-201.4,-188.8 L-203.6,-185.0 L-205.5,-181.3 L-207.0,-177.7Z\"/><path class=\"frc\" d=\"M176.4,-53.5 L26.3,-152.9\"/><path class=\"frh\" d=\"M21.7,-156.0 L28.6,-155.0 L25.2,-150.0Z\"/><text class=\"qs\" x=\"164.4\" y=\"52.0\" text-anchor=\"start\">fino alla linea</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-230 -315 497 497\" role=\"img\" aria-label=\"Lo scalpello dritto sulla linea di base toglie metà dello scarto; l’altra metà si toglie dall’altra faccia\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"fe\" d=\"M116.9,67.5 L116.9,37.5 L-13.0,112.5 L-13.0,142.5Z\"/><path class=\"ft\" d=\"M116.9,37.5 L-13.0,112.5 L-77.9,75.0 L52.0,0.0Z\"/><path class=\"fl\" d=\"M-13.0,112.5 L-13.0,142.5 L-77.9,105.0 L-77.9,75.0Z\"/><path class=\"sc1\" d=\"M142.9,67.5 L126.0,77.2 L95.7,64.8 L116.9,52.5Z\"/><path class=\"fe\" d=\"M142.9,82.5 L126.0,92.2 L126.0,77.2 L142.9,67.5Z\"/><path class=\"sc3\" d=\"M126.0,92.2 L95.7,79.8 L95.7,64.8 L126.0,77.2Z\"/><path class=\"ft\" d=\"M126.0,62.2 L87.0,84.8 L65.4,67.2 L95.7,49.8Z\"/><path class=\"fe\" d=\"M126.0,92.2 L87.0,114.8 L87.0,84.8 L126.0,62.2Z\"/><path class=\"fl\" d=\"M87.0,114.8 L65.4,97.2 L65.4,67.2 L87.0,84.8Z\"/><path class=\"sc1\" d=\"M87.0,99.8 L68.8,110.2 L38.5,97.8 L65.4,82.2Z\"/><path class=\"fe\" d=\"M87.0,114.8 L68.8,125.2 L68.8,110.2 L87.0,99.8Z\"/><path class=\"sc3\" d=\"M68.8,125.2 L38.5,112.8 L38.5,97.8 L68.8,110.2Z\"/><path class=\"ft\" d=\"M68.8,95.2 L29.9,117.8 L8.2,100.2 L38.5,82.8Z\"/><path class=\"fe\" d=\"M68.8,125.2 L29.9,147.8 L29.9,117.8 L68.8,95.2Z\"/><path class=\"fl\" d=\"M29.9,147.8 L8.2,130.2 L8.2,100.2 L29.9,117.8Z\"/><path class=\"sc1\" d=\"M29.9,132.8 L13.0,142.5 L-13.0,127.5 L8.2,115.2Z\"/><path class=\"fe\" d=\"M29.9,147.8 L13.0,157.5 L13.0,142.5 L29.9,132.8Z\"/><path class=\"sc3\" d=\"M13.0,157.5 L-13.0,142.5 L-13.0,127.5 L13.0,142.5Z\"/><path class=\"ac\" d=\"M65.3,-18.5 L47.2,-8.0 L42.5,-10.7 L60.7,-21.2Z\"/><path class=\"ac\" d=\"M65.3,86.5 L47.2,97.0 L47.2,-8.0 L65.3,-18.5Z\"/><path class=\"ac2\" d=\"M47.2,97.0 L42.5,94.3 L42.5,-10.7 L47.2,-8.0Z\"/><path class=\"met2\" d=\"M42.0,-36.2 L42.4,-37.4 L43.1,-38.5 L44.1,-39.6 L45.5,-40.5 L47.1,-41.3 L48.9,-41.9 L50.8,-42.3 L52.9,-42.5 L55.0,-42.5 L57.0,-42.3 L59.0,-41.9 L60.8,-41.3 L62.4,-40.5 L63.7,-39.6 L64.7,-38.5 L65.4,-37.4 L65.8,-36.2 L65.8,-14.0 L65.4,-12.8 L64.7,-11.7 L63.7,-10.7 L62.4,-9.8 L60.8,-9.0 L59.0,-8.4 L57.0,-8.0 L55.0,-7.8 L52.9,-7.8 L50.8,-8.0 L48.9,-8.4 L47.1,-9.0 L45.5,-9.8 L44.1,-10.7 L43.1,-11.7 L42.4,-12.8 L42.0,-14.0Z\"/><path class=\"man\" d=\"M31.9,-179.2 L32.6,-181.4 L33.9,-183.5 L35.9,-185.4 L38.3,-187.1 L41.3,-188.6 L44.6,-189.7 L48.2,-190.4 L52.0,-190.8 L55.8,-190.8 L59.6,-190.4 L63.2,-189.7 L66.5,-188.6 L69.5,-187.1 L72.0,-185.4 L73.9,-183.5 L75.2,-181.4 L75.9,-179.2 L75.9,-34.5 L75.2,-32.3 L73.9,-30.2 L72.0,-28.3 L69.5,-26.6 L66.5,-25.2 L63.2,-24.1 L59.6,-23.3 L55.8,-22.9 L52.0,-22.9 L48.2,-23.3 L44.6,-24.1 L41.3,-25.2 L38.3,-26.6 L35.9,-28.3 L33.9,-30.2 L32.6,-32.3 L31.9,-34.5Z\"/><path class=\"mant\" d=\"M38.3,-169.1 L35.9,-170.8 L33.9,-172.7 L32.6,-174.8 L31.9,-177.0 L31.9,-179.2 L32.6,-181.4 L33.9,-183.5 L35.9,-185.4 L38.3,-187.1 L41.3,-188.6 L44.6,-189.7 L48.2,-190.4 L52.0,-190.8 L55.8,-190.8 L59.6,-190.4 L63.2,-189.7 L66.6,-188.6 L69.5,-187.1 L72.0,-185.4 L73.9,-183.5 L75.2,-181.4 L75.9,-179.2 L75.9,-177.0 L75.2,-174.8 L73.9,-172.7 L72.0,-170.8 L69.5,-169.1 L66.6,-167.7 L63.2,-166.6 L59.6,-165.8 L55.8,-165.4 L52.0,-165.4 L48.2,-165.8 L44.6,-166.6 L41.3,-167.7Z\"/><path class=\"fo\" d=\"M33.1,-307.1 L121.5,-256.1 L74.7,-229.1 L-13.6,-280.1Z\"/><path class=\"fe\" d=\"M121.5,-202.1 L74.7,-175.1 L74.7,-229.1 L121.5,-256.1Z\"/><path class=\"fo2\" d=\"M74.7,-175.1 L-13.6,-226.1 L-13.6,-280.1 L74.7,-229.1Z\"/><path class=\"man\" d=\"M-125.4,-149.6 L-125.2,-151.6 L-124.7,-153.4 L-124.0,-154.8 L-122.9,-155.9 L23.9,-240.7 L25.3,-241.0 L27.0,-240.9 L28.7,-240.5 L30.5,-239.6 L32.3,-238.4 L34.1,-236.8 L35.7,-235.0 L37.2,-233.0 L38.5,-230.7 L39.5,-228.4 L40.3,-226.1 L40.8,-223.8 L40.9,-221.6 L40.8,-219.6 L40.3,-217.9 L39.5,-216.4 L38.5,-215.3 L37.2,-214.6 L-108.3,-130.6 L-109.8,-130.2 L-111.4,-130.3 L-113.2,-130.8 L-115.0,-131.6 L-116.8,-132.8 L-118.5,-134.4 L-120.2,-136.2 L-121.6,-138.3 L-122.9,-140.5 L-124.0,-142.8 L-124.7,-145.2 L-125.2,-147.4Z\"/><path class=\"mant\" d=\"M-104.6,-137.6 L-104.7,-135.6 L-105.2,-133.9 L-106.0,-132.4 L-107.0,-131.3 L-108.3,-130.6 L-109.8,-130.2 L-111.4,-130.3 L-113.2,-130.8 L-115.0,-131.6 L-116.8,-132.8 L-118.5,-134.4 L-120.2,-136.2 L-121.6,-138.3 L-122.9,-140.5 L-124.0,-142.8 L-124.7,-145.2 L-125.2,-147.5 L-125.4,-149.6 L-125.2,-151.6 L-124.7,-153.4 L-124.0,-154.8 L-122.9,-155.9 L-121.6,-156.7 L-120.2,-157.0 L-118.5,-157.0 L-116.8,-156.5 L-115.0,-155.6 L-113.2,-154.4 L-111.4,-152.8 L-109.8,-151.0 L-108.3,-149.0 L-107.0,-146.7 L-106.0,-144.4 L-105.2,-142.1 L-104.7,-139.8Z\"/><path class=\"frc\" d=\"M121.5,-223.1 L121.5,-156.7\"/><path class=\"frh\" d=\"M121.5,-151.1 L118.4,-157.4 L124.5,-157.4Z\"/><text class=\"qs\" x=\"23.0\" y=\"169.5\" text-anchor=\"start\">metà per faccia</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-218 -278 380 380\" role=\"img\" aria-label=\"La tavola dei perni in piedi: sulla sua testa è ricalcato il contorno delle code, che si sono appena alzate\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"fr\" d=\"M17.3,10.0 L17.3,-80.0 L-69.3,-30.0 L-69.3,60.0Z\"/><path class=\"fe\" d=\"M17.3,-80.0 L-69.3,-30.0 L-86.6,-40.0 L0.0,-90.0Z\"/><path class=\"fl\" d=\"M-69.3,-30.0 L-69.3,60.0 L-86.6,50.0 L-86.6,-40.0Z\"/><path class=\"fe\" d=\"M17.3,-100.0 L6.1,-93.5 L-14.1,-101.8 L0.0,-110.0Z\"/><path class=\"fr\" d=\"M17.3,-80.0 L6.1,-73.5 L6.1,-93.5 L17.3,-100.0Z\"/><path class=\"fl\" d=\"M6.1,-73.5 L-14.1,-81.8 L-14.1,-101.8 L6.1,-93.5Z\"/><path class=\"fe\" d=\"M6.1,-93.5 L-19.9,-78.5 L-34.4,-90.2 L-14.1,-101.8Z\"/><path class=\"sc2\" d=\"M6.1,-73.5 L-19.9,-58.5 L-19.9,-78.5 L6.1,-93.5Z\"/><path class=\"sc3\" d=\"M-19.9,-58.5 L-34.4,-70.2 L-34.4,-90.2 L-19.9,-78.5Z\"/><path class=\"fe\" d=\"M-19.9,-78.5 L-32.0,-71.5 L-52.3,-79.8 L-34.4,-90.2Z\"/><path class=\"fr\" d=\"M-19.9,-58.5 L-32.0,-51.5 L-32.0,-71.5 L-19.9,-78.5Z\"/><path class=\"fl\" d=\"M-32.0,-51.5 L-52.3,-59.8 L-52.3,-79.8 L-32.0,-71.5Z\"/><path class=\"fe\" d=\"M-32.0,-71.5 L-58.0,-56.5 L-72.5,-68.2 L-52.3,-79.8Z\"/><path class=\"sc2\" d=\"M-32.0,-51.5 L-58.0,-36.5 L-58.0,-56.5 L-32.0,-71.5Z\"/><path class=\"sc3\" d=\"M-58.0,-36.5 L-72.5,-48.2 L-72.5,-68.2 L-58.0,-56.5Z\"/><path class=\"fe\" d=\"M-58.0,-56.5 L-69.3,-50.0 L-86.6,-60.0 L-72.5,-68.2Z\"/><path class=\"fr\" d=\"M-58.0,-36.5 L-69.3,-30.0 L-69.3,-50.0 L-58.0,-56.5Z\"/><path class=\"fl\" d=\"M-69.3,-30.0 L-86.6,-40.0 L-86.6,-60.0 L-69.3,-50.0Z\"/><path class=\"fe\" d=\"M0.0,-170.0 L0.0,-190.0 L-86.6,-140.0 L-86.6,-120.0Z\"/><path class=\"ft\" d=\"M0.0,-190.0 L-86.6,-140.0 L-164.5,-185.0 L-77.9,-235.0Z\"/><path class=\"fl\" d=\"M-86.6,-140.0 L-86.6,-120.0 L-164.5,-165.0 L-164.5,-185.0Z\"/><path class=\"ft\" d=\"M6.1,-173.5 L-19.9,-158.5 L-34.4,-170.2 L-14.1,-181.8Z\"/><path class=\"fe\" d=\"M6.1,-153.5 L-19.9,-138.5 L-19.9,-158.5 L6.1,-173.5Z\"/><path class=\"fl\" d=\"M-19.9,-138.5 L-34.4,-150.2 L-34.4,-170.2 L-19.9,-158.5Z\"/><path class=\"ft\" d=\"M-32.0,-151.5 L-58.0,-136.5 L-72.5,-148.2 L-52.3,-159.8Z\"/><path class=\"fe\" d=\"M-32.0,-131.5 L-58.0,-116.5 L-58.0,-136.5 L-32.0,-151.5Z\"/><path class=\"fl\" d=\"M-58.0,-116.5 L-72.5,-128.2 L-72.5,-148.2 L-58.0,-136.5Z\"/><path class=\"frc\" d=\"M-138.6,-110.0 L-119.0,-62.7\"/><path class=\"frh\" d=\"M-116.9,-57.5 L-122.1,-62.2 L-116.5,-64.5Z\"/><text class=\"qs\" x=\"-57.3\" y=\"-42.0\" text-anchor=\"start\">ricalca col cutter</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-121 -404 575 575\" role=\"img\" aria-label=\"La sega lungo il fianco di un perno, dal lato giallo, fino alla linea di base\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"fr\" d=\"M22.5,-39.0 L22.5,-104.0 L-90.1,-39.0 L-90.1,26.0Z\"/><path class=\"fe\" d=\"M22.5,-104.0 L-90.1,-39.0 L-112.6,-52.0 L0.0,-117.0Z\"/><path class=\"fl\" d=\"M-90.1,-39.0 L-90.1,26.0 L-112.6,13.0 L-112.6,-52.0Z\"/><path class=\"fe\" d=\"M22.5,-130.0 L7.9,-121.5 L-18.4,-132.4 L0.0,-143.0Z\"/><path class=\"fr\" d=\"M22.5,-104.0 L7.9,-95.5 L7.9,-121.5 L22.5,-130.0Z\"/><path class=\"fl\" d=\"M7.9,-95.5 L-18.4,-106.4 L-18.4,-132.4 L7.9,-121.5Z\"/><path class=\"fe\" d=\"M7.9,-121.5 L-25.9,-102.0 L-44.7,-117.2 L-18.4,-132.4Z\"/><path class=\"sc2\" d=\"M7.9,-95.5 L-25.9,-76.0 L-25.9,-102.0 L7.9,-121.5Z\"/><path class=\"sc3\" d=\"M-25.9,-76.0 L-44.7,-91.2 L-44.7,-117.2 L-25.9,-102.0Z\"/><path class=\"fe\" d=\"M-25.9,-102.0 L-41.7,-92.9 L-67.9,-103.8 L-44.7,-117.2Z\"/><path class=\"fr\" d=\"M-25.9,-76.0 L-41.7,-66.9 L-41.7,-92.9 L-25.9,-102.0Z\"/><path class=\"fl\" d=\"M-41.7,-66.9 L-67.9,-77.8 L-67.9,-103.8 L-41.7,-92.9Z\"/><path class=\"fe\" d=\"M-41.7,-92.9 L-75.4,-73.4 L-94.2,-88.6 L-67.9,-103.8Z\"/><path class=\"sc2\" d=\"M-41.7,-66.9 L-75.4,-47.4 L-75.4,-73.4 L-41.7,-92.9Z\"/><path class=\"sc3\" d=\"M-75.4,-47.4 L-94.2,-62.6 L-94.2,-88.6 L-75.4,-73.4Z\"/><path class=\"fe\" d=\"M-75.4,-73.4 L-90.1,-65.0 L-112.6,-78.0 L-94.2,-88.6Z\"/><path class=\"fr\" d=\"M-75.4,-47.4 L-90.1,-39.0 L-90.1,-65.0 L-75.4,-73.4Z\"/><path class=\"fl\" d=\"M-90.1,-39.0 L-112.6,-52.0 L-112.6,-78.0 L-90.1,-65.0Z\"/><path class=\"taglio\" d=\"M7.9,-121.5 L-18.4,-132.4\"/><path class=\"ac\" d=\"M-63.6,-145.8 L225.6,-98.9 L214.9,-146.2 L-79.8,-218.1Z\"/><path class=\"dimt3\" d=\"M-53.5,-144.2 L-54.4,-148.4\"/><path class=\"dimt3\" d=\"M-42.2,-142.3 L-43.1,-146.5\"/><path class=\"dimt3\" d=\"M-30.9,-140.5 L-31.8,-144.7\"/><path class=\"dimt3\" d=\"M-19.6,-138.7 L-20.5,-142.8\"/><path class=\"dimt3\" d=\"M-8.2,-136.8 L-9.2,-141.0\"/><path class=\"dimt3\" d=\"M3.1,-135.0 L2.1,-139.2\"/><path class=\"dimt3\" d=\"M14.4,-133.2 L13.4,-137.3\"/><path class=\"dimt3\" d=\"M25.7,-131.3 L24.8,-135.5\"/><path class=\"dimt3\" d=\"M37.0,-129.5 L36.1,-133.7\"/><path class=\"dimt3\" d=\"M48.3,-127.7 L47.4,-131.8\"/><path class=\"dimt3\" d=\"M59.6,-125.8 L58.7,-130.0\"/><path class=\"dimt3\" d=\"M70.9,-124.0 L70.0,-128.2\"/><path class=\"dimt3\" d=\"M82.3,-122.1 L81.3,-126.3\"/><path class=\"dimt3\" d=\"M93.6,-120.3 L92.6,-124.5\"/><path class=\"dimt3\" d=\"M104.9,-118.5 L103.9,-122.6\"/><path class=\"dimt3\" d=\"M116.2,-116.6 L115.3,-120.8\"/><path class=\"dimt3\" d=\"M127.5,-114.8 L126.6,-119.0\"/><path class=\"dimt3\" d=\"M138.8,-113.0 L137.9,-117.1\"/><path class=\"dimt3\" d=\"M150.1,-111.1 L149.2,-115.3\"/><path class=\"dimt3\" d=\"M161.4,-109.3 L160.5,-113.5\"/><path class=\"dimt3\" d=\"M172.8,-107.5 L171.8,-111.6\"/><path class=\"dimt3\" d=\"M184.1,-105.6 L183.1,-109.8\"/><path class=\"dimt3\" d=\"M195.4,-103.8 L194.4,-108.0\"/><path class=\"dimt3\" d=\"M206.7,-101.9 L205.8,-106.1\"/><path class=\"dimt3\" d=\"M218.0,-100.1 L217.1,-104.3\"/><path class=\"met2\" d=\"M209.5,-120.0 L209.7,-123.0 L210.2,-126.0 L211.0,-128.9 L212.2,-131.7 L213.5,-134.1 L215.1,-136.2 L216.8,-137.8 L218.6,-139.0 L220.5,-139.7 L222.3,-139.9 L250.0,-135.4 L251.8,-135.0 L253.5,-134.2 L255.0,-132.8 L256.3,-131.0 L257.3,-128.8 L258.1,-126.3 L258.5,-123.5 L258.6,-120.5 L258.4,-117.5 L257.9,-114.5 L257.1,-111.6 L255.9,-108.9 L254.6,-106.5 L253.0,-104.4 L251.3,-102.7 L249.5,-101.5 L247.6,-100.8 L245.8,-100.7 L218.1,-105.2 L216.3,-105.5 L214.6,-106.4 L213.1,-107.8 L211.8,-109.6 L210.8,-111.8 L210.0,-114.3 L209.6,-117.1Z\"/><path class=\"man\" d=\"M235.2,-115.1 L235.4,-118.7 L236.0,-122.2 L237.0,-125.6 L238.3,-128.8 L239.9,-131.7 L241.8,-134.2 L243.8,-136.1 L245.9,-137.5 L248.2,-138.3 L250.4,-138.6 L436.4,-108.3 L438.5,-107.9 L440.5,-106.9 L442.3,-105.3 L443.8,-103.2 L445.1,-100.5 L445.9,-97.6 L446.5,-94.3 L446.6,-90.8 L446.4,-87.2 L445.7,-83.7 L444.8,-80.2 L443.4,-77.0 L441.9,-74.2 L440.0,-71.7 L438.0,-69.8 L435.8,-68.3 L433.6,-67.5 L431.4,-67.3 L245.4,-97.5 L243.3,-97.9 L241.3,-99.0 L239.5,-100.6 L238.0,-102.7 L236.7,-105.3 L235.8,-108.3 L235.3,-111.6Z\"/><path class=\"mant\" d=\"M445.9,-97.6 L446.5,-94.3 L446.6,-90.8 L446.4,-87.2 L445.7,-83.7 L444.8,-80.2 L443.5,-77.0 L441.9,-74.2 L440.0,-71.7 L438.0,-69.8 L435.8,-68.3 L433.6,-67.5 L431.4,-67.3 L429.3,-67.7 L427.3,-68.8 L425.5,-70.4 L424.0,-72.5 L422.8,-75.1 L421.9,-78.1 L421.3,-81.4 L421.2,-84.9 L421.4,-88.5 L422.1,-92.0 L423.1,-95.4 L424.4,-98.6 L426.0,-101.5 L427.8,-104.0 L429.8,-105.9 L432.0,-107.3 L434.2,-108.2 L436.4,-108.4 L438.5,-107.9 L440.5,-106.9 L442.3,-105.3 L443.8,-103.2 L445.1,-100.6Z\"/><path class=\"frc\" d=\"M-52.5,-257.9 L67.7,-238.4\"/><path class=\"frh\" d=\"M73.2,-237.5 L66.5,-235.5 L67.5,-241.5Z\"/><text class=\"qs\" x=\"-78.1\" y=\"-29.0\" text-anchor=\"start\">poi svuota</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-111 -195 380 380\" role=\"img\" aria-label=\"La tavola delle code scende sui perni: si chiude con colpetti della mano\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-20.0 L77.9,25.0 L-8.7,75.0 L-86.6,30.0Z\"/><path class=\"fe\" d=\"M77.9,45.0 L-8.7,95.0 L-8.7,75.0 L77.9,25.0Z\"/><path class=\"fl\" d=\"M-8.7,95.0 L-86.6,50.0 L-86.6,30.0 L-8.7,75.0Z\"/><path class=\"fe\" d=\"M95.3,55.0 L84.0,61.5 L81.1,43.2 L95.3,35.0Z\"/><path class=\"fl\" d=\"M66.7,51.5 L63.8,33.2 L81.1,43.2 L84.0,61.5Z\"/><path class=\"ft\" d=\"M63.8,33.2 L77.9,25.0 L95.3,35.0 L81.1,43.2Z\"/><path class=\"fe\" d=\"M58.0,76.5 L45.9,83.5 L43.0,65.2 L60.9,54.8Z\"/><path class=\"fl\" d=\"M28.6,73.5 L25.7,55.2 L43.0,65.2 L45.9,83.5Z\"/><path class=\"ft\" d=\"M25.7,55.2 L43.6,44.8 L60.9,54.8 L43.0,65.2Z\"/><path class=\"fe\" d=\"M19.9,98.5 L8.7,105.0 L8.7,85.0 L22.8,76.8Z\"/><path class=\"fl\" d=\"M-8.7,95.0 L-8.7,75.0 L8.7,85.0 L8.7,105.0Z\"/><path class=\"ft\" d=\"M-8.7,75.0 L5.5,66.8 L22.8,76.8 L8.7,85.0Z\"/><path class=\"fr\" d=\"M84.0,11.5 L58.0,26.5 L60.9,4.8 L81.1,-6.8Z\"/><path class=\"fl\" d=\"M40.7,16.5 L43.6,-5.2 L60.9,4.8 L58.0,26.5Z\"/><path class=\"fe\" d=\"M43.6,-5.2 L63.8,-16.8 L81.1,-6.8 L60.9,4.8Z\"/><path class=\"fr\" d=\"M45.9,33.5 L19.9,48.5 L22.8,26.8 L43.0,15.2Z\"/><path class=\"fl\" d=\"M2.6,38.5 L5.5,16.8 L22.8,26.8 L19.9,48.5Z\"/><path class=\"fe\" d=\"M5.5,16.8 L25.7,5.2 L43.0,15.2 L22.8,26.8Z\"/><path class=\"fe\" d=\"M77.9,-115.0 L95.3,-105.0 L8.7,-55.0 L-8.7,-65.0Z\"/><path class=\"fr\" d=\"M95.3,-15.0 L8.7,35.0 L8.7,-55.0 L95.3,-105.0Z\"/><path class=\"fl\" d=\"M8.7,35.0 L-8.7,25.0 L-8.7,-65.0 L8.7,-55.0Z\"/><path class=\"frc\" d=\"M86.6,-20.0 L86.6,34.4\"/><path class=\"frh\" d=\"M86.6,40.0 L83.6,33.7 L89.6,33.7Z\"/><text class=\"qs\" x=\"96.6\" y=\"-26.0\" text-anchor=\"start\">colpetti di mano</text></svg>"
  ],
  "incastro-a-dita": [
   "<svg class=\"iso passo-dis\" viewBox=\"-255 -103 380 380\" role=\"img\" aria-label=\"Due pezzi in squadra; il ricciolo segna la faccia di riferimento, le V il bordo di riferimento\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-22.0 L114.3,44.0 L19.1,99.0 L-95.3,33.0Z\"/><path class=\"fe\" d=\"M114.3,66.0 L19.1,121.0 L19.1,99.0 L114.3,44.0Z\"/><path class=\"fl\" d=\"M19.1,121.0 L-95.3,55.0 L-95.3,33.0 L19.1,99.0Z\"/><path class=\"ft\" d=\"M-123.8,49.5 L-9.5,115.5 L-104.8,170.5 L-219.1,104.5Z\"/><path class=\"fe\" d=\"M-9.5,137.5 L-104.8,192.5 L-104.8,170.5 L-9.5,115.5Z\"/><path class=\"fl\" d=\"M-104.8,192.5 L-219.1,126.5 L-219.1,104.5 L-104.8,170.5Z\"/><path class=\"mk\" d=\"M-1.8,31.7 L-2.9,32.3 L-4.4,32.7 L-6.2,32.7 L-7.9,32.4 L-9.4,31.7 L-10.4,30.7 L-10.8,29.4 L-10.4,28.2 L-9.1,27.1 L-7.2,26.2 L-4.8,25.8 L-2.3,25.9 L0.2,26.5 L2.1,27.7 L3.3,29.2 L3.5,30.9 L2.6,32.6 L0.7,34.0 L-2.0,35.0 L-5.3,35.4 L-8.6,35.1 L-11.7,34.1 L-14.0,32.5 L-15.3,30.5 L-15.2,28.3 L-13.8,26.2 L-11.1,24.5 L-7.5,23.4 L-3.4,23.1 L0.7,23.7\"/><path class=\"mk\" d=\"M-66.7,55.0 L-61.9,68.8\"/><path class=\"mk\" d=\"M-38.1,71.5 L-33.3,85.2\"/><path class=\"mk\" d=\"M-9.5,88.0 L-4.8,101.8\"/><path class=\"mk\" d=\"M-61.9,68.8 L-57.2,60.5\"/><path class=\"mk\" d=\"M-33.3,85.2 L-28.6,77.0\"/><path class=\"mk\" d=\"M-4.8,101.8 L0.0,93.5\"/><path class=\"mk\" d=\"M-125.6,103.2 L-126.7,103.8 L-128.3,104.2 L-130.0,104.2 L-131.8,103.9 L-133.3,103.2 L-134.3,102.2 L-134.6,100.9 L-134.2,99.7 L-133.0,98.6 L-131.1,97.7 L-128.7,97.3 L-126.1,97.4 L-123.7,98.0 L-121.7,99.2 L-120.5,100.7 L-120.3,102.4 L-121.2,104.1 L-123.1,105.5 L-125.8,106.5 L-129.1,106.9 L-132.5,106.6 L-135.5,105.6 L-137.9,104.0 L-139.1,102.0 L-139.0,99.8 L-137.6,97.7 L-135.0,96.0 L-131.4,94.9 L-127.2,94.6 L-123.1,95.2\"/><path class=\"mk\" d=\"M-190.5,126.5 L-185.8,140.2\"/><path class=\"mk\" d=\"M-161.9,143.0 L-157.2,156.8\"/><path class=\"mk\" d=\"M-133.4,159.5 L-128.6,173.3\"/><path class=\"mk\" d=\"M-185.8,140.2 L-181.0,132.0\"/><path class=\"mk\" d=\"M-157.2,156.8 L-152.4,148.5\"/><path class=\"mk\" d=\"M-128.6,173.3 L-123.8,165.0\"/><text class=\"qs\" x=\"-188.2\" y=\"125.3\" text-anchor=\"end\">faccia</text><text class=\"qs\" x=\"-127.4\" y=\"192.0\" text-anchor=\"start\">bordo</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-247 -97 380 380\" role=\"img\" aria-label=\"Il truschino appoggiato alla testa tira la linea di base sui due pezzi, a uno spessore dalla testa\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-24.0 L124.7,48.0 L20.8,108.0 L-103.9,36.0Z\"/><path class=\"fe\" d=\"M124.7,72.0 L20.8,132.0 L20.8,108.0 L124.7,48.0Z\"/><path class=\"fl\" d=\"M20.8,132.0 L-103.9,60.0 L-103.9,36.0 L20.8,108.0Z\"/><path class=\"ft\" d=\"M-135.1,54.0 L-10.4,126.0 L-114.3,186.0 L-239.0,114.0Z\"/><path class=\"fe\" d=\"M-10.4,150.0 L-114.3,210.0 L-114.3,186.0 L-10.4,126.0Z\"/><path class=\"fl\" d=\"M-114.3,210.0 L-239.0,138.0 L-239.0,114.0 L-114.3,186.0Z\"/><path class=\"mk\" d=\"M103.9,36.0 L0.0,96.0\"/><path class=\"mk\" d=\"M0.0,96.0 L0.0,120.0\"/><path class=\"mk\" d=\"M-31.2,114.0 L-135.1,174.0\"/><path class=\"mk\" d=\"M-135.1,174.0 L-135.1,198.0\"/><path class=\"fo2\" d=\"M8.3,172.8 L-2.1,178.8 L-2.1,166.8 L8.3,160.8Z\"/><path class=\"fo2\" d=\"M-95.6,124.8 L-95.6,112.8 L-2.1,166.8 L-2.1,178.8Z\"/><path class=\"fo\" d=\"M-95.6,112.8 L-85.2,106.8 L8.3,160.8 L-2.1,166.8Z\"/><path class=\"fo2\" d=\"M-7.3,165.0 L-57.2,193.8 L-57.2,143.4 L-7.3,114.6Z\"/><path class=\"fo2\" d=\"M-70.7,186.0 L-70.7,135.6 L-57.2,143.4 L-57.2,193.8Z\"/><path class=\"fo\" d=\"M-70.7,135.6 L-20.8,106.8 L-7.3,114.6 L-57.2,143.4Z\"/><path class=\"dim\" d=\"M-4.5,122.6 L-27.9,136.1\"/><path class=\"dim\" d=\"M16.3,134.6 L-7.1,148.1\"/><path class=\"dim\" d=\"M-24.9,134.4 L-4.2,146.4\"/><path class=\"dimt\" d=\"M-27.9,137.4 L-21.9,131.4\"/><path class=\"dimt\" d=\"M-7.2,149.4 L-1.2,143.4\"/><text class=\"q\" x=\"-22.5\" y=\"156.4\" text-anchor=\"end\">spessore</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-177 -91 380 380\" role=\"img\" aria-label=\"Le dita divise in parti uguali a matita, misurando dal bordo di riferimento; in giallo i vuoti\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-30.0 L129.9,45.0 L0.0,120.0 L-129.9,45.0Z\"/><path class=\"fe\" d=\"M129.9,75.0 L0.0,150.0 L0.0,120.0 L129.9,45.0Z\"/><path class=\"fl\" d=\"M0.0,150.0 L-129.9,75.0 L-129.9,45.0 L0.0,120.0Z\"/><path class=\"ft\" d=\"M129.9,45.0 L155.9,60.0 L129.9,75.0 L103.9,60.0Z\"/><path class=\"fe\" d=\"M155.9,90.0 L129.9,105.0 L129.9,75.0 L155.9,60.0Z\"/><path class=\"fl\" d=\"M129.9,105.0 L103.9,90.0 L103.9,60.0 L129.9,75.0Z\"/><path class=\"sc1\" d=\"M103.9,60.0 L129.9,75.0 L103.9,90.0 L77.9,75.0Z\"/><path class=\"fe\" d=\"M129.9,105.0 L103.9,120.0 L103.9,90.0 L129.9,75.0Z\"/><path class=\"sc3\" d=\"M103.9,120.0 L77.9,105.0 L77.9,75.0 L103.9,90.0Z\"/><path class=\"ft\" d=\"M77.9,75.0 L103.9,90.0 L77.9,105.0 L52.0,90.0Z\"/><path class=\"fe\" d=\"M103.9,120.0 L77.9,135.0 L77.9,105.0 L103.9,90.0Z\"/><path class=\"fl\" d=\"M77.9,135.0 L52.0,120.0 L52.0,90.0 L77.9,105.0Z\"/><path class=\"sc1\" d=\"M52.0,90.0 L77.9,105.0 L52.0,120.0 L26.0,105.0Z\"/><path class=\"fe\" d=\"M77.9,135.0 L52.0,150.0 L52.0,120.0 L77.9,105.0Z\"/><path class=\"sc3\" d=\"M52.0,150.0 L26.0,135.0 L26.0,105.0 L52.0,120.0Z\"/><path class=\"ft\" d=\"M26.0,105.0 L52.0,120.0 L26.0,135.0 L0.0,120.0Z\"/><path class=\"fe\" d=\"M52.0,150.0 L26.0,165.0 L26.0,135.0 L52.0,120.0Z\"/><path class=\"fl\" d=\"M26.0,165.0 L0.0,150.0 L0.0,120.0 L26.0,135.0Z\"/><path class=\"mk\" d=\"M103.9,60.0 L129.9,75.0\"/><path class=\"mk\" d=\"M77.9,75.0 L103.9,90.0\"/><path class=\"mk\" d=\"M52.0,90.0 L77.9,105.0\"/><path class=\"mk\" d=\"M26.0,105.0 L52.0,120.0\"/><path class=\"mk\" d=\"M129.9,75.0 L129.9,105.0\"/><path class=\"mk\" d=\"M103.9,90.0 L103.9,120.0\"/><path class=\"mk\" d=\"M77.9,105.0 L77.9,135.0\"/><path class=\"mk\" d=\"M52.0,120.0 L52.0,150.0\"/><text class=\"q\" x=\"142.9\" y=\"113.5\" text-anchor=\"middle\">=</text><text class=\"q\" x=\"116.9\" y=\"128.5\" text-anchor=\"middle\">=</text><text class=\"q\" x=\"90.9\" y=\"143.5\" text-anchor=\"middle\">=</text><text class=\"q\" x=\"65.0\" y=\"158.5\" text-anchor=\"middle\">=</text><text class=\"q\" x=\"39.0\" y=\"173.5\" text-anchor=\"middle\">=</text><path class=\"frc\" d=\"M0.0,210.0 L41.9,185.8\"/><path class=\"frh\" d=\"M46.8,183.0 L42.8,188.8 L39.8,183.5Z\"/><text class=\"qs\" x=\"6.0\" y=\"224.0\" text-anchor=\"start\">misura da qui</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-349 -434 663 663\" role=\"img\" aria-label=\"La sega lungo il fianco di un dito, dal lato giallo, fino alla linea di base\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-30.0 L129.9,45.0 L0.0,120.0 L-129.9,45.0Z\"/><path class=\"fe\" d=\"M129.9,75.0 L0.0,150.0 L0.0,120.0 L129.9,45.0Z\"/><path class=\"fl\" d=\"M0.0,150.0 L-129.9,75.0 L-129.9,45.0 L0.0,120.0Z\"/><path class=\"ft\" d=\"M129.9,45.0 L155.9,60.0 L129.9,75.0 L103.9,60.0Z\"/><path class=\"fe\" d=\"M155.9,90.0 L129.9,105.0 L129.9,75.0 L155.9,60.0Z\"/><path class=\"fl\" d=\"M129.9,105.0 L103.9,90.0 L103.9,60.0 L129.9,75.0Z\"/><path class=\"sc1\" d=\"M103.9,60.0 L129.9,75.0 L103.9,90.0 L77.9,75.0Z\"/><path class=\"fe\" d=\"M129.9,105.0 L103.9,120.0 L103.9,90.0 L129.9,75.0Z\"/><path class=\"sc3\" d=\"M103.9,120.0 L77.9,105.0 L77.9,75.0 L103.9,90.0Z\"/><path class=\"ft\" d=\"M77.9,75.0 L103.9,90.0 L77.9,105.0 L52.0,90.0Z\"/><path class=\"fe\" d=\"M103.9,120.0 L77.9,135.0 L77.9,105.0 L103.9,90.0Z\"/><path class=\"fl\" d=\"M77.9,135.0 L52.0,120.0 L52.0,90.0 L77.9,105.0Z\"/><path class=\"sc1\" d=\"M52.0,90.0 L77.9,105.0 L52.0,120.0 L26.0,105.0Z\"/><path class=\"fe\" d=\"M77.9,135.0 L52.0,150.0 L52.0,120.0 L77.9,105.0Z\"/><path class=\"sc3\" d=\"M52.0,150.0 L26.0,135.0 L26.0,105.0 L52.0,120.0Z\"/><path class=\"ft\" d=\"M26.0,105.0 L52.0,120.0 L26.0,135.0 L0.0,120.0Z\"/><path class=\"fe\" d=\"M52.0,150.0 L26.0,165.0 L26.0,135.0 L52.0,120.0Z\"/><path class=\"fl\" d=\"M26.0,165.0 L0.0,150.0 L0.0,120.0 L26.0,135.0Z\"/><path class=\"taglio\" d=\"M103.9,60.0 L129.9,75.0\"/><path class=\"ac\" d=\"M175.4,107.2 L-114.5,-143.6 L-103.8,-186.9 L191.7,41.0Z\"/><path class=\"dimt3\" d=\"M165.3,98.5 L166.2,94.7\"/><path class=\"dimt3\" d=\"M153.9,88.7 L154.9,84.9\"/><path class=\"dimt3\" d=\"M142.6,78.9 L143.5,75.1\"/><path class=\"dimt3\" d=\"M131.3,69.1 L132.2,65.3\"/><path class=\"dimt3\" d=\"M119.9,59.3 L120.9,55.4\"/><path class=\"dimt3\" d=\"M108.6,49.4 L109.5,45.6\"/><path class=\"dimt3\" d=\"M97.2,39.6 L98.2,35.8\"/><path class=\"dimt3\" d=\"M85.9,29.8 L86.8,26.0\"/><path class=\"dimt3\" d=\"M74.5,20.0 L75.5,16.2\"/><path class=\"dimt3\" d=\"M63.2,10.2 L64.1,6.4\"/><path class=\"dimt3\" d=\"M51.8,0.4 L52.8,-3.5\"/><path class=\"dimt3\" d=\"M40.5,-9.4 L41.4,-13.3\"/><path class=\"dimt3\" d=\"M29.2,-19.3 L30.1,-23.1\"/><path class=\"dimt3\" d=\"M17.8,-29.1 L18.8,-32.9\"/><path class=\"dimt3\" d=\"M6.5,-38.9 L7.4,-42.7\"/><path class=\"dimt3\" d=\"M-4.9,-48.7 L-3.9,-52.5\"/><path class=\"dimt3\" d=\"M-16.2,-58.5 L-15.3,-62.3\"/><path class=\"dimt3\" d=\"M-27.6,-68.3 L-26.6,-72.2\"/><path class=\"dimt3\" d=\"M-38.9,-78.2 L-38.0,-82.0\"/><path class=\"dimt3\" d=\"M-50.3,-88.0 L-49.3,-91.8\"/><path class=\"dimt3\" d=\"M-61.6,-97.8 L-60.7,-101.6\"/><path class=\"dimt3\" d=\"M-72.9,-107.6 L-72.0,-111.4\"/><path class=\"dimt3\" d=\"M-84.3,-117.4 L-83.3,-121.2\"/><path class=\"dimt3\" d=\"M-95.6,-127.2 L-94.7,-131.1\"/><path class=\"dimt3\" d=\"M-107.0,-137.0 L-106.0,-140.9\"/><path class=\"met2\" d=\"M-151.6,-178.7 L-151.2,-181.0 L-150.4,-183.6 L-149.2,-186.3 L-147.6,-189.1 L-145.7,-191.9 L-143.5,-194.7 L-141.1,-197.2 L-138.6,-199.6 L-136.0,-201.6 L-133.5,-203.2 L-131.0,-204.5 L-128.8,-205.2 L-126.8,-205.5 L-125.1,-205.3 L-123.8,-204.6 L-96.0,-180.6 L-95.1,-179.4 L-94.6,-177.8 L-94.5,-175.8 L-94.9,-173.5 L-95.7,-170.9 L-97.0,-168.2 L-98.5,-165.4 L-100.5,-162.6 L-102.7,-159.8 L-105.0,-157.2 L-107.5,-154.9 L-110.1,-152.9 L-112.7,-151.2 L-115.1,-150.0 L-117.3,-149.3 L-119.3,-149.0 L-121.0,-149.2 L-122.4,-149.9 L-150.1,-173.9 L-151.0,-175.1 L-151.5,-176.7Z\"/><path class=\"man\" d=\"M-340.8,-338.2 L-340.4,-340.9 L-339.4,-343.9 L-337.9,-347.1 L-336.1,-350.5 L-333.8,-353.8 L-331.2,-357.1 L-328.4,-360.1 L-325.4,-362.9 L-322.4,-365.3 L-319.4,-367.2 L-316.5,-368.6 L-313.9,-369.6 L-311.5,-369.9 L-309.5,-369.6 L-307.9,-368.8 L-121.4,-207.4 L-120.2,-206.0 L-119.7,-204.1 L-119.6,-201.7 L-120.0,-199.0 L-121.0,-196.0 L-122.5,-192.7 L-124.3,-189.4 L-126.6,-186.1 L-129.2,-182.8 L-132.0,-179.8 L-135.0,-177.0 L-138.0,-174.6 L-141.0,-172.7 L-143.9,-171.2 L-146.5,-170.3 L-148.9,-170.0 L-150.9,-170.3 L-152.5,-171.1 L-339.0,-332.5 L-340.1,-333.9 L-340.7,-335.8Z\"/><path class=\"mant\" d=\"M-153.8,-179.5 L-154.3,-176.8 L-154.2,-174.4 L-153.6,-172.5 L-152.5,-171.1 L-150.9,-170.3 L-148.9,-170.0 L-146.5,-170.3 L-143.9,-171.2 L-141.0,-172.7 L-138.0,-174.6 L-135.0,-177.0 L-132.0,-179.8 L-129.2,-182.8 L-126.6,-186.1 L-124.3,-189.4 L-122.4,-192.7 L-121.0,-196.0 L-120.0,-199.0 L-119.6,-201.7 L-119.7,-204.1 L-120.3,-206.0 L-121.4,-207.4 L-122.9,-208.2 L-124.9,-208.5 L-127.3,-208.1 L-130.0,-207.2 L-132.8,-205.8 L-135.8,-203.9 L-138.9,-201.5 L-141.8,-198.7 L-144.6,-195.7 L-147.2,-192.4 L-149.5,-189.1 L-151.4,-185.7 L-152.8,-182.5Z\"/><path class=\"frc\" d=\"M164.3,-33.8 L42.5,-139.2\"/><path class=\"frh\" d=\"M38.2,-142.8 L45.0,-141.0 L41.0,-136.4Z\"/><text class=\"qs\" x=\"167.9\" y=\"56.0\" text-anchor=\"start\">fino alla linea</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-221 -316 494 494\" role=\"img\" aria-label=\"Lo scalpello dritto sulla linea di base toglie il fondo tra due dita, metà da una faccia e metà dall’altra\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-28.0 L121.2,42.0 L0.0,112.0 L-121.2,42.0Z\"/><path class=\"fe\" d=\"M121.2,70.0 L0.0,140.0 L0.0,112.0 L121.2,42.0Z\"/><path class=\"fl\" d=\"M0.0,140.0 L-121.2,70.0 L-121.2,42.0 L0.0,112.0Z\"/><path class=\"ft\" d=\"M121.2,42.0 L145.5,56.0 L121.2,70.0 L97.0,56.0Z\"/><path class=\"fe\" d=\"M145.5,84.0 L121.2,98.0 L121.2,70.0 L145.5,56.0Z\"/><path class=\"fl\" d=\"M121.2,98.0 L97.0,84.0 L97.0,56.0 L121.2,70.0Z\"/><path class=\"sc1\" d=\"M97.0,70.0 L121.2,84.0 L97.0,98.0 L72.7,84.0Z\"/><path class=\"fe\" d=\"M121.2,98.0 L97.0,112.0 L97.0,98.0 L121.2,84.0Z\"/><path class=\"sc3\" d=\"M97.0,112.0 L72.7,98.0 L72.7,84.0 L97.0,98.0Z\"/><path class=\"ft\" d=\"M72.7,70.0 L97.0,84.0 L72.7,98.0 L48.5,84.0Z\"/><path class=\"fe\" d=\"M97.0,112.0 L72.7,126.0 L72.7,98.0 L97.0,84.0Z\"/><path class=\"fl\" d=\"M72.7,126.0 L48.5,112.0 L48.5,84.0 L72.7,98.0Z\"/><path class=\"sc1\" d=\"M48.5,98.0 L72.7,112.0 L48.5,126.0 L24.2,112.0Z\"/><path class=\"fe\" d=\"M72.7,126.0 L48.5,140.0 L48.5,126.0 L72.7,112.0Z\"/><path class=\"sc3\" d=\"M48.5,140.0 L24.2,126.0 L24.2,112.0 L48.5,126.0Z\"/><path class=\"ft\" d=\"M24.2,98.0 L48.5,112.0 L24.2,126.0 L0.0,112.0Z\"/><path class=\"fe\" d=\"M48.5,140.0 L24.2,154.0 L24.2,126.0 L48.5,112.0Z\"/><path class=\"fl\" d=\"M24.2,154.0 L0.0,140.0 L0.0,112.0 L24.2,126.0Z\"/><path class=\"ac\" d=\"M97.4,-38.3 L80.4,-28.5 L76.0,-31.0 L93.0,-40.8Z\"/><path class=\"ac\" d=\"M97.4,59.7 L80.4,69.5 L80.4,-28.5 L97.4,-38.3Z\"/><path class=\"ac2\" d=\"M80.4,69.5 L76.0,67.0 L76.0,-31.0 L80.4,-28.5Z\"/><path class=\"met2\" d=\"M75.6,-54.8 L75.9,-55.9 L76.6,-57.0 L77.6,-57.9 L78.8,-58.8 L80.3,-59.5 L82.0,-60.1 L83.8,-60.5 L85.7,-60.7 L87.7,-60.7 L89.6,-60.5 L91.4,-60.1 L93.1,-59.5 L94.6,-58.8 L95.8,-57.9 L96.8,-57.0 L97.5,-55.9 L97.8,-54.8 L97.8,-34.1 L97.5,-33.0 L96.8,-31.9 L95.8,-31.0 L94.6,-30.1 L93.1,-29.4 L91.4,-28.8 L89.6,-28.4 L87.7,-28.2 L85.7,-28.2 L83.8,-28.4 L82.0,-28.8 L80.3,-29.4 L78.8,-30.1 L77.6,-31.0 L76.6,-31.9 L75.9,-33.0 L75.6,-34.1Z\"/><path class=\"man\" d=\"M66.2,-188.3 L66.8,-190.3 L68.0,-192.3 L69.8,-194.1 L72.1,-195.7 L74.9,-197.0 L78.0,-198.0 L81.4,-198.7 L84.9,-199.1 L88.5,-199.1 L92.0,-198.7 L95.4,-198.0 L98.5,-197.0 L101.2,-195.7 L103.5,-194.1 L105.3,-192.3 L106.6,-190.3 L107.2,-188.3 L107.2,-53.2 L106.6,-51.2 L105.3,-49.2 L103.5,-47.4 L101.2,-45.9 L98.5,-44.5 L95.4,-43.5 L92.0,-42.8 L88.5,-42.4 L84.9,-42.4 L81.4,-42.8 L78.0,-43.5 L74.9,-44.5 L72.1,-45.9 L69.8,-47.4 L68.0,-49.2 L66.8,-51.2 L66.2,-53.2Z\"/><path class=\"mant\" d=\"M72.1,-178.8 L69.8,-180.4 L68.0,-182.2 L66.8,-184.2 L66.2,-186.2 L66.2,-188.3 L66.8,-190.3 L68.0,-192.3 L69.8,-194.1 L72.1,-195.6 L74.9,-197.0 L78.0,-198.0 L81.4,-198.7 L84.9,-199.1 L88.5,-199.1 L92.0,-198.7 L95.4,-198.0 L98.5,-197.0 L101.2,-195.6 L103.5,-194.1 L105.3,-192.3 L106.6,-190.3 L107.2,-188.3 L107.2,-186.2 L106.6,-184.2 L105.3,-182.2 L103.5,-180.4 L101.2,-178.8 L98.5,-177.5 L95.4,-176.5 L92.0,-175.8 L88.5,-175.4 L84.9,-175.4 L81.4,-175.8 L78.0,-176.5 L74.9,-177.5Z\"/><path class=\"fo\" d=\"M67.3,-307.6 L149.7,-260.0 L106.1,-234.8 L23.6,-282.4Z\"/><path class=\"fe\" d=\"M149.7,-209.6 L106.1,-184.4 L106.1,-234.8 L149.7,-260.0Z\"/><path class=\"fo2\" d=\"M106.1,-184.4 L23.6,-232.0 L23.6,-282.4 L106.1,-234.8Z\"/><path class=\"man\" d=\"M-80.6,-160.7 L-80.5,-162.5 L-80.0,-164.1 L-79.3,-165.5 L-78.4,-166.5 L58.6,-245.6 L60.0,-245.9 L61.5,-245.9 L63.2,-245.4 L64.9,-244.7 L66.5,-243.5 L68.2,-242.1 L69.7,-240.3 L71.1,-238.4 L72.3,-236.4 L73.3,-234.2 L74.0,-232.0 L74.4,-229.9 L74.6,-227.8 L74.4,-226.0 L74.0,-224.4 L73.3,-223.0 L72.3,-222.0 L-64.7,-142.9 L-66.1,-142.6 L-67.6,-142.6 L-69.2,-143.1 L-70.9,-143.8 L-72.6,-145.0 L-74.2,-146.4 L-75.8,-148.2 L-77.2,-150.1 L-78.4,-152.1 L-79.3,-154.3 L-80.0,-156.5 L-80.5,-158.6Z\"/><path class=\"mant\" d=\"M-61.2,-149.4 L-61.4,-147.6 L-61.8,-146.0 L-62.5,-144.6 L-63.5,-143.6 L-64.7,-142.9 L-66.1,-142.6 L-67.6,-142.6 L-69.2,-143.0 L-70.9,-143.8 L-72.6,-145.0 L-74.2,-146.4 L-75.8,-148.2 L-77.2,-150.1 L-78.4,-152.1 L-79.3,-154.3 L-80.0,-156.5 L-80.5,-158.6 L-80.6,-160.6 L-80.5,-162.5 L-80.0,-164.1 L-79.3,-165.5 L-78.4,-166.5 L-77.2,-167.2 L-75.8,-167.5 L-74.2,-167.5 L-72.6,-167.1 L-70.9,-166.2 L-69.2,-165.1 L-67.6,-163.7 L-66.1,-161.9 L-64.7,-160.0 L-63.5,-158.0 L-62.5,-155.8 L-61.8,-153.6 L-61.4,-151.5Z\"/><path class=\"frc\" d=\"M149.7,-229.2 L149.7,-167.7\"/><path class=\"frh\" d=\"M149.7,-162.1 L146.7,-168.4 L152.8,-168.4Z\"/><text class=\"qs\" x=\"34.2\" y=\"166.0\" text-anchor=\"start\">metà per faccia</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-247 -93 380 380\" role=\"img\" aria-label=\"Il primo pezzo finito e il secondo segnato al contrario: dove uno ha un dito, l’altro ha un vuoto giallo\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-22.0 L95.3,33.0 L0.0,88.0 L-95.3,33.0Z\"/><path class=\"fe\" d=\"M95.3,55.0 L0.0,110.0 L0.0,88.0 L95.3,33.0Z\"/><path class=\"fl\" d=\"M0.0,110.0 L-95.3,55.0 L-95.3,33.0 L0.0,88.0Z\"/><path class=\"ft\" d=\"M95.3,33.0 L114.3,44.0 L95.3,55.0 L76.2,44.0Z\"/><path class=\"fe\" d=\"M114.3,66.0 L95.3,77.0 L95.3,55.0 L114.3,44.0Z\"/><path class=\"fl\" d=\"M95.3,77.0 L76.2,66.0 L76.2,44.0 L95.3,55.0Z\"/><path class=\"ft\" d=\"M57.2,55.0 L76.2,66.0 L57.2,77.0 L38.1,66.0Z\"/><path class=\"fe\" d=\"M76.2,88.0 L57.2,99.0 L57.2,77.0 L76.2,66.0Z\"/><path class=\"fl\" d=\"M57.2,99.0 L38.1,88.0 L38.1,66.0 L57.2,77.0Z\"/><path class=\"ft\" d=\"M19.1,77.0 L38.1,88.0 L19.1,99.0 L0.0,88.0Z\"/><path class=\"fe\" d=\"M38.1,110.0 L19.1,121.0 L19.1,99.0 L38.1,88.0Z\"/><path class=\"fl\" d=\"M19.1,121.0 L0.0,110.0 L0.0,88.0 L19.1,99.0Z\"/><path class=\"ft\" d=\"M-133.4,55.0 L-38.1,110.0 L-133.4,165.0 L-228.6,110.0Z\"/><path class=\"fe\" d=\"M-38.1,132.0 L-133.4,187.0 L-133.4,165.0 L-38.1,110.0Z\"/><path class=\"fl\" d=\"M-133.4,187.0 L-228.6,132.0 L-228.6,110.0 L-133.4,165.0Z\"/><path class=\"sc1\" d=\"M-38.1,110.0 L-19.1,121.0 L-38.1,132.0 L-57.2,121.0Z\"/><path class=\"fe\" d=\"M-19.1,143.0 L-38.1,154.0 L-38.1,132.0 L-19.1,121.0Z\"/><path class=\"sc3\" d=\"M-38.1,154.0 L-57.2,143.0 L-57.2,121.0 L-38.1,132.0Z\"/><path class=\"ft\" d=\"M-57.2,121.0 L-38.1,132.0 L-57.2,143.0 L-76.2,132.0Z\"/><path class=\"fe\" d=\"M-38.1,154.0 L-57.2,165.0 L-57.2,143.0 L-38.1,132.0Z\"/><path class=\"fl\" d=\"M-57.2,165.0 L-76.2,154.0 L-76.2,132.0 L-57.2,143.0Z\"/><path class=\"sc1\" d=\"M-76.2,132.0 L-57.2,143.0 L-76.2,154.0 L-95.3,143.0Z\"/><path class=\"fe\" d=\"M-57.2,165.0 L-76.2,176.0 L-76.2,154.0 L-57.2,143.0Z\"/><path class=\"sc3\" d=\"M-76.2,176.0 L-95.3,165.0 L-95.3,143.0 L-76.2,154.0Z\"/><path class=\"ft\" d=\"M-95.3,143.0 L-76.2,154.0 L-95.3,165.0 L-114.3,154.0Z\"/><path class=\"fe\" d=\"M-76.2,176.0 L-95.3,187.0 L-95.3,165.0 L-76.2,154.0Z\"/><path class=\"fl\" d=\"M-95.3,187.0 L-114.3,176.0 L-114.3,154.0 L-95.3,165.0Z\"/><path class=\"sc1\" d=\"M-114.3,154.0 L-95.3,165.0 L-114.3,176.0 L-133.4,165.0Z\"/><path class=\"fe\" d=\"M-95.3,187.0 L-114.3,198.0 L-114.3,176.0 L-95.3,165.0Z\"/><path class=\"sc3\" d=\"M-114.3,198.0 L-133.4,187.0 L-133.4,165.0 L-114.3,176.0Z\"/><text class=\"qs\" x=\"-104.3\" y=\"212.0\" text-anchor=\"start\">al contrario</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-121 -200 380 380\" role=\"img\" aria-label=\"I due pezzi si incastrano: il secondo scende sul primo senza forzare\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-20.0 L86.6,30.0 L0.0,80.0 L-86.6,30.0Z\"/><path class=\"fe\" d=\"M86.6,50.0 L0.0,100.0 L0.0,80.0 L86.6,30.0Z\"/><path class=\"fl\" d=\"M0.0,100.0 L-86.6,50.0 L-86.6,30.0 L0.0,80.0Z\"/><path class=\"ft\" d=\"M69.3,40.0 L86.6,50.0 L69.3,60.0 L52.0,50.0Z\"/><path class=\"fe\" d=\"M86.6,70.0 L69.3,80.0 L69.3,60.0 L86.6,50.0Z\"/><path class=\"fl\" d=\"M69.3,80.0 L52.0,70.0 L52.0,50.0 L69.3,60.0Z\"/><path class=\"ft\" d=\"M34.6,60.0 L52.0,70.0 L34.6,80.0 L17.3,70.0Z\"/><path class=\"fe\" d=\"M52.0,90.0 L34.6,100.0 L34.6,80.0 L52.0,70.0Z\"/><path class=\"fl\" d=\"M34.6,100.0 L17.3,90.0 L17.3,70.0 L34.6,80.0Z\"/><path class=\"fe\" d=\"M86.6,-20.0 L103.9,-10.0 L86.6,0.0 L69.3,-10.0Z\"/><path class=\"fr\" d=\"M103.9,10.0 L86.6,20.0 L86.6,0.0 L103.9,-10.0Z\"/><path class=\"fl\" d=\"M86.6,20.0 L69.3,10.0 L69.3,-10.0 L86.6,0.0Z\"/><path class=\"fe\" d=\"M52.0,0.0 L69.3,10.0 L52.0,20.0 L34.6,10.0Z\"/><path class=\"fr\" d=\"M69.3,30.0 L52.0,40.0 L52.0,20.0 L69.3,10.0Z\"/><path class=\"fl\" d=\"M52.0,40.0 L34.6,30.0 L34.6,10.0 L52.0,20.0Z\"/><path class=\"fe\" d=\"M17.3,20.0 L34.6,30.0 L17.3,40.0 L0.0,30.0Z\"/><path class=\"fr\" d=\"M34.6,50.0 L17.3,60.0 L17.3,40.0 L34.6,30.0Z\"/><path class=\"fl\" d=\"M17.3,60.0 L0.0,50.0 L0.0,30.0 L17.3,40.0Z\"/><path class=\"fe\" d=\"M86.6,-120.0 L103.9,-110.0 L17.3,-60.0 L0.0,-70.0Z\"/><path class=\"fr\" d=\"M103.9,-10.0 L17.3,40.0 L17.3,-60.0 L103.9,-110.0Z\"/><path class=\"fl\" d=\"M17.3,40.0 L0.0,30.0 L0.0,-70.0 L17.3,-60.0Z\"/><path class=\"frc\" d=\"M95.3,-15.0 L95.3,39.4\"/><path class=\"frh\" d=\"M95.3,45.0 L92.2,38.7 L98.3,38.7Z\"/><text class=\"qs\" x=\"105.3\" y=\"-21.0\" text-anchor=\"start\">senza forzare</text></svg>"
  ],
  "battuta": [
   "<svg class=\"iso passo-dis\" viewBox=\"-145 -137 380 380\" role=\"img\" aria-label=\"Il pezzo che entra, appoggiato in piedi sulla testa: il suo spessore è la larghezza della battuta\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-26.0 L180.1,78.0 L90.1,130.0 L-90.1,26.0Z\"/><path class=\"fe\" d=\"M180.1,104.0 L90.1,156.0 L90.1,130.0 L180.1,78.0Z\"/><path class=\"fl\" d=\"M90.1,156.0 L-90.1,52.0 L-90.1,26.0 L90.1,130.0Z\"/><path class=\"fe\" d=\"M162.1,-49.4 L180.1,-39.0 L90.1,13.0 L72.1,2.6Z\"/><path class=\"fr\" d=\"M180.1,78.0 L90.1,130.0 L90.1,13.0 L180.1,-39.0Z\"/><path class=\"fl\" d=\"M90.1,130.0 L72.1,119.6 L72.1,2.6 L90.1,13.0Z\"/><path class=\"mk\" d=\"M72.1,119.6 L72.1,145.6\"/><path class=\"dim\" d=\"M67.2,5.4 L41.8,20.1\"/><path class=\"dim\" d=\"M85.2,15.8 L59.8,30.5\"/><path class=\"dim\" d=\"M45.0,18.2 L63.0,28.6\"/><path class=\"dimt\" d=\"M42.0,21.2 L48.0,15.2\"/><path class=\"dimt\" d=\"M60.0,31.6 L66.0,25.6\"/><text class=\"q\" x=\"46.0\" y=\"37.4\" text-anchor=\"end\">il suo spessore</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-132 -117 380 380\" role=\"img\" aria-label=\"Larghezza segnata sulla faccia e profondità sul fianco; la parte gialla si toglie\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-28.0 L174.6,72.8 L77.6,128.8 L-97.0,28.0Z\"/><path class=\"fe\" d=\"M174.6,100.8 L77.6,156.8 L77.6,128.8 L174.6,72.8Z\"/><path class=\"fl\" d=\"M77.6,156.8 L-97.0,56.0 L-97.0,28.0 L77.6,128.8Z\"/><path class=\"ft\" d=\"M174.6,86.8 L194.0,98.0 L97.0,154.0 L77.6,142.8Z\"/><path class=\"fe\" d=\"M194.0,112.0 L97.0,168.0 L97.0,154.0 L194.0,98.0Z\"/><path class=\"fl\" d=\"M97.0,168.0 L77.6,156.8 L77.6,142.8 L97.0,154.0Z\"/><path class=\"sc1\" d=\"M174.6,72.8 L194.0,84.0 L97.0,140.0 L77.6,128.8Z\"/><path class=\"fe\" d=\"M194.0,98.0 L97.0,154.0 L97.0,140.0 L194.0,84.0Z\"/><path class=\"sc3\" d=\"M97.0,154.0 L77.6,142.8 L77.6,128.8 L97.0,140.0Z\"/><path class=\"mk\" d=\"M174.6,72.8 L77.6,128.8\"/><path class=\"mk\" d=\"M77.6,128.8 L77.6,142.8\"/><path class=\"mk\" d=\"M77.6,142.8 L97.0,154.0\"/><path class=\"mk\" d=\"M194.0,98.0 L97.0,154.0\"/><path class=\"fo\" d=\"M104.3,88.2 L162.5,54.6 L213.4,84.0 L155.2,117.6Z\"/><path class=\"fo2\" d=\"M213.4,102.2 L155.2,135.8 L155.2,117.6 L213.4,84.0Z\"/><path class=\"fo2\" d=\"M155.2,135.8 L104.3,106.4 L104.3,88.2 L155.2,117.6Z\"/><path class=\"fo\" d=\"M151.6,41.3 L163.7,34.3 L175.8,41.3 L163.7,48.3Z\"/><path class=\"fo2\" d=\"M175.8,153.3 L163.7,160.3 L163.7,48.3 L175.8,41.3Z\"/><path class=\"fo2\" d=\"M163.7,160.3 L151.6,153.3 L151.6,41.3 L163.7,48.3Z\"/><text class=\"qs\" x=\"67.6\" y=\"122.8\" text-anchor=\"end\">larghezza</text><text class=\"qs\" x=\"107.0\" y=\"170.0\" text-anchor=\"start\">profondità</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-186 -278 470 470\" role=\"img\" aria-label=\"Lo scalpello largo dritto nel segno della larghezza e un colpo di mazzuolo: è la spalla\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-28.0 L174.6,72.8 L77.6,128.8 L-97.0,28.0Z\"/><path class=\"fe\" d=\"M174.6,100.8 L77.6,156.8 L77.6,128.8 L174.6,72.8Z\"/><path class=\"fl\" d=\"M77.6,156.8 L-97.0,56.0 L-97.0,28.0 L77.6,128.8Z\"/><path class=\"ft\" d=\"M174.6,86.8 L194.0,98.0 L97.0,154.0 L77.6,142.8Z\"/><path class=\"fe\" d=\"M194.0,112.0 L97.0,168.0 L97.0,154.0 L194.0,98.0Z\"/><path class=\"fl\" d=\"M97.0,168.0 L77.6,156.8 L77.6,142.8 L97.0,154.0Z\"/><path class=\"sc1\" d=\"M174.6,72.8 L194.0,84.0 L97.0,140.0 L77.6,128.8Z\"/><path class=\"fe\" d=\"M194.0,98.0 L97.0,154.0 L97.0,140.0 L194.0,84.0Z\"/><path class=\"sc3\" d=\"M97.0,154.0 L77.6,142.8 L77.6,128.8 L97.0,140.0Z\"/><path class=\"mk\" d=\"M174.6,72.8 L77.6,128.8\"/><path class=\"mk\" d=\"M77.6,128.8 L77.6,142.8\"/><path class=\"mk\" d=\"M77.6,142.8 L97.0,154.0\"/><path class=\"mk\" d=\"M194.0,98.0 L97.0,154.0\"/><path class=\"ac\" d=\"M148.3,-6.1 L111.9,14.9 L107.5,12.4 L143.9,-8.6Z\"/><path class=\"ac\" d=\"M148.3,91.9 L111.9,112.9 L111.9,14.9 L148.3,-6.1Z\"/><path class=\"ac2\" d=\"M111.9,112.9 L107.5,110.4 L107.5,12.4 L111.9,14.9Z\"/><path class=\"met2\" d=\"M116.8,-17.0 L117.2,-18.1 L117.8,-19.2 L118.8,-20.1 L120.0,-21.0 L121.5,-21.7 L123.2,-22.3 L125.0,-22.7 L126.9,-22.9 L128.9,-22.9 L130.8,-22.7 L132.6,-22.3 L134.3,-21.7 L135.8,-21.0 L137.0,-20.1 L138.0,-19.2 L138.7,-18.1 L139.0,-17.0 L139.0,3.7 L138.7,4.8 L138.0,5.9 L137.0,6.8 L135.8,7.7 L134.3,8.4 L132.6,9.0 L130.8,9.4 L128.9,9.6 L126.9,9.6 L125.0,9.4 L123.2,9.0 L121.5,8.4 L120.0,7.7 L118.8,6.8 L117.8,5.9 L117.2,4.8 L116.8,3.7Z\"/><path class=\"man\" d=\"M107.4,-150.5 L108.0,-152.5 L109.3,-154.5 L111.1,-156.3 L113.4,-157.8 L116.1,-159.2 L119.2,-160.2 L122.6,-160.9 L126.1,-161.3 L129.7,-161.3 L133.2,-160.9 L136.6,-160.2 L139.7,-159.2 L142.5,-157.8 L144.8,-156.3 L146.6,-154.5 L147.8,-152.5 L148.4,-150.5 L148.4,-15.4 L147.8,-13.4 L146.6,-11.4 L144.8,-9.6 L142.5,-8.1 L139.7,-6.7 L136.6,-5.7 L133.2,-5.0 L129.7,-4.6 L126.1,-4.6 L122.6,-5.0 L119.2,-5.7 L116.1,-6.7 L113.4,-8.1 L111.1,-9.6 L109.3,-11.4 L108.0,-13.4 L107.4,-15.4Z\"/><path class=\"mant\" d=\"M113.4,-141.0 L111.1,-142.6 L109.3,-144.4 L108.0,-146.4 L107.4,-148.4 L107.4,-150.5 L108.0,-152.5 L109.3,-154.5 L111.1,-156.3 L113.4,-157.8 L116.1,-159.2 L119.2,-160.2 L122.6,-160.9 L126.1,-161.3 L129.7,-161.3 L133.2,-160.9 L136.6,-160.2 L139.7,-159.2 L142.5,-157.8 L144.8,-156.3 L146.6,-154.5 L147.8,-152.5 L148.4,-150.5 L148.4,-148.4 L147.8,-146.4 L146.6,-144.4 L144.8,-142.6 L142.5,-141.0 L139.7,-139.7 L136.6,-138.7 L133.2,-138.0 L129.7,-137.6 L126.1,-137.6 L122.6,-138.0 L119.2,-138.7 L116.1,-139.7Z\"/><path class=\"fo\" d=\"M108.5,-269.8 L191.0,-222.2 L147.3,-197.0 L64.9,-244.6Z\"/><path class=\"fe\" d=\"M191.0,-171.8 L147.3,-146.6 L147.3,-197.0 L191.0,-222.2Z\"/><path class=\"fo2\" d=\"M147.3,-146.6 L64.9,-194.2 L64.9,-244.6 L147.3,-197.0Z\"/><path class=\"man\" d=\"M-39.4,-122.8 L-39.3,-124.7 L-38.8,-126.3 L-38.1,-127.7 L-37.1,-128.7 L-35.9,-129.4 L99.8,-207.8 L101.2,-208.2 L102.8,-208.1 L104.4,-207.7 L106.1,-206.8 L107.8,-205.7 L109.4,-204.3 L110.9,-202.6 L112.3,-200.6 L113.5,-198.6 L114.5,-196.4 L115.2,-194.2 L115.6,-192.1 L115.8,-190.1 L115.6,-188.2 L115.2,-186.6 L114.5,-185.2 L113.5,-184.2 L-22.3,-105.8 L-23.5,-105.1 L-24.9,-104.8 L-26.4,-104.8 L-28.0,-105.2 L-29.7,-106.0 L-31.4,-107.2 L-33.0,-108.6 L-34.5,-110.3 L-35.9,-112.3 L-37.1,-114.3 L-38.1,-116.5 L-38.8,-118.7 L-39.3,-120.8Z\"/><path class=\"mant\" d=\"M-20.0,-111.6 L-20.2,-109.8 L-20.6,-108.2 L-21.3,-106.8 L-22.3,-105.8 L-23.5,-105.1 L-24.9,-104.8 L-26.4,-104.8 L-28.0,-105.2 L-29.7,-106.1 L-31.4,-107.2 L-33.0,-108.6 L-34.6,-110.4 L-35.9,-112.3 L-37.1,-114.3 L-38.1,-116.5 L-38.8,-118.7 L-39.3,-120.8 L-39.4,-122.8 L-39.3,-124.7 L-38.8,-126.3 L-38.1,-127.7 L-37.1,-128.7 L-35.9,-129.4 L-34.6,-129.7 L-33.0,-129.7 L-31.4,-129.3 L-29.7,-128.4 L-28.0,-127.3 L-26.4,-125.9 L-24.9,-124.1 L-23.5,-122.2 L-22.3,-120.2 L-21.3,-118.0 L-20.6,-115.8 L-20.2,-113.7Z\"/><path class=\"frc\" d=\"M191.0,-191.4 L191.0,-129.8\"/><path class=\"frh\" d=\"M191.0,-124.2 L187.9,-130.6 L194.0,-130.6Z\"/><text class=\"qs\" x=\"107.0\" y=\"180.0\" text-anchor=\"start\">la spalla</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-112 -163 494 494\" role=\"img\" aria-label=\"Lo scalpello entra dalla testa, col bisello in giù, e solleva lo scarto poco alla volta\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-30.0 L187.1,78.0 L83.1,138.0 L-103.9,30.0Z\"/><path class=\"fe\" d=\"M187.1,108.0 L83.1,168.0 L83.1,138.0 L187.1,78.0Z\"/><path class=\"fl\" d=\"M83.1,168.0 L-103.9,60.0 L-103.9,30.0 L83.1,138.0Z\"/><path class=\"ft\" d=\"M187.1,93.0 L207.8,105.0 L103.9,165.0 L83.1,153.0Z\"/><path class=\"fe\" d=\"M207.8,120.0 L103.9,180.0 L103.9,165.0 L207.8,105.0Z\"/><path class=\"fl\" d=\"M103.9,180.0 L83.1,168.0 L83.1,153.0 L103.9,165.0Z\"/><path class=\"sc1\" d=\"M187.1,85.5 L207.8,97.5 L103.9,157.5 L83.1,145.5Z\"/><path class=\"fe\" d=\"M207.8,105.0 L103.9,165.0 L103.9,157.5 L207.8,97.5Z\"/><path class=\"sc3\" d=\"M103.9,165.0 L83.1,153.0 L83.1,145.5 L103.9,157.5Z\"/><path class=\"mk\" d=\"M83.1,138.0 L83.1,153.0\"/><path class=\"mk\" d=\"M83.1,153.0 L103.9,165.0\"/><path class=\"mk\" d=\"M207.8,105.0 L103.9,165.0\"/><path class=\"ac\" d=\"M245.0,120.3 L213.8,138.3 L211.9,132.3 L243.0,114.3Z\"/><path class=\"ac2\" d=\"M130.9,133.5 L128.9,127.5 L211.9,132.3 L213.8,138.3Z\"/><path class=\"ac\" d=\"M128.9,127.5 L160.1,109.5 L243.0,114.3 L211.9,132.3Z\"/><path class=\"met2\" d=\"M219.3,127.1 L219.4,125.1 L219.7,123.0 L220.3,121.1 L221.2,119.3 L222.3,117.7 L223.5,116.4 L224.9,115.4 L226.5,114.7 L228.1,114.4 L229.6,114.4 L246.2,115.4 L247.8,115.8 L249.2,116.5 L250.6,117.6 L251.8,118.9 L252.7,120.5 L253.4,122.4 L253.9,124.3 L254.1,126.4 L254.1,128.5 L253.7,130.5 L253.1,132.5 L252.2,134.2 L251.1,135.8 L249.9,137.1 L248.5,138.1 L246.9,138.8 L245.4,139.2 L243.8,139.1 L227.2,138.2 L225.6,137.8 L224.2,137.0 L222.8,136.0 L221.7,134.6 L220.7,133.0 L220.0,131.2 L219.5,129.2Z\"/><path class=\"man\" d=\"M228.2,128.8 L228.3,125.0 L228.9,121.2 L230.1,117.6 L231.7,114.3 L233.7,111.4 L236.0,109.0 L238.6,107.1 L241.4,105.9 L244.3,105.3 L247.2,105.3 L359.8,111.8 L362.7,112.5 L365.4,113.9 L367.8,115.9 L370.0,118.4 L371.8,121.4 L373.1,124.7 L374.0,128.4 L374.4,132.2 L374.2,136.0 L373.6,139.8 L372.5,143.4 L370.9,146.7 L368.9,149.6 L366.6,152.0 L363.9,153.8 L361.1,155.1 L358.2,155.7 L355.3,155.7 L242.8,149.2 L239.9,148.4 L237.2,147.1 L234.7,145.1 L232.5,142.6 L230.8,139.6 L229.4,136.2 L228.5,132.6Z\"/><path class=\"mant\" d=\"M373.1,124.7 L374.0,128.4 L374.4,132.2 L374.2,136.0 L373.6,139.8 L372.5,143.4 L370.9,146.7 L368.9,149.6 L366.5,152.0 L363.9,153.9 L361.1,155.1 L358.2,155.7 L355.3,155.7 L352.4,154.9 L349.7,153.6 L347.2,151.6 L345.1,149.1 L343.3,146.1 L342.0,142.7 L341.1,139.1 L340.7,135.3 L340.8,131.5 L341.5,127.7 L342.6,124.1 L344.2,120.8 L346.2,117.9 L348.5,115.5 L351.1,113.6 L353.9,112.4 L356.9,111.8 L359.8,111.8 L362.7,112.6 L365.4,113.9 L367.8,115.9 L370.0,118.4 L371.8,121.4Z\"/><text class=\"qs\" x=\"113.9\" y=\"194.0\" text-anchor=\"start\">bisello in giù</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-112 -138 505 505\" role=\"img\" aria-label=\"Vicino alla linea lo scalpello va piatto, col bisello in su, e pareggia il fondo\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-30.0 L187.1,78.0 L83.1,138.0 L-103.9,30.0Z\"/><path class=\"fe\" d=\"M187.1,108.0 L83.1,168.0 L83.1,138.0 L187.1,78.0Z\"/><path class=\"fl\" d=\"M83.1,168.0 L-103.9,60.0 L-103.9,30.0 L83.1,138.0Z\"/><path class=\"ft\" d=\"M187.1,93.0 L207.8,105.0 L103.9,165.0 L83.1,153.0Z\"/><path class=\"fe\" d=\"M207.8,120.0 L103.9,180.0 L103.9,165.0 L207.8,105.0Z\"/><path class=\"fl\" d=\"M103.9,180.0 L83.1,168.0 L83.1,153.0 L103.9,165.0Z\"/><path class=\"sc1\" d=\"M187.1,90.0 L207.8,102.0 L103.9,162.0 L83.1,150.0Z\"/><path class=\"fe\" d=\"M207.8,105.0 L103.9,165.0 L103.9,162.0 L207.8,102.0Z\"/><path class=\"sc3\" d=\"M103.9,165.0 L83.1,153.0 L83.1,150.0 L103.9,162.0Z\"/><path class=\"mk\" d=\"M83.1,153.0 L103.9,165.0\"/><path class=\"mk\" d=\"M207.8,105.0 L103.9,165.0\"/><path class=\"ac\" d=\"M244.2,160.6 L213.0,178.6 L212.7,173.1 L243.9,155.1Z\"/><path class=\"ac2\" d=\"M122.2,132.5 L122.0,127.0 L212.7,173.1 L213.0,178.6Z\"/><path class=\"ac\" d=\"M122.0,127.0 L153.1,109.0 L243.9,155.1 L212.7,173.1Z\"/><path class=\"met2\" d=\"M220.0,171.7 L220.1,169.9 L220.4,168.0 L220.9,166.1 L221.7,164.2 L222.7,162.3 L223.8,160.6 L225.1,159.1 L226.5,157.8 L228.0,156.8 L229.4,156.2 L230.9,155.8 L232.2,155.8 L233.5,156.1 L251.7,165.3 L252.8,165.9 L253.7,166.9 L254.4,168.1 L254.8,169.6 L255.1,171.2 L255.0,173.0 L254.7,174.9 L254.2,176.9 L253.4,178.8 L252.4,180.6 L251.3,182.3 L250.0,183.8 L248.6,185.1 L247.1,186.1 L245.7,186.8 L244.2,187.2 L242.8,187.2 L241.6,186.9 L223.4,177.7 L222.3,177.1 L221.4,176.1 L220.7,174.9 L220.2,173.4Z\"/><path class=\"man\" d=\"M231.0,185.1 L231.1,181.7 L231.7,178.2 L232.7,174.6 L234.1,171.1 L235.9,167.7 L238.0,164.6 L240.4,161.8 L243.0,159.4 L245.7,157.6 L248.4,156.3 L251.1,155.6 L253.6,155.6 L255.9,156.1 L379.1,218.7 L381.1,219.9 L382.8,221.6 L384.1,223.9 L385.0,226.6 L385.4,229.7 L385.3,233.0 L384.8,236.6 L383.8,240.1 L382.4,243.7 L380.5,247.1 L378.4,250.2 L376.0,253.0 L373.4,255.3 L370.7,257.2 L368.0,258.5 L365.4,259.1 L362.8,259.2 L360.5,258.6 L237.3,196.1 L235.3,194.9 L233.6,193.1 L232.3,190.9 L231.4,188.2Z\"/><path class=\"mant\" d=\"M385.4,229.7 L385.3,233.0 L384.8,236.6 L383.8,240.1 L382.4,243.7 L380.5,247.1 L378.4,250.2 L376.0,253.0 L373.4,255.3 L370.7,257.2 L368.0,258.5 L365.4,259.1 L362.8,259.2 L360.5,258.6 L358.5,257.5 L356.8,255.7 L355.5,253.5 L354.6,250.8 L354.2,247.7 L354.3,244.3 L354.8,240.8 L355.8,237.2 L357.3,233.7 L359.1,230.3 L361.2,227.2 L363.6,224.4 L366.2,222.0 L368.9,220.2 L371.6,218.9 L374.3,218.2 L376.8,218.2 L379.1,218.7 L381.1,219.9 L382.8,221.6 L384.1,223.9 L385.0,226.6Z\"/><text class=\"qs\" x=\"113.9\" y=\"194.0\" text-anchor=\"start\">bisello in su</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-138 -114 380 380\" role=\"img\" aria-label=\"La squadretta nell’angolo della battuta: fondo e spalla a 90 gradi\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-30.0 L187.1,78.0 L83.1,138.0 L-103.9,30.0Z\"/><path class=\"fe\" d=\"M187.1,108.0 L83.1,168.0 L83.1,138.0 L187.1,78.0Z\"/><path class=\"fl\" d=\"M83.1,168.0 L-103.9,60.0 L-103.9,30.0 L83.1,138.0Z\"/><path class=\"ft\" d=\"M187.1,93.0 L207.8,105.0 L103.9,165.0 L83.1,153.0Z\"/><path class=\"fe\" d=\"M207.8,120.0 L103.9,180.0 L103.9,165.0 L207.8,105.0Z\"/><path class=\"fl\" d=\"M103.9,180.0 L83.1,168.0 L83.1,153.0 L103.9,165.0Z\"/><path class=\"ac\" d=\"M157.2,161.2 L162.4,158.2 L162.4,153.8 L157.2,156.8Z\"/><path class=\"ac\" d=\"M118.2,128.2 L113.0,131.2 L157.2,156.8 L162.4,153.8Z\"/><path class=\"ac2\" d=\"M113.0,131.2 L113.0,135.8 L157.2,161.2 L157.2,156.8Z\"/><path class=\"fo\" d=\"M109.1,72.0 L122.1,64.5 L132.5,70.5 L119.5,78.0Z\"/><path class=\"fo2\" d=\"M132.5,136.5 L119.5,144.0 L119.5,78.0 L132.5,70.5Z\"/><path class=\"fo2\" d=\"M119.5,144.0 L109.1,138.0 L109.1,72.0 L119.5,78.0Z\"/><text class=\"q\" x=\"115.9\" y=\"177.0\" text-anchor=\"start\">90°</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-133 -147 380 380\" role=\"img\" aria-label=\"Il pezzo incollato nella battuta e due viti dal fianco: sulla testa la colla da sola tiene poco\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-24.0 L149.6,62.4 L66.5,110.4 L-83.1,24.0Z\"/><path class=\"fe\" d=\"M149.6,86.4 L66.5,134.4 L66.5,110.4 L149.6,62.4Z\"/><path class=\"fl\" d=\"M66.5,134.4 L-83.1,48.0 L-83.1,24.0 L66.5,110.4Z\"/><path class=\"ft\" d=\"M149.6,74.4 L166.3,84.0 L83.1,132.0 L66.5,122.4Z\"/><path class=\"fe\" d=\"M166.3,96.0 L83.1,144.0 L83.1,132.0 L166.3,84.0Z\"/><path class=\"fl\" d=\"M83.1,144.0 L66.5,134.4 L66.5,122.4 L83.1,132.0Z\"/><path class=\"fe\" d=\"M149.6,-57.6 L166.3,-48.0 L83.1,0.0 L66.5,-9.6Z\"/><path class=\"fr\" d=\"M166.3,84.0 L83.1,132.0 L83.1,0.0 L166.3,-48.0Z\"/><path class=\"fl\" d=\"M83.1,132.0 L66.5,122.4 L66.5,-9.6 L83.1,0.0Z\"/><path class=\"collab\" d=\"M144.5,63.7 L139.5,65.4 L135.3,68.2 L131.5,71.8 L127.4,74.8 L122.6,76.6 L117.6,78.2 L113.2,80.7 L109.4,84.3 L105.4,87.5 L100.7,89.6 L95.7,91.0 L91.1,93.3 L87.2,96.8 L83.4,100.2 L78.8,102.5 L73.8,103.9 L69.6,106.9\"/><path class=\"colla\" d=\"M144.5,63.7 L139.5,65.4 L135.3,68.2 L131.5,71.8 L127.4,74.8 L122.6,76.6 L117.6,78.2 L113.2,80.7 L109.4,84.3 L105.4,87.5 L100.7,89.6 L95.7,91.0 L91.1,93.3 L87.2,96.8 L83.4,100.2 L78.8,102.5 L73.8,103.9 L69.6,106.9\"/><path class=\"ac2\" d=\"M150.0,87.8 L149.9,88.6 L149.8,89.4 L149.5,90.2 L149.2,91.1 L148.7,91.9 L148.2,92.7 L147.7,93.4 L147.1,94.0 L146.5,94.5 L145.8,95.0 L145.2,95.3 L144.5,95.5 L143.9,95.5 L143.4,95.5 L142.9,95.3 L142.4,94.9 L142.1,94.5 L141.9,93.9 L141.7,93.3 L141.6,92.6 L141.7,91.8 L141.9,91.0 L142.1,90.1 L142.4,89.3 L142.9,88.5 L143.4,87.7 L143.9,87.0 L144.5,86.4 L145.2,85.8 L145.8,85.4 L146.5,85.1 L147.1,84.9 L147.7,84.8 L148.2,84.9 L148.7,85.1 L149.2,85.4 L149.5,85.9 L149.8,86.4 L149.9,87.1Z\"/><path class=\"mk\" d=\"M148.6,88.8 L143.4,91.8\"/><path class=\"ac2\" d=\"M108.4,111.8 L108.3,112.6 L108.2,113.4 L107.9,114.2 L107.6,115.1 L107.2,115.9 L106.7,116.7 L106.1,117.4 L105.5,118.0 L104.9,118.5 L104.2,119.0 L103.6,119.3 L103.0,119.5 L102.3,119.5 L101.8,119.5 L101.3,119.3 L100.9,118.9 L100.5,118.5 L100.3,117.9 L100.1,117.3 L100.1,116.6 L100.1,115.8 L100.3,115.0 L100.5,114.1 L100.9,113.3 L101.3,112.5 L101.8,111.7 L102.3,111.0 L103.0,110.4 L103.6,109.8 L104.2,109.4 L104.9,109.1 L105.5,108.9 L106.1,108.8 L106.7,108.9 L107.2,109.1 L107.6,109.4 L107.9,109.9 L108.2,110.4 L108.3,111.1Z\"/><path class=\"mk\" d=\"M107.0,112.8 L101.8,115.8\"/><text class=\"qs\" x=\"95.1\" y=\"140.0\" text-anchor=\"start\">più le viti</text></svg>"
  ],
  "tenone-e-mortasa": [
   "<svg class=\"iso passo-dis\" viewBox=\"-143 -122 380 380\" role=\"img\" aria-label=\"La gamba con la mortasa segnata, da fare per prima, e il traverso col tenone, da fare dopo\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-36.0 L202.6,81.0 L171.5,99.0 L-31.2,-18.0Z\"/><path class=\"fe\" d=\"M202.6,117.0 L171.5,135.0 L171.5,99.0 L202.6,81.0Z\"/><path class=\"fl\" d=\"M171.5,135.0 L-31.2,18.0 L-31.2,-18.0 L171.5,99.0Z\"/><path class=\"ft\" d=\"M-62.4,14.4 L70.1,90.9 L23.4,117.9 L-109.1,41.4Z\"/><path class=\"fe\" d=\"M70.1,112.5 L23.4,139.5 L23.4,117.9 L70.1,90.9Z\"/><path class=\"fl\" d=\"M23.4,139.5 L-109.1,63.0 L-109.1,41.4 L23.4,117.9Z\"/><path class=\"ft\" d=\"M62.4,102.6 L85.7,116.1 L54.6,134.1 L31.2,120.6Z\"/><path class=\"fe\" d=\"M85.7,123.3 L54.6,141.3 L54.6,134.1 L85.7,116.1Z\"/><path class=\"fl\" d=\"M54.6,141.3 L31.2,127.8 L31.2,120.6 L54.6,134.1Z\"/><path class=\"mk\" d=\"M73.3,20.7 L104.4,38.7\"/><path class=\"mk\" d=\"M67.0,24.3 L98.2,42.3\"/><path class=\"mk\" d=\"M73.3,20.7 L67.0,24.3\"/><path class=\"mk\" d=\"M104.4,38.7 L98.2,42.3\"/><path class=\"mk\" d=\"M70.1,90.9 L23.4,117.9\"/><path class=\"mk\" d=\"M23.4,117.9 L23.4,139.5\"/><path class=\"mk\" d=\"M23.4,125.1 L46.8,138.6\"/><path class=\"mk\" d=\"M23.4,132.3 L46.8,145.8\"/><path class=\"mk\" d=\"M85.7,116.1 L54.6,134.1\"/><path class=\"mk\" d=\"M85.7,123.3 L54.6,141.3\"/><path class=\"mk\" d=\"M85.7,123.3 L85.7,116.1\"/><path class=\"mk\" d=\"M54.6,141.3 L54.6,134.1\"/><text class=\"qs\" x=\"71.7\" y=\"21.5\" text-anchor=\"end\">1 · mortasa</text><text class=\"qs\" x=\"56.8\" y=\"167.0\" text-anchor=\"start\">2 · tenone</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-56 -155 463 463\" role=\"img\" aria-label=\"Il truschino regolato sulla larghezza dello scalpello segna le due linee della mortasa\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-56.0 L315.2,126.0 L266.7,154.0 L-48.5,-28.0Z\"/><path class=\"fe\" d=\"M315.2,182.0 L266.7,210.0 L266.7,154.0 L315.2,126.0Z\"/><path class=\"fl\" d=\"M266.7,210.0 L-48.5,28.0 L-48.5,-28.0 L266.7,154.0Z\"/><path class=\"mk\" d=\"M114.0,32.2 L162.5,60.2\"/><path class=\"mk\" d=\"M104.3,37.8 L152.8,65.8\"/><path class=\"mk\" d=\"M114.0,32.2 L104.3,37.8\"/><path class=\"mk\" d=\"M162.5,60.2 L152.8,65.8\"/><path class=\"fo2\" d=\"M49.7,95.9 L37.6,88.9 L37.6,74.9 L49.7,81.9Z\"/><path class=\"fo\" d=\"M141.9,14.7 L154.0,21.7 L49.7,81.9 L37.6,74.9Z\"/><path class=\"fo2\" d=\"M154.0,21.7 L154.0,35.7 L49.7,95.9 L49.7,81.9Z\"/><path class=\"fo2\" d=\"M114.0,113.4 L55.8,79.8 L55.8,21.0 L114.0,54.6Z\"/><path class=\"fo\" d=\"M71.5,11.9 L129.7,45.5 L114.0,54.6 L55.8,21.0Z\"/><path class=\"fo2\" d=\"M129.7,45.5 L129.7,104.3 L114.0,113.4 L114.0,54.6Z\"/><path class=\"ac\" d=\"M257.0,114.8 L247.3,120.4 L247.3,115.4 L257.0,109.8Z\"/><path class=\"ac2\" d=\"M162.5,71.4 L162.5,66.4 L247.3,115.4 L247.3,120.4Z\"/><path class=\"ac\" d=\"M162.5,66.4 L172.2,60.8 L257.0,109.8 L247.3,115.4Z\"/><path class=\"met2\" d=\"M244.3,119.6 L244.4,118.0 L244.8,116.2 L245.4,114.5 L246.2,112.7 L247.1,111.0 L248.2,109.5 L249.5,108.1 L250.8,106.9 L252.2,106.0 L253.6,105.3 L254.9,105.0 L256.1,104.9 L257.2,105.2 L274.2,115.0 L275.2,115.5 L276.0,116.4 L276.6,117.5 L276.9,118.8 L277.0,120.3 L276.9,122.0 L276.6,123.7 L276.0,125.5 L275.2,127.2 L274.2,128.9 L273.1,130.5 L271.9,131.9 L270.5,133.1 L269.2,134.0 L267.8,134.6 L266.5,135.0 L265.2,135.0 L264.1,134.8 L247.1,125.0 L246.2,124.4 L245.4,123.6 L244.8,122.5 L244.4,121.1Z\"/><path class=\"man\" d=\"M254.6,133.3 L254.8,130.2 L255.5,127.0 L256.6,123.8 L258.0,120.5 L259.8,117.4 L261.9,114.5 L264.2,112.0 L266.6,109.8 L269.2,108.1 L271.7,106.9 L274.1,106.2 L276.4,106.1 L278.5,106.6 L393.7,173.1 L395.5,174.2 L396.9,175.7 L398.0,177.7 L398.7,180.2 L398.9,183.0 L398.7,186.0 L398.0,189.2 L396.9,192.5 L395.5,195.7 L393.7,198.8 L391.6,201.7 L389.3,204.3 L386.9,206.5 L384.3,208.2 L381.8,209.4 L379.4,210.0 L377.1,210.1 L375.0,209.7 L259.8,143.2 L258.0,142.1 L256.6,140.6 L255.5,138.5 L254.8,136.1Z\"/><path class=\"mant\" d=\"M398.9,183.0 L398.7,186.0 L398.0,189.2 L396.9,192.5 L395.5,195.7 L393.7,198.9 L391.6,201.7 L389.3,204.3 L386.9,206.5 L384.3,208.2 L381.8,209.4 L379.4,210.0 L377.1,210.1 L375.0,209.6 L373.2,208.6 L371.7,207.1 L370.7,205.0 L370.0,202.6 L369.8,199.8 L370.0,196.7 L370.7,193.5 L371.7,190.3 L373.2,187.0 L375.0,183.9 L377.1,181.0 L379.4,178.5 L381.8,176.3 L384.3,174.6 L386.9,173.4 L389.3,172.7 L391.6,172.6 L393.7,173.1 L395.5,174.1 L396.9,175.7 L398.0,177.7 L398.7,180.2Z\"/><text class=\"qs\" x=\"145.4\" y=\"99.0\" text-anchor=\"start\">larga come lo scalpello</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-96 -242 460 460\" role=\"img\" aria-label=\"Una fila di fori accostati dentro la mortasa; un giro di nastro sulla punta segna la profondità\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-56.0 L315.2,126.0 L266.7,154.0 L-48.5,-28.0Z\"/><path class=\"fe\" d=\"M315.2,182.0 L266.7,210.0 L266.7,154.0 L315.2,126.0Z\"/><path class=\"fl\" d=\"M266.7,210.0 L-48.5,28.0 L-48.5,-28.0 L266.7,154.0Z\"/><path class=\"mk\" d=\"M114.0,32.2 L162.5,60.2\"/><path class=\"mk\" d=\"M104.3,37.8 L152.8,65.8\"/><path class=\"mk\" d=\"M114.0,32.2 L104.3,37.8\"/><path class=\"mk\" d=\"M162.5,60.2 L152.8,65.8\"/><path class=\"fh\" d=\"M109.1,40.3 L108.4,39.8 L107.9,39.3 L107.4,38.7 L107.2,38.1 L107.1,37.5 L107.2,36.9 L107.4,36.3 L107.9,35.7 L108.4,35.2 L109.1,34.7 L109.9,34.3 L110.9,34.0 L111.8,33.8 L112.9,33.6 L114.0,33.6 L115.0,33.6 L116.1,33.8 L117.1,34.0 L118.0,34.3 L118.8,34.7 L119.5,35.2 L120.1,35.7 L120.5,36.3 L120.7,36.9 L120.8,37.5 L120.7,38.1 L120.5,38.7 L120.1,39.3 L119.5,39.8 L118.8,40.3 L118.0,40.7 L117.1,41.0 L116.1,41.3 L115.0,41.4 L114.0,41.5 L112.9,41.4 L111.8,41.3 L110.9,41.0 L109.9,40.7Z\"/><path class=\"fh\" d=\"M118.8,45.9 L118.1,45.4 L117.6,44.9 L117.1,44.3 L116.9,43.7 L116.8,43.1 L116.9,42.5 L117.1,41.9 L117.6,41.3 L118.1,40.8 L118.8,40.3 L119.6,39.9 L120.6,39.6 L121.5,39.4 L122.6,39.2 L123.7,39.2 L124.7,39.2 L125.8,39.4 L126.8,39.6 L127.7,39.9 L128.5,40.3 L129.2,40.8 L129.8,41.3 L130.2,41.9 L130.4,42.5 L130.5,43.1 L130.4,43.7 L130.2,44.3 L129.8,44.9 L129.2,45.4 L128.5,45.9 L127.7,46.3 L126.8,46.6 L125.8,46.9 L124.7,47.0 L123.7,47.1 L122.6,47.0 L121.5,46.9 L120.6,46.6 L119.6,46.3Z\"/><path class=\"fh\" d=\"M138.2,57.1 L137.5,56.6 L137.0,56.1 L136.5,55.5 L136.3,54.9 L136.2,54.3 L136.3,53.7 L136.5,53.1 L137.0,52.5 L137.5,52.0 L138.2,51.5 L139.0,51.1 L140.0,50.8 L140.9,50.6 L142.0,50.4 L143.1,50.4 L144.1,50.4 L145.2,50.6 L146.2,50.8 L147.1,51.1 L147.9,51.5 L148.6,52.0 L149.2,52.5 L149.6,53.1 L149.8,53.7 L149.9,54.3 L149.8,54.9 L149.6,55.5 L149.2,56.1 L148.6,56.6 L147.9,57.1 L147.1,57.5 L146.2,57.8 L145.2,58.1 L144.1,58.2 L143.1,58.3 L142.0,58.2 L140.9,58.1 L140.0,57.8 L139.0,57.5Z\"/><path class=\"fh\" d=\"M147.9,62.7 L147.2,62.2 L146.7,61.7 L146.2,61.1 L146.0,60.5 L145.9,59.9 L146.0,59.3 L146.2,58.7 L146.7,58.1 L147.2,57.6 L147.9,57.1 L148.7,56.7 L149.7,56.4 L150.6,56.2 L151.7,56.0 L152.8,56.0 L153.8,56.0 L154.9,56.2 L155.9,56.4 L156.8,56.7 L157.6,57.1 L158.3,57.6 L158.9,58.1 L159.3,58.7 L159.5,59.3 L159.6,59.9 L159.5,60.5 L159.3,61.1 L158.9,61.7 L158.3,62.2 L157.6,62.7 L156.8,63.1 L155.9,63.4 L154.9,63.7 L153.8,63.8 L152.8,63.9 L151.7,63.8 L150.6,63.7 L149.7,63.4 L148.7,63.1Z\"/><path class=\"nas\" d=\"M124.5,-3.2 L124.8,-4.1 L125.3,-5.0 L126.1,-5.8 L127.1,-6.4 L128.2,-7.0 L129.6,-7.5 L131.1,-7.8 L132.6,-7.9 L134.2,-7.9 L135.7,-7.8 L137.1,-7.5 L138.5,-7.0 L139.7,-6.4 L140.7,-5.8 L141.4,-5.0 L142.0,-4.1 L142.2,-3.2 L142.2,7.5 L142.0,8.3 L141.4,9.2 L140.7,9.9 L139.7,10.6 L138.5,11.2 L137.1,11.7 L135.7,12.0 L134.2,12.1 L132.6,12.1 L131.1,12.0 L129.6,11.7 L128.2,11.2 L127.1,10.6 L126.1,9.9 L125.3,9.2 L124.8,8.3 L124.5,7.5Z\"/><path class=\"nas\" d=\"M127.1,0.8 L126.1,0.2 L125.3,-0.6 L124.8,-1.5 L124.5,-2.4 L124.5,-3.2 L124.8,-4.1 L125.3,-5.0 L126.1,-5.8 L127.1,-6.4 L128.3,-7.0 L129.6,-7.5 L131.1,-7.8 L132.6,-7.9 L134.1,-7.9 L135.7,-7.8 L137.1,-7.5 L138.5,-7.0 L139.7,-6.4 L140.7,-5.8 L141.4,-5.0 L142.0,-4.1 L142.3,-3.2 L142.3,-2.4 L142.0,-1.5 L141.4,-0.6 L140.7,0.2 L139.7,0.8 L138.5,1.4 L137.1,1.9 L135.7,2.2 L134.1,2.3 L132.6,2.3 L131.1,2.2 L129.6,1.9 L128.3,1.4Z\"/><path class=\"ac\" d=\"M126.5,-70.3 L126.7,-71.0 L127.2,-71.7 L127.8,-72.3 L128.5,-72.8 L129.4,-73.2 L130.5,-73.6 L131.6,-73.8 L132.8,-73.9 L134.0,-73.9 L135.1,-73.8 L136.3,-73.6 L137.3,-73.2 L138.2,-72.8 L139.0,-72.3 L139.6,-71.7 L140.0,-71.0 L140.2,-70.3 L140.2,49.4 L140.0,50.0 L139.6,50.7 L139.0,51.3 L138.2,51.8 L137.3,52.2 L136.3,52.6 L135.1,52.8 L134.0,52.9 L132.8,52.9 L131.6,52.8 L130.5,52.6 L129.4,52.2 L128.5,51.8 L127.8,51.3 L127.2,50.7 L126.7,50.0 L126.5,49.4Z\"/><path class=\"mand\" d=\"M111.2,-110.3 L111.8,-112.5 L113.2,-114.6 L115.1,-116.6 L117.6,-118.3 L120.6,-119.7 L124.0,-120.9 L127.6,-121.6 L131.4,-122.0 L135.3,-122.0 L139.1,-121.6 L142.8,-120.9 L146.2,-119.7 L149.1,-118.3 L151.6,-116.6 L153.6,-114.6 L154.9,-112.5 L155.6,-110.3 L155.6,-68.9 L154.9,-66.7 L153.6,-64.6 L151.6,-62.6 L149.1,-60.9 L146.2,-59.5 L142.8,-58.3 L139.1,-57.6 L135.3,-57.2 L131.4,-57.2 L127.6,-57.6 L124.0,-58.3 L120.6,-59.5 L117.6,-60.9 L115.1,-62.6 L113.2,-64.6 L111.8,-66.7 L111.2,-68.9Z\"/><path class=\"mand2\" d=\"M117.6,-100.1 L115.1,-101.8 L113.2,-103.8 L111.8,-105.9 L111.2,-108.1 L111.2,-110.3 L111.8,-112.5 L113.2,-114.6 L115.1,-116.6 L117.6,-118.3 L120.6,-119.7 L123.9,-120.9 L127.6,-121.6 L131.4,-122.0 L135.3,-122.0 L139.1,-121.6 L142.8,-120.9 L146.2,-119.7 L149.1,-118.3 L151.6,-116.6 L153.6,-114.6 L154.9,-112.5 L155.6,-110.3 L155.6,-108.1 L154.9,-105.9 L153.6,-103.8 L151.6,-101.8 L149.1,-100.1 L146.2,-98.7 L142.8,-97.5 L139.1,-96.8 L135.3,-96.4 L131.4,-96.4 L127.6,-96.8 L123.9,-97.5 L120.6,-98.7Z\"/><path class=\"p1\" d=\"M92.4,-212.1 L93.6,-216.2 L96.1,-220.0 L99.7,-223.6 L104.3,-226.8 L109.8,-229.5 L116.0,-231.5 L122.7,-232.9 L129.8,-233.7 L136.9,-233.7 L144.0,-232.9 L150.8,-231.5 L157.0,-229.5 L162.5,-226.8 L167.1,-223.6 L170.7,-220.0 L173.1,-216.2 L174.4,-212.1 L174.4,-107.1 L173.1,-103.0 L170.7,-99.2 L167.1,-95.6 L162.5,-92.4 L157.0,-89.7 L150.8,-87.7 L144.0,-86.2 L136.9,-85.5 L129.8,-85.5 L122.7,-86.2 L116.0,-87.7 L109.8,-89.7 L104.3,-92.4 L99.7,-95.6 L96.1,-99.2 L93.6,-103.0 L92.4,-107.1Z\"/><path class=\"p1t\" d=\"M104.3,-193.2 L99.7,-196.4 L96.1,-200.0 L93.6,-203.9 L92.4,-207.9 L92.4,-212.1 L93.6,-216.1 L96.1,-220.0 L99.7,-223.6 L104.3,-226.8 L109.8,-229.5 L116.0,-231.5 L122.7,-232.9 L129.8,-233.7 L137.0,-233.7 L144.0,-232.9 L150.8,-231.5 L157.0,-229.5 L162.5,-226.8 L167.1,-223.6 L170.7,-220.0 L173.1,-216.1 L174.4,-212.1 L174.4,-207.9 L173.1,-203.9 L170.7,-200.0 L167.1,-196.4 L162.5,-193.2 L157.0,-190.5 L150.8,-188.5 L144.0,-187.1 L137.0,-186.3 L129.8,-186.3 L122.7,-187.1 L116.0,-188.5 L109.8,-190.5Z\"/><text class=\"qs\" x=\"145.4\" y=\"99.0\" text-anchor=\"start\">fori accostati</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-113 -274 561 561\" role=\"img\" aria-label=\"La gamba sul banco, proprio sopra una gamba del banco; lo scalpello pulisce pareti e testate\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"p3t\" d=\"M109.6,79.8 L157.2,107.2 L100.0,140.2 L52.4,112.8Z\"/><path class=\"p3\" d=\"M157.2,244.8 L100.0,277.8 L100.0,140.2 L157.2,107.2Z\"/><path class=\"p3\" d=\"M100.0,277.8 L52.4,250.2 L52.4,112.8 L100.0,140.2Z\"/><path class=\"p3t\" d=\"M9.5,-38.5 L314.4,137.5 L200.1,203.5 L-104.8,27.5Z\"/><path class=\"p3\" d=\"M314.4,165.0 L200.1,231.0 L200.1,203.5 L314.4,137.5Z\"/><path class=\"p3\" d=\"M200.1,231.0 L-104.8,55.0 L-104.8,27.5 L200.1,203.5Z\"/><path class=\"ft\" d=\"M0.0,-44.0 L247.7,99.0 L209.6,121.0 L-38.1,-22.0Z\"/><path class=\"fe\" d=\"M247.7,143.0 L209.6,165.0 L209.6,121.0 L247.7,99.0Z\"/><path class=\"fl\" d=\"M209.6,165.0 L-38.1,22.0 L-38.1,-22.0 L209.6,121.0Z\"/><path class=\"fh\" d=\"M89.5,25.1 L127.7,47.1 L120.0,51.5 L81.9,29.5Z\"/><path class=\"ac\" d=\"M92.7,-50.4 L85.1,-46.0 L81.6,-48.0 L89.3,-52.4Z\"/><path class=\"ac\" d=\"M92.7,26.6 L85.1,31.0 L85.1,-46.0 L92.7,-50.4Z\"/><path class=\"ac2\" d=\"M85.1,31.0 L81.6,29.0 L81.6,-48.0 L85.1,-46.0Z\"/><path class=\"met2\" d=\"M78.4,-65.1 L78.7,-65.9 L79.2,-66.8 L80.0,-67.5 L81.0,-68.2 L82.1,-68.8 L83.5,-69.2 L84.9,-69.5 L86.4,-69.7 L87.9,-69.7 L89.4,-69.5 L90.9,-69.2 L92.2,-68.8 L93.4,-68.2 L94.3,-67.5 L95.1,-66.8 L95.6,-65.9 L95.9,-65.1 L95.9,-48.8 L95.6,-47.9 L95.1,-47.1 L94.3,-46.3 L93.4,-45.6 L92.2,-45.1 L90.9,-44.6 L89.4,-44.3 L87.9,-44.2 L86.4,-44.2 L84.9,-44.3 L83.5,-44.6 L82.1,-45.1 L81.0,-45.6 L80.0,-46.3 L79.2,-47.1 L78.7,-47.9 L78.4,-48.8Z\"/><path class=\"man\" d=\"M71.1,-169.9 L71.5,-171.5 L72.5,-173.1 L73.9,-174.5 L75.7,-175.7 L77.9,-176.8 L80.3,-177.6 L83.0,-178.1 L85.8,-178.4 L88.6,-178.4 L91.3,-178.1 L94.0,-177.6 L96.4,-176.8 L98.6,-175.7 L100.4,-174.5 L101.8,-173.1 L102.8,-171.5 L103.3,-169.9 L103.3,-63.8 L102.8,-62.2 L101.8,-60.7 L100.4,-59.3 L98.6,-58.0 L96.4,-57.0 L94.0,-56.2 L91.3,-55.6 L88.6,-55.3 L85.8,-55.3 L83.0,-55.6 L80.3,-56.2 L77.9,-57.0 L75.7,-58.0 L73.9,-59.3 L72.5,-60.7 L71.5,-62.2 L71.1,-63.8Z\"/><path class=\"mant\" d=\"M75.7,-162.5 L73.9,-163.8 L72.5,-165.2 L71.5,-166.7 L71.1,-168.3 L71.1,-169.9 L71.5,-171.5 L72.5,-173.1 L73.9,-174.5 L75.7,-175.7 L77.9,-176.8 L80.3,-177.6 L83.0,-178.1 L85.8,-178.4 L88.6,-178.4 L91.3,-178.1 L94.0,-177.6 L96.4,-176.8 L98.6,-175.7 L100.4,-174.5 L101.8,-173.1 L102.8,-171.5 L103.3,-169.9 L103.3,-168.3 L102.8,-166.7 L101.8,-165.2 L100.4,-163.8 L98.6,-162.5 L96.4,-161.5 L94.0,-160.7 L91.3,-160.1 L88.6,-159.8 L85.8,-159.8 L83.0,-160.1 L80.3,-160.7 L77.9,-161.5Z\"/><path class=\"fo\" d=\"M71.9,-263.7 L136.7,-226.3 L102.4,-206.5 L37.6,-243.9Z\"/><path class=\"fe\" d=\"M136.7,-186.7 L102.4,-166.9 L102.4,-206.5 L136.7,-226.3Z\"/><path class=\"fo2\" d=\"M102.4,-166.9 L37.6,-204.3 L37.6,-243.9 L102.4,-206.5Z\"/><path class=\"man\" d=\"M-44.3,-148.2 L-44.2,-149.7 L-43.8,-151.0 L-43.3,-152.0 L-42.5,-152.8 L64.2,-214.4 L65.1,-215.0 L66.2,-215.2 L67.4,-215.2 L68.7,-214.9 L70.0,-214.2 L71.3,-213.3 L72.6,-212.2 L73.8,-210.8 L74.9,-209.3 L75.9,-207.7 L76.6,-206.0 L77.2,-204.3 L77.5,-202.6 L77.6,-201.0 L77.5,-199.6 L77.2,-198.3 L76.6,-197.2 L75.9,-196.4 L-30.8,-134.8 L-31.8,-134.3 L-32.9,-134.0 L-34.1,-134.1 L-35.4,-134.4 L-36.7,-135.0 L-38.0,-135.9 L-39.3,-137.1 L-40.5,-138.4 L-41.6,-139.9 L-42.5,-141.5 L-43.3,-143.2 L-43.8,-144.9 L-44.2,-146.6Z\"/><path class=\"mant\" d=\"M-29.1,-139.4 L-29.2,-138.0 L-29.5,-136.7 L-30.1,-135.6 L-30.8,-134.8 L-31.8,-134.3 L-32.9,-134.0 L-34.1,-134.1 L-35.4,-134.4 L-36.7,-135.0 L-38.0,-135.9 L-39.3,-137.1 L-40.5,-138.4 L-41.6,-139.9 L-42.5,-141.5 L-43.3,-143.2 L-43.8,-144.9 L-44.2,-146.6 L-44.3,-148.2 L-44.2,-149.7 L-43.8,-151.0 L-43.3,-152.0 L-42.5,-152.9 L-41.6,-153.4 L-40.5,-153.6 L-39.3,-153.6 L-38.0,-153.3 L-36.7,-152.6 L-35.4,-151.7 L-34.1,-150.6 L-32.9,-149.2 L-31.8,-147.7 L-30.8,-146.1 L-30.1,-144.4 L-29.5,-142.7 L-29.2,-141.0Z\"/><path class=\"frc\" d=\"M136.7,-202.1 L136.7,-154.9\"/><path class=\"frh\" d=\"M136.7,-149.3 L133.7,-155.6 L139.7,-155.6Z\"/><text class=\"qs\" x=\"219.6\" y=\"181.0\" text-anchor=\"start\">sopra la gamba del banco</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-81 -134 434 434\" role=\"img\" aria-label=\"Il tenone segnato col truschino, senza cambiare la regolazione; in giallo le parti da togliere\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-33.6 L206.1,85.4 L133.4,127.4 L-72.7,8.4Z\"/><path class=\"fe\" d=\"M206.1,119.0 L133.4,161.0 L133.4,127.4 L206.1,85.4Z\"/><path class=\"fl\" d=\"M133.4,161.0 L-72.7,42.0 L-72.7,8.4 L133.4,127.4Z\"/><path class=\"sc1\" d=\"M206.1,107.8 L242.5,128.8 L169.7,170.8 L133.4,149.8Z\"/><path class=\"fe\" d=\"M242.5,140.0 L169.7,182.0 L169.7,170.8 L242.5,128.8Z\"/><path class=\"sc3\" d=\"M169.7,182.0 L133.4,161.0 L133.4,149.8 L169.7,170.8Z\"/><path class=\"sc1\" d=\"M206.1,96.6 L242.5,117.6 L230.4,124.6 L194.0,103.6Z\"/><path class=\"fe\" d=\"M242.5,128.8 L230.4,135.8 L230.4,124.6 L242.5,117.6Z\"/><path class=\"sc3\" d=\"M230.4,135.8 L194.0,114.8 L194.0,103.6 L230.4,124.6Z\"/><path class=\"ft\" d=\"M194.0,103.6 L230.4,124.6 L181.9,152.6 L145.5,131.6Z\"/><path class=\"fe\" d=\"M230.4,135.8 L181.9,163.8 L181.9,152.6 L230.4,124.6Z\"/><path class=\"fl\" d=\"M181.9,163.8 L145.5,142.8 L145.5,131.6 L181.9,152.6Z\"/><path class=\"sc1\" d=\"M145.5,131.6 L181.9,152.6 L169.7,159.6 L133.4,138.6Z\"/><path class=\"fe\" d=\"M181.9,163.8 L169.7,170.8 L169.7,159.6 L181.9,152.6Z\"/><path class=\"sc3\" d=\"M169.7,170.8 L133.4,149.8 L133.4,138.6 L169.7,159.6Z\"/><path class=\"sc1\" d=\"M206.1,85.4 L242.5,106.4 L169.7,148.4 L133.4,127.4Z\"/><path class=\"fe\" d=\"M242.5,117.6 L169.7,159.6 L169.7,148.4 L242.5,106.4Z\"/><path class=\"sc3\" d=\"M169.7,159.6 L133.4,138.6 L133.4,127.4 L169.7,148.4Z\"/><path class=\"mk\" d=\"M206.1,85.4 L133.4,127.4\"/><path class=\"mk\" d=\"M133.4,127.4 L133.4,161.0\"/><path class=\"mk\" d=\"M133.4,138.6 L169.7,159.6\"/><path class=\"mk\" d=\"M133.4,149.8 L169.7,170.8\"/><path class=\"mk\" d=\"M230.4,124.6 L181.9,152.6\"/><path class=\"mk\" d=\"M230.4,135.8 L181.9,163.8\"/><path class=\"mk\" d=\"M230.4,135.8 L230.4,124.6\"/><path class=\"mk\" d=\"M181.9,163.8 L181.9,152.6\"/><path class=\"fo\" d=\"M155.2,109.2 L213.4,75.6 L264.3,105.0 L206.1,138.6Z\"/><path class=\"fo2\" d=\"M264.3,123.2 L206.1,156.8 L206.1,138.6 L264.3,105.0Z\"/><path class=\"fo2\" d=\"M206.1,156.8 L155.2,127.4 L155.2,109.2 L206.1,138.6Z\"/><path class=\"fo\" d=\"M202.5,62.3 L214.6,55.3 L226.7,62.3 L214.6,69.3Z\"/><path class=\"fo2\" d=\"M226.7,171.5 L214.6,178.5 L214.6,69.3 L226.7,62.3Z\"/><path class=\"fo2\" d=\"M214.6,178.5 L202.5,171.5 L202.5,62.3 L214.6,69.3Z\"/><text class=\"qs\" x=\"179.7\" y=\"196.0\" text-anchor=\"start\">stessa regolazione</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-366 -523 578 578\" role=\"img\" aria-label=\"Il traverso in piedi nella morsa: la sega scende sulla guancia fino alla spalla\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"met\" d=\"M1.0,-160.1 L105.7,-99.5 L81.0,-85.2 L-23.8,-145.8Z\"/><path class=\"met2\" d=\"M105.7,-33.5 L81.0,-19.2 L81.0,-85.2 L105.7,-99.5Z\"/><path class=\"met3\" d=\"M81.0,-19.2 L-23.8,-79.8 L-23.8,-145.8 L81.0,-85.2Z\"/><path class=\"fl\" d=\"M-22.9,13.2 L-22.9,-173.8 L34.3,-140.8 L34.3,46.2Z\"/><path class=\"fe\" d=\"M0.0,-187.0 L57.2,-154.0 L34.3,-140.8 L-22.9,-173.8Z\"/><path class=\"fr\" d=\"M57.2,-154.0 L57.2,33.0 L34.3,46.2 L34.3,-140.8Z\"/><path class=\"sc3\" d=\"M-7.6,-182.6 L-7.6,-215.6 L49.5,-182.6 L49.5,-149.6Z\"/><path class=\"fe\" d=\"M0.0,-220.0 L57.2,-187.0 L49.5,-182.6 L-7.6,-215.6Z\"/><path class=\"sc2\" d=\"M57.2,-187.0 L57.2,-154.0 L49.5,-149.6 L49.5,-182.6Z\"/><path class=\"sc3\" d=\"M-15.2,-178.2 L-15.2,-211.2 L-5.7,-205.7 L-5.7,-172.7Z\"/><path class=\"fe\" d=\"M-7.6,-215.6 L1.9,-210.1 L-5.7,-205.7 L-15.2,-211.2Z\"/><path class=\"sc2\" d=\"M1.9,-210.1 L1.9,-177.1 L-5.7,-172.7 L-5.7,-205.7Z\"/><path class=\"fl\" d=\"M-5.7,-172.7 L-5.7,-205.7 L32.4,-183.7 L32.4,-150.7Z\"/><path class=\"fe\" d=\"M1.9,-210.1 L40.0,-188.1 L32.4,-183.7 L-5.7,-205.7Z\"/><path class=\"fr\" d=\"M40.0,-188.1 L40.0,-155.1 L32.4,-150.7 L32.4,-183.7Z\"/><path class=\"sc3\" d=\"M32.4,-150.7 L32.4,-183.7 L41.9,-178.2 L41.9,-145.2Z\"/><path class=\"fe\" d=\"M40.0,-188.1 L49.5,-182.6 L41.9,-178.2 L32.4,-183.7Z\"/><path class=\"sc2\" d=\"M49.5,-182.6 L49.5,-149.6 L41.9,-145.2 L41.9,-178.2Z\"/><path class=\"sc3\" d=\"M-22.9,-173.8 L-22.9,-206.8 L34.3,-173.8 L34.3,-140.8Z\"/><path class=\"fe\" d=\"M-15.2,-211.2 L41.9,-178.2 L34.3,-173.8 L-22.9,-206.8Z\"/><path class=\"sc2\" d=\"M41.9,-178.2 L41.9,-145.2 L34.3,-140.8 L34.3,-173.8Z\"/><path class=\"met\" d=\"M-46.7,-132.6 L58.1,-72.0 L33.3,-57.7 L-71.4,-118.2Z\"/><path class=\"met2\" d=\"M58.1,-6.0 L33.3,8.3 L33.3,-57.7 L58.1,-72.0Z\"/><path class=\"met3\" d=\"M33.3,8.3 L-71.4,-52.2 L-71.4,-118.2 L33.3,-57.7Z\"/><path class=\"ac\" d=\"M56.2,-165.6 L-156.4,-349.5 L-148.6,-381.3 L68.2,-214.1Z\"/><path class=\"dimt3\" d=\"M48.8,-171.9 L49.5,-174.8\"/><path class=\"dimt3\" d=\"M40.5,-179.1 L41.2,-181.9\"/><path class=\"dimt3\" d=\"M32.2,-186.3 L32.9,-189.1\"/><path class=\"dimt3\" d=\"M23.9,-193.5 L24.5,-196.3\"/><path class=\"dimt3\" d=\"M15.5,-200.7 L16.2,-203.5\"/><path class=\"dimt3\" d=\"M7.2,-207.9 L7.9,-210.7\"/><path class=\"dimt3\" d=\"M-1.1,-215.1 L-0.4,-217.9\"/><path class=\"dimt3\" d=\"M-9.4,-222.3 L-8.7,-225.1\"/><path class=\"dimt3\" d=\"M-17.7,-229.5 L-17.1,-232.3\"/><path class=\"dimt3\" d=\"M-26.1,-236.7 L-25.4,-239.5\"/><path class=\"dimt3\" d=\"M-34.4,-243.9 L-33.7,-246.7\"/><path class=\"dimt3\" d=\"M-42.7,-251.1 L-42.0,-253.9\"/><path class=\"dimt3\" d=\"M-51.0,-258.3 L-50.3,-261.1\"/><path class=\"dimt3\" d=\"M-59.3,-265.5 L-58.6,-268.3\"/><path class=\"dimt3\" d=\"M-67.7,-272.7 L-67.0,-275.5\"/><path class=\"dimt3\" d=\"M-76.0,-279.9 L-75.3,-282.7\"/><path class=\"dimt3\" d=\"M-84.3,-287.1 L-83.6,-289.9\"/><path class=\"dimt3\" d=\"M-92.6,-294.3 L-91.9,-297.1\"/><path class=\"dimt3\" d=\"M-100.9,-301.5 L-100.2,-304.3\"/><path class=\"dimt3\" d=\"M-109.3,-308.7 L-108.6,-311.5\"/><path class=\"dimt3\" d=\"M-117.6,-315.9 L-116.9,-318.7\"/><path class=\"dimt3\" d=\"M-125.9,-323.1 L-125.2,-325.9\"/><path class=\"dimt3\" d=\"M-134.2,-330.3 L-133.5,-333.1\"/><path class=\"dimt3\" d=\"M-142.5,-337.5 L-141.8,-340.3\"/><path class=\"dimt3\" d=\"M-150.8,-344.7 L-150.2,-347.5\"/><path class=\"met2\" d=\"M-183.6,-375.2 L-183.3,-376.9 L-182.7,-378.8 L-181.8,-380.8 L-180.6,-382.9 L-179.2,-384.9 L-177.6,-387.0 L-175.8,-388.9 L-174.0,-390.6 L-172.1,-392.1 L-170.3,-393.2 L-168.5,-394.1 L-166.8,-394.7 L-165.4,-394.9 L-164.1,-394.7 L-163.2,-394.2 L-142.8,-376.6 L-142.1,-375.8 L-141.8,-374.6 L-141.7,-373.1 L-142.0,-371.4 L-142.6,-369.6 L-143.5,-367.6 L-144.7,-365.5 L-146.1,-363.4 L-147.7,-361.4 L-149.4,-359.5 L-151.3,-357.8 L-153.2,-356.3 L-155.0,-355.1 L-156.8,-354.2 L-158.4,-353.6 L-159.9,-353.5 L-161.2,-353.6 L-162.1,-354.1 L-182.5,-371.7 L-183.2,-372.6 L-183.5,-373.8Z\"/><path class=\"man\" d=\"M-322.3,-492.2 L-322.0,-494.2 L-321.3,-496.4 L-320.2,-498.8 L-318.8,-501.2 L-317.2,-503.7 L-315.3,-506.1 L-313.2,-508.3 L-311.0,-510.3 L-308.8,-512.1 L-306.6,-513.5 L-304.5,-514.5 L-302.6,-515.2 L-300.8,-515.4 L-299.4,-515.2 L-298.2,-514.6 L-161.4,-396.3 L-160.6,-395.2 L-160.2,-393.9 L-160.1,-392.1 L-160.4,-390.1 L-161.1,-387.9 L-162.2,-385.5 L-163.6,-383.1 L-165.2,-380.6 L-167.1,-378.3 L-169.2,-376.0 L-171.4,-374.0 L-173.6,-372.3 L-175.8,-370.8 L-177.9,-369.8 L-179.9,-369.1 L-181.6,-368.9 L-183.1,-369.1 L-184.2,-369.7 L-321.0,-488.1 L-321.8,-489.1 L-322.3,-490.5Z\"/><path class=\"mant\" d=\"M-185.2,-375.8 L-185.5,-373.8 L-185.5,-372.1 L-185.0,-370.7 L-184.2,-369.7 L-183.1,-369.1 L-181.6,-368.9 L-179.9,-369.1 L-177.9,-369.8 L-175.8,-370.8 L-173.6,-372.3 L-171.4,-374.0 L-169.2,-376.0 L-167.1,-378.3 L-165.2,-380.6 L-163.6,-383.1 L-162.2,-385.5 L-161.1,-387.9 L-160.4,-390.1 L-160.1,-392.1 L-160.1,-393.8 L-160.6,-395.2 L-161.4,-396.3 L-162.6,-396.9 L-164.0,-397.1 L-165.8,-396.8 L-167.7,-396.2 L-169.8,-395.1 L-172.0,-393.7 L-174.2,-391.9 L-176.4,-389.9 L-178.5,-387.7 L-180.4,-385.3 L-182.0,-382.9 L-183.4,-380.4 L-184.5,-378.0Z\"/><path class=\"frc\" d=\"M48.1,-269.0 L-40.1,-345.3\"/><path class=\"frh\" d=\"M-44.4,-348.9 L-37.6,-347.1 L-41.6,-342.5Z\"/><text class=\"qs\" x=\"48.3\" y=\"-107.8\" text-anchor=\"start\">poi le spalle</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-43 -224 401 401\" role=\"img\" aria-label=\"Il tenone scende nella mortasa: deve entrare con una spinta della mano\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-40.0 L225.2,90.0 L190.5,110.0 L-34.6,-20.0Z\"/><path class=\"fe\" d=\"M225.2,130.0 L190.5,150.0 L190.5,110.0 L225.2,90.0Z\"/><path class=\"fl\" d=\"M190.5,150.0 L-34.6,20.0 L-34.6,-20.0 L190.5,110.0Z\"/><path class=\"fh\" d=\"M81.4,22.8 L116.0,42.8 L109.1,46.8 L74.5,26.8Z\"/><path class=\"fe\" d=\"M81.4,-27.0 L116.0,-7.0 L109.1,-3.0 L74.5,-23.0Z\"/><path class=\"fr\" d=\"M116.0,23.0 L109.1,27.0 L109.1,-3.0 L116.0,-7.0Z\"/><path class=\"fl\" d=\"M109.1,27.0 L74.5,7.0 L74.5,-23.0 L109.1,-3.0Z\"/><path class=\"fe\" d=\"M79.7,-196.0 L131.6,-166.0 L110.9,-154.0 L58.9,-184.0Z\"/><path class=\"fr\" d=\"M131.6,-6.0 L110.9,6.0 L110.9,-154.0 L131.6,-166.0Z\"/><path class=\"fl\" d=\"M110.9,6.0 L58.9,-24.0 L58.9,-184.0 L110.9,-154.0Z\"/><path class=\"frc\" d=\"M147.2,-35.0 L147.2,9.4\"/><path class=\"frh\" d=\"M147.2,15.0 L144.2,8.7 L150.3,8.7Z\"/><text class=\"qs\" x=\"157.2\" y=\"-41.0\" text-anchor=\"start\">una spinta della mano</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-43 -201 426 426\" role=\"img\" aria-label=\"Il giunto incollato: il tenone giusto, non stretto, perché la colla gonfia un po’ il legno\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-40.0 L225.2,90.0 L190.5,110.0 L-34.6,-20.0Z\"/><path class=\"fe\" d=\"M225.2,130.0 L190.5,150.0 L190.5,110.0 L225.2,90.0Z\"/><path class=\"fl\" d=\"M190.5,150.0 L-34.6,20.0 L-34.6,-20.0 L190.5,110.0Z\"/><path class=\"fe\" d=\"M81.4,23.0 L116.0,43.0 L109.1,47.0 L74.5,27.0Z\"/><path class=\"fr\" d=\"M116.0,73.0 L109.1,77.0 L109.1,47.0 L116.0,43.0Z\"/><path class=\"fl\" d=\"M109.1,77.0 L74.5,57.0 L74.5,27.0 L109.1,47.0Z\"/><path class=\"fe\" d=\"M79.7,-146.0 L131.6,-116.0 L110.9,-104.0 L58.9,-134.0Z\"/><path class=\"fr\" d=\"M131.6,44.0 L110.9,56.0 L110.9,-104.0 L131.6,-116.0Z\"/><path class=\"fl\" d=\"M110.9,56.0 L58.9,26.0 L58.9,-134.0 L110.9,-104.0Z\"/><path class=\"collab\" d=\"M58.4,25.9 L62.2,29.3 L66.7,31.6 L71.6,33.0 L76.2,34.9 L80.2,38.1 L83.9,41.6 L88.2,44.2 L93.1,45.8 L97.9,47.5 L102.0,50.3 L105.7,53.9 L110.3,55.9\"/><path class=\"colla\" d=\"M58.4,25.9 L62.2,29.3 L66.7,31.6 L71.6,33.0 L76.2,34.9 L80.2,38.1 L83.9,41.6 L88.2,44.2 L93.1,45.8 L97.9,47.5 L102.0,50.3 L105.7,53.9 L110.3,55.9\"/><path class=\"collab\" d=\"M132.2,43.9 L126.4,46.0 L121.6,49.6 L117.1,53.8 L111.4,55.9\"/><path class=\"colla\" d=\"M132.2,43.9 L126.4,46.0 L121.6,49.6 L117.1,53.8 L111.4,55.9\"/><text class=\"qs\" x=\"200.5\" y=\"166.0\" text-anchor=\"start\">giusto, non stretto</text></svg>"
  ],
  "tenone-libero": [
   "<svg class=\"iso passo-dis\" viewBox=\"-98 -80 380 380\" role=\"img\" aria-label=\"I due pezzi come andranno e una sola linea di centro, a cavallo del giunto\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M-43.3,1.0 L129.9,101.0 L86.6,126.0 L-86.6,26.0Z\"/><path class=\"fe\" d=\"M129.9,125.0 L86.6,150.0 L86.6,126.0 L129.9,101.0Z\"/><path class=\"fl\" d=\"M86.6,150.0 L-86.6,50.0 L-86.6,26.0 L86.6,126.0Z\"/><path class=\"ft\" d=\"M207.8,56.0 L251.1,81.0 L52.0,196.0 L8.7,171.0Z\"/><path class=\"fr\" d=\"M251.1,105.0 L52.0,220.0 L52.0,196.0 L251.1,81.0Z\"/><path class=\"fe\" d=\"M52.0,220.0 L8.7,195.0 L8.7,171.0 L52.0,196.0Z\"/><path class=\"mk\" d=\"M87.5,101.5 L129.0,125.5\"/><text class=\"qs\" x=\"141.0\" y=\"119.5\" text-anchor=\"start\">una sola linea</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-108 -80 380 380\" role=\"img\" aria-label=\"Il ricciolo sulle facce esterne: si lavora sempre con quella faccia dalla stessa parte\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M-43.3,1.0 L129.9,101.0 L86.6,126.0 L-86.6,26.0Z\"/><path class=\"fe\" d=\"M129.9,125.0 L86.6,150.0 L86.6,126.0 L129.9,101.0Z\"/><path class=\"fl\" d=\"M86.6,150.0 L-86.6,50.0 L-86.6,26.0 L86.6,126.0Z\"/><path class=\"ft\" d=\"M207.8,56.0 L251.1,81.0 L52.0,196.0 L8.7,171.0Z\"/><path class=\"fr\" d=\"M251.1,105.0 L52.0,220.0 L52.0,196.0 L251.1,81.0Z\"/><path class=\"fe\" d=\"M52.0,220.0 L8.7,195.0 L8.7,171.0 L52.0,196.0Z\"/><path class=\"mk\" d=\"M87.5,101.5 L129.0,125.5\"/><path class=\"mk\" d=\"M-1.6,49.8 L-2.6,50.4 L-4.0,50.7 L-5.6,50.7 L-7.2,50.4 L-8.6,49.8 L-9.5,48.9 L-9.8,47.8 L-9.4,46.6 L-8.3,45.6 L-6.6,44.8 L-4.4,44.5 L-2.1,44.5 L0.2,45.1 L1.9,46.2 L3.0,47.5 L3.2,49.1 L2.4,50.6 L0.7,51.9 L-1.8,52.8 L-4.8,53.2 L-7.9,52.9 L-10.6,52.0 L-12.7,50.5 L-13.9,48.7 L-13.8,46.7 L-12.5,44.8 L-10.1,43.3 L-6.8,42.3 L-3.1,42.0 L0.7,42.5\"/><path class=\"mk\" d=\"M76.3,159.8 L75.3,160.4 L73.9,160.7 L72.3,160.7 L70.7,160.4 L69.4,159.8 L68.4,158.9 L68.1,157.8 L68.5,156.6 L69.6,155.6 L71.4,154.8 L73.5,154.5 L75.9,154.5 L78.1,155.1 L79.9,156.2 L81.0,157.5 L81.1,159.1 L80.3,160.6 L78.6,161.9 L76.1,162.8 L73.2,163.2 L70.1,162.9 L67.3,162.0 L65.2,160.5 L64.1,158.7 L64.1,156.7 L65.4,154.8 L67.8,153.3 L71.1,152.3 L74.9,152.0 L78.6,152.5\"/><text class=\"qs\" x=\"42.3\" y=\"195.5\" text-anchor=\"start\">sempre in su</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-95 -131 428 428\" role=\"img\" aria-label=\"Le due mortase uguali: una già pulita, l’altra coi fori accostati fatti col trapano\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M95.3,-79.0 L303.1,41.0 L259.8,66.0 L52.0,-54.0Z\"/><path class=\"fe\" d=\"M303.1,65.0 L259.8,90.0 L259.8,66.0 L303.1,41.0Z\"/><path class=\"fl\" d=\"M259.8,90.0 L52.0,-30.0 L52.0,-54.0 L259.8,66.0Z\"/><path class=\"ft\" d=\"M-43.3,1.0 L129.9,101.0 L86.6,126.0 L-86.6,26.0Z\"/><path class=\"fe\" d=\"M129.9,125.0 L86.6,150.0 L86.6,126.0 L129.9,101.0Z\"/><path class=\"fl\" d=\"M86.6,150.0 L-86.6,50.0 L-86.6,26.0 L86.6,126.0Z\"/><path class=\"fh\" d=\"M165.2,19.6 L166.6,20.7 L167.7,22.2 L168.4,23.9 L168.7,25.6 L168.4,27.0 L167.7,27.8 L166.6,28.1 L165.2,27.6 L146.2,16.6 L144.9,15.5 L143.7,14.0 L143.0,12.3 L142.7,10.6 L143.0,9.2 L143.7,8.4 L144.9,8.1 L146.2,8.6Z\"/><path class=\"fh\" d=\"M121.1,118.3 L121.0,118.9 L120.9,119.5 L120.7,120.1 L120.5,120.8 L120.2,121.4 L119.8,122.0 L119.4,122.5 L118.9,123.0 L118.4,123.4 L118.0,123.7 L117.5,123.9 L117.0,124.1 L116.5,124.1 L116.1,124.1 L115.7,123.9 L115.4,123.7 L115.2,123.3 L115.0,122.9 L114.9,122.4 L114.8,121.9 L114.9,121.3 L115.0,120.7 L115.2,120.1 L115.4,119.4 L115.7,118.8 L116.1,118.2 L116.5,117.7 L117.0,117.2 L117.5,116.8 L118.0,116.5 L118.4,116.3 L118.9,116.1 L119.4,116.1 L119.8,116.1 L120.2,116.3 L120.5,116.5 L120.7,116.9 L120.9,117.3 L121.0,117.8Z\"/><path class=\"fh\" d=\"M115.0,121.8 L115.0,122.4 L114.9,123.0 L114.7,123.6 L114.4,124.3 L114.1,124.9 L113.7,125.5 L113.3,126.0 L112.9,126.5 L112.4,126.9 L111.9,127.2 L111.4,127.4 L110.9,127.6 L110.5,127.6 L110.1,127.6 L109.7,127.4 L109.4,127.2 L109.1,126.8 L108.9,126.4 L108.8,125.9 L108.8,125.4 L108.8,124.8 L108.9,124.2 L109.1,123.6 L109.4,122.9 L109.7,122.3 L110.1,121.7 L110.5,121.2 L110.9,120.7 L111.4,120.3 L111.9,120.0 L112.4,119.8 L112.9,119.6 L113.3,119.6 L113.7,119.6 L114.1,119.8 L114.4,120.0 L114.7,120.4 L114.9,120.8 L115.0,121.3Z\"/><path class=\"fh\" d=\"M108.1,125.8 L108.0,126.4 L107.9,127.0 L107.7,127.6 L107.5,128.3 L107.2,128.9 L106.8,129.5 L106.4,130.0 L105.9,130.5 L105.4,130.9 L105.0,131.2 L104.5,131.4 L104.0,131.6 L103.5,131.6 L103.1,131.6 L102.8,131.4 L102.4,131.2 L102.2,130.8 L102.0,130.4 L101.9,129.9 L101.8,129.4 L101.9,128.8 L102.0,128.2 L102.2,127.6 L102.4,126.9 L102.8,126.3 L103.1,125.7 L103.5,125.2 L104.0,124.7 L104.5,124.3 L105.0,124.0 L105.4,123.8 L105.9,123.6 L106.4,123.6 L106.8,123.6 L107.2,123.8 L107.5,124.0 L107.7,124.4 L107.9,124.8 L108.0,125.3Z\"/><path class=\"fh\" d=\"M102.0,129.3 L102.0,129.9 L101.9,130.5 L101.7,131.1 L101.4,131.8 L101.1,132.4 L100.7,133.0 L100.3,133.5 L99.9,134.0 L99.4,134.4 L98.9,134.7 L98.4,134.9 L97.9,135.1 L97.5,135.1 L97.1,135.1 L96.7,134.9 L96.4,134.7 L96.1,134.3 L95.9,133.9 L95.8,133.4 L95.8,132.9 L95.8,132.3 L95.9,131.7 L96.1,131.1 L96.4,130.4 L96.7,129.8 L97.1,129.2 L97.5,128.7 L97.9,128.2 L98.4,127.8 L98.9,127.5 L99.4,127.3 L99.9,127.1 L100.3,127.1 L100.7,127.1 L101.1,127.3 L101.4,127.5 L101.7,127.9 L101.9,128.3 L102.0,128.8Z\"/><path class=\"nas\" d=\"M129.7,143.1 L129.8,142.2 L130.0,141.2 L130.3,140.2 L130.8,139.2 L131.3,138.2 L132.0,137.3 L132.7,136.5 L133.4,135.8 L134.2,135.3 L135.0,134.9 L135.8,134.7 L136.5,134.7 L137.1,134.8 L143.8,138.7 L144.2,139.2 L144.5,139.8 L144.7,140.5 L144.8,141.4 L144.7,142.3 L144.5,143.3 L144.2,144.3 L143.8,145.3 L143.2,146.3 L142.6,147.2 L141.8,148.0 L141.1,148.7 L140.3,149.2 L139.5,149.6 L138.8,149.8 L138.0,149.8 L137.4,149.7 L130.8,145.8 L130.3,145.3 L130.0,144.7 L129.8,144.0Z\"/><path class=\"nas\" d=\"M144.8,141.4 L144.7,142.3 L144.5,143.3 L144.2,144.3 L143.7,145.4 L143.2,146.3 L142.5,147.2 L141.8,148.0 L141.1,148.7 L140.3,149.2 L139.5,149.6 L138.8,149.8 L138.0,149.8 L137.4,149.7 L136.8,149.3 L136.4,148.9 L136.1,148.2 L135.9,147.5 L135.8,146.6 L135.9,145.7 L136.1,144.7 L136.4,143.7 L136.8,142.6 L137.4,141.7 L138.0,140.8 L138.8,140.0 L139.5,139.3 L140.3,138.8 L141.1,138.4 L141.8,138.2 L142.5,138.2 L143.2,138.3 L143.7,138.7 L144.2,139.1 L144.5,139.8 L144.7,140.5Z\"/><path class=\"ac\" d=\"M104.8,127.5 L104.8,126.8 L105.0,126.0 L105.2,125.2 L105.6,124.5 L106.0,123.7 L106.5,123.0 L107.1,122.4 L107.7,121.9 L108.2,121.5 L108.8,121.2 L109.4,121.1 L110.0,121.0 L110.5,121.2 L184.1,163.7 L184.5,163.9 L184.9,164.3 L185.1,164.8 L185.3,165.3 L185.3,166.0 L185.3,166.7 L185.1,167.5 L184.9,168.3 L184.5,169.0 L184.1,169.8 L183.6,170.5 L183.1,171.1 L182.5,171.6 L181.9,172.0 L181.3,172.3 L180.7,172.4 L180.1,172.5 L179.6,172.3 L106.0,129.8 L105.6,129.6 L105.2,129.2 L105.0,128.8 L104.8,128.2Z\"/><path class=\"mand\" d=\"M170.6,174.5 L170.8,172.1 L171.3,169.7 L172.1,167.1 L173.2,164.6 L174.6,162.2 L176.2,160.0 L178.0,158.0 L179.9,156.3 L181.9,155.0 L183.8,154.1 L185.7,153.6 L187.5,153.5 L189.1,153.9 L190.5,154.7 L214.7,168.7 L215.9,169.9 L216.7,171.4 L217.2,173.3 L217.4,175.5 L217.2,177.9 L216.7,180.3 L215.9,182.9 L214.7,185.4 L213.3,187.8 L211.7,190.0 L210.0,192.0 L208.1,193.7 L206.1,195.0 L204.2,195.9 L202.3,196.4 L200.5,196.5 L198.9,196.1 L197.5,195.3 L173.2,181.3 L172.1,180.1 L171.3,178.6 L170.8,176.7Z\"/><path class=\"mand2\" d=\"M217.4,175.5 L217.2,177.9 L216.7,180.3 L215.9,182.9 L214.7,185.4 L213.4,187.8 L211.7,190.0 L210.0,192.0 L208.1,193.7 L206.1,195.0 L204.2,195.9 L202.3,196.4 L200.5,196.5 L198.9,196.1 L197.5,195.3 L196.4,194.1 L195.5,192.6 L195.0,190.7 L194.9,188.5 L195.0,186.1 L195.5,183.7 L196.4,181.1 L197.5,178.6 L198.9,176.2 L200.5,174.0 L202.3,172.0 L204.2,170.3 L206.1,169.0 L208.1,168.1 L210.0,167.6 L211.7,167.5 L213.4,167.9 L214.7,168.7 L215.9,169.9 L216.7,171.4 L217.2,173.3Z\"/><path class=\"p1\" d=\"M185.3,194.0 L185.7,189.7 L186.6,185.1 L188.1,180.4 L190.2,175.8 L192.8,171.3 L195.7,167.2 L199.0,163.6 L202.5,160.4 L206.1,158.0 L209.7,156.3 L213.2,155.3 L216.5,155.2 L219.5,155.9 L222.0,157.4 L281.8,191.9 L284.4,193.4 L286.5,195.6 L288.0,198.5 L288.9,202.0 L289.2,206.0 L288.9,210.3 L288.0,214.9 L286.5,219.6 L284.4,224.2 L281.8,228.7 L278.9,232.8 L275.6,236.4 L272.1,239.6 L268.5,242.0 L264.9,243.7 L261.4,244.7 L258.1,244.8 L255.1,244.1 L192.8,208.1 L190.2,206.6 L188.1,204.4 L186.6,201.5 L185.7,198.0Z\"/><path class=\"p1t\" d=\"M289.3,206.0 L288.9,210.3 L288.0,214.9 L286.5,219.6 L284.4,224.2 L281.8,228.7 L278.9,232.8 L275.6,236.4 L272.1,239.6 L268.5,242.0 L264.9,243.7 L261.4,244.7 L258.1,244.8 L255.1,244.1 L252.5,242.6 L250.5,240.4 L248.9,237.5 L248.0,234.0 L247.7,230.0 L248.0,225.7 L248.9,221.1 L250.5,216.4 L252.5,211.8 L255.1,207.3 L258.1,203.2 L261.4,199.6 L264.9,196.4 L268.5,194.0 L272.1,192.3 L275.6,191.3 L278.9,191.2 L281.8,191.9 L284.4,193.4 L286.5,195.6 L288.0,198.5 L288.9,202.0Z\"/><text class=\"qs\" x=\"269.8\" y=\"102.0\" text-anchor=\"start\">uguali</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-44 -164 524 524\" role=\"img\" aria-label=\"Il listello piallato finché entra nella mortasa senza ballare\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-11.2 L388.0,212.8 L351.6,233.8 L-36.4,9.8Z\"/><path class=\"fe\" d=\"M388.0,224.0 L351.6,245.0 L351.6,233.8 L388.0,212.8Z\"/><path class=\"fl\" d=\"M351.6,245.0 L-36.4,21.0 L-36.4,9.8 L351.6,233.8Z\"/><path class=\"met\" d=\"M74.0,-20.3 L267.9,91.7 L204.9,128.1 L10.9,16.1Z\"/><path class=\"met2\" d=\"M267.9,128.1 L204.9,164.5 L204.9,128.1 L267.9,91.7Z\"/><path class=\"met3\" d=\"M204.9,164.5 L10.9,52.5 L10.9,16.1 L204.9,128.1Z\"/><path class=\"mant\" d=\"M53.3,-67.2 L101.8,-39.2 L84.9,-29.4 L36.4,-57.4Z\"/><path class=\"man\" d=\"M101.8,22.4 L84.9,32.2 L84.9,-29.4 L101.8,-39.2Z\"/><path class=\"man\" d=\"M84.9,32.2 L36.4,4.2 L36.4,-57.4 L84.9,-29.4Z\"/><path class=\"man\" d=\"M187.3,57.9 L187.9,56.0 L189.0,54.2 L190.7,52.5 L192.8,51.1 L195.3,49.9 L198.1,48.9 L201.2,48.3 L204.5,48.0 L207.8,48.0 L211.0,48.3 L214.1,48.9 L216.9,49.9 L219.4,51.1 L221.6,52.5 L223.2,54.2 L224.3,56.0 L224.9,57.9 L224.9,93.3 L224.3,95.2 L223.2,97.0 L221.6,98.7 L219.4,100.1 L216.9,101.3 L214.1,102.3 L211.0,102.9 L207.8,103.2 L204.5,103.2 L201.2,102.9 L198.1,102.3 L195.3,101.3 L192.8,100.1 L190.7,98.7 L189.0,97.0 L187.9,95.2 L187.3,93.3Z\"/><path class=\"mant\" d=\"M192.8,66.5 L190.7,65.0 L189.0,63.4 L187.9,61.6 L187.3,59.7 L187.3,57.9 L187.9,56.0 L189.0,54.2 L190.7,52.6 L192.8,51.1 L195.3,49.9 L198.1,48.9 L201.2,48.3 L204.5,48.0 L207.8,48.0 L211.0,48.3 L214.1,48.9 L216.9,49.9 L219.5,51.1 L221.6,52.6 L223.2,54.2 L224.3,56.0 L224.9,57.9 L224.9,59.7 L224.3,61.6 L223.2,63.4 L221.6,65.0 L219.5,66.5 L216.9,67.7 L214.1,68.7 L211.0,69.3 L207.8,69.6 L204.5,69.6 L201.2,69.3 L198.1,68.7 L195.3,67.7Z\"/><path class=\"frc\" d=\"M0.0,28.0 L164.9,123.2\"/><path class=\"frh\" d=\"M169.7,126.0 L162.8,125.5 L165.8,120.2Z\"/><text class=\"qs\" x=\"361.6\" y=\"259.0\" text-anchor=\"start\">finché entra</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-53 -127 380 380\" role=\"img\" aria-label=\"Il listello largo poco meno della mortasa, con gli spigoli arrotondati come i fondi\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"fe\" d=\"M133.0,102.4 L130.9,104.1 L129.1,106.5 L127.9,109.3 L127.5,112.0 L127.9,114.2 L129.1,115.6 L130.9,115.9 L133.0,115.2 L160.7,99.2 L162.9,97.5 L164.7,95.1 L165.9,92.3 L166.3,89.6 L165.9,87.4 L164.7,86.0 L162.9,85.7 L160.7,86.4Z\"/><path class=\"ft\" d=\"M-33.3,6.4 L-35.4,8.1 L130.9,104.1 L133.0,102.4Z\"/><path class=\"ft\" d=\"M-35.4,8.1 L-37.2,10.5 L129.1,106.5 L130.9,104.1Z\"/><path class=\"fl\" d=\"M-37.2,10.5 L-38.4,13.3 L127.9,109.3 L129.1,106.5Z\"/><path class=\"fl\" d=\"M-38.4,13.3 L-38.8,16.0 L127.5,112.0 L127.9,109.3Z\"/><path class=\"fl\" d=\"M-38.8,16.0 L-38.4,18.2 L127.9,114.2 L127.5,112.0Z\"/><path class=\"fl\" d=\"M-38.4,18.2 L-37.2,19.6 L129.1,115.6 L127.9,114.2Z\"/><path class=\"ft\" d=\"M-1.6,-10.0 L-3.4,-10.3 L162.9,85.7 L164.7,86.0Z\"/><path class=\"ft\" d=\"M-3.4,-10.3 L-5.5,-9.6 L160.7,86.4 L162.9,85.7Z\"/><path class=\"ft\" d=\"M-5.5,-9.6 L-33.3,6.4 L133.0,102.4 L160.7,86.4Z\"/><path class=\"dim\" d=\"M166.3,78.6 L166.3,54.5\"/><path class=\"dim\" d=\"M127.5,101.0 L127.5,76.9\"/><path class=\"dim\" d=\"M166.3,57.6 L127.5,80.0\"/><path class=\"dimt\" d=\"M163.3,60.6 L169.3,54.6\"/><path class=\"dimt\" d=\"M124.5,83.0 L130.5,77.0\"/><text class=\"q\" x=\"156.9\" y=\"64.8\" text-anchor=\"start\">poco meno della mortasa</text><text class=\"qs\" x=\"137.5\" y=\"132.4\" text-anchor=\"start\">spigoli tondi</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-269 -128 380 380\" role=\"img\" aria-label=\"Le spine tagliate 1,5 mm più corte delle due mortase insieme, ognuna col suo solco\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"fe\" d=\"M49.9,57.6 L47.5,59.5 L45.5,62.3 L44.1,65.4 L43.6,68.4 L44.1,70.9 L45.5,72.4 L47.5,72.8 L49.9,72.0 L81.1,54.0 L83.4,52.1 L85.5,49.3 L86.8,46.2 L87.3,43.2 L86.8,40.7 L85.5,39.2 L83.4,38.8 L81.1,39.6Z\"/><path class=\"ft\" d=\"M-37.4,7.2 L-39.8,9.1 L47.5,59.5 L49.9,57.6Z\"/><path class=\"ft\" d=\"M-39.8,9.1 L-41.8,11.9 L45.5,62.3 L47.5,59.5Z\"/><path class=\"fl\" d=\"M-41.8,11.9 L-43.2,15.0 L44.1,65.4 L45.5,62.3Z\"/><path class=\"fl\" d=\"M-43.2,15.0 L-43.6,18.0 L43.6,68.4 L44.1,65.4Z\"/><path class=\"fl\" d=\"M-43.6,18.0 L-43.2,20.5 L44.1,70.9 L43.6,68.4Z\"/><path class=\"fl\" d=\"M-43.2,20.5 L-41.8,22.0 L45.5,72.4 L44.1,70.9Z\"/><path class=\"ft\" d=\"M-1.8,-11.2 L-3.8,-11.6 L83.4,38.8 L85.5,39.2Z\"/><path class=\"ft\" d=\"M-3.8,-11.6 L-6.2,-10.8 L81.1,39.6 L83.4,38.8Z\"/><path class=\"ft\" d=\"M-6.2,-10.8 L-37.4,7.2 L49.9,57.6 L81.1,39.6Z\"/><path class=\"fe\" d=\"M-18.7,97.2 L-21.1,99.1 L-23.1,101.9 L-24.5,105.0 L-24.9,108.0 L-24.5,110.5 L-23.1,112.0 L-21.1,112.4 L-18.7,111.6 L12.5,93.6 L14.9,91.7 L16.9,88.9 L18.2,85.8 L18.7,82.8 L18.2,80.3 L16.9,78.8 L14.9,78.4 L12.5,79.2Z\"/><path class=\"ft\" d=\"M-106.0,46.8 L-108.4,48.7 L-21.1,99.1 L-18.7,97.2Z\"/><path class=\"ft\" d=\"M-108.4,48.7 L-110.4,51.5 L-23.1,101.9 L-21.1,99.1Z\"/><path class=\"fl\" d=\"M-110.4,51.5 L-111.8,54.6 L-24.5,105.0 L-23.1,101.9Z\"/><path class=\"fl\" d=\"M-111.8,54.6 L-112.2,57.6 L-24.9,108.0 L-24.5,105.0Z\"/><path class=\"fl\" d=\"M-112.2,57.6 L-111.8,60.1 L-24.5,110.5 L-24.9,108.0Z\"/><path class=\"fl\" d=\"M-111.8,60.1 L-110.4,61.6 L-23.1,112.0 L-24.5,110.5Z\"/><path class=\"ft\" d=\"M-70.4,28.4 L-72.4,28.0 L14.9,78.4 L16.9,78.8Z\"/><path class=\"ft\" d=\"M-72.4,28.0 L-74.8,28.8 L12.5,79.2 L14.9,78.4Z\"/><path class=\"ft\" d=\"M-74.8,28.8 L-106.0,46.8 L-18.7,97.2 L12.5,79.2Z\"/><path class=\"taglio\" d=\"M-15.6,1.3 L59.2,44.5\"/><path class=\"taglio\" d=\"M-84.2,40.9 L-9.4,84.1\"/><path class=\"dim\" d=\"M-117.8,68.0 L-147.2,85.0\"/><path class=\"dim\" d=\"M-30.6,118.4 L-59.9,135.4\"/><path class=\"dim\" d=\"M-143.4,82.8 L-56.1,133.2\"/><path class=\"dimt\" d=\"M-146.4,85.8 L-140.4,79.8\"/><path class=\"dimt\" d=\"M-59.1,136.2 L-53.1,130.2\"/><text class=\"q\" x=\"-109.8\" y=\"124.0\" text-anchor=\"end\">due mortase − 1,5 mm</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-121 -85 380 380\" role=\"img\" aria-label=\"Il giunto chiuso e stretto dal morsetto, con un filo di colla che esce\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"met\" d=\"M-74.8,19.8 L-88.9,27.9 L152.8,167.4 L166.8,159.3Z\"/><path class=\"met3\" d=\"M-88.9,36.9 L152.8,176.4 L152.8,167.4 L-88.9,27.9Z\"/><path class=\"met2\" d=\"M152.8,176.4 L166.8,168.3 L166.8,159.3 L152.8,167.4Z\"/><path class=\"met\" d=\"M-62.4,-3.6 L-76.4,4.5 L-65.5,10.8 L-51.4,2.7Z\"/><path class=\"met3\" d=\"M-76.4,35.1 L-65.5,41.4 L-65.5,10.8 L-76.4,4.5Z\"/><path class=\"met2\" d=\"M-65.5,41.4 L-51.4,33.3 L-51.4,2.7 L-65.5,10.8Z\"/><path class=\"ft\" d=\"M-39.0,0.9 L116.9,90.9 L77.9,113.4 L-77.9,23.4Z\"/><path class=\"fe\" d=\"M116.9,112.5 L77.9,135.0 L77.9,113.4 L116.9,90.9Z\"/><path class=\"fl\" d=\"M77.9,135.0 L-77.9,45.0 L-77.9,23.4 L77.9,113.4Z\"/><path class=\"ft\" d=\"M187.1,50.4 L226.0,72.9 L46.8,176.4 L7.8,153.9Z\"/><path class=\"fr\" d=\"M226.0,94.5 L46.8,198.0 L46.8,176.4 L226.0,72.9Z\"/><path class=\"fe\" d=\"M46.8,198.0 L7.8,175.5 L7.8,153.9 L46.8,176.4Z\"/><path class=\"met\" d=\"M143.4,115.2 L129.4,123.3 L140.3,129.6 L154.3,121.5Z\"/><path class=\"met3\" d=\"M129.4,153.9 L140.3,160.2 L140.3,129.6 L129.4,123.3Z\"/><path class=\"met2\" d=\"M140.3,160.2 L154.3,152.1 L154.3,121.5 L140.3,129.6Z\"/><path class=\"collab\" d=\"M113.8,91.4 L108.4,93.3 L103.8,96.7 L99.5,100.7 L94.6,103.5 L89.1,105.2 L83.9,107.5 L79.5,111.2\"/><path class=\"colla\" d=\"M113.8,91.4 L108.4,93.3 L103.8,96.7 L99.5,100.7 L94.6,103.5 L89.1,105.2 L83.9,107.5 L79.5,111.2\"/><text class=\"qs\" x=\"56.8\" y=\"210.0\" text-anchor=\"start\">colla e stringi</text></svg>"
  ],
  "scanalatura": [
   "<svg class=\"iso passo-dis\" viewBox=\"-222 -147 444 444\" role=\"img\" aria-label=\"Il ripiano appoggiato in piedi sulla tavola dà la larghezza; la posizione si misura dal bordo di sotto\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-18.0 L207.8,102.0 L103.9,162.0 L-103.9,42.0Z\"/><path class=\"fe\" d=\"M207.8,120.0 L103.9,180.0 L103.9,162.0 L207.8,102.0Z\"/><path class=\"fl\" d=\"M103.9,180.0 L-103.9,60.0 L-103.9,42.0 L103.9,162.0Z\"/><path class=\"mk\" d=\"M86.6,32.0 L-17.3,92.0\"/><path class=\"mk\" d=\"M102.2,41.0 L-1.7,101.0\"/><path class=\"ft\" d=\"M73.6,-30.5 L89.2,-21.5 L11.3,23.5 L-4.3,14.5Z\"/><path class=\"fr\" d=\"M89.2,48.5 L11.3,93.5 L11.3,23.5 L89.2,-21.5Z\"/><path class=\"fe\" d=\"M11.3,93.5 L-4.3,84.5 L-4.3,14.5 L11.3,23.5Z\"/><path class=\"dim\" d=\"M-108.0,44.3 L-129.1,56.6\"/><path class=\"dim\" d=\"M-21.4,94.3 L-42.5,106.6\"/><path class=\"dim\" d=\"M-126.4,55.0 L-39.8,105.0\"/><path class=\"dimt\" d=\"M-129.4,58.0 L-123.4,52.0\"/><path class=\"dimt\" d=\"M-42.8,108.0 L-36.8,102.0\"/><text class=\"q\" x=\"-91.1\" y=\"98.0\" text-anchor=\"end\">dal bordo di sotto</text><text class=\"qs\" x=\"21.3\" y=\"23.5\" text-anchor=\"start\">largo come il ripiano</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-112 -106 405 405\" role=\"img\" aria-label=\"Un listello dritto fissato coi morsetti sulla linea; la sega lavora dalla parte gialla\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"met\" d=\"M-28.6,90.5 L-18.2,96.5 L-66.7,124.5 L-77.1,118.5Z\"/><path class=\"met2\" d=\"M-18.2,108.5 L-66.7,136.5 L-66.7,124.5 L-18.2,96.5Z\"/><path class=\"met3\" d=\"M-66.7,136.5 L-77.1,130.5 L-77.1,118.5 L-66.7,124.5Z\"/><path class=\"met\" d=\"M-65.0,112.5 L-56.3,117.5 L-63.2,121.5 L-71.9,116.5Z\"/><path class=\"met2\" d=\"M-56.3,129.5 L-63.2,133.5 L-63.2,121.5 L-56.3,117.5Z\"/><path class=\"met3\" d=\"M-63.2,133.5 L-71.9,128.5 L-71.9,116.5 L-63.2,121.5Z\"/><path class=\"ft\" d=\"M0.0,-18.0 L86.6,32.0 L-17.3,92.0 L-103.9,42.0Z\"/><path class=\"fe\" d=\"M86.6,50.0 L-17.3,110.0 L-17.3,92.0 L86.6,32.0Z\"/><path class=\"fl\" d=\"M-17.3,110.0 L-103.9,60.0 L-103.9,42.0 L-17.3,92.0Z\"/><path class=\"ft\" d=\"M86.6,38.0 L102.2,47.0 L-1.7,107.0 L-17.3,98.0Z\"/><path class=\"fe\" d=\"M102.2,59.0 L-1.7,119.0 L-1.7,107.0 L102.2,47.0Z\"/><path class=\"fl\" d=\"M-1.7,119.0 L-17.3,110.0 L-17.3,98.0 L-1.7,107.0Z\"/><path class=\"sc1\" d=\"M86.6,32.0 L102.2,41.0 L-1.7,101.0 L-17.3,92.0Z\"/><path class=\"fe\" d=\"M102.2,47.0 L-1.7,107.0 L-1.7,101.0 L102.2,41.0Z\"/><path class=\"sc3\" d=\"M-1.7,107.0 L-17.3,98.0 L-17.3,92.0 L-1.7,101.0Z\"/><path class=\"ft\" d=\"M102.2,41.0 L207.8,102.0 L103.9,162.0 L-1.7,101.0Z\"/><path class=\"fe\" d=\"M207.8,120.0 L103.9,180.0 L103.9,162.0 L207.8,102.0Z\"/><path class=\"fl\" d=\"M103.9,180.0 L-1.7,119.0 L-1.7,101.0 L103.9,162.0Z\"/><path class=\"fo\" d=\"M60.6,-11.0 L95.3,9.0 L-26.0,79.0 L-60.6,59.0Z\"/><path class=\"fo2\" d=\"M95.3,27.0 L-26.0,97.0 L-26.0,79.0 L95.3,9.0Z\"/><path class=\"fe\" d=\"M-26.0,97.0 L-60.6,77.0 L-60.6,59.0 L-26.0,79.0Z\"/><path class=\"met\" d=\"M-28.6,32.5 L-18.2,38.5 L-66.7,66.5 L-77.1,60.5Z\"/><path class=\"met2\" d=\"M-18.2,48.5 L-66.7,76.5 L-66.7,66.5 L-18.2,38.5Z\"/><path class=\"met3\" d=\"M-66.7,76.5 L-77.1,70.5 L-77.1,60.5 L-66.7,66.5Z\"/><path class=\"met2\" d=\"M-34.8,49.8 L-34.7,49.5 L-34.5,49.1 L-34.2,48.8 L-33.8,48.5 L-33.3,48.3 L-32.7,48.1 L-32.1,48.0 L-31.5,47.9 L-30.9,47.9 L-30.2,48.0 L-29.6,48.1 L-29.1,48.3 L-28.6,48.5 L-28.2,48.8 L-27.9,49.1 L-27.6,49.5 L-27.5,49.8 L-27.5,59.2 L-27.6,59.5 L-27.9,59.9 L-28.2,60.2 L-28.6,60.5 L-29.1,60.7 L-29.6,60.9 L-30.2,61.0 L-30.9,61.1 L-31.5,61.1 L-32.1,61.0 L-32.7,60.9 L-33.3,60.7 L-33.8,60.5 L-34.2,60.2 L-34.5,59.9 L-34.7,59.5 L-34.8,59.2Z\"/><path class=\"met\" d=\"M-42.2,58.5 L-41.8,57.4 L-41.2,56.3 L-40.2,55.4 L-39.0,54.5 L-37.5,53.8 L-35.8,53.2 L-34.0,52.9 L-32.1,52.7 L-30.2,52.7 L-28.3,52.9 L-26.5,53.2 L-24.9,53.8 L-23.4,54.5 L-22.1,55.4 L-21.2,56.3 L-20.5,57.4 L-20.2,58.5 L-20.2,62.5 L-20.5,63.6 L-21.2,64.7 L-22.1,65.7 L-23.4,66.5 L-24.9,67.2 L-26.5,67.8 L-28.3,68.2 L-30.2,68.3 L-32.1,68.3 L-34.0,68.2 L-35.8,67.8 L-37.5,67.2 L-39.0,66.5 L-40.2,65.7 L-41.2,64.7 L-41.8,63.6 L-42.2,62.5Z\"/><path class=\"met\" d=\"M-39.0,63.5 L-40.2,62.7 L-41.2,61.7 L-41.8,60.6 L-42.2,59.6 L-42.2,58.4 L-41.8,57.4 L-41.2,56.3 L-40.2,55.3 L-39.0,54.5 L-37.5,53.8 L-35.8,53.2 L-34.0,52.9 L-32.1,52.7 L-30.2,52.7 L-28.3,52.9 L-26.5,53.2 L-24.9,53.8 L-23.4,54.5 L-22.1,55.3 L-21.2,56.3 L-20.5,57.4 L-20.2,58.4 L-20.2,59.6 L-20.5,60.6 L-21.2,61.7 L-22.1,62.7 L-23.4,63.5 L-24.9,64.2 L-26.5,64.8 L-28.3,65.1 L-30.2,65.3 L-32.1,65.3 L-34.0,65.1 L-35.8,64.8 L-37.5,64.2Z\"/><path class=\"met\" d=\"M-65.0,46.5 L-56.3,51.5 L-63.2,55.5 L-71.9,50.5Z\"/><path class=\"met2\" d=\"M-56.3,129.5 L-63.2,133.5 L-63.2,55.5 L-56.3,51.5Z\"/><path class=\"met3\" d=\"M-63.2,133.5 L-71.9,128.5 L-71.9,50.5 L-63.2,55.5Z\"/><path class=\"man\" d=\"M-37.3,11.7 L-37.1,11.1 L-36.7,10.5 L-36.2,10.0 L-35.5,9.5 L-34.7,9.1 L-33.8,8.8 L-32.8,8.6 L-31.7,8.5 L-30.6,8.5 L-29.6,8.6 L-28.6,8.8 L-27.7,9.1 L-26.9,9.5 L-26.2,10.0 L-25.6,10.5 L-25.3,11.1 L-25.1,11.7 L-25.1,40.3 L-25.3,40.9 L-25.6,41.5 L-26.2,42.0 L-26.9,42.5 L-27.7,42.9 L-28.6,43.2 L-29.6,43.4 L-30.6,43.5 L-31.7,43.5 L-32.8,43.4 L-33.8,43.2 L-34.7,42.9 L-35.5,42.5 L-36.2,42.0 L-36.7,41.5 L-37.1,40.9 L-37.3,40.3Z\"/><path class=\"mant\" d=\"M-35.5,14.5 L-36.2,14.0 L-36.7,13.5 L-37.1,12.9 L-37.3,12.3 L-37.3,11.7 L-37.1,11.1 L-36.7,10.5 L-36.2,10.0 L-35.5,9.5 L-34.7,9.1 L-33.8,8.8 L-32.8,8.6 L-31.7,8.5 L-30.6,8.5 L-29.6,8.6 L-28.6,8.8 L-27.7,9.1 L-26.8,9.5 L-26.2,10.0 L-25.6,10.5 L-25.3,11.1 L-25.1,11.7 L-25.1,12.3 L-25.3,12.9 L-25.6,13.5 L-26.2,14.0 L-26.8,14.5 L-27.7,14.9 L-28.6,15.2 L-29.6,15.4 L-30.6,15.5 L-31.7,15.5 L-32.8,15.4 L-33.8,15.2 L-34.7,14.9Z\"/><path class=\"mk\" d=\"M102.2,41.0 L-1.7,101.0\"/><text class=\"qs\" x=\"63.9\" y=\"206.0\" text-anchor=\"start\">la sega ci scorre contro</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-279 -178 494 494\" role=\"img\" aria-label=\"La sega scorre contro il listello e taglia le due pareti fino alla linea di fondo\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-18.0 L86.6,32.0 L-17.3,92.0 L-103.9,42.0Z\"/><path class=\"fe\" d=\"M86.6,50.0 L-17.3,110.0 L-17.3,92.0 L86.6,32.0Z\"/><path class=\"fl\" d=\"M-17.3,110.0 L-103.9,60.0 L-103.9,42.0 L-17.3,92.0Z\"/><path class=\"ft\" d=\"M86.6,38.0 L102.2,47.0 L-1.7,107.0 L-17.3,98.0Z\"/><path class=\"fe\" d=\"M102.2,59.0 L-1.7,119.0 L-1.7,107.0 L102.2,47.0Z\"/><path class=\"fl\" d=\"M-1.7,119.0 L-17.3,110.0 L-17.3,98.0 L-1.7,107.0Z\"/><path class=\"sc1\" d=\"M86.6,32.0 L102.2,41.0 L-1.7,101.0 L-17.3,92.0Z\"/><path class=\"fe\" d=\"M102.2,47.0 L-1.7,107.0 L-1.7,101.0 L102.2,41.0Z\"/><path class=\"sc3\" d=\"M-1.7,107.0 L-17.3,98.0 L-17.3,92.0 L-1.7,101.0Z\"/><path class=\"ft\" d=\"M102.2,41.0 L207.8,102.0 L103.9,162.0 L-1.7,101.0Z\"/><path class=\"fe\" d=\"M207.8,120.0 L103.9,180.0 L103.9,162.0 L207.8,102.0Z\"/><path class=\"fl\" d=\"M103.9,180.0 L-1.7,119.0 L-1.7,101.0 L103.9,162.0Z\"/><path class=\"fo\" d=\"M60.6,-11.0 L95.3,9.0 L-26.0,79.0 L-60.6,59.0Z\"/><path class=\"fo2\" d=\"M95.3,27.0 L-26.0,97.0 L-26.0,79.0 L95.3,9.0Z\"/><path class=\"fe\" d=\"M-26.0,97.0 L-60.6,77.0 L-60.6,59.0 L-26.0,79.0Z\"/><path class=\"taglio\" d=\"M77.9,37.0 L-17.3,92.0\"/><path class=\"taglio\" d=\"M93.5,46.0 L-1.7,101.0\"/><path class=\"mk\" d=\"M-17.3,98.0 L-1.7,107.0\"/><path class=\"ac\" d=\"M73.6,43.5 L-119.7,99.4 L-112.5,62.3 L84.5,-13.2Z\"/><path class=\"dimt3\" d=\"M66.9,45.4 L67.5,42.2\"/><path class=\"dimt3\" d=\"M59.3,47.6 L60.0,44.4\"/><path class=\"dimt3\" d=\"M51.8,49.8 L52.4,46.6\"/><path class=\"dimt3\" d=\"M44.2,52.0 L44.8,48.7\"/><path class=\"dimt3\" d=\"M36.6,54.2 L37.3,50.9\"/><path class=\"dimt3\" d=\"M29.1,56.4 L29.7,53.1\"/><path class=\"dimt3\" d=\"M21.5,58.6 L22.1,55.3\"/><path class=\"dimt3\" d=\"M14.0,60.8 L14.6,57.5\"/><path class=\"dimt3\" d=\"M6.4,63.0 L7.0,59.7\"/><path class=\"dimt3\" d=\"M-1.2,65.1 L-0.5,61.9\"/><path class=\"dimt3\" d=\"M-8.7,67.3 L-8.1,64.1\"/><path class=\"dimt3\" d=\"M-16.3,69.5 L-15.7,66.3\"/><path class=\"dimt3\" d=\"M-23.9,71.7 L-23.2,68.4\"/><path class=\"dimt3\" d=\"M-31.4,73.9 L-30.8,70.6\"/><path class=\"dimt3\" d=\"M-39.0,76.1 L-38.4,72.8\"/><path class=\"dimt3\" d=\"M-46.6,78.3 L-45.9,75.0\"/><path class=\"dimt3\" d=\"M-54.1,80.5 L-53.5,77.2\"/><path class=\"dimt3\" d=\"M-61.7,82.7 L-61.0,79.4\"/><path class=\"dimt3\" d=\"M-69.2,84.8 L-68.6,81.6\"/><path class=\"dimt3\" d=\"M-76.8,87.0 L-76.2,83.8\"/><path class=\"dimt3\" d=\"M-84.4,89.2 L-83.7,86.0\"/><path class=\"dimt3\" d=\"M-91.9,91.4 L-91.3,88.1\"/><path class=\"dimt3\" d=\"M-99.5,93.6 L-98.9,90.3\"/><path class=\"dimt3\" d=\"M-107.1,95.8 L-106.4,92.5\"/><path class=\"dimt3\" d=\"M-114.6,98.0 L-114.0,94.7\"/><path class=\"met2\" d=\"M-144.4,82.9 L-144.1,80.7 L-143.6,78.7 L-142.8,77.0 L-141.7,75.5 L-140.4,74.3 L-138.9,73.5 L-120.5,68.2 L-118.9,67.7 L-117.2,67.7 L-115.5,68.1 L-113.8,68.9 L-112.2,70.0 L-110.7,71.5 L-109.3,73.2 L-108.2,75.2 L-107.3,77.4 L-106.7,79.7 L-106.4,82.0 L-106.3,84.2 L-106.6,86.4 L-107.1,88.4 L-107.9,90.2 L-109.0,91.7 L-110.3,92.8 L-111.7,93.6 L-130.2,99.0 L-131.8,99.4 L-133.5,99.4 L-135.2,99.0 L-136.9,98.2 L-138.5,97.1 L-140.0,95.6 L-141.3,93.9 L-142.5,91.9 L-143.4,89.7 L-144.0,87.5 L-144.3,85.2Z\"/><path class=\"man\" d=\"M-270.5,118.3 L-270.2,115.7 L-269.6,113.4 L-268.6,111.3 L-267.3,109.5 L-265.8,108.1 L-264.1,107.2 L-139.7,71.2 L-137.8,70.7 L-135.9,70.7 L-133.8,71.1 L-131.9,72.1 L-129.9,73.4 L-128.2,75.1 L-126.6,77.2 L-125.3,79.5 L-124.2,82.1 L-123.5,84.8 L-123.1,87.5 L-123.0,90.2 L-123.3,92.7 L-124.0,95.1 L-124.9,97.2 L-126.2,99.0 L-127.7,100.3 L-129.4,101.3 L-253.8,137.3 L-255.7,137.8 L-257.7,137.8 L-259.7,137.3 L-261.7,136.4 L-263.6,135.1 L-265.4,133.3 L-266.9,131.3 L-268.3,128.9 L-269.3,126.4 L-270.1,123.7 L-270.5,121.0Z\"/><path class=\"mant\" d=\"M-247.7,128.7 L-248.3,131.1 L-249.3,133.2 L-250.6,135.0 L-252.1,136.3 L-253.8,137.3 L-255.7,137.8 L-257.7,137.8 L-259.7,137.3 L-261.7,136.4 L-263.6,135.1 L-265.4,133.3 L-266.9,131.3 L-268.3,128.9 L-269.3,126.4 L-270.1,123.7 L-270.5,121.0 L-270.5,118.3 L-270.2,115.7 L-269.6,113.4 L-268.6,111.3 L-267.3,109.5 L-265.8,108.1 L-264.1,107.2 L-262.2,106.7 L-260.2,106.7 L-258.2,107.1 L-256.2,108.1 L-254.3,109.4 L-252.5,111.1 L-251.0,113.2 L-249.6,115.5 L-248.6,118.1 L-247.8,120.8 L-247.4,123.5 L-247.4,126.2Z\"/><path class=\"frc\" d=\"M66.2,-42.0 L-12.4,-19.2\"/><path class=\"frh\" d=\"M-17.8,-17.6 L-12.6,-22.3 L-10.9,-16.5Z\"/><text class=\"qs\" x=\"10.3\" y=\"121.0\" text-anchor=\"start\">fino al fondo</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-217 -130 516 516\" role=\"img\" aria-label=\"Lo scalpello entra tra i due tagli e toglie lo scarto poco alla volta, dai due lati\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-25.2 L121.2,44.8 L-24.2,128.8 L-145.5,58.8Z\"/><path class=\"fe\" d=\"M121.2,70.0 L-24.2,154.0 L-24.2,128.8 L121.2,44.8Z\"/><path class=\"fl\" d=\"M-24.2,154.0 L-145.5,84.0 L-145.5,58.8 L-24.2,128.8Z\"/><path class=\"ft\" d=\"M121.2,53.2 L143.1,65.8 L-2.4,149.8 L-24.2,137.2Z\"/><path class=\"fe\" d=\"M143.1,82.6 L-2.4,166.6 L-2.4,149.8 L143.1,65.8Z\"/><path class=\"fl\" d=\"M-2.4,166.6 L-24.2,154.0 L-24.2,137.2 L-2.4,149.8Z\"/><path class=\"sc1\" d=\"M90.9,62.3 L112.8,74.9 L27.9,123.9 L6.1,111.3Z\"/><path class=\"fe\" d=\"M112.8,83.3 L27.9,132.3 L27.9,123.9 L112.8,74.9Z\"/><path class=\"sc3\" d=\"M27.9,132.3 L6.1,119.7 L6.1,111.3 L27.9,123.9Z\"/><path class=\"ft\" d=\"M143.1,57.4 L291.0,142.8 L145.5,226.8 L-2.4,141.4Z\"/><path class=\"fe\" d=\"M291.0,168.0 L145.5,252.0 L145.5,226.8 L291.0,142.8Z\"/><path class=\"fl\" d=\"M145.5,252.0 L-2.4,166.6 L-2.4,141.4 L145.5,226.8Z\"/><path class=\"ac2\" d=\"M-78.2,130.8 L-58.8,142.0 L-60.2,147.6 L-79.6,136.4Z\"/><path class=\"ac\" d=\"M1.9,116.9 L21.3,128.1 L-58.8,142.0 L-78.2,130.8Z\"/><path class=\"ac\" d=\"M21.3,128.1 L19.9,133.7 L-60.2,147.6 L-58.8,142.0Z\"/><path class=\"met2\" d=\"M-93.5,141.1 L-93.4,139.2 L-93.1,137.4 L-92.5,135.7 L-91.7,134.2 L-90.7,133.0 L-89.6,132.0 L-88.3,131.3 L-86.9,130.9 L-70.9,128.2 L-69.4,128.1 L-68.0,128.4 L-66.6,129.1 L-65.3,130.0 L-64.0,131.2 L-63.0,132.7 L-62.1,134.4 L-61.5,136.2 L-61.1,138.1 L-60.9,140.0 L-61.0,141.9 L-61.3,143.7 L-61.9,145.4 L-62.7,146.9 L-63.7,148.2 L-64.8,149.2 L-66.1,149.8 L-67.5,150.2 L-83.5,153.0 L-85.0,153.0 L-86.4,152.7 L-87.8,152.0 L-89.2,151.1 L-90.4,149.9 L-91.4,148.4 L-92.3,146.8 L-92.9,144.9 L-93.3,143.1Z\"/><path class=\"man\" d=\"M-209.2,159.3 L-209.1,155.7 L-208.5,152.4 L-207.4,149.3 L-206.0,146.5 L-204.1,144.2 L-202.0,142.4 L-199.6,141.1 L-197.0,140.4 L-88.3,121.6 L-85.7,121.6 L-83.0,122.1 L-80.4,123.3 L-78.0,125.1 L-75.7,127.3 L-73.8,130.0 L-72.2,133.1 L-71.0,136.4 L-70.2,139.9 L-69.9,143.5 L-70.0,147.0 L-70.7,150.3 L-71.7,153.5 L-73.2,156.2 L-75.0,158.5 L-77.2,160.4 L-79.5,161.6 L-82.1,162.3 L-190.8,181.1 L-193.5,181.2 L-196.1,180.6 L-198.7,179.4 L-201.2,177.7 L-203.4,175.4 L-205.4,172.7 L-207.0,169.7 L-208.2,166.3 L-208.9,162.8Z\"/><path class=\"mant\" d=\"M-179.4,169.2 L-180.4,172.3 L-181.9,175.0 L-183.7,177.4 L-185.9,179.2 L-188.3,180.5 L-190.8,181.1 L-193.5,181.2 L-196.1,180.6 L-198.7,179.4 L-201.2,177.7 L-203.4,175.4 L-205.4,172.7 L-207.0,169.7 L-208.2,166.3 L-208.9,162.8 L-209.2,159.3 L-209.1,155.7 L-208.5,152.4 L-207.4,149.3 L-206.0,146.5 L-204.1,144.2 L-202.0,142.4 L-199.6,141.1 L-197.0,140.4 L-194.4,140.4 L-191.7,141.0 L-189.1,142.1 L-186.7,143.9 L-184.4,146.1 L-182.5,148.8 L-180.9,151.9 L-179.7,155.2 L-178.9,158.7 L-178.6,162.3 L-178.8,165.8Z\"/><text class=\"qs\" x=\"115.5\" y=\"278.0\" text-anchor=\"start\">dai due lati</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-143 -190 479 479\" role=\"img\" aria-label=\"Lo scalpello infilato in un blocchetto sporge da sotto quanto la profondità e spiana il fondo\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-23.4 L112.6,41.6 L-22.5,119.6 L-135.1,54.6Z\"/><path class=\"fe\" d=\"M112.6,65.0 L-22.5,143.0 L-22.5,119.6 L112.6,41.6Z\"/><path class=\"fl\" d=\"M-22.5,143.0 L-135.1,78.0 L-135.1,54.6 L-22.5,119.6Z\"/><path class=\"ft\" d=\"M112.6,49.4 L132.8,61.1 L-2.3,139.1 L-22.5,127.4Z\"/><path class=\"fe\" d=\"M132.8,76.7 L-2.3,154.7 L-2.3,139.1 L132.8,61.1Z\"/><path class=\"fl\" d=\"M-2.3,154.7 L-22.5,143.0 L-22.5,127.4 L-2.3,139.1Z\"/><path class=\"ft\" d=\"M132.8,53.3 L270.2,132.6 L135.1,210.6 L-2.3,131.3Z\"/><path class=\"fe\" d=\"M270.2,156.0 L135.1,234.0 L135.1,210.6 L270.2,132.6Z\"/><path class=\"fl\" d=\"M135.1,234.0 L-2.3,154.7 L-2.3,131.3 L135.1,210.6Z\"/><path class=\"fo\" d=\"M45.0,15.6 L112.6,54.6 L67.5,80.6 L0.0,41.6Z\"/><path class=\"fe\" d=\"M112.6,93.6 L67.5,119.6 L67.5,80.6 L112.6,54.6Z\"/><path class=\"fo2\" d=\"M67.5,119.6 L0.0,80.6 L0.0,41.6 L67.5,80.6Z\"/><path class=\"ac\" d=\"M23.4,11.2 L41.4,21.6 L37.4,23.9 L19.4,13.5Z\"/><path class=\"ac\" d=\"M41.4,112.6 L37.4,114.9 L37.4,23.9 L41.4,21.6Z\"/><path class=\"ac2\" d=\"M37.4,114.9 L19.4,104.5 L19.4,13.5 L37.4,23.9Z\"/><path class=\"met2\" d=\"M20.1,-1.2 L20.4,-2.2 L21.0,-3.2 L21.9,-4.1 L23.1,-4.9 L24.5,-5.5 L26.0,-6.1 L27.7,-6.4 L29.5,-6.6 L31.3,-6.6 L33.1,-6.4 L34.8,-6.1 L36.3,-5.5 L37.7,-4.9 L38.9,-4.1 L39.8,-3.2 L40.4,-2.2 L40.7,-1.2 L40.7,18.1 L40.4,19.1 L39.8,20.1 L38.9,21.0 L37.7,21.8 L36.3,22.4 L34.8,23.0 L33.1,23.3 L31.3,23.5 L29.5,23.5 L27.7,23.3 L26.0,23.0 L24.5,22.4 L23.1,21.8 L21.9,21.0 L21.0,20.1 L20.4,19.1 L20.1,18.1Z\"/><path class=\"man\" d=\"M11.4,-125.1 L11.9,-127.0 L13.1,-128.8 L14.8,-130.5 L16.9,-131.9 L19.4,-133.2 L22.3,-134.2 L25.4,-134.8 L28.7,-135.1 L32.1,-135.1 L35.3,-134.8 L38.5,-134.2 L41.4,-133.2 L43.9,-131.9 L46.0,-130.5 L47.7,-128.8 L48.9,-127.0 L49.4,-125.1 L49.4,0.3 L48.9,2.2 L47.7,4.0 L46.0,5.7 L43.9,7.2 L41.4,8.4 L38.5,9.3 L35.3,10.0 L32.1,10.3 L28.7,10.3 L25.4,10.0 L22.3,9.3 L19.4,8.4 L16.9,7.2 L14.8,5.7 L13.1,4.0 L11.9,2.2 L11.4,0.3Z\"/><path class=\"mant\" d=\"M16.9,-116.3 L14.7,-117.8 L13.1,-119.5 L11.9,-121.3 L11.4,-123.2 L11.4,-125.1 L11.9,-127.0 L13.1,-128.8 L14.7,-130.5 L16.9,-131.9 L19.4,-133.2 L22.3,-134.1 L25.5,-134.8 L28.7,-135.1 L32.1,-135.1 L35.3,-134.8 L38.5,-134.1 L41.4,-133.2 L43.9,-131.9 L46.0,-130.5 L47.7,-128.8 L48.9,-127.0 L49.4,-125.1 L49.4,-123.2 L48.9,-121.3 L47.7,-119.5 L46.0,-117.8 L43.9,-116.3 L41.4,-115.1 L38.5,-114.2 L35.3,-113.5 L32.1,-113.2 L28.7,-113.2 L25.5,-113.5 L22.3,-114.2 L19.4,-115.1Z\"/><text class=\"qs\" x=\"79.5\" y=\"133.6\" text-anchor=\"start\">sporge quanto la profondità</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-112 -166 390 390\" role=\"img\" aria-label=\"Il ripiano scende nella scanalatura con un po’ di pressione, senza mazzuolo\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-18.0 L86.6,32.0 L-17.3,92.0 L-103.9,42.0Z\"/><path class=\"fe\" d=\"M86.6,50.0 L-17.3,110.0 L-17.3,92.0 L86.6,32.0Z\"/><path class=\"fl\" d=\"M-17.3,110.0 L-103.9,60.0 L-103.9,42.0 L-17.3,92.0Z\"/><path class=\"ft\" d=\"M86.6,38.0 L102.2,47.0 L-1.7,107.0 L-17.3,98.0Z\"/><path class=\"fe\" d=\"M102.2,59.0 L-1.7,119.0 L-1.7,107.0 L102.2,47.0Z\"/><path class=\"fl\" d=\"M-1.7,119.0 L-17.3,110.0 L-17.3,98.0 L-1.7,107.0Z\"/><path class=\"ft\" d=\"M102.2,41.0 L207.8,102.0 L103.9,162.0 L-1.7,101.0Z\"/><path class=\"fe\" d=\"M207.8,120.0 L103.9,180.0 L103.9,162.0 L207.8,102.0Z\"/><path class=\"fl\" d=\"M103.9,180.0 L-1.7,119.0 L-1.7,101.0 L103.9,162.0Z\"/><path class=\"ft\" d=\"M86.6,-122.0 L102.2,-113.0 L-1.7,-53.0 L-17.3,-62.0Z\"/><path class=\"fr\" d=\"M102.2,-3.0 L-1.7,57.0 L-1.7,-53.0 L102.2,-113.0Z\"/><path class=\"fe\" d=\"M-1.7,57.0 L-17.3,48.0 L-17.3,-62.0 L-1.7,-53.0Z\"/><path class=\"frc\" d=\"M84.9,-41.0 L84.9,33.4\"/><path class=\"frh\" d=\"M84.9,39.0 L81.8,32.7 L87.9,32.7Z\"/><text class=\"qs\" x=\"94.9\" y=\"-47.0\" text-anchor=\"start\">un po’ di pressione</text></svg>"
  ],
  "maschio-e-femmina": [
   "<svg class=\"iso passo-dis\" viewBox=\"-230 -122 380 380\" role=\"img\" aria-label=\"Prima il canale, poi la lingua: in giallo il legno da togliere su tutti e due i pezzi\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-20.0 L60.6,15.0 L0.0,50.0 L-60.6,15.0Z\"/><path class=\"fe\" d=\"M60.6,35.0 L0.0,70.0 L0.0,50.0 L60.6,15.0Z\"/><path class=\"fl\" d=\"M0.0,70.0 L-60.6,35.0 L-60.6,15.0 L0.0,50.0Z\"/><path class=\"ft\" d=\"M-60.6,28.0 L0.0,63.0 L-8.7,68.0 L-69.3,33.0Z\"/><path class=\"fe\" d=\"M0.0,70.0 L-8.7,75.0 L-8.7,68.0 L0.0,63.0Z\"/><path class=\"fl\" d=\"M-8.7,75.0 L-69.3,40.0 L-69.3,33.0 L-8.7,68.0Z\"/><path class=\"sc1\" d=\"M-103.9,53.0 L-43.3,88.0 L-52.0,93.0 L-112.6,58.0Z\"/><path class=\"fe\" d=\"M-43.3,95.0 L-52.0,100.0 L-52.0,93.0 L-43.3,88.0Z\"/><path class=\"sc3\" d=\"M-52.0,100.0 L-112.6,65.0 L-112.6,58.0 L-52.0,93.0Z\"/><path class=\"sc1\" d=\"M-60.6,22.0 L0.0,57.0 L-8.7,62.0 L-69.3,27.0Z\"/><path class=\"fe\" d=\"M0.0,63.0 L-8.7,68.0 L-8.7,62.0 L0.0,57.0Z\"/><path class=\"sc3\" d=\"M-8.7,68.0 L-69.3,33.0 L-69.3,27.0 L-8.7,62.0Z\"/><path class=\"ft\" d=\"M-103.9,47.0 L-43.3,82.0 L-52.0,87.0 L-112.6,52.0Z\"/><path class=\"fe\" d=\"M-43.3,88.0 L-52.0,93.0 L-52.0,87.0 L-43.3,82.0Z\"/><path class=\"fl\" d=\"M-52.0,93.0 L-112.6,58.0 L-112.6,52.0 L-52.0,87.0Z\"/><path class=\"ft\" d=\"M-60.6,15.0 L0.0,50.0 L-8.7,55.0 L-69.3,20.0Z\"/><path class=\"fe\" d=\"M0.0,57.0 L-8.7,62.0 L-8.7,55.0 L0.0,50.0Z\"/><path class=\"fl\" d=\"M-8.7,62.0 L-69.3,27.0 L-69.3,20.0 L-8.7,55.0Z\"/><path class=\"sc1\" d=\"M-103.9,40.0 L-43.3,75.0 L-52.0,80.0 L-112.6,45.0Z\"/><path class=\"fe\" d=\"M-43.3,82.0 L-52.0,87.0 L-52.0,80.0 L-43.3,75.0Z\"/><path class=\"sc3\" d=\"M-52.0,87.0 L-112.6,52.0 L-112.6,45.0 L-52.0,80.0Z\"/><path class=\"ft\" d=\"M-112.6,45.0 L-52.0,80.0 L-121.2,120.0 L-181.9,85.0Z\"/><path class=\"fe\" d=\"M-52.0,100.0 L-121.2,140.0 L-121.2,120.0 L-52.0,80.0Z\"/><path class=\"fl\" d=\"M-121.2,140.0 L-181.9,105.0 L-181.9,85.0 L-121.2,120.0Z\"/><text class=\"qs\" x=\"1.3\" y=\"87.0\" text-anchor=\"start\">1 · femmina</text><text class=\"qs\" x=\"-111.2\" y=\"152.0\" text-anchor=\"start\">2 · maschio</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-142 -149 380 380\" role=\"img\" aria-label=\"Il canale in due passate, una per faccia: si gira il pezzo e il canale viene centrato per forza\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-32.0 L69.3,8.0 L-27.7,64.0 L-97.0,24.0Z\"/><path class=\"fe\" d=\"M69.3,40.0 L-27.7,96.0 L-27.7,64.0 L69.3,8.0Z\"/><path class=\"fl\" d=\"M-27.7,96.0 L-97.0,56.0 L-97.0,24.0 L-27.7,64.0Z\"/><path class=\"ft\" d=\"M-97.0,44.8 L-27.7,84.8 L-41.6,92.8 L-110.9,52.8Z\"/><path class=\"fe\" d=\"M-27.7,96.0 L-41.6,104.0 L-41.6,92.8 L-27.7,84.8Z\"/><path class=\"fl\" d=\"M-41.6,104.0 L-110.9,64.0 L-110.9,52.8 L-41.6,92.8Z\"/><path class=\"sc1\" d=\"M-97.0,41.6 L-27.7,81.6 L-41.6,89.6 L-110.9,49.6Z\"/><path class=\"fe\" d=\"M-27.7,84.8 L-41.6,92.8 L-41.6,89.6 L-27.7,81.6Z\"/><path class=\"sc3\" d=\"M-41.6,92.8 L-110.9,52.8 L-110.9,49.6 L-41.6,89.6Z\"/><path class=\"ft\" d=\"M-97.0,24.0 L-27.7,64.0 L-41.6,72.0 L-110.9,32.0Z\"/><path class=\"fe\" d=\"M-27.7,75.2 L-41.6,83.2 L-41.6,72.0 L-27.7,64.0Z\"/><path class=\"fl\" d=\"M-41.6,83.2 L-110.9,43.2 L-110.9,32.0 L-41.6,72.0Z\"/><path class=\"frc\" d=\"M26.6,82.5 L28.7,76.3 L31.4,70.1 L34.8,64.2 L38.8,58.7 L43.2,53.8 L47.8,49.7 L52.7,46.4 L57.5,44.1 L62.1,42.9 L66.5,42.7 L70.5,43.6 L73.9,45.6 L76.7,48.5 L78.7,52.4 L79.9,57.1 L80.4,62.4 L79.9,68.2 L78.7,74.3 L76.7,80.5 L73.9,86.7 L70.5,92.6 L66.5,98.1 L62.1,103.0 L57.5,107.1 L52.7,110.4 L47.8,112.7 L43.2,113.9 L38.8,114.1\"/><path class=\"frc\" d=\"M43.2,113.9 L36.1,112.3\"/><path class=\"frh\" d=\"M31.4,111.2 L37.3,109.9 L36.1,115.0Z\"/><text class=\"q\" x=\"-27.6\" y=\"81.2\" text-anchor=\"middle\">1</text><text class=\"qs\" x=\"86.7\" y=\"82.4\" text-anchor=\"start\">giri il pezzo</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-204 -154 380 380\" role=\"img\" aria-label=\"Il canale si scava poco alla volta: da 3 a 6 mm a passata\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-32.0 L69.3,8.0 L-27.7,64.0 L-97.0,24.0Z\"/><path class=\"fe\" d=\"M69.3,40.0 L-27.7,96.0 L-27.7,64.0 L69.3,8.0Z\"/><path class=\"fl\" d=\"M-27.7,96.0 L-97.0,56.0 L-97.0,24.0 L-27.7,64.0Z\"/><path class=\"ft\" d=\"M-97.0,44.8 L-27.7,84.8 L-41.6,92.8 L-110.9,52.8Z\"/><path class=\"fe\" d=\"M-27.7,96.0 L-41.6,104.0 L-41.6,92.8 L-27.7,84.8Z\"/><path class=\"fl\" d=\"M-41.6,104.0 L-110.9,64.0 L-110.9,52.8 L-41.6,92.8Z\"/><path class=\"sc1\" d=\"M-97.0,35.2 L-27.7,75.2 L-34.6,79.2 L-103.9,39.2Z\"/><path class=\"fe\" d=\"M-27.7,84.8 L-34.6,88.8 L-34.6,79.2 L-27.7,75.2Z\"/><path class=\"sc3\" d=\"M-34.6,88.8 L-103.9,48.8 L-103.9,39.2 L-34.6,79.2Z\"/><path class=\"ft\" d=\"M-97.0,24.0 L-27.7,64.0 L-41.6,72.0 L-110.9,32.0Z\"/><path class=\"fe\" d=\"M-27.7,75.2 L-41.6,83.2 L-41.6,72.0 L-27.7,64.0Z\"/><path class=\"fl\" d=\"M-41.6,83.2 L-110.9,43.2 L-110.9,32.0 L-41.6,72.0Z\"/><path class=\"dim\" d=\"M-34.6,61.7 L-34.6,28.6\"/><path class=\"dim\" d=\"M-41.6,65.7 L-41.6,32.6\"/><path class=\"dim\" d=\"M-34.6,32.8 L-41.6,36.8\"/><path class=\"dimt\" d=\"M-37.6,35.8 L-31.6,29.8\"/><path class=\"dimt\" d=\"M-44.6,39.8 L-38.6,33.8\"/><text class=\"q\" x=\"-26.1\" y=\"30.8\" text-anchor=\"start\">3–6 mm a passata</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-152 -145 380 380\" role=\"img\" aria-label=\"La lingua: sopra è già fatta, sotto resta la parte gialla da togliere girando il pezzo\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-32.0 L69.3,8.0 L-41.6,72.0 L-110.9,32.0Z\"/><path class=\"fe\" d=\"M69.3,40.0 L-41.6,104.0 L-41.6,72.0 L69.3,8.0Z\"/><path class=\"fl\" d=\"M-41.6,104.0 L-110.9,64.0 L-110.9,32.0 L-41.6,72.0Z\"/><path class=\"sc1\" d=\"M-110.9,52.8 L-41.6,92.8 L-55.4,100.8 L-124.7,60.8Z\"/><path class=\"fe\" d=\"M-41.6,104.0 L-55.4,112.0 L-55.4,100.8 L-41.6,92.8Z\"/><path class=\"sc3\" d=\"M-55.4,112.0 L-124.7,72.0 L-124.7,60.8 L-55.4,100.8Z\"/><path class=\"ft\" d=\"M-110.9,43.2 L-41.6,83.2 L-55.4,91.2 L-124.7,51.2Z\"/><path class=\"fe\" d=\"M-41.6,92.8 L-55.4,100.8 L-55.4,91.2 L-41.6,83.2Z\"/><path class=\"fl\" d=\"M-55.4,100.8 L-124.7,60.8 L-124.7,51.2 L-55.4,91.2Z\"/><path class=\"frc\" d=\"M12.8,90.5 L14.8,84.3 L17.6,78.1 L21.0,72.2 L24.9,66.7 L29.3,61.8 L34.0,57.7 L38.8,54.4 L43.6,52.1 L48.3,50.9 L52.7,50.7 L56.6,51.6 L60.0,53.6 L62.8,56.5 L64.8,60.4 L66.1,65.1 L66.5,70.4 L66.1,76.2 L64.8,82.3 L62.8,88.5 L60.0,94.7 L56.6,100.6 L52.7,106.1 L48.3,111.0 L43.6,115.1 L38.8,118.4 L34.0,120.7 L29.3,121.9 L24.9,122.1\"/><path class=\"frc\" d=\"M29.3,121.9 L22.2,120.3\"/><path class=\"frh\" d=\"M17.6,119.2 L23.4,117.9 L22.2,123.0Z\"/><text class=\"qs\" x=\"72.8\" y=\"90.4\" text-anchor=\"start\">una per faccia</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-277 -116 380 380\" role=\"img\" aria-label=\"La prova su due avanzi, prima dei pezzi buoni\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-32.0 L55.4,0.0 L-41.6,56.0 L-97.0,24.0Z\"/><path class=\"fe\" d=\"M55.4,32.0 L-41.6,88.0 L-41.6,56.0 L55.4,0.0Z\"/><path class=\"fl\" d=\"M-41.6,88.0 L-97.0,56.0 L-97.0,24.0 L-41.6,56.0Z\"/><path class=\"ft\" d=\"M-97.0,44.8 L-41.6,76.8 L-55.4,84.8 L-110.9,52.8Z\"/><path class=\"fe\" d=\"M-41.6,88.0 L-55.4,96.0 L-55.4,84.8 L-41.6,76.8Z\"/><path class=\"fl\" d=\"M-55.4,96.0 L-110.9,64.0 L-110.9,52.8 L-55.4,84.8Z\"/><path class=\"ft\" d=\"M-103.9,39.2 L-48.5,71.2 L-62.4,79.2 L-117.8,47.2Z\"/><path class=\"fe\" d=\"M-48.5,80.8 L-62.4,88.8 L-62.4,79.2 L-48.5,71.2Z\"/><path class=\"fl\" d=\"M-62.4,88.8 L-117.8,56.8 L-117.8,47.2 L-62.4,79.2Z\"/><path class=\"ft\" d=\"M-97.0,24.0 L-41.6,56.0 L-55.4,64.0 L-110.9,32.0Z\"/><path class=\"fe\" d=\"M-41.6,67.2 L-55.4,75.2 L-55.4,64.0 L-41.6,56.0Z\"/><path class=\"fl\" d=\"M-55.4,75.2 L-110.9,43.2 L-110.9,32.0 L-55.4,64.0Z\"/><path class=\"ft\" d=\"M-117.8,36.0 L-62.4,68.0 L-173.2,132.0 L-228.6,100.0Z\"/><path class=\"fe\" d=\"M-62.4,100.0 L-173.2,164.0 L-173.2,132.0 L-62.4,68.0Z\"/><path class=\"fl\" d=\"M-173.2,164.0 L-228.6,132.0 L-228.6,100.0 L-173.2,132.0Z\"/><text class=\"qs\" x=\"-163.2\" y=\"176.0\" text-anchor=\"start\">su un avanzo</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-231 -126 380 380\" role=\"img\" aria-label=\"La lingua entra nel canale con un po’ di attrito, senza forza\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-20.0 L60.6,15.0 L0.0,50.0 L-60.6,15.0Z\"/><path class=\"fe\" d=\"M60.6,35.0 L0.0,70.0 L0.0,50.0 L60.6,15.0Z\"/><path class=\"fl\" d=\"M0.0,70.0 L-60.6,35.0 L-60.6,15.0 L0.0,50.0Z\"/><path class=\"ft\" d=\"M-60.6,28.0 L0.0,63.0 L-8.7,68.0 L-69.3,33.0Z\"/><path class=\"fe\" d=\"M0.0,70.0 L-8.7,75.0 L-8.7,68.0 L0.0,63.0Z\"/><path class=\"fl\" d=\"M-8.7,75.0 L-69.3,40.0 L-69.3,33.0 L-8.7,68.0Z\"/><path class=\"ft\" d=\"M-90.9,39.5 L-30.3,74.5 L-39.0,79.5 L-99.6,44.5Z\"/><path class=\"fe\" d=\"M-30.3,80.5 L-39.0,85.5 L-39.0,79.5 L-30.3,74.5Z\"/><path class=\"fl\" d=\"M-39.0,85.5 L-99.6,50.5 L-99.6,44.5 L-39.0,79.5Z\"/><path class=\"ft\" d=\"M-60.6,15.0 L0.0,50.0 L-8.7,55.0 L-69.3,20.0Z\"/><path class=\"fe\" d=\"M0.0,57.0 L-8.7,62.0 L-8.7,55.0 L0.0,50.0Z\"/><path class=\"fl\" d=\"M-8.7,62.0 L-69.3,27.0 L-69.3,20.0 L-8.7,55.0Z\"/><path class=\"ft\" d=\"M-99.6,37.5 L-39.0,72.5 L-108.3,112.5 L-168.9,77.5Z\"/><path class=\"fe\" d=\"M-39.0,92.5 L-108.3,132.5 L-108.3,112.5 L-39.0,72.5Z\"/><path class=\"fl\" d=\"M-108.3,132.5 L-168.9,97.5 L-168.9,77.5 L-108.3,112.5Z\"/><path class=\"frc\" d=\"M-177.5,107.5 L-152.1,92.8\"/><path class=\"frh\" d=\"M-147.2,90.0 L-151.2,95.8 L-154.2,90.5Z\"/><text class=\"qs\" x=\"-98.3\" y=\"144.5\" text-anchor=\"start\">con un po’ di attrito</text></svg>"
  ],
  "linguetta": [
   "<svg class=\"iso passo-dis\" viewBox=\"-207 -122 380 380\" role=\"img\" aria-label=\"I due pezzi come andranno, con un grande triangolo a matita sopra\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-20.0 L103.9,40.0 L34.6,80.0 L-69.3,20.0Z\"/><path class=\"fe\" d=\"M103.9,60.0 L34.6,100.0 L34.6,80.0 L103.9,40.0Z\"/><path class=\"fl\" d=\"M34.6,100.0 L-69.3,40.0 L-69.3,20.0 L34.6,80.0Z\"/><path class=\"ft\" d=\"M-69.3,20.0 L34.6,80.0 L-34.6,120.0 L-138.6,60.0Z\"/><path class=\"fe\" d=\"M34.6,100.0 L-34.6,140.0 L-34.6,120.0 L34.6,80.0Z\"/><path class=\"fl\" d=\"M-34.6,140.0 L-138.6,80.0 L-138.6,60.0 L-34.6,120.0Z\"/><path class=\"mk\" d=\"M4.3,-2.5 L77.9,40.0 L-76.2,86.0Z\"/><text class=\"qs\" x=\"-24.6\" y=\"152.0\" text-anchor=\"start\">il triangolo</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-215 -218 380 380\" role=\"img\" aria-label=\"Il rifilatore con la fresa a disco montata: gambo grosso, disco piccolo\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ac\" d=\"M-37.6,-10.3 L-36.4,-14.0 L-34.2,-17.6 L-30.9,-20.9 L-26.7,-23.8 L-21.6,-26.2 L-15.9,-28.1 L-9.8,-29.4 L-3.3,-30.1 L3.3,-30.1 L9.8,-29.4 L15.9,-28.1 L21.6,-26.2 L26.7,-23.8 L30.9,-20.9 L34.2,-17.6 L36.4,-14.0 L37.6,-10.3 L37.6,1.9 L36.4,5.6 L34.2,9.2 L30.9,12.5 L26.7,15.4 L21.6,17.8 L15.9,19.7 L9.8,21.0 L3.3,21.7 L-3.3,21.7 L-9.8,21.0 L-15.9,19.7 L-21.6,17.8 L-26.7,15.4 L-30.9,12.5 L-34.2,9.2 L-36.4,5.6 L-37.6,1.9Z\"/><path class=\"ac2\" d=\"M-26.7,7.0 L-30.9,4.1 L-34.2,0.8 L-36.4,-2.8 L-37.6,-6.5 L-37.6,-10.3 L-36.4,-14.0 L-34.2,-17.6 L-30.9,-20.9 L-26.7,-23.8 L-21.6,-26.2 L-15.9,-28.1 L-9.8,-29.4 L-3.3,-30.1 L3.3,-30.1 L9.8,-29.4 L15.9,-28.1 L21.6,-26.2 L26.7,-23.8 L30.9,-20.9 L34.2,-17.6 L36.4,-14.0 L37.6,-10.3 L37.6,-6.5 L36.4,-2.8 L34.2,0.8 L30.9,4.1 L26.7,7.0 L21.6,9.4 L15.9,11.3 L9.8,12.6 L3.3,13.3 L-3.3,13.3 L-9.8,12.6 L-15.9,11.3 L-21.6,9.4Z\"/><path class=\"dimt3\" d=\"M26.7,6.7 L20.6,3.2\"/><path class=\"dimt3\" d=\"M14.4,11.4 L11.2,6.9\"/><path class=\"dimt3\" d=\"M0.0,13.1 L0.0,8.1\"/><path class=\"dimt3\" d=\"M-14.4,11.4 L-11.2,6.9\"/><path class=\"dimt3\" d=\"M-26.7,6.7 L-20.6,3.2\"/><path class=\"dimt3\" d=\"M-34.9,-0.3 L-26.9,-2.2\"/><path class=\"dimt3\" d=\"M-37.7,-8.7 L-29.1,-8.7\"/><path class=\"dimt3\" d=\"M-34.9,-17.0 L-26.9,-15.1\"/><path class=\"dimt3\" d=\"M-26.7,-24.1 L-20.6,-20.6\"/><path class=\"dimt3\" d=\"M-14.4,-28.8 L-11.2,-24.2\"/><path class=\"dimt3\" d=\"M-0.0,-30.5 L-0.0,-25.5\"/><path class=\"dimt3\" d=\"M14.4,-28.8 L11.2,-24.2\"/><path class=\"dimt3\" d=\"M26.7,-24.1 L20.6,-20.6\"/><path class=\"dimt3\" d=\"M34.9,-17.0 L26.9,-15.1\"/><path class=\"dimt3\" d=\"M37.7,-8.7 L29.1,-8.7\"/><path class=\"dimt3\" d=\"M34.9,-0.3 L26.9,-2.2\"/><path class=\"ac\" d=\"M-10.2,-78.9 L-9.9,-79.9 L-9.3,-80.9 L-8.4,-81.8 L-7.3,-82.6 L-5.9,-83.3 L-4.3,-83.8 L-2.7,-84.1 L-0.9,-84.3 L0.9,-84.3 L2.7,-84.1 L4.3,-83.8 L5.9,-83.3 L7.3,-82.6 L8.4,-81.8 L9.3,-80.9 L9.9,-79.9 L10.2,-78.9 L10.2,-7.9 L9.9,-6.9 L9.3,-5.9 L8.4,-5.0 L7.3,-4.2 L5.9,-3.5 L4.3,-3.0 L2.7,-2.7 L0.9,-2.5 L-0.9,-2.5 L-2.7,-2.7 L-4.3,-3.0 L-5.9,-3.5 L-7.3,-4.2 L-8.4,-5.0 L-9.3,-5.9 L-9.9,-6.9 L-10.2,-7.9Z\"/><path class=\"ac2\" d=\"M-7.3,-74.2 L-8.4,-75.0 L-9.3,-75.9 L-9.9,-76.9 L-10.2,-77.9 L-10.2,-78.9 L-9.9,-79.9 L-9.3,-80.9 L-8.4,-81.8 L-7.3,-82.6 L-5.9,-83.3 L-4.3,-83.8 L-2.7,-84.1 L-0.9,-84.3 L0.9,-84.3 L2.7,-84.1 L4.3,-83.8 L5.9,-83.3 L7.3,-82.6 L8.4,-81.8 L9.3,-80.9 L9.9,-79.9 L10.2,-78.9 L10.2,-77.9 L9.9,-76.9 L9.3,-75.9 L8.4,-75.0 L7.3,-74.2 L5.9,-73.5 L4.3,-73.0 L2.7,-72.7 L0.9,-72.5 L-0.9,-72.5 L-2.7,-72.7 L-4.3,-73.0 L-5.9,-73.5Z\"/><text class=\"qs\" x=\"-56.7\" y=\"25.2\" text-anchor=\"end\">disco piccolo</text><text class=\"qs\" x=\"16.0\" y=\"-70.0\" text-anchor=\"start\">gambo grosso</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-188 -128 380 380\" role=\"img\" aria-label=\"La fresa a disco regolata a metà dello spessore, pronta a entrare dalla testa\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-26.0 L135.1,52.0 L45.0,104.0 L-90.1,26.0Z\"/><path class=\"fe\" d=\"M135.1,78.0 L45.0,130.0 L45.0,104.0 L135.1,52.0Z\"/><path class=\"fl\" d=\"M45.0,130.0 L-90.1,52.0 L-90.1,26.0 L45.0,104.0Z\"/><path class=\"mk\" d=\"M135.1,65.0 L45.0,117.0\"/><path class=\"ac\" d=\"M89.0,104.8 L90.0,101.4 L92.1,98.0 L95.2,95.0 L99.1,92.3 L103.8,90.0 L109.0,88.3 L114.8,87.1 L120.8,86.5 L126.9,86.5 L132.9,87.1 L138.6,88.3 L143.9,90.0 L148.6,92.3 L152.5,95.0 L155.6,98.0 L157.7,101.4 L158.7,104.8 L158.7,116.2 L157.7,119.6 L155.6,123.0 L152.5,126.0 L148.6,128.7 L143.9,131.0 L138.6,132.7 L132.9,133.9 L126.9,134.6 L120.8,134.6 L114.8,133.9 L109.0,132.7 L103.8,131.0 L99.1,128.7 L95.2,126.0 L92.1,123.0 L90.0,119.6 L89.0,116.2Z\"/><path class=\"ac2\" d=\"M99.1,120.9 L95.1,118.2 L92.1,115.1 L90.0,111.8 L88.9,108.4 L88.9,104.8 L90.0,101.4 L92.1,98.1 L95.1,95.0 L99.1,92.3 L103.8,90.0 L109.0,88.3 L114.8,87.1 L120.8,86.5 L126.9,86.5 L132.9,87.1 L138.6,88.3 L143.9,90.0 L148.6,92.3 L152.5,95.0 L155.6,98.1 L157.7,101.4 L158.7,104.8 L158.7,108.4 L157.7,111.8 L155.6,115.1 L152.5,118.2 L148.6,120.9 L143.9,123.2 L138.6,124.9 L132.9,126.1 L126.9,126.7 L120.8,126.7 L114.8,126.1 L109.0,124.9 L103.8,123.2Z\"/><path class=\"dimt3\" d=\"M148.6,120.6 L143.0,117.4\"/><path class=\"dimt3\" d=\"M137.2,125.0 L134.2,120.8\"/><path class=\"dimt3\" d=\"M123.8,126.6 L123.8,122.0\"/><path class=\"dimt3\" d=\"M110.4,125.0 L113.5,120.8\"/><path class=\"dimt3\" d=\"M99.1,120.6 L104.7,117.4\"/><path class=\"dimt3\" d=\"M91.5,114.1 L98.8,112.3\"/><path class=\"dimt3\" d=\"M88.8,106.3 L96.8,106.3\"/><path class=\"dimt3\" d=\"M91.5,98.6 L98.8,100.4\"/><path class=\"dimt3\" d=\"M99.1,92.0 L104.7,95.3\"/><path class=\"dimt3\" d=\"M110.4,87.7 L113.5,91.9\"/><path class=\"dimt3\" d=\"M123.8,86.1 L123.8,90.7\"/><path class=\"dimt3\" d=\"M137.2,87.7 L134.2,91.9\"/><path class=\"dimt3\" d=\"M148.6,92.0 L143.0,95.3\"/><path class=\"dimt3\" d=\"M156.2,98.6 L148.8,100.4\"/><path class=\"dimt3\" d=\"M158.9,106.3 L150.9,106.3\"/><path class=\"dimt3\" d=\"M156.2,114.1 L148.8,112.3\"/><path class=\"ac\" d=\"M114.3,28.1 L114.6,27.2 L115.2,26.3 L116.0,25.4 L117.1,24.7 L118.4,24.1 L119.8,23.6 L121.4,23.3 L123.0,23.1 L124.7,23.1 L126.3,23.3 L127.9,23.6 L129.3,24.1 L130.6,24.7 L131.7,25.4 L132.5,26.3 L133.1,27.2 L133.4,28.1 L133.4,107.1 L133.1,108.0 L132.5,108.9 L131.7,109.8 L130.6,110.5 L129.3,111.1 L127.9,111.6 L126.3,111.9 L124.7,112.1 L123.0,112.1 L121.4,111.9 L119.8,111.6 L118.4,111.1 L117.1,110.5 L116.0,109.8 L115.2,108.9 L114.6,108.0 L114.3,107.1Z\"/><path class=\"ac2\" d=\"M117.1,32.5 L116.0,31.8 L115.2,30.9 L114.6,30.0 L114.3,29.1 L114.3,28.1 L114.6,27.2 L115.2,26.3 L116.0,25.4 L117.1,24.7 L118.4,24.1 L119.8,23.6 L121.4,23.3 L123.0,23.1 L124.7,23.1 L126.3,23.3 L127.9,23.6 L129.3,24.1 L130.6,24.7 L131.7,25.4 L132.5,26.3 L133.1,27.2 L133.4,28.1 L133.4,29.1 L133.1,30.0 L132.5,30.9 L131.7,31.8 L130.6,32.5 L129.3,33.1 L127.9,33.6 L126.3,33.9 L124.7,34.1 L123.0,34.1 L121.4,33.9 L119.8,33.6 L118.4,33.1Z\"/><text class=\"qs\" x=\"39.0\" y=\"146.0\" text-anchor=\"end\">a metà dello spessore</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-214 -112 380 380\" role=\"img\" aria-label=\"Il canale fresato nei due bordi, sempre col triangolo verso l’alto\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-20.0 L103.9,40.0 L43.3,75.0 L-60.6,15.0Z\"/><path class=\"fe\" d=\"M103.9,60.0 L43.3,95.0 L43.3,75.0 L103.9,40.0Z\"/><path class=\"fl\" d=\"M43.3,95.0 L-60.6,35.0 L-60.6,15.0 L43.3,75.0Z\"/><path class=\"ft\" d=\"M-60.6,28.0 L43.3,88.0 L34.6,93.0 L-69.3,33.0Z\"/><path class=\"fe\" d=\"M43.3,95.0 L34.6,100.0 L34.6,93.0 L43.3,88.0Z\"/><path class=\"fl\" d=\"M34.6,100.0 L-69.3,40.0 L-69.3,33.0 L34.6,93.0Z\"/><path class=\"ft\" d=\"M-103.9,53.0 L0.0,113.0 L-8.7,118.0 L-112.6,58.0Z\"/><path class=\"fe\" d=\"M0.0,120.0 L-8.7,125.0 L-8.7,118.0 L0.0,113.0Z\"/><path class=\"fl\" d=\"M-8.7,125.0 L-112.6,65.0 L-112.6,58.0 L-8.7,118.0Z\"/><path class=\"ft\" d=\"M-60.6,15.0 L43.3,75.0 L34.6,80.0 L-69.3,20.0Z\"/><path class=\"fe\" d=\"M43.3,82.0 L34.6,87.0 L34.6,80.0 L43.3,75.0Z\"/><path class=\"fl\" d=\"M34.6,87.0 L-69.3,27.0 L-69.3,20.0 L34.6,80.0Z\"/><path class=\"ft\" d=\"M-103.9,40.0 L0.0,100.0 L-8.7,105.0 L-112.6,45.0Z\"/><path class=\"fe\" d=\"M0.0,107.0 L-8.7,112.0 L-8.7,105.0 L0.0,100.0Z\"/><path class=\"fl\" d=\"M-8.7,112.0 L-112.6,52.0 L-112.6,45.0 L-8.7,105.0Z\"/><path class=\"ft\" d=\"M-112.6,45.0 L-8.7,105.0 L-69.3,140.0 L-173.2,80.0Z\"/><path class=\"fe\" d=\"M-8.7,125.0 L-69.3,160.0 L-69.3,140.0 L-8.7,105.0Z\"/><path class=\"fl\" d=\"M-69.3,160.0 L-173.2,100.0 L-173.2,80.0 L-69.3,140.0Z\"/><path class=\"mk\" d=\"M4.3,-2.5 L77.9,40.0\"/><path class=\"mk\" d=\"M77.9,40.0 L3.7,62.2\"/><path class=\"mk\" d=\"M4.3,-2.5 L-34.5,40.1\"/><path class=\"mk\" d=\"M-30.9,82.2 L-110.9,106.0\"/><path class=\"mk\" d=\"M-69.1,60.1 L-110.9,106.0\"/><path class=\"frc\" d=\"M-74.5,43.0 L-1.4,85.2\"/><path class=\"frh\" d=\"M3.5,88.0 L-3.5,87.5 L-0.5,82.2Z\"/><text class=\"qs\" x=\"-59.3\" y=\"172.0\" text-anchor=\"start\">faccia segnata in su</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-216 -142 451 451\" role=\"img\" aria-label=\"La linguetta, spessa come il canale e larga poco meno dei due canali insieme\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-24.0 L124.7,48.0 L52.0,90.0 L-72.7,18.0Z\"/><path class=\"fe\" d=\"M124.7,72.0 L52.0,114.0 L52.0,90.0 L124.7,48.0Z\"/><path class=\"fl\" d=\"M52.0,114.0 L-72.7,42.0 L-72.7,18.0 L52.0,90.0Z\"/><path class=\"ft\" d=\"M-72.7,33.6 L52.0,105.6 L41.6,111.6 L-83.1,39.6Z\"/><path class=\"fe\" d=\"M52.0,114.0 L41.6,120.0 L41.6,111.6 L52.0,105.6Z\"/><path class=\"fl\" d=\"M41.6,120.0 L-83.1,48.0 L-83.1,39.6 L41.6,111.6Z\"/><path class=\"ft\" d=\"M-124.7,63.6 L0.0,135.6 L-10.4,141.6 L-135.1,69.6Z\"/><path class=\"fe\" d=\"M0.0,144.0 L-10.4,150.0 L-10.4,141.6 L0.0,135.6Z\"/><path class=\"fl\" d=\"M-10.4,150.0 L-135.1,78.0 L-135.1,69.6 L-10.4,141.6Z\"/><path class=\"ft\" d=\"M-94.1,38.7 L61.8,128.7 L42.1,140.1 L-113.8,50.1Z\"/><path class=\"fe\" d=\"M61.8,135.9 L42.1,147.3 L42.1,140.1 L61.8,128.7Z\"/><path class=\"fl\" d=\"M42.1,147.3 L-113.8,57.3 L-113.8,50.1 L42.1,140.1Z\"/><path class=\"ft\" d=\"M-72.7,18.0 L52.0,90.0 L41.6,96.0 L-83.1,24.0Z\"/><path class=\"fe\" d=\"M52.0,98.4 L41.6,104.4 L41.6,96.0 L52.0,90.0Z\"/><path class=\"fl\" d=\"M41.6,104.4 L-83.1,32.4 L-83.1,24.0 L41.6,96.0Z\"/><path class=\"ft\" d=\"M-124.7,48.0 L0.0,120.0 L-10.4,126.0 L-135.1,54.0Z\"/><path class=\"fe\" d=\"M0.0,128.4 L-10.4,134.4 L-10.4,126.0 L0.0,120.0Z\"/><path class=\"fl\" d=\"M-10.4,134.4 L-135.1,62.4 L-135.1,54.0 L-10.4,126.0Z\"/><path class=\"ft\" d=\"M-135.1,54.0 L-10.4,126.0 L-83.1,168.0 L-207.8,96.0Z\"/><path class=\"fe\" d=\"M-10.4,150.0 L-83.1,192.0 L-83.1,168.0 L-10.4,126.0Z\"/><path class=\"fl\" d=\"M-83.1,192.0 L-207.8,120.0 L-207.8,96.0 L-83.1,168.0Z\"/><path class=\"dim\" d=\"M61.8,124.4 L61.8,101.8\"/><path class=\"dim\" d=\"M42.1,135.8 L42.1,113.2\"/><path class=\"dim\" d=\"M61.8,104.7 L42.1,116.1\"/><path class=\"dimt\" d=\"M58.8,107.7 L64.8,101.7\"/><path class=\"dimt\" d=\"M39.1,119.1 L45.1,113.1\"/><text class=\"q\" x=\"64.0\" y=\"106.4\" text-anchor=\"start\">poco meno dei due canali</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-186 -128 380 380\" role=\"img\" aria-label=\"Il giunto incollato e stretto; la linguetta che sporge si rifila quando è asciutta\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"met\" d=\"M70.1,14.5 L85.7,23.5 L-104.8,133.5 L-120.4,124.5Z\"/><path class=\"met2\" d=\"M85.7,33.5 L-104.8,143.5 L-104.8,133.5 L85.7,23.5Z\"/><path class=\"met3\" d=\"M-104.8,143.5 L-120.4,134.5 L-120.4,124.5 L-104.8,133.5Z\"/><path class=\"met\" d=\"M56.3,-7.5 L71.9,1.5 L59.8,8.5 L44.2,-0.5Z\"/><path class=\"met2\" d=\"M71.9,31.5 L59.8,38.5 L59.8,8.5 L71.9,1.5Z\"/><path class=\"met3\" d=\"M59.8,38.5 L44.2,29.5 L44.2,-0.5 L59.8,8.5Z\"/><path class=\"ft\" d=\"M0.0,-20.0 L103.9,40.0 L43.3,75.0 L-60.6,15.0Z\"/><path class=\"fe\" d=\"M103.9,60.0 L43.3,95.0 L43.3,75.0 L103.9,40.0Z\"/><path class=\"fl\" d=\"M43.3,95.0 L-60.6,35.0 L-60.6,15.0 L43.3,75.0Z\"/><path class=\"ft\" d=\"M-60.6,28.0 L43.3,88.0 L34.6,93.0 L-69.3,33.0Z\"/><path class=\"fe\" d=\"M43.3,95.0 L34.6,100.0 L34.6,93.0 L43.3,88.0Z\"/><path class=\"fl\" d=\"M34.6,100.0 L-69.3,40.0 L-69.3,33.0 L34.6,93.0Z\"/><path class=\"ft\" d=\"M-69.3,33.0 L34.6,93.0 L26.0,98.0 L-77.9,38.0Z\"/><path class=\"fe\" d=\"M34.6,100.0 L26.0,105.0 L26.0,98.0 L34.6,93.0Z\"/><path class=\"fl\" d=\"M26.0,105.0 L-77.9,45.0 L-77.9,38.0 L26.0,98.0Z\"/><path class=\"ft\" d=\"M42.9,82.2 L49.8,86.2 L33.3,95.8 L26.4,91.8Z\"/><path class=\"fe\" d=\"M49.8,92.2 L33.3,101.8 L33.3,95.8 L49.8,86.2Z\"/><path class=\"fl\" d=\"M33.3,101.8 L26.4,97.8 L26.4,91.8 L33.3,95.8Z\"/><path class=\"ft\" d=\"M-60.6,15.0 L43.3,75.0 L34.6,80.0 L-69.3,20.0Z\"/><path class=\"fe\" d=\"M43.3,82.0 L34.6,87.0 L34.6,80.0 L43.3,75.0Z\"/><path class=\"fl\" d=\"M34.6,87.0 L-69.3,27.0 L-69.3,20.0 L34.6,80.0Z\"/><path class=\"ft\" d=\"M-69.3,20.0 L34.6,80.0 L26.0,85.0 L-77.9,25.0Z\"/><path class=\"fe\" d=\"M34.6,87.0 L26.0,92.0 L26.0,85.0 L34.6,80.0Z\"/><path class=\"fl\" d=\"M26.0,92.0 L-77.9,32.0 L-77.9,25.0 L26.0,85.0Z\"/><path class=\"ft\" d=\"M-77.9,25.0 L26.0,85.0 L-34.6,120.0 L-138.6,60.0Z\"/><path class=\"fe\" d=\"M26.0,105.0 L-34.6,140.0 L-34.6,120.0 L26.0,85.0Z\"/><path class=\"fl\" d=\"M-34.6,140.0 L-138.6,80.0 L-138.6,60.0 L-34.6,120.0Z\"/><path class=\"met\" d=\"M-94.4,79.5 L-78.8,88.5 L-90.9,95.5 L-106.5,86.5Z\"/><path class=\"met2\" d=\"M-78.8,118.5 L-90.9,125.5 L-90.9,95.5 L-78.8,88.5Z\"/><path class=\"met3\" d=\"M-90.9,125.5 L-106.5,116.5 L-106.5,86.5 L-90.9,95.5Z\"/><path class=\"collab\" d=\"M-65.3,21.3 L-61.4,24.7 L-56.8,27.0 L-51.8,28.5 L-47.1,30.5 L-43.1,33.8 L-39.3,37.4 L-34.9,39.9 L-29.9,41.4 L-25.1,43.3 L-21.0,46.3 L-17.2,50.0 L-12.9,52.7 L-8.0,54.3 L-3.1,56.0 L1.2,58.9 L5.0,62.5 L9.1,65.5 L14.0,67.3 L18.9,68.8 L23.3,71.5 L27.1,75.1 L31.7,77.3\"/><path class=\"colla\" d=\"M-65.3,21.3 L-61.4,24.7 L-56.8,27.0 L-51.8,28.5 L-47.1,30.5 L-43.1,33.8 L-39.3,37.4 L-34.9,39.9 L-29.9,41.4 L-25.1,43.3 L-21.0,46.3 L-17.2,50.0 L-12.9,52.7 L-8.0,54.3 L-3.1,56.0 L1.2,58.9 L5.0,62.5 L9.1,65.5 L14.0,67.3 L18.9,68.8 L23.3,71.5 L27.1,75.1 L31.7,77.3\"/><text class=\"qs\" x=\"53.6\" y=\"89.0\" text-anchor=\"start\">poi rifila</text></svg>"
  ],
  "pettine": [
   "<svg class=\"iso passo-dis\" viewBox=\"-79 -161 479 479\" role=\"img\" aria-label=\"Pezzi corti di legno essiccato, anche ritagli\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-20.0 L77.9,25.0 L43.3,45.0 L-34.6,0.0Z\"/><path class=\"fe\" d=\"M77.9,45.0 L43.3,65.0 L43.3,45.0 L77.9,25.0Z\"/><path class=\"fl\" d=\"M43.3,65.0 L-34.6,20.0 L-34.6,0.0 L43.3,45.0Z\"/><path class=\"ft\" d=\"M86.6,30.0 L190.5,90.0 L155.9,110.0 L52.0,50.0Z\"/><path class=\"fe\" d=\"M190.5,110.0 L155.9,130.0 L155.9,110.0 L190.5,90.0Z\"/><path class=\"fl\" d=\"M155.9,130.0 L52.0,70.0 L52.0,50.0 L155.9,110.0Z\"/><path class=\"ft\" d=\"M199.2,95.0 L259.8,130.0 L225.2,150.0 L164.5,115.0Z\"/><path class=\"fe\" d=\"M259.8,150.0 L225.2,170.0 L225.2,150.0 L259.8,130.0Z\"/><path class=\"fl\" d=\"M225.2,170.0 L164.5,135.0 L164.5,115.0 L225.2,150.0Z\"/><path class=\"ft\" d=\"M-36.4,11.0 L58.9,66.0 L24.2,86.0 L-71.0,31.0Z\"/><path class=\"fe\" d=\"M58.9,86.0 L24.2,106.0 L24.2,86.0 L58.9,66.0Z\"/><path class=\"fl\" d=\"M24.2,106.0 L-71.0,51.0 L-71.0,31.0 L24.2,86.0Z\"/><path class=\"ft\" d=\"M67.5,71.0 L136.8,111.0 L102.2,131.0 L32.9,91.0Z\"/><path class=\"fe\" d=\"M136.8,131.0 L102.2,151.0 L102.2,131.0 L136.8,111.0Z\"/><path class=\"fl\" d=\"M102.2,151.0 L32.9,111.0 L32.9,91.0 L102.2,131.0Z\"/><path class=\"ft\" d=\"M17.3,-30.0 L95.3,15.0 L60.6,35.0 L-17.3,-10.0Z\"/><path class=\"fe\" d=\"M95.3,35.0 L60.6,55.0 L60.6,35.0 L95.3,15.0Z\"/><path class=\"fl\" d=\"M60.6,55.0 L-17.3,10.0 L-17.3,-10.0 L60.6,35.0Z\"/><path class=\"ft\" d=\"M103.9,20.0 L173.2,60.0 L138.6,80.0 L69.3,40.0Z\"/><path class=\"fe\" d=\"M173.2,80.0 L138.6,100.0 L138.6,80.0 L173.2,60.0Z\"/><path class=\"fl\" d=\"M138.6,100.0 L69.3,60.0 L69.3,40.0 L138.6,80.0Z\"/><text class=\"qs\" x=\"235.2\" y=\"182.0\" text-anchor=\"start\">ritagli essiccati</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-95 -124 380 380\" role=\"img\" aria-label=\"Il difetto, qui un nodo, si taglia via\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-22.0 L95.3,33.0 L57.2,55.0 L-38.1,0.0Z\"/><path class=\"fe\" d=\"M95.3,55.0 L57.2,77.0 L57.2,55.0 L95.3,33.0Z\"/><path class=\"fl\" d=\"M57.2,77.0 L-38.1,22.0 L-38.1,0.0 L57.2,55.0Z\"/><path class=\"sc1\" d=\"M95.3,33.0 L123.8,49.5 L85.7,71.5 L57.2,55.0Z\"/><path class=\"fe\" d=\"M123.8,71.5 L85.7,93.5 L85.7,71.5 L123.8,49.5Z\"/><path class=\"sc3\" d=\"M85.7,93.5 L57.2,77.0 L57.2,55.0 L85.7,71.5Z\"/><path class=\"ft\" d=\"M123.8,49.5 L228.6,110.0 L190.5,132.0 L85.7,71.5Z\"/><path class=\"fe\" d=\"M228.6,132.0 L190.5,154.0 L190.5,132.0 L228.6,110.0Z\"/><path class=\"fl\" d=\"M190.5,154.0 L85.7,93.5 L85.7,71.5 L190.5,132.0Z\"/><path class=\"bark\" d=\"M98.1,56.4 L97.4,56.7 L96.6,56.9 L95.6,56.9 L94.4,56.9 L93.2,56.7 L91.9,56.4 L90.6,56.0 L89.2,55.5 L87.9,54.9 L86.7,54.2 L85.5,53.5 L84.5,52.8 L83.6,52.0 L82.9,51.2 L82.4,50.5 L82.1,49.8 L82.0,49.1 L82.1,48.5 L82.4,48.0 L82.9,47.6 L83.6,47.3 L84.4,47.2 L85.4,47.1 L86.6,47.2 L87.8,47.4 L89.1,47.7 L90.4,48.1 L91.8,48.6 L93.1,49.2 L94.3,49.8 L95.5,50.5 L96.5,51.3 L97.4,52.1 L98.1,52.8 L98.6,53.6 L98.9,54.3 L99.0,55.0 L98.9,55.5 L98.6,56.0Z\"/><path class=\"taglio\" d=\"M95.3,33.0 L57.2,55.0\"/><path class=\"taglio\" d=\"M123.8,49.5 L85.7,71.5\"/><text class=\"qs\" x=\"95.7\" y=\"105.5\" text-anchor=\"start\">via il nodo</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-85 -112 380 380\" role=\"img\" aria-label=\"Una fresa apposta taglia il pettine in testa al pezzo\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-26.0 L112.6,39.0 L67.5,65.0 L-45.0,0.0Z\"/><path class=\"fe\" d=\"M112.6,65.0 L67.5,91.0 L67.5,65.0 L112.6,39.0Z\"/><path class=\"fl\" d=\"M67.5,91.0 L-45.0,26.0 L-45.0,0.0 L67.5,65.0Z\"/><path class=\"ft\" d=\"M112.6,39.0 L101.3,45.5 L130.6,57.2 L132.8,55.9Z\"/><path class=\"fl\" d=\"M101.3,71.5 L130.6,83.2 L130.6,57.2 L101.3,45.5Z\"/><path class=\"fe\" d=\"M130.6,83.2 L132.8,81.9 L132.8,55.9 L130.6,57.2Z\"/><path class=\"ft\" d=\"M101.3,45.5 L90.1,52.0 L119.3,63.7 L121.6,62.4Z\"/><path class=\"fl\" d=\"M90.1,78.0 L119.3,89.7 L119.3,63.7 L90.1,52.0Z\"/><path class=\"fe\" d=\"M119.3,89.7 L121.6,88.4 L121.6,62.4 L119.3,63.7Z\"/><path class=\"ft\" d=\"M90.1,52.0 L78.8,58.5 L108.1,70.2 L110.3,68.9Z\"/><path class=\"fl\" d=\"M78.8,84.5 L108.1,96.2 L108.1,70.2 L78.8,58.5Z\"/><path class=\"fe\" d=\"M108.1,96.2 L110.3,94.9 L110.3,68.9 L108.1,70.2Z\"/><path class=\"ft\" d=\"M78.8,58.5 L67.5,65.0 L96.8,76.7 L99.1,75.4Z\"/><path class=\"fl\" d=\"M67.5,91.0 L96.8,102.7 L96.8,76.7 L67.5,65.0Z\"/><path class=\"fe\" d=\"M96.8,102.7 L99.1,101.4 L99.1,75.4 L96.8,76.7Z\"/><path class=\"ac\" d=\"M128.7,139.5 L130.4,133.8 L133.8,128.4 L138.8,123.4 L145.2,119.0 L152.9,115.2 L161.5,112.4 L170.9,110.4 L180.8,109.4 L190.8,109.4 L200.6,110.4 L210.0,112.4 L218.6,115.2 L226.3,119.0 L232.7,123.4 L237.7,128.4 L241.1,133.8 L242.9,139.5 L242.9,151.7 L241.1,157.4 L237.7,162.8 L232.7,167.8 L226.3,172.2 L218.6,176.0 L210.0,178.8 L200.6,180.8 L190.8,181.8 L180.8,181.8 L170.9,180.8 L161.5,178.8 L152.9,176.0 L145.2,172.2 L138.8,167.8 L133.8,162.8 L130.4,157.4 L128.7,151.7Z\"/><path class=\"ac2\" d=\"M145.2,165.8 L138.8,161.3 L133.8,156.3 L130.4,150.9 L128.7,145.2 L128.7,139.5 L130.4,133.8 L133.8,128.4 L138.8,123.4 L145.2,119.0 L152.9,115.2 L161.5,112.4 L170.9,110.4 L180.8,109.4 L190.8,109.4 L200.6,110.4 L210.0,112.4 L218.6,115.2 L226.3,118.9 L232.7,123.4 L237.7,128.4 L241.1,133.8 L242.9,139.5 L242.9,145.2 L241.1,150.9 L237.7,156.3 L232.7,161.3 L226.3,165.8 L218.6,169.5 L210.0,172.3 L200.6,174.3 L190.8,175.3 L180.8,175.3 L170.9,174.3 L161.5,172.3 L152.9,169.5Z\"/><path class=\"ac\" d=\"M138.2,129.6 L139.6,124.8 L142.5,120.3 L146.6,116.1 L152.0,112.5 L158.4,109.4 L165.6,107.0 L173.4,105.3 L181.6,104.5 L189.9,104.5 L198.1,105.3 L205.9,107.0 L213.2,109.4 L219.5,112.5 L224.9,116.1 L229.1,120.3 L231.9,124.8 L233.3,129.6 L233.3,140.8 L231.9,145.6 L229.1,150.1 L224.9,154.3 L219.5,157.9 L213.2,161.0 L205.9,163.4 L198.1,165.1 L189.9,165.9 L181.6,165.9 L173.4,165.1 L165.6,163.4 L158.4,161.0 L152.0,157.9 L146.6,154.3 L142.5,150.1 L139.6,145.6 L138.2,140.8Z\"/><path class=\"ac2\" d=\"M152.0,151.4 L146.6,147.8 L142.5,143.6 L139.6,139.1 L138.2,134.4 L138.2,129.5 L139.6,124.8 L142.5,120.3 L146.6,116.1 L152.0,112.5 L158.4,109.4 L165.6,107.0 L173.4,105.3 L181.6,104.5 L189.9,104.5 L198.1,105.3 L205.9,107.0 L213.2,109.4 L219.5,112.5 L224.9,116.1 L229.1,120.3 L231.9,124.8 L233.3,129.5 L233.3,134.4 L231.9,139.1 L229.1,143.6 L224.9,147.8 L219.5,151.4 L213.2,154.5 L205.9,156.9 L198.1,158.6 L189.9,159.4 L181.6,159.4 L173.4,158.6 L165.6,156.9 L158.4,154.5Z\"/><path class=\"ac\" d=\"M128.7,118.7 L130.4,113.0 L133.8,107.6 L138.8,102.6 L145.2,98.2 L152.9,94.4 L161.5,91.6 L170.9,89.6 L180.8,88.6 L190.8,88.6 L200.6,89.6 L210.0,91.6 L218.6,94.4 L226.3,98.2 L232.7,102.6 L237.7,107.6 L241.1,113.0 L242.9,118.7 L242.9,130.9 L241.1,136.6 L237.7,142.0 L232.7,147.0 L226.3,151.4 L218.6,155.2 L210.0,158.0 L200.6,160.0 L190.8,161.0 L180.8,161.0 L170.9,160.0 L161.5,158.0 L152.9,155.2 L145.2,151.4 L138.8,147.0 L133.8,142.0 L130.4,136.6 L128.7,130.9Z\"/><path class=\"ac2\" d=\"M145.2,145.0 L138.8,140.5 L133.8,135.5 L130.4,130.1 L128.7,124.4 L128.7,118.7 L130.4,113.0 L133.8,107.6 L138.8,102.6 L145.2,98.2 L152.9,94.4 L161.5,91.6 L170.9,89.6 L180.8,88.6 L190.8,88.6 L200.6,89.6 L210.0,91.6 L218.6,94.4 L226.3,98.1 L232.7,102.6 L237.7,107.6 L241.1,113.0 L242.9,118.7 L242.9,124.4 L241.1,130.1 L237.7,135.5 L232.7,140.5 L226.3,145.0 L218.6,148.7 L210.0,151.5 L200.6,153.5 L190.8,154.5 L180.8,154.5 L170.9,153.5 L161.5,151.5 L152.9,148.7Z\"/><path class=\"ac\" d=\"M138.2,108.8 L139.6,104.0 L142.5,99.5 L146.6,95.3 L152.0,91.7 L158.4,88.6 L165.6,86.2 L173.4,84.5 L181.6,83.7 L189.9,83.7 L198.1,84.5 L205.9,86.2 L213.2,88.6 L219.5,91.7 L224.9,95.3 L229.1,99.5 L231.9,104.0 L233.3,108.8 L233.3,120.0 L231.9,124.8 L229.1,129.3 L224.9,133.5 L219.5,137.2 L213.2,140.2 L205.9,142.6 L198.1,144.3 L189.9,145.1 L181.6,145.1 L173.4,144.3 L165.6,142.6 L158.4,140.2 L152.0,137.2 L146.6,133.5 L142.5,129.3 L139.6,124.8 L138.2,120.0Z\"/><path class=\"ac2\" d=\"M152.0,130.7 L146.6,127.0 L142.5,122.8 L139.6,118.3 L138.2,113.6 L138.2,108.7 L139.6,104.0 L142.5,99.5 L146.6,95.3 L152.0,91.7 L158.4,88.6 L165.6,86.2 L173.4,84.5 L181.6,83.7 L189.9,83.7 L198.1,84.5 L205.9,86.2 L213.2,88.6 L219.5,91.7 L224.9,95.3 L229.1,99.5 L231.9,104.0 L233.3,108.7 L233.3,113.6 L231.9,118.3 L229.1,122.8 L224.9,127.0 L219.5,130.7 L213.2,133.7 L205.9,136.1 L198.1,137.8 L189.9,138.6 L181.6,138.6 L173.4,137.8 L165.6,136.1 L158.4,133.7Z\"/><path class=\"ac\" d=\"M128.7,97.9 L130.4,92.2 L133.8,86.8 L138.8,81.8 L145.2,77.3 L152.9,73.6 L161.5,70.8 L170.9,68.8 L180.8,67.8 L190.8,67.8 L200.6,68.8 L210.0,70.8 L218.6,73.6 L226.3,77.3 L232.7,81.8 L237.7,86.8 L241.1,92.2 L242.9,97.9 L242.9,110.1 L241.1,115.8 L237.7,121.2 L232.7,126.2 L226.3,130.7 L218.6,134.4 L210.0,137.2 L200.6,139.2 L190.8,140.2 L180.8,140.2 L170.9,139.2 L161.5,137.2 L152.9,134.4 L145.2,130.7 L138.8,126.2 L133.8,121.2 L130.4,115.8 L128.7,110.1Z\"/><path class=\"ac2\" d=\"M145.2,124.2 L138.8,119.7 L133.8,114.7 L130.4,109.3 L128.7,103.6 L128.7,97.9 L130.4,92.2 L133.8,86.8 L138.8,81.8 L145.2,77.4 L152.9,73.6 L161.5,70.8 L170.9,68.8 L180.8,67.8 L190.8,67.8 L200.6,68.8 L210.0,70.8 L218.6,73.6 L226.3,77.3 L232.7,81.8 L237.7,86.8 L241.1,92.2 L242.9,97.9 L242.9,103.6 L241.1,109.3 L237.7,114.7 L232.7,119.7 L226.3,124.2 L218.6,127.9 L210.0,130.7 L200.6,132.7 L190.8,133.7 L180.8,133.7 L170.9,132.7 L161.5,130.7 L152.9,127.9Z\"/><text class=\"qs\" x=\"185.8\" y=\"178.8\" text-anchor=\"middle\">fresa a pettine</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-80 -136 380 380\" role=\"img\" aria-label=\"La colla strutturale sulle dita\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-30.0 L129.9,45.0 L77.9,75.0 L-52.0,0.0Z\"/><path class=\"fe\" d=\"M129.9,75.0 L77.9,105.0 L77.9,75.0 L129.9,45.0Z\"/><path class=\"fl\" d=\"M77.9,105.0 L-52.0,30.0 L-52.0,0.0 L77.9,75.0Z\"/><path class=\"ft\" d=\"M129.9,45.0 L116.9,52.5 L150.7,66.0 L153.3,64.5Z\"/><path class=\"fl\" d=\"M116.9,82.5 L150.7,96.0 L150.7,66.0 L116.9,52.5Z\"/><path class=\"fe\" d=\"M150.7,96.0 L153.3,94.5 L153.3,64.5 L150.7,66.0Z\"/><path class=\"ft\" d=\"M116.9,52.5 L103.9,60.0 L137.7,73.5 L140.3,72.0Z\"/><path class=\"fl\" d=\"M103.9,90.0 L137.7,103.5 L137.7,73.5 L103.9,60.0Z\"/><path class=\"fe\" d=\"M137.7,103.5 L140.3,102.0 L140.3,72.0 L137.7,73.5Z\"/><path class=\"ft\" d=\"M103.9,60.0 L90.9,67.5 L124.7,81.0 L127.3,79.5Z\"/><path class=\"fl\" d=\"M90.9,97.5 L124.7,111.0 L124.7,81.0 L90.9,67.5Z\"/><path class=\"fe\" d=\"M124.7,111.0 L127.3,109.5 L127.3,79.5 L124.7,81.0Z\"/><path class=\"ft\" d=\"M90.9,67.5 L77.9,75.0 L111.7,88.5 L114.3,87.0Z\"/><path class=\"fl\" d=\"M77.9,105.0 L111.7,118.5 L111.7,88.5 L77.9,75.0Z\"/><path class=\"fe\" d=\"M111.7,118.5 L114.3,117.0 L114.3,87.0 L111.7,88.5Z\"/><path class=\"collab\" d=\"M129.3,45.7 L133.0,50.1 L137.8,53.2 L143.1,55.8 L147.4,59.4 L151.3,63.7 L151.3,63.7 L150.6,63.9 L150.0,64.4 L150.0,64.4 L145.2,61.3 L139.8,59.7 L134.1,58.8 L128.9,56.7 L124.2,53.4 L118.9,51.7 L118.9,51.7 L117.4,52.1 L116.3,53.2 L116.3,53.2 L120.0,57.6 L124.8,60.7 L130.1,63.3 L134.5,66.9 L138.3,71.2 L138.3,71.2 L137.6,71.4 L137.0,71.9 L137.0,71.9 L132.3,68.8 L126.8,67.2 L121.1,66.3 L115.9,64.2 L111.2,60.9 L105.9,59.2 L105.9,59.2 L104.4,59.6 L103.3,60.7 L103.3,60.7 L107.0,65.1 L111.8,68.2 L117.1,70.8 L121.5,74.4 L125.4,78.7 L125.4,78.7 L124.6,78.9 L124.1,79.4 L124.1,79.4 L119.3,76.3 L113.9,74.7 L108.2,73.8 L102.9,71.7 L98.2,68.4 L92.9,66.7 L92.9,66.7 L91.4,67.1 L90.3,68.2 L90.3,68.2 L94.0,72.6 L98.8,75.7 L104.1,78.3 L108.5,81.9 L112.4,86.2 L112.4,86.2 L111.6,86.4 L111.1,86.9 L111.1,86.9 L106.3,83.8 L100.9,82.2 L95.2,81.3 L89.9,79.2 L85.2,75.9 L79.9,74.2\"/><path class=\"colla\" d=\"M129.3,45.7 L133.0,50.1 L137.8,53.2 L143.1,55.8 L147.4,59.4 L151.3,63.7 L151.3,63.7 L150.6,63.9 L150.0,64.4 L150.0,64.4 L145.2,61.3 L139.8,59.7 L134.1,58.8 L128.9,56.7 L124.2,53.4 L118.9,51.7 L118.9,51.7 L117.4,52.1 L116.3,53.2 L116.3,53.2 L120.0,57.6 L124.8,60.7 L130.1,63.3 L134.5,66.9 L138.3,71.2 L138.3,71.2 L137.6,71.4 L137.0,71.9 L137.0,71.9 L132.3,68.8 L126.8,67.2 L121.1,66.3 L115.9,64.2 L111.2,60.9 L105.9,59.2 L105.9,59.2 L104.4,59.6 L103.3,60.7 L103.3,60.7 L107.0,65.1 L111.8,68.2 L117.1,70.8 L121.5,74.4 L125.4,78.7 L125.4,78.7 L124.6,78.9 L124.1,79.4 L124.1,79.4 L119.3,76.3 L113.9,74.7 L108.2,73.8 L102.9,71.7 L98.2,68.4 L92.9,66.7 L92.9,66.7 L91.4,67.1 L90.3,68.2 L90.3,68.2 L94.0,72.6 L98.8,75.7 L104.1,78.3 L108.5,81.9 L112.4,86.2 L112.4,86.2 L111.6,86.4 L111.1,86.9 L111.1,86.9 L106.3,83.8 L100.9,82.2 L95.2,81.3 L89.9,79.2 L85.2,75.9 L79.9,74.2\"/><text class=\"qs\" x=\"116.5\" y=\"133.5\" text-anchor=\"start\">colla strutturale</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-63 -128 418 418\" role=\"img\" aria-label=\"I pezzi incollati testa contro testa diventano un listello lungo\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-16.0 L263.3,136.0 L235.6,152.0 L-27.7,0.0Z\"/><path class=\"fe\" d=\"M263.3,152.0 L235.6,168.0 L235.6,152.0 L263.3,136.0Z\"/><path class=\"fl\" d=\"M235.6,168.0 L-27.7,16.0 L-27.7,0.0 L235.6,152.0Z\"/><path class=\"mk\" d=\"M68.6,23.4 L80.4,34.2 L61.7,27.4 L73.4,38.2 L54.7,31.4 L66.5,42.2 L47.8,35.4 L59.6,46.2 L40.9,39.4\"/><path class=\"mk\" d=\"M165.6,79.4 L177.4,90.2 L158.7,83.4 L170.4,94.2 L151.7,87.4 L163.5,98.2 L144.8,91.4 L156.6,102.2 L137.9,95.4\"/><path class=\"frc\" d=\"M-55.4,-24.0 L-27.0,-7.6\"/><path class=\"frh\" d=\"M-22.2,-4.8 L-29.2,-5.3 L-26.1,-10.6Z\"/><path class=\"frc\" d=\"M291.0,176.0 L262.6,159.6\"/><path class=\"frh\" d=\"M257.7,156.8 L264.7,157.3 L261.7,162.6Z\"/><text class=\"qs\" x=\"245.6\" y=\"182.0\" text-anchor=\"start\">fino a 12 m</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-36 -106 381 381\" role=\"img\" aria-label=\"Le venature dei pezzi vanno ognuna per conto suo: il listello si imbarca meno\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-16.0 L263.3,136.0 L235.6,152.0 L-27.7,0.0Z\"/><path class=\"fe\" d=\"M263.3,152.0 L235.6,168.0 L235.6,152.0 L263.3,136.0Z\"/><path class=\"fl\" d=\"M235.6,168.0 L-27.7,16.0 L-27.7,0.0 L235.6,152.0Z\"/><path class=\"mk\" d=\"M68.6,23.4 L80.4,34.2 L61.7,27.4 L73.4,38.2 L54.7,31.4 L66.5,42.2 L47.8,35.4 L59.6,46.2 L40.9,39.4\"/><path class=\"mk\" d=\"M165.6,79.4 L177.4,90.2 L158.7,83.4 L170.4,94.2 L151.7,87.4 L163.5,98.2 L144.8,91.4 L156.6,102.2 L137.9,95.4\"/><path class=\"mk\" d=\"M-1.4,-12.2 L55.9,30.0\"/><path class=\"mk\" d=\"M-8.3,-8.2 L49.0,34.0\"/><path class=\"mk\" d=\"M-15.2,-4.2 L42.1,38.0\"/><path class=\"mk\" d=\"M74.8,39.8 L161.7,80.9\"/><path class=\"mk\" d=\"M67.9,43.8 L154.8,84.9\"/><path class=\"mk\" d=\"M178.7,91.8 L251.7,139.3\"/><path class=\"mk\" d=\"M171.8,95.8 L244.8,143.3\"/><path class=\"mk\" d=\"M164.9,99.8 L237.8,147.3\"/><text class=\"qs\" x=\"245.6\" y=\"182.0\" text-anchor=\"start\">più dritto</text></svg>"
  ],
  "spine-tonde": [
   "<svg class=\"iso passo-dis\" viewBox=\"-82 -154 380 380\" role=\"img\" aria-label=\"I due pezzi come andranno; i segni delle spine attraversano il giunto\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-22.0 L190.5,88.0 L133.4,121.0 L-57.2,11.0Z\"/><path class=\"fe\" d=\"M190.5,110.0 L133.4,143.0 L133.4,121.0 L190.5,88.0Z\"/><path class=\"fl\" d=\"M133.4,143.0 L-57.2,33.0 L-57.2,11.0 L133.4,121.0Z\"/><path class=\"fe\" d=\"M171.5,-88.0 L190.5,-77.0 L133.4,-44.0 L114.3,-55.0Z\"/><path class=\"fr\" d=\"M190.5,88.0 L133.4,121.0 L133.4,-44.0 L190.5,-77.0Z\"/><path class=\"fl\" d=\"M133.4,121.0 L114.3,110.0 L114.3,-55.0 L133.4,-44.0Z\"/><path class=\"mk\" d=\"M176.2,111.7 L176.2,80.9\"/><path class=\"mk\" d=\"M147.7,128.2 L147.7,97.4\"/><path class=\"fo2\" d=\"M228.6,60.5 L228.6,71.5 L221.0,75.9 L221.0,64.9Z\"/><path class=\"fo2\" d=\"M182.9,53.9 L182.9,42.9 L221.0,64.9 L221.0,75.9Z\"/><path class=\"fo\" d=\"M182.9,42.9 L190.5,38.5 L228.6,60.5 L221.0,64.9Z\"/><path class=\"ac2\" d=\"M133.4,74.8 L133.4,79.2 L136.2,80.8 L136.2,76.5Z\"/><path class=\"ac\" d=\"M193.4,47.9 L193.4,43.5 L136.2,76.5 L136.2,80.8Z\"/><path class=\"ac\" d=\"M193.4,43.5 L190.5,41.8 L133.4,74.8 L136.2,76.5Z\"/><text class=\"qs\" x=\"143.4\" y=\"157.0\" text-anchor=\"start\">su tutti e due</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-114 -191 380 380\" role=\"img\" aria-label=\"La dima sul pezzo e la punta nella boccola; un giro di nastro fa da fermo\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-24.0 L207.8,96.0 L145.5,132.0 L-62.4,12.0Z\"/><path class=\"fe\" d=\"M207.8,120.0 L145.5,156.0 L145.5,132.0 L207.8,96.0Z\"/><path class=\"fl\" d=\"M145.5,156.0 L-62.4,36.0 L-62.4,12.0 L145.5,132.0Z\"/><path class=\"met\" d=\"M176.7,46.8 L214.1,68.4 L155.9,102.0 L118.5,80.4Z\"/><path class=\"met2\" d=\"M214.1,102.0 L155.9,135.6 L155.9,102.0 L214.1,68.4Z\"/><path class=\"met3\" d=\"M155.9,135.6 L118.5,114.0 L118.5,80.4 L155.9,102.0Z\"/><path class=\"fh\" d=\"M177.2,67.9 L176.5,67.4 L176.0,66.9 L175.6,66.3 L175.3,65.8 L175.3,65.2 L175.3,64.6 L175.6,64.0 L176.0,63.4 L176.5,62.9 L177.2,62.5 L178.0,62.1 L178.9,61.8 L179.8,61.5 L180.8,61.4 L181.9,61.3 L182.9,61.4 L183.9,61.5 L184.9,61.8 L185.8,62.1 L186.5,62.5 L187.2,62.9 L187.8,63.4 L188.2,64.0 L188.4,64.6 L188.5,65.2 L188.4,65.8 L188.2,66.3 L187.8,66.9 L187.2,67.4 L186.5,67.9 L185.8,68.2 L184.9,68.6 L183.9,68.8 L182.9,68.9 L181.9,69.0 L180.8,68.9 L179.8,68.8 L178.9,68.6 L178.0,68.2Z\"/><path class=\"fh\" d=\"M146.0,85.9 L145.3,85.4 L144.8,84.9 L144.4,84.3 L144.2,83.8 L144.1,83.2 L144.2,82.6 L144.4,82.0 L144.8,81.4 L145.3,80.9 L146.0,80.5 L146.8,80.1 L147.7,79.8 L148.6,79.5 L149.7,79.4 L150.7,79.3 L151.7,79.4 L152.7,79.5 L153.7,79.8 L154.6,80.1 L155.4,80.5 L156.0,80.9 L156.6,81.4 L157.0,82.0 L157.2,82.6 L157.3,83.2 L157.2,83.8 L157.0,84.3 L156.6,84.9 L156.0,85.4 L155.4,85.9 L154.6,86.2 L153.7,86.6 L152.7,86.8 L151.7,86.9 L150.7,87.0 L149.7,86.9 L148.6,86.8 L147.7,86.6 L146.8,86.2Z\"/><path class=\"ac\" d=\"M144.8,-18.9 L145.0,-19.5 L145.4,-20.0 L145.9,-20.6 L146.5,-21.0 L147.3,-21.4 L148.2,-21.7 L149.2,-21.9 L150.2,-22.0 L151.2,-22.0 L152.2,-21.9 L153.2,-21.7 L154.1,-21.4 L154.8,-21.0 L155.5,-20.6 L156.0,-20.0 L156.4,-19.5 L156.5,-18.9 L156.5,83.7 L156.4,84.3 L156.0,84.8 L155.5,85.3 L154.8,85.8 L154.1,86.2 L153.2,86.5 L152.2,86.7 L151.2,86.8 L150.2,86.8 L149.2,86.7 L148.2,86.5 L147.3,86.2 L146.5,85.8 L145.9,85.3 L145.4,84.8 L145.0,84.3 L144.8,83.7Z\"/><path class=\"nas\" d=\"M143.1,23.0 L143.3,22.3 L143.8,21.5 L144.4,20.9 L145.3,20.3 L146.3,19.8 L147.5,19.4 L148.7,19.1 L150.0,19.0 L151.3,19.0 L152.7,19.1 L153.9,19.4 L155.1,19.8 L156.1,20.3 L156.9,20.9 L157.6,21.5 L158.1,22.3 L158.3,23.0 L158.3,32.2 L158.1,32.9 L157.6,33.7 L156.9,34.3 L156.1,34.9 L155.1,35.4 L153.9,35.8 L152.7,36.1 L151.3,36.2 L150.0,36.2 L148.7,36.1 L147.5,35.8 L146.3,35.4 L145.3,34.9 L144.4,34.3 L143.8,33.7 L143.3,32.9 L143.1,32.2Z\"/><path class=\"nas\" d=\"M145.3,26.5 L144.4,25.9 L143.8,25.3 L143.3,24.5 L143.1,23.8 L143.1,23.0 L143.3,22.3 L143.8,21.5 L144.4,20.9 L145.3,20.3 L146.3,19.8 L147.5,19.4 L148.7,19.1 L150.0,19.0 L151.4,19.0 L152.7,19.1 L153.9,19.4 L155.1,19.8 L156.1,20.3 L156.9,20.9 L157.6,21.5 L158.1,22.3 L158.3,23.0 L158.3,23.8 L158.1,24.5 L157.6,25.3 L156.9,25.9 L156.1,26.5 L155.1,27.0 L153.9,27.4 L152.7,27.7 L151.4,27.8 L150.0,27.8 L148.7,27.7 L147.5,27.4 L146.3,27.0Z\"/><path class=\"mand\" d=\"M131.7,-53.2 L132.2,-55.0 L133.4,-56.9 L135.0,-58.5 L137.2,-60.0 L139.7,-61.2 L142.6,-62.2 L145.7,-62.9 L149.0,-63.2 L152.3,-63.2 L155.6,-62.9 L158.8,-62.2 L161.7,-61.2 L164.2,-60.0 L166.3,-58.5 L168.0,-56.9 L169.1,-55.0 L169.7,-53.2 L169.7,-17.6 L169.1,-15.8 L168.0,-13.9 L166.3,-12.3 L164.2,-10.8 L161.7,-9.6 L158.8,-8.6 L155.6,-8.0 L152.3,-7.6 L149.0,-7.6 L145.7,-8.0 L142.6,-8.6 L139.7,-9.6 L137.2,-10.8 L135.0,-12.3 L133.4,-13.9 L132.2,-15.8 L131.7,-17.6Z\"/><path class=\"mand2\" d=\"M137.2,-44.4 L135.0,-45.9 L133.4,-47.5 L132.2,-49.3 L131.7,-51.2 L131.7,-53.2 L132.2,-55.1 L133.4,-56.9 L135.0,-58.5 L137.2,-60.0 L139.7,-61.2 L142.6,-62.2 L145.7,-62.9 L149.0,-63.2 L152.4,-63.2 L155.6,-62.9 L158.8,-62.2 L161.6,-61.2 L164.2,-60.0 L166.3,-58.5 L168.0,-56.9 L169.1,-55.1 L169.7,-53.2 L169.7,-51.2 L169.1,-49.3 L168.0,-47.5 L166.3,-45.9 L164.2,-44.4 L161.6,-43.2 L158.8,-42.2 L155.6,-41.5 L152.4,-41.2 L149.0,-41.2 L145.7,-41.5 L142.6,-42.2 L139.7,-43.2Z\"/><path class=\"p1\" d=\"M115.5,-140.4 L116.6,-143.9 L118.7,-147.2 L121.8,-150.3 L125.8,-153.0 L130.5,-155.3 L135.8,-157.1 L141.6,-158.3 L147.6,-158.9 L153.8,-158.9 L159.8,-158.3 L165.6,-157.1 L170.9,-155.3 L175.6,-153.0 L179.6,-150.3 L182.7,-147.2 L184.8,-143.9 L185.8,-140.4 L185.8,-50.4 L184.8,-46.9 L182.7,-43.6 L179.6,-40.5 L175.6,-37.8 L170.9,-35.5 L165.6,-33.7 L159.8,-32.5 L153.8,-31.9 L147.6,-31.9 L141.6,-32.5 L135.8,-33.7 L130.5,-35.5 L125.8,-37.8 L121.8,-40.5 L118.7,-43.6 L116.6,-46.9 L115.5,-50.4Z\"/><path class=\"p1t\" d=\"M125.7,-124.2 L121.8,-126.9 L118.7,-130.0 L116.6,-133.3 L115.5,-136.8 L115.5,-140.4 L116.6,-143.9 L118.7,-147.2 L121.8,-150.3 L125.7,-153.0 L130.5,-155.3 L135.8,-157.1 L141.6,-158.3 L147.6,-158.9 L153.8,-158.9 L159.8,-158.3 L165.6,-157.1 L170.9,-155.3 L175.6,-153.0 L179.6,-150.3 L182.7,-147.2 L184.8,-143.9 L185.8,-140.4 L185.8,-136.8 L184.8,-133.3 L182.7,-130.0 L179.6,-126.9 L175.6,-124.2 L170.9,-121.9 L165.6,-120.1 L159.8,-118.9 L153.8,-118.3 L147.6,-118.3 L141.6,-118.9 L135.8,-120.1 L130.5,-121.9Z\"/><text class=\"qs\" x=\"128.7\" y=\"35.8\" text-anchor=\"end\">nastro = fermo</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-65 -221 421 421\" role=\"img\" aria-label=\"Senza dima: i segnaposto nei fori e l’altro pezzo premuto sopra\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-22.0 L190.5,88.0 L133.4,121.0 L-57.2,11.0Z\"/><path class=\"fe\" d=\"M190.5,110.0 L133.4,143.0 L133.4,121.0 L190.5,88.0Z\"/><path class=\"fl\" d=\"M133.4,143.0 L-57.2,33.0 L-57.2,11.0 L133.4,121.0Z\"/><path class=\"fh\" d=\"M162.9,92.7 L162.4,92.4 L161.9,91.9 L161.6,91.5 L161.4,91.0 L161.3,90.5 L161.4,90.0 L161.6,89.6 L161.9,89.1 L162.4,88.7 L162.9,88.3 L163.5,88.0 L164.3,87.8 L165.0,87.6 L165.9,87.5 L166.7,87.4 L167.6,87.5 L168.4,87.6 L169.2,87.8 L169.9,88.0 L170.5,88.3 L171.1,88.7 L171.5,89.1 L171.8,89.6 L172.0,90.0 L172.1,90.5 L172.0,91.0 L171.8,91.5 L171.5,91.9 L171.1,92.4 L170.5,92.7 L169.9,93.0 L169.2,93.3 L168.4,93.5 L167.6,93.6 L166.7,93.6 L165.9,93.6 L165.0,93.5 L164.3,93.3 L163.5,93.0Z\"/><path class=\"fh\" d=\"M134.3,109.2 L133.8,108.9 L133.3,108.4 L133.0,108.0 L132.8,107.5 L132.7,107.0 L132.8,106.5 L133.0,106.1 L133.3,105.6 L133.8,105.2 L134.3,104.8 L135.0,104.5 L135.7,104.3 L136.5,104.1 L137.3,104.0 L138.1,103.9 L139.0,104.0 L139.8,104.1 L140.6,104.3 L141.3,104.5 L141.9,104.8 L142.5,105.2 L142.9,105.6 L143.3,106.1 L143.5,106.5 L143.5,107.0 L143.5,107.5 L143.3,108.0 L142.9,108.4 L142.5,108.9 L141.9,109.2 L141.3,109.5 L140.6,109.8 L139.8,110.0 L139.0,110.1 L138.1,110.1 L137.3,110.1 L136.5,110.0 L135.7,109.8 L135.0,109.5Z\"/><path class=\"met\" d=\"M159.3,86.0 L159.6,85.2 L160.0,84.5 L160.6,83.9 L161.5,83.3 L162.5,82.8 L163.6,82.5 L164.8,82.2 L166.1,82.1 L167.4,82.1 L168.6,82.2 L169.8,82.5 L171.0,82.8 L171.9,83.3 L172.8,83.9 L173.4,84.5 L173.9,85.2 L174.1,86.0 L174.1,91.1 L173.9,91.9 L173.4,92.6 L172.8,93.2 L171.9,93.8 L171.0,94.2 L169.8,94.6 L168.6,94.9 L167.4,95.0 L166.1,95.0 L164.8,94.9 L163.6,94.6 L162.5,94.2 L161.5,93.8 L160.6,93.2 L160.0,92.6 L159.6,91.9 L159.3,91.1Z\"/><path class=\"met2\" d=\"M161.5,89.4 L160.6,88.8 L160.0,88.2 L159.6,87.5 L159.3,86.7 L159.3,86.0 L159.6,85.2 L160.0,84.5 L160.6,83.9 L161.5,83.3 L162.5,82.8 L163.6,82.5 L164.8,82.2 L166.1,82.1 L167.4,82.1 L168.6,82.2 L169.8,82.5 L171.0,82.8 L171.9,83.3 L172.8,83.9 L173.4,84.5 L173.9,85.2 L174.1,86.0 L174.1,86.7 L173.9,87.5 L173.4,88.2 L172.8,88.8 L171.9,89.4 L171.0,89.9 L169.8,90.2 L168.6,90.5 L167.4,90.6 L166.1,90.6 L164.8,90.5 L163.6,90.2 L162.5,89.9Z\"/><path class=\"met\" d=\"M130.8,102.5 L131.0,101.7 L131.4,101.0 L132.1,100.4 L132.9,99.8 L133.9,99.3 L135.0,99.0 L136.2,98.7 L137.5,98.6 L138.8,98.6 L140.1,98.7 L141.3,99.0 L142.4,99.3 L143.4,99.8 L144.2,100.4 L144.8,101.0 L145.3,101.7 L145.5,102.5 L145.5,107.6 L145.3,108.4 L144.8,109.1 L144.2,109.7 L143.4,110.3 L142.4,110.8 L141.3,111.1 L140.1,111.4 L138.8,111.5 L137.5,111.5 L136.2,111.4 L135.0,111.1 L133.9,110.8 L132.9,110.3 L132.1,109.7 L131.4,109.1 L131.0,108.4 L130.8,107.6Z\"/><path class=\"met2\" d=\"M132.9,105.9 L132.1,105.3 L131.4,104.7 L131.0,104.0 L130.7,103.2 L130.7,102.5 L131.0,101.7 L131.4,101.0 L132.1,100.4 L132.9,99.8 L133.9,99.3 L135.0,99.0 L136.2,98.7 L137.5,98.6 L138.8,98.6 L140.0,98.7 L141.3,99.0 L142.4,99.3 L143.4,99.8 L144.2,100.4 L144.8,101.0 L145.3,101.7 L145.5,102.5 L145.5,103.2 L145.3,104.0 L144.8,104.7 L144.2,105.3 L143.4,105.9 L142.4,106.4 L141.3,106.7 L140.0,107.0 L138.8,107.1 L137.5,107.1 L136.2,107.0 L135.0,106.7 L133.9,106.4Z\"/><path class=\"fe\" d=\"M171.5,-165.0 L190.5,-154.0 L133.4,-121.0 L114.3,-132.0Z\"/><path class=\"fr\" d=\"M190.5,11.0 L133.4,44.0 L133.4,-121.0 L190.5,-154.0Z\"/><path class=\"fl\" d=\"M133.4,44.0 L114.3,33.0 L114.3,-132.0 L133.4,-121.0Z\"/><path class=\"frc\" d=\"M190.5,-22.0 L190.5,27.4\"/><path class=\"frh\" d=\"M190.5,33.0 L187.5,26.7 L193.6,26.7Z\"/><text class=\"qs\" x=\"200.5\" y=\"-28.0\" text-anchor=\"start\">le punte segnano</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-86 -196 380 380\" role=\"img\" aria-label=\"Le spine nei fori e la prova a secco\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-22.0 L190.5,88.0 L133.4,121.0 L-57.2,11.0Z\"/><path class=\"fe\" d=\"M190.5,110.0 L133.4,143.0 L133.4,121.0 L190.5,88.0Z\"/><path class=\"fl\" d=\"M133.4,143.0 L-57.2,33.0 L-57.2,11.0 L133.4,121.0Z\"/><path class=\"fh\" d=\"M162.9,92.7 L162.4,92.4 L161.9,91.9 L161.6,91.5 L161.4,91.0 L161.3,90.5 L161.4,90.0 L161.6,89.6 L161.9,89.1 L162.4,88.7 L162.9,88.3 L163.5,88.0 L164.3,87.8 L165.0,87.6 L165.9,87.5 L166.7,87.4 L167.6,87.5 L168.4,87.6 L169.2,87.8 L169.9,88.0 L170.5,88.3 L171.1,88.7 L171.5,89.1 L171.8,89.6 L172.0,90.0 L172.1,90.5 L172.0,91.0 L171.8,91.5 L171.5,91.9 L171.1,92.4 L170.5,92.7 L169.9,93.0 L169.2,93.3 L168.4,93.5 L167.6,93.6 L166.7,93.6 L165.9,93.6 L165.0,93.5 L164.3,93.3 L163.5,93.0Z\"/><path class=\"fh\" d=\"M134.3,109.2 L133.8,108.9 L133.3,108.4 L133.0,108.0 L132.8,107.5 L132.7,107.0 L132.8,106.5 L133.0,106.1 L133.3,105.6 L133.8,105.2 L134.3,104.8 L135.0,104.5 L135.7,104.3 L136.5,104.1 L137.3,104.0 L138.1,103.9 L139.0,104.0 L139.8,104.1 L140.6,104.3 L141.3,104.5 L141.9,104.8 L142.5,105.2 L142.9,105.6 L143.3,106.1 L143.5,106.5 L143.5,107.0 L143.5,107.5 L143.3,108.0 L142.9,108.4 L142.5,108.9 L141.9,109.2 L141.3,109.5 L140.6,109.8 L139.8,110.0 L139.0,110.1 L138.1,110.1 L137.3,110.1 L136.5,110.0 L135.7,109.8 L135.0,109.5Z\"/><path class=\"fs\" d=\"M161.3,70.7 L161.5,70.1 L161.8,69.6 L162.3,69.2 L162.9,68.8 L163.6,68.4 L164.4,68.1 L165.3,67.9 L166.2,67.8 L167.2,67.8 L168.1,67.9 L169.0,68.1 L169.8,68.4 L170.5,68.8 L171.1,69.2 L171.6,69.6 L171.9,70.1 L172.1,70.7 L172.1,91.0 L171.9,91.6 L171.6,92.1 L171.1,92.5 L170.5,93.0 L169.8,93.3 L169.0,93.6 L168.1,93.8 L167.2,93.8 L166.2,93.8 L165.3,93.8 L164.4,93.6 L163.6,93.3 L162.9,93.0 L162.3,92.5 L161.8,92.1 L161.5,91.6 L161.3,91.0Z\"/><path class=\"fe\" d=\"M162.9,73.2 L162.3,72.7 L161.8,72.3 L161.5,71.8 L161.3,71.2 L161.3,70.7 L161.5,70.1 L161.8,69.6 L162.3,69.2 L162.9,68.8 L163.6,68.4 L164.4,68.1 L165.3,67.9 L166.2,67.9 L167.2,67.9 L168.1,67.9 L169.0,68.1 L169.8,68.4 L170.5,68.8 L171.1,69.2 L171.6,69.6 L171.9,70.1 L172.1,70.7 L172.1,71.2 L171.9,71.8 L171.6,72.3 L171.1,72.7 L170.5,73.2 L169.8,73.5 L169.0,73.8 L168.1,74.0 L167.2,74.0 L166.2,74.0 L165.3,74.0 L164.4,73.8 L163.6,73.5Z\"/><path class=\"fs\" d=\"M132.8,87.2 L132.9,86.6 L133.2,86.1 L133.7,85.7 L134.3,85.2 L135.0,84.9 L135.8,84.6 L136.7,84.4 L137.7,84.3 L138.6,84.3 L139.5,84.4 L140.4,84.6 L141.2,84.9 L141.9,85.2 L142.6,85.7 L143.0,86.1 L143.3,86.6 L143.5,87.2 L143.5,107.5 L143.3,108.1 L143.0,108.6 L142.6,109.0 L141.9,109.5 L141.2,109.8 L140.4,110.1 L139.5,110.3 L138.6,110.3 L137.7,110.3 L136.7,110.3 L135.8,110.1 L135.0,109.8 L134.3,109.5 L133.7,109.0 L133.2,108.6 L132.9,108.1 L132.8,107.5Z\"/><path class=\"fe\" d=\"M134.3,89.7 L133.7,89.2 L133.2,88.8 L132.9,88.3 L132.8,87.7 L132.8,87.2 L132.9,86.6 L133.2,86.1 L133.7,85.7 L134.3,85.2 L135.0,84.9 L135.9,84.6 L136.7,84.4 L137.7,84.4 L138.6,84.4 L139.5,84.4 L140.4,84.6 L141.2,84.9 L141.9,85.2 L142.5,85.7 L143.0,86.1 L143.3,86.6 L143.5,87.2 L143.5,87.7 L143.3,88.3 L143.0,88.8 L142.5,89.2 L141.9,89.7 L141.2,90.0 L140.4,90.3 L139.5,90.5 L138.6,90.5 L137.7,90.5 L136.7,90.5 L135.9,90.3 L135.0,90.0Z\"/><path class=\"fe\" d=\"M171.5,-154.0 L190.5,-143.0 L133.4,-110.0 L114.3,-121.0Z\"/><path class=\"fr\" d=\"M190.5,22.0 L133.4,55.0 L133.4,-110.0 L190.5,-143.0Z\"/><path class=\"fl\" d=\"M133.4,55.0 L114.3,44.0 L114.3,-121.0 L133.4,-110.0Z\"/><path class=\"frc\" d=\"M190.5,-22.0 L190.5,27.4\"/><path class=\"frh\" d=\"M190.5,33.0 L187.5,26.7 L193.6,26.7Z\"/><text class=\"qs\" x=\"200.5\" y=\"-28.0\" text-anchor=\"start\">a secco</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-76 -137 452 452\" role=\"img\" aria-label=\"Poca colla nei fori e sulle spine: deve coprire, non colare\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-26.0 L225.2,104.0 L157.6,143.0 L-67.5,13.0Z\"/><path class=\"fe\" d=\"M225.2,130.0 L157.6,169.0 L157.6,143.0 L225.2,104.0Z\"/><path class=\"fl\" d=\"M157.6,169.0 L-67.5,39.0 L-67.5,13.0 L157.6,143.0Z\"/><path class=\"fh\" d=\"M192.5,109.6 L191.9,109.2 L191.3,108.7 L191.0,108.1 L190.7,107.6 L190.7,107.0 L190.7,106.4 L191.0,105.9 L191.3,105.3 L191.9,104.8 L192.5,104.4 L193.3,104.0 L194.1,103.7 L195.1,103.5 L196.0,103.4 L197.0,103.3 L198.0,103.4 L199.0,103.5 L199.9,103.7 L200.8,104.0 L201.5,104.4 L202.2,104.8 L202.7,105.3 L203.1,105.9 L203.3,106.4 L203.4,107.0 L203.3,107.6 L203.1,108.1 L202.7,108.7 L202.2,109.2 L201.5,109.6 L200.8,110.0 L199.9,110.3 L199.0,110.5 L198.0,110.6 L197.0,110.7 L196.0,110.6 L195.1,110.5 L194.1,110.3 L193.3,110.0Z\"/><path class=\"fh\" d=\"M158.7,129.1 L158.1,128.7 L157.6,128.2 L157.2,127.6 L157.0,127.1 L156.9,126.5 L157.0,125.9 L157.2,125.4 L157.6,124.8 L158.1,124.3 L158.7,123.9 L159.5,123.5 L160.4,123.2 L161.3,123.0 L162.2,122.9 L163.2,122.8 L164.2,122.9 L165.2,123.0 L166.1,123.2 L167.0,123.5 L167.7,123.9 L168.4,124.3 L168.9,124.8 L169.3,125.4 L169.5,125.9 L169.6,126.5 L169.5,127.1 L169.3,127.6 L168.9,128.2 L168.4,128.7 L167.7,129.1 L167.0,129.5 L166.1,129.8 L165.2,130.0 L164.2,130.1 L163.2,130.2 L162.2,130.1 L161.3,130.0 L160.4,129.8 L159.5,129.5Z\"/><path class=\"collab\" d=\"M203.8,110.6 L201.5,110.8 L199.5,112.1 L199.5,112.1 L197.0,111.4 L194.5,112.1 L194.5,112.1 L192.6,110.8 L190.3,110.6 L190.3,110.6 L189.3,109.1 L187.8,108.2 L187.8,108.2 L188.2,106.7 L187.8,105.3 L187.8,105.3 L189.3,104.4 L190.3,102.8 L190.3,102.8 L192.6,102.7 L194.5,101.4 L194.5,101.4 L197.0,102.0 L199.5,101.4 L199.5,101.4 L201.5,102.7 L203.8,102.8 L203.8,102.8 L204.7,104.4 L206.2,105.3 L206.2,105.3 L205.9,106.7 L206.2,108.2 L206.2,108.2 L204.7,109.1 L203.8,110.6\"/><path class=\"colla\" d=\"M203.8,110.6 L201.5,110.8 L199.5,112.1 L199.5,112.1 L197.0,111.4 L194.5,112.1 L194.5,112.1 L192.6,110.8 L190.3,110.6 L190.3,110.6 L189.3,109.1 L187.8,108.2 L187.8,108.2 L188.2,106.7 L187.8,105.3 L187.8,105.3 L189.3,104.4 L190.3,102.8 L190.3,102.8 L192.6,102.7 L194.5,101.4 L194.5,101.4 L197.0,102.0 L199.5,101.4 L199.5,101.4 L201.5,102.7 L203.8,102.8 L203.8,102.8 L204.7,104.4 L206.2,105.3 L206.2,105.3 L205.9,106.7 L206.2,108.2 L206.2,108.2 L204.7,109.1 L203.8,110.6\"/><path class=\"collab\" d=\"M170.0,130.1 L167.7,130.3 L165.7,131.6 L165.7,131.6 L163.2,130.9 L160.8,131.6 L160.8,131.6 L158.8,130.3 L156.5,130.1 L156.5,130.1 L155.6,128.6 L154.0,127.7 L154.0,127.7 L154.4,126.2 L154.0,124.8 L154.0,124.8 L155.6,123.9 L156.5,122.3 L156.5,122.3 L158.8,122.2 L160.8,120.9 L160.8,120.9 L163.2,121.5 L165.7,120.9 L165.7,120.9 L167.7,122.2 L170.0,122.3 L170.0,122.3 L170.9,123.9 L172.5,124.8 L172.5,124.8 L172.1,126.2 L172.5,127.7 L172.5,127.7 L170.9,128.6 L170.0,130.1\"/><path class=\"colla\" d=\"M170.0,130.1 L167.7,130.3 L165.7,131.6 L165.7,131.6 L163.2,130.9 L160.8,131.6 L160.8,131.6 L158.8,130.3 L156.5,130.1 L156.5,130.1 L155.6,128.6 L154.0,127.7 L154.0,127.7 L154.4,126.2 L154.0,124.8 L154.0,124.8 L155.6,123.9 L156.5,122.3 L156.5,122.3 L158.8,122.2 L160.8,120.9 L160.8,120.9 L163.2,121.5 L165.7,120.9 L165.7,120.9 L167.7,122.2 L170.0,122.3 L170.0,122.3 L170.9,123.9 L172.5,124.8 L172.5,124.8 L172.1,126.2 L172.5,127.7 L172.5,127.7 L170.9,128.6 L170.0,130.1\"/><path class=\"fs\" d=\"M-32.6,91.7 L-32.6,90.7 L-32.4,89.7 L-32.0,88.7 L-31.6,87.7 L-31.0,86.7 L-30.4,85.8 L-29.7,85.0 L-28.9,84.4 L-28.1,83.8 L-27.4,83.5 L-26.6,83.3 L-25.9,83.2 L-25.2,83.4 L20.3,109.7 L20.8,110.2 L21.1,110.8 L21.3,111.6 L21.4,112.5 L21.3,113.4 L21.1,114.4 L20.8,115.4 L20.3,116.4 L19.8,117.4 L19.1,118.2 L18.4,119.0 L17.7,119.7 L16.9,120.2 L16.1,120.6 L15.3,120.8 L14.6,120.8 L14.0,120.7 L-31.6,94.4 L-32.0,93.9 L-32.4,93.3 L-32.6,92.5Z\"/><path class=\"fe\" d=\"M21.4,112.5 L21.3,113.4 L21.1,114.4 L20.8,115.4 L20.3,116.4 L19.8,117.4 L19.1,118.3 L18.4,119.0 L17.7,119.7 L16.9,120.2 L16.1,120.6 L15.3,120.8 L14.6,120.9 L14.0,120.7 L13.4,120.4 L13.0,119.9 L12.7,119.3 L12.5,118.5 L12.4,117.6 L12.5,116.7 L12.7,115.7 L13.0,114.7 L13.4,113.7 L14.0,112.7 L14.6,111.8 L15.3,111.1 L16.1,110.4 L16.9,109.8 L17.7,109.5 L18.4,109.3 L19.1,109.2 L19.8,109.4 L20.3,109.7 L20.8,110.2 L21.1,110.8 L21.3,111.6Z\"/><path class=\"collab\" d=\"M-25.9,84.8 L-21.9,88.3 L-17.2,90.5 L-12.1,92.0 L-7.3,94.2 L-3.3,97.7 L0.6,101.2 L5.3,103.6 L10.4,105.1 L14.6,108.2\"/><path class=\"colla\" d=\"M-25.9,84.8 L-21.9,88.3 L-17.2,90.5 L-12.1,92.0 L-7.3,94.2 L-3.3,97.7 L0.6,101.2 L5.3,103.6 L10.4,105.1 L14.6,108.2\"/><path class=\"fs\" d=\"M-55.2,104.7 L-55.1,103.7 L-54.9,102.7 L-54.6,101.7 L-54.1,100.7 L-53.6,99.7 L-52.9,98.8 L-52.2,98.0 L-51.4,97.4 L-50.7,96.8 L-49.9,96.5 L-49.1,96.3 L-48.4,96.2 L-47.8,96.4 L-47.2,96.7 L-2.7,122.4 L-2.2,122.7 L-1.7,123.2 L-1.4,123.8 L-1.2,124.6 L-1.1,125.5 L-1.2,126.4 L-1.4,127.4 L-1.7,128.4 L-2.2,129.4 L-2.7,130.4 L-3.4,131.2 L-4.1,132.1 L-4.8,132.7 L-5.6,133.2 L-6.4,133.6 L-7.2,133.8 L-7.9,133.8 L-8.5,133.7 L-9.1,133.4 L-53.6,107.7 L-54.1,107.4 L-54.6,106.9 L-54.9,106.3 L-55.1,105.5Z\"/><path class=\"fe\" d=\"M-1.1,125.5 L-1.2,126.4 L-1.4,127.4 L-1.7,128.4 L-2.2,129.4 L-2.7,130.4 L-3.4,131.3 L-4.1,132.0 L-4.8,132.7 L-5.6,133.2 L-6.4,133.6 L-7.2,133.8 L-7.9,133.9 L-8.5,133.7 L-9.1,133.4 L-9.5,132.9 L-9.9,132.3 L-10.1,131.5 L-10.1,130.7 L-10.1,129.7 L-9.9,128.7 L-9.5,127.7 L-9.1,126.7 L-8.5,125.7 L-7.9,124.8 L-7.2,124.1 L-6.4,123.4 L-5.6,122.8 L-4.8,122.5 L-4.1,122.3 L-3.4,122.2 L-2.7,122.4 L-2.2,122.7 L-1.7,123.2 L-1.4,123.8 L-1.2,124.6Z\"/><path class=\"collab\" d=\"M-48.4,97.8 L-44.4,101.3 L-39.7,103.5 L-34.6,105.0 L-29.9,107.2 L-25.8,110.7 L-21.9,114.2 L-17.3,116.6 L-12.1,118.1 L-7.9,121.2\"/><path class=\"colla\" d=\"M-48.4,97.8 L-44.4,101.3 L-39.7,103.5 L-34.6,105.0 L-29.9,107.2 L-25.8,110.7 L-21.9,114.2 L-17.3,116.6 L-12.1,118.1 L-7.9,121.2\"/><path class=\"bianco\" d=\"M19.7,63.7 L20.4,61.2 L21.9,58.8 L24.2,56.6 L27.0,54.6 L30.4,53.0 L34.3,51.7 L38.4,50.8 L42.8,50.4 L47.2,50.4 L51.6,50.8 L55.8,51.7 L59.6,53.0 L63.0,54.6 L65.9,56.6 L68.1,58.8 L69.6,61.2 L70.4,63.7 L70.4,157.3 L69.6,159.8 L68.1,162.2 L65.9,164.4 L63.0,166.4 L59.6,168.1 L55.8,169.3 L51.6,170.2 L47.2,170.7 L42.8,170.7 L38.4,170.2 L34.3,169.3 L30.4,168.1 L27.0,166.4 L24.2,164.4 L21.9,162.2 L20.4,159.8 L19.7,157.3Z\"/><path class=\"bianco2\" d=\"M27.0,75.4 L24.2,73.4 L21.9,71.2 L20.4,68.8 L19.7,66.3 L19.7,63.7 L20.4,61.2 L21.9,58.8 L24.2,56.6 L27.0,54.6 L30.4,53.0 L34.3,51.7 L38.4,50.8 L42.8,50.3 L47.3,50.3 L51.6,50.8 L55.8,51.7 L59.6,53.0 L63.0,54.6 L65.9,56.6 L68.1,58.8 L69.6,61.2 L70.4,63.7 L70.4,66.3 L69.6,68.8 L68.1,71.2 L65.9,73.4 L63.0,75.4 L59.6,77.0 L55.8,78.3 L51.6,79.2 L47.3,79.7 L42.8,79.7 L38.4,79.2 L34.3,78.3 L30.4,77.0Z\"/><path class=\"bianco2\" d=\"M35.5,35.9 L35.8,35.0 L36.4,34.1 L37.2,33.2 L38.3,32.5 L39.5,31.9 L41.0,31.4 L42.6,31.1 L44.2,30.9 L45.9,30.9 L47.5,31.1 L49.1,31.4 L50.5,31.9 L51.8,32.5 L52.9,33.2 L53.7,34.1 L54.3,35.0 L54.5,35.9 L54.5,65.5 L54.3,66.4 L53.7,67.3 L52.9,68.2 L51.8,68.9 L50.5,69.5 L49.1,70.0 L47.5,70.3 L45.9,70.5 L44.2,70.5 L42.6,70.3 L41.0,70.0 L39.5,69.5 L38.3,68.9 L37.2,68.2 L36.4,67.3 L35.8,66.4 L35.5,65.5Z\"/><path class=\"bianco2\" d=\"M38.3,40.3 L37.2,39.6 L36.4,38.7 L35.8,37.8 L35.5,36.9 L35.5,35.9 L35.8,35.0 L36.4,34.1 L37.2,33.2 L38.3,32.5 L39.6,31.9 L41.0,31.4 L42.6,31.1 L44.2,30.9 L45.9,30.9 L47.5,31.1 L49.1,31.4 L50.5,31.9 L51.8,32.5 L52.9,33.2 L53.7,34.1 L54.3,35.0 L54.5,35.9 L54.5,36.9 L54.3,37.8 L53.7,38.7 L52.9,39.6 L51.8,40.3 L50.5,40.9 L49.1,41.4 L47.5,41.7 L45.9,41.9 L44.2,41.9 L42.6,41.7 L41.0,41.4 L39.6,40.9Z\"/><text class=\"qs\" x=\"147.6\" y=\"199.0\" text-anchor=\"start\">deve coprire, non colare</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-77 -166 380 380\" role=\"img\" aria-label=\"Il giunto stretto col morsetto, a pressione uguale, finché la colla asciuga\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"met\" d=\"M141.2,102.5 L151.6,108.5 L79.7,150.0 L69.3,144.0Z\"/><path class=\"met2\" d=\"M151.6,120.5 L79.7,162.0 L79.7,150.0 L151.6,108.5Z\"/><path class=\"met3\" d=\"M79.7,162.0 L69.3,156.0 L69.3,144.0 L79.7,150.0Z\"/><path class=\"met\" d=\"M81.4,138.0 L90.1,143.0 L83.1,147.0 L74.5,142.0Z\"/><path class=\"met2\" d=\"M90.1,155.0 L83.1,159.0 L83.1,147.0 L90.1,143.0Z\"/><path class=\"met3\" d=\"M83.1,159.0 L74.5,154.0 L74.5,142.0 L83.1,147.0Z\"/><path class=\"ft\" d=\"M0.0,-20.0 L173.2,80.0 L121.2,110.0 L-52.0,10.0Z\"/><path class=\"fe\" d=\"M173.2,100.0 L121.2,130.0 L121.2,110.0 L173.2,80.0Z\"/><path class=\"fl\" d=\"M121.2,130.0 L-52.0,30.0 L-52.0,10.0 L121.2,110.0Z\"/><path class=\"fe\" d=\"M155.9,-80.0 L173.2,-70.0 L121.2,-40.0 L103.9,-50.0Z\"/><path class=\"fr\" d=\"M173.2,80.0 L121.2,110.0 L121.2,-40.0 L173.2,-70.0Z\"/><path class=\"fl\" d=\"M121.2,110.0 L103.9,100.0 L103.9,-50.0 L121.2,-40.0Z\"/><path class=\"met\" d=\"M141.2,-89.5 L151.6,-83.5 L79.7,-42.0 L69.3,-48.0Z\"/><path class=\"met2\" d=\"M151.6,-73.5 L79.7,-32.0 L79.7,-42.0 L151.6,-83.5Z\"/><path class=\"met3\" d=\"M79.7,-32.0 L69.3,-38.0 L69.3,-48.0 L79.7,-42.0Z\"/><path class=\"met2\" d=\"M134.9,-72.2 L135.0,-72.5 L135.2,-72.9 L135.6,-73.2 L136.0,-73.5 L136.5,-73.7 L137.0,-73.9 L137.6,-74.0 L138.2,-74.1 L138.9,-74.1 L139.5,-74.0 L140.1,-73.9 L140.7,-73.7 L141.2,-73.5 L141.6,-73.2 L141.9,-72.9 L142.1,-72.5 L142.2,-72.2 L142.2,-62.8 L142.1,-62.5 L141.9,-62.1 L141.6,-61.8 L141.2,-61.5 L140.7,-61.3 L140.1,-61.1 L139.5,-61.0 L138.9,-60.9 L138.2,-60.9 L137.6,-61.0 L137.0,-61.1 L136.5,-61.3 L136.0,-61.5 L135.6,-61.8 L135.2,-62.1 L135.0,-62.5 L134.9,-62.8Z\"/><path class=\"met\" d=\"M127.6,-63.5 L127.9,-64.7 L128.6,-65.7 L129.5,-66.7 L130.8,-67.5 L132.2,-68.2 L133.9,-68.8 L135.7,-69.2 L137.6,-69.3 L139.5,-69.3 L141.4,-69.2 L143.2,-68.8 L144.9,-68.2 L146.4,-67.5 L147.6,-66.7 L148.6,-65.7 L149.2,-64.7 L149.5,-63.5 L149.5,-59.5 L149.2,-58.4 L148.6,-57.3 L147.6,-56.4 L146.4,-55.5 L144.9,-54.8 L143.2,-54.2 L141.4,-53.9 L139.5,-53.7 L137.6,-53.7 L135.7,-53.9 L133.9,-54.2 L132.2,-54.8 L130.8,-55.5 L129.5,-56.4 L128.6,-57.3 L127.9,-58.4 L127.6,-59.5Z\"/><path class=\"met\" d=\"M130.8,-58.5 L129.5,-59.3 L128.6,-60.3 L127.9,-61.4 L127.6,-62.4 L127.6,-63.6 L127.9,-64.6 L128.6,-65.7 L129.5,-66.7 L130.8,-67.5 L132.2,-68.2 L133.9,-68.8 L135.7,-69.1 L137.6,-69.3 L139.5,-69.3 L141.4,-69.1 L143.2,-68.8 L144.9,-68.2 L146.4,-67.5 L147.6,-66.7 L148.6,-65.7 L149.2,-64.6 L149.5,-63.6 L149.5,-62.4 L149.2,-61.4 L148.6,-60.3 L147.6,-59.3 L146.4,-58.5 L144.9,-57.8 L143.2,-57.2 L141.4,-56.9 L139.5,-56.7 L137.6,-56.7 L135.7,-56.9 L133.9,-57.2 L132.2,-57.8Z\"/><path class=\"met\" d=\"M81.4,-62.0 L90.1,-57.0 L83.1,-53.0 L74.5,-58.0Z\"/><path class=\"met2\" d=\"M90.1,155.0 L83.1,159.0 L83.1,-53.0 L90.1,-57.0Z\"/><path class=\"met3\" d=\"M83.1,159.0 L74.5,154.0 L74.5,-58.0 L83.1,-53.0Z\"/><path class=\"man\" d=\"M132.5,-110.3 L132.7,-110.9 L133.0,-111.5 L133.6,-112.0 L134.2,-112.5 L135.1,-112.9 L136.0,-113.2 L137.0,-113.4 L138.0,-113.5 L139.1,-113.5 L140.2,-113.4 L141.2,-113.2 L142.1,-112.9 L142.9,-112.5 L143.6,-112.0 L144.1,-111.5 L144.5,-110.9 L144.7,-110.3 L144.7,-81.7 L144.5,-81.1 L144.1,-80.5 L143.6,-80.0 L142.9,-79.5 L142.1,-79.1 L141.2,-78.8 L140.2,-78.6 L139.1,-78.5 L138.0,-78.5 L137.0,-78.6 L136.0,-78.8 L135.1,-79.1 L134.2,-79.5 L133.6,-80.0 L133.0,-80.5 L132.7,-81.1 L132.5,-81.7Z\"/><path class=\"mant\" d=\"M134.2,-107.5 L133.5,-108.0 L133.0,-108.5 L132.6,-109.1 L132.5,-109.7 L132.5,-110.3 L132.6,-110.9 L133.0,-111.5 L133.5,-112.0 L134.2,-112.5 L135.1,-112.9 L136.0,-113.2 L137.0,-113.4 L138.0,-113.5 L139.1,-113.5 L140.1,-113.4 L141.2,-113.2 L142.1,-112.9 L142.9,-112.5 L143.6,-112.0 L144.1,-111.5 L144.5,-110.9 L144.7,-110.3 L144.7,-109.7 L144.5,-109.1 L144.1,-108.5 L143.6,-108.0 L142.9,-107.5 L142.1,-107.1 L141.2,-106.8 L140.1,-106.6 L139.1,-106.5 L138.0,-106.5 L137.0,-106.6 L136.0,-106.8 L135.1,-107.1Z\"/><text class=\"qs\" x=\"131.2\" y=\"144.0\" text-anchor=\"start\">di solito 24 ore</text></svg>"
  ],
  "lamella": [
   "<svg class=\"iso passo-dis\" viewBox=\"-147 -104 383 383\" role=\"img\" aria-label=\"Un segno a matita a cavallo del giunto per ogni lamella\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-20.0 L173.2,80.0 L103.9,120.0 L-69.3,20.0Z\"/><path class=\"fe\" d=\"M173.2,100.0 L103.9,140.0 L103.9,120.0 L173.2,80.0Z\"/><path class=\"fl\" d=\"M103.9,140.0 L-69.3,40.0 L-69.3,20.0 L103.9,120.0Z\"/><path class=\"ft\" d=\"M-69.3,20.0 L103.9,120.0 L34.6,160.0 L-138.6,60.0Z\"/><path class=\"fe\" d=\"M103.9,140.0 L34.6,180.0 L34.6,160.0 L103.9,120.0Z\"/><path class=\"fl\" d=\"M34.6,180.0 L-138.6,80.0 L-138.6,60.0 L34.6,160.0Z\"/><path class=\"mk\" d=\"M-10.4,36.0 L-41.6,54.0\"/><path class=\"mk\" d=\"M76.2,86.0 L45.0,104.0\"/><text class=\"qs\" x=\"44.6\" y=\"192.0\" text-anchor=\"start\">un segno per lamella</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-158 -148 380 380\" role=\"img\" aria-label=\"La fresatrice regolata sulla misura della lamella: 0, 10 o 20\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"p1t\" d=\"M0.0,-78.0 L146.4,6.5 L67.5,52.0 L-78.8,-32.5Z\"/><path class=\"p1\" d=\"M146.4,84.5 L67.5,130.0 L67.5,52.0 L146.4,6.5Z\"/><path class=\"p1\" d=\"M67.5,130.0 L-78.8,45.5 L-78.8,-32.5 L67.5,52.0Z\"/><path class=\"ac\" d=\"M144.1,10.4 L150.9,14.3 L76.6,57.2 L69.8,53.3Z\"/><path class=\"ac\" d=\"M150.9,87.1 L76.6,130.0 L76.6,57.2 L150.9,14.3Z\"/><path class=\"ac2\" d=\"M76.6,130.0 L69.8,126.1 L69.8,53.3 L76.6,57.2Z\"/><path class=\"fh\" d=\"M130.8,65.1 L97.0,84.6 L97.0,79.4 L130.8,59.9Z\"/><path class=\"man\" d=\"M-15.0,-40.7 L-14.4,-42.7 L-13.1,-44.7 L-11.3,-46.5 L-9.0,-48.1 L-6.2,-49.4 L-3.1,-50.5 L0.3,-51.2 L3.8,-51.5 L7.4,-51.5 L11.0,-51.2 L14.4,-50.5 L17.5,-49.4 L20.3,-48.1 L22.6,-46.5 L24.4,-44.7 L25.6,-42.7 L26.2,-40.7 L26.2,-28.2 L25.6,-26.2 L24.4,-24.2 L22.6,-22.4 L20.3,-20.8 L17.5,-19.5 L14.4,-18.4 L11.0,-17.7 L7.4,-17.4 L3.8,-17.4 L0.3,-17.7 L-3.1,-18.4 L-6.2,-19.5 L-9.0,-20.8 L-11.3,-22.4 L-13.1,-24.2 L-14.4,-26.2 L-15.0,-28.2Z\"/><path class=\"mant\" d=\"M-9.0,-31.2 L-11.3,-32.8 L-13.1,-34.6 L-14.4,-36.6 L-15.0,-38.6 L-15.0,-40.7 L-14.4,-42.7 L-13.1,-44.7 L-11.3,-46.5 L-9.0,-48.1 L-6.2,-49.4 L-3.1,-50.5 L0.3,-51.2 L3.8,-51.6 L7.4,-51.6 L11.0,-51.2 L14.4,-50.5 L17.5,-49.4 L20.3,-48.1 L22.6,-46.5 L24.4,-44.7 L25.6,-42.7 L26.2,-40.7 L26.2,-38.6 L25.6,-36.6 L24.4,-34.6 L22.6,-32.8 L20.3,-31.2 L17.5,-29.9 L14.4,-28.8 L11.0,-28.1 L7.4,-27.7 L3.8,-27.7 L0.3,-28.1 L-3.1,-28.8 L-6.2,-29.9Z\"/><text class=\"q\" x=\"5.6\" y=\"-55.7\" text-anchor=\"middle\">0 · 10 · 20</text><path class=\"ft\" d=\"M-87.8,100.1 L-87.5,103.7 L-86.5,107.2 L-85.0,110.6 L-82.9,114.0 L-80.3,117.2 L-77.1,120.3 L-73.4,123.1 L-69.2,125.8 L-64.7,128.2 L-59.7,130.3 L-54.4,132.1 L-48.8,133.7 L-43.0,134.9 L-37.0,135.8 L-30.9,136.3 L-24.8,136.5 L-25.1,132.9 L-26.0,129.4 L-27.6,126.0 L-29.7,122.6 L-32.3,119.4 L-35.5,116.3 L-39.2,113.5 L-43.3,110.8 L-47.9,108.4 L-52.9,106.3 L-58.2,104.5 L-63.7,102.9 L-69.6,101.7 L-75.5,100.8 L-81.6,100.3Z\"/><path class=\"fl\" d=\"M-87.8,105.3 L-87.5,108.9 L-87.5,103.7 L-87.8,100.1Z\"/><path class=\"fl\" d=\"M-87.5,108.9 L-86.5,112.4 L-86.5,107.2 L-87.5,103.7Z\"/><path class=\"fl\" d=\"M-86.5,112.4 L-85.0,115.8 L-85.0,110.6 L-86.5,107.2Z\"/><path class=\"fl\" d=\"M-85.0,115.8 L-82.9,119.2 L-82.9,114.0 L-85.0,110.6Z\"/><path class=\"fl\" d=\"M-82.9,119.2 L-80.3,122.4 L-80.3,117.2 L-82.9,114.0Z\"/><path class=\"fl\" d=\"M-80.3,122.4 L-77.1,125.5 L-77.1,120.3 L-80.3,117.2Z\"/><path class=\"fl\" d=\"M-77.1,125.5 L-73.4,128.3 L-73.4,123.1 L-77.1,120.3Z\"/><path class=\"fl\" d=\"M-73.4,128.3 L-69.2,131.0 L-69.2,125.8 L-73.4,123.1Z\"/><path class=\"fl\" d=\"M-69.2,131.0 L-64.7,133.4 L-64.7,128.2 L-69.2,125.8Z\"/><path class=\"fl\" d=\"M-64.7,133.4 L-59.7,135.5 L-59.7,130.3 L-64.7,128.2Z\"/><path class=\"fl\" d=\"M-59.7,135.5 L-54.4,137.3 L-54.4,132.1 L-59.7,130.3Z\"/><path class=\"fl\" d=\"M-54.4,137.3 L-48.8,138.9 L-48.8,133.7 L-54.4,132.1Z\"/><path class=\"fl\" d=\"M-48.8,138.9 L-43.0,140.1 L-43.0,134.9 L-48.8,133.7Z\"/><path class=\"fl\" d=\"M-43.0,140.1 L-37.0,141.0 L-37.0,135.8 L-43.0,134.9Z\"/><path class=\"fl\" d=\"M-37.0,141.0 L-30.9,141.5 L-30.9,136.3 L-37.0,135.8Z\"/><path class=\"fl\" d=\"M-30.9,141.5 L-24.8,141.7 L-24.8,136.5 L-30.9,136.3Z\"/><text class=\"qs\" x=\"-14.8\" y=\"157.7\" text-anchor=\"start\">lamella 20</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-209 -125 380 380\" role=\"img\" aria-label=\"Il segno della macchina sul segno a matita; quando gira al massimo, la macchina si spinge dentro\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-18.0 L155.9,72.0 L93.5,108.0 L-62.4,18.0Z\"/><path class=\"fe\" d=\"M155.9,90.0 L93.5,126.0 L93.5,108.0 L155.9,72.0Z\"/><path class=\"fl\" d=\"M93.5,126.0 L-62.4,36.0 L-62.4,18.0 L93.5,108.0Z\"/><path class=\"mk\" d=\"M-9.4,32.4 L-23.4,40.5\"/><path class=\"ac\" d=\"M-50.7,4.0 L3.9,35.5 L-0.8,38.2 L-55.3,6.8Z\"/><path class=\"ac\" d=\"M3.9,86.0 L-0.8,88.7 L-0.8,38.2 L3.9,35.5Z\"/><path class=\"ac2\" d=\"M-0.8,88.7 L-55.3,57.2 L-55.3,6.8 L-0.8,38.2Z\"/><path class=\"p1t\" d=\"M-55.3,5.0 L-0.8,36.5 L-102.1,94.9 L-156.7,63.5Z\"/><path class=\"p1\" d=\"M-0.8,90.5 L-102.1,148.9 L-102.1,94.9 L-0.8,36.5Z\"/><path class=\"p1\" d=\"M-102.1,148.9 L-156.7,117.5 L-156.7,63.5 L-102.1,94.9Z\"/><path class=\"man\" d=\"M-68.8,28.1 L-68.4,26.7 L-67.5,25.3 L-66.3,24.1 L-64.7,22.9 L-62.8,22.0 L-60.6,21.3 L-58.3,20.8 L-55.8,20.6 L-53.3,20.6 L-50.9,20.8 L-48.5,21.3 L-46.3,22.0 L-44.4,22.9 L-42.8,24.1 L-41.6,25.3 L-40.7,26.7 L-40.3,28.1 L-40.3,36.7 L-40.7,38.1 L-41.6,39.5 L-42.8,40.8 L-44.4,41.9 L-46.3,42.8 L-48.5,43.5 L-50.9,44.0 L-53.3,44.2 L-55.8,44.2 L-58.3,44.0 L-60.6,43.5 L-62.8,42.8 L-64.7,41.9 L-66.3,40.8 L-67.5,39.5 L-68.4,38.1 L-68.8,36.7Z\"/><path class=\"mant\" d=\"M-64.7,34.6 L-66.3,33.5 L-67.5,32.3 L-68.4,30.9 L-68.8,29.5 L-68.8,28.1 L-68.4,26.7 L-67.5,25.3 L-66.3,24.1 L-64.7,23.0 L-62.8,22.0 L-60.6,21.3 L-58.3,20.8 L-55.8,20.6 L-53.3,20.6 L-50.9,20.8 L-48.5,21.3 L-46.3,22.0 L-44.4,23.0 L-42.8,24.1 L-41.6,25.3 L-40.7,26.7 L-40.3,28.1 L-40.3,29.5 L-40.7,30.9 L-41.6,32.3 L-42.8,33.5 L-44.4,34.6 L-46.3,35.6 L-48.5,36.3 L-50.9,36.8 L-53.3,37.0 L-55.8,37.0 L-58.3,36.8 L-60.6,36.3 L-62.8,35.6Z\"/><path class=\"mk\" d=\"M-28.1,20.7 L-42.1,28.8\"/><path class=\"frc\" d=\"M-194.9,130.5 L-152.9,106.3\"/><path class=\"frh\" d=\"M-148.1,103.5 L-152.0,109.3 L-155.1,104.0Z\"/><text class=\"qs\" x=\"-184.9\" y=\"126.5\" text-anchor=\"start\">a pieno giro, poi spingi</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-199 -87 380 380\" role=\"img\" aria-label=\"Le lamelle nelle fessure del primo pezzo; l’altro pezzo si avvicina per la prova a secco\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-20.0 L173.2,80.0 L103.9,120.0 L-69.3,20.0Z\"/><path class=\"fe\" d=\"M173.2,100.0 L103.9,140.0 L103.9,120.0 L173.2,80.0Z\"/><path class=\"fl\" d=\"M103.9,140.0 L-69.3,40.0 L-69.3,20.0 L103.9,120.0Z\"/><path class=\"fh\" d=\"M-52.1,42.1 L-0.2,72.1 L-0.2,68.1 L-52.1,38.1Z\"/><path class=\"fh\" d=\"M34.5,92.1 L86.4,122.1 L86.4,118.1 L34.5,88.1Z\"/><path class=\"ft\" d=\"M-50.2,39.0 L-50.0,41.7 L-49.2,44.5 L-48.1,47.1 L-46.5,49.7 L-44.4,52.2 L-42.0,54.5 L-39.1,56.7 L-35.9,58.8 L-32.4,60.6 L-28.6,62.2 L-24.5,63.6 L-20.2,64.8 L-15.8,65.8 L-11.2,66.4 L-6.5,66.9 L-1.7,67.0Z\"/><path class=\"fl\" d=\"M-50.2,43.0 L-50.0,45.7 L-50.0,41.7 L-50.2,39.0Z\"/><path class=\"fl\" d=\"M-50.0,45.7 L-49.2,48.5 L-49.2,44.5 L-50.0,41.7Z\"/><path class=\"fl\" d=\"M-49.2,48.5 L-48.1,51.1 L-48.1,47.1 L-49.2,44.5Z\"/><path class=\"fl\" d=\"M-48.1,51.1 L-46.5,53.7 L-46.5,49.7 L-48.1,47.1Z\"/><path class=\"fl\" d=\"M-46.5,53.7 L-44.4,56.2 L-44.4,52.2 L-46.5,49.7Z\"/><path class=\"fl\" d=\"M-44.4,56.2 L-42.0,58.5 L-42.0,54.5 L-44.4,52.2Z\"/><path class=\"fl\" d=\"M-42.0,58.5 L-39.1,60.7 L-39.1,56.7 L-42.0,54.5Z\"/><path class=\"fl\" d=\"M-39.1,60.7 L-35.9,62.8 L-35.9,58.8 L-39.1,56.7Z\"/><path class=\"fl\" d=\"M-35.9,62.8 L-32.4,64.6 L-32.4,60.6 L-35.9,58.8Z\"/><path class=\"fl\" d=\"M-32.4,64.6 L-28.6,66.2 L-28.6,62.2 L-32.4,60.6Z\"/><path class=\"fl\" d=\"M-28.6,66.2 L-24.5,67.6 L-24.5,63.6 L-28.6,62.2Z\"/><path class=\"fl\" d=\"M-24.5,67.6 L-20.2,68.8 L-20.2,64.8 L-24.5,63.6Z\"/><path class=\"fl\" d=\"M-20.2,68.8 L-15.8,69.8 L-15.8,65.8 L-20.2,64.8Z\"/><path class=\"fl\" d=\"M-15.8,69.8 L-11.2,70.4 L-11.2,66.4 L-15.8,65.8Z\"/><path class=\"fl\" d=\"M-11.2,70.4 L-6.5,70.9 L-6.5,66.9 L-11.2,66.4Z\"/><path class=\"fl\" d=\"M-6.5,70.9 L-1.7,71.0 L-1.7,67.0 L-6.5,66.9Z\"/><path class=\"ft\" d=\"M36.4,89.0 L36.6,91.7 L37.4,94.5 L38.5,97.1 L40.1,99.7 L42.2,102.2 L44.6,104.5 L47.5,106.7 L50.7,108.8 L54.2,110.6 L58.0,112.2 L62.1,113.6 L66.4,114.8 L70.8,115.8 L75.4,116.4 L80.1,116.9 L84.9,117.0Z\"/><path class=\"fl\" d=\"M36.4,93.0 L36.6,95.7 L36.6,91.7 L36.4,89.0Z\"/><path class=\"fl\" d=\"M36.6,95.7 L37.4,98.5 L37.4,94.5 L36.6,91.7Z\"/><path class=\"fl\" d=\"M37.4,98.5 L38.5,101.1 L38.5,97.1 L37.4,94.5Z\"/><path class=\"fl\" d=\"M38.5,101.1 L40.1,103.7 L40.1,99.7 L38.5,97.1Z\"/><path class=\"fl\" d=\"M40.1,103.7 L42.2,106.2 L42.2,102.2 L40.1,99.7Z\"/><path class=\"fl\" d=\"M42.2,106.2 L44.6,108.5 L44.6,104.5 L42.2,102.2Z\"/><path class=\"fl\" d=\"M44.6,108.5 L47.5,110.7 L47.5,106.7 L44.6,104.5Z\"/><path class=\"fl\" d=\"M47.5,110.7 L50.7,112.8 L50.7,108.8 L47.5,106.7Z\"/><path class=\"fl\" d=\"M50.7,112.8 L54.2,114.6 L54.2,110.6 L50.7,108.8Z\"/><path class=\"fl\" d=\"M54.2,114.6 L58.0,116.2 L58.0,112.2 L54.2,110.6Z\"/><path class=\"fl\" d=\"M58.0,116.2 L62.1,117.6 L62.1,113.6 L58.0,112.2Z\"/><path class=\"fl\" d=\"M62.1,117.6 L66.4,118.8 L66.4,114.8 L62.1,113.6Z\"/><path class=\"fl\" d=\"M66.4,118.8 L70.8,119.8 L70.8,115.8 L66.4,114.8Z\"/><path class=\"fl\" d=\"M70.8,119.8 L75.4,120.4 L75.4,116.4 L70.8,115.8Z\"/><path class=\"fl\" d=\"M75.4,120.4 L80.1,120.9 L80.1,116.9 L75.4,116.4Z\"/><path class=\"fl\" d=\"M80.1,120.9 L84.9,121.0 L84.9,117.0 L80.1,116.9Z\"/><path class=\"ft\" d=\"M-121.2,50.0 L52.0,150.0 L-17.3,190.0 L-190.5,90.0Z\"/><path class=\"fe\" d=\"M52.0,170.0 L-17.3,210.0 L-17.3,190.0 L52.0,150.0Z\"/><path class=\"fl\" d=\"M-17.3,210.0 L-190.5,110.0 L-190.5,90.0 L-17.3,190.0Z\"/><path class=\"frc\" d=\"M-138.6,150.0 L-119.2,138.8\"/><path class=\"frh\" d=\"M-114.3,136.0 L-118.3,141.8 L-121.3,136.5Z\"/><text class=\"qs\" x=\"-7.3\" y=\"222.0\" text-anchor=\"start\">prova a secco</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-147 -104 383 383\" role=\"img\" aria-label=\"Colla, morsetti e il giunto chiuso: la lamella si gonfia e lo stringe\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"met\" d=\"M104.8,34.5 L120.4,43.5 L-70.1,153.5 L-85.7,144.5Z\"/><path class=\"met2\" d=\"M120.4,53.5 L-70.1,163.5 L-70.1,153.5 L120.4,43.5Z\"/><path class=\"met3\" d=\"M-70.1,163.5 L-85.7,154.5 L-85.7,144.5 L-70.1,153.5Z\"/><path class=\"met\" d=\"M90.9,12.5 L106.5,21.5 L94.4,28.5 L78.8,19.5Z\"/><path class=\"met2\" d=\"M106.5,51.5 L94.4,58.5 L94.4,28.5 L106.5,21.5Z\"/><path class=\"met3\" d=\"M94.4,58.5 L78.8,49.5 L78.8,19.5 L94.4,28.5Z\"/><path class=\"ft\" d=\"M0.0,-20.0 L173.2,80.0 L103.9,120.0 L-69.3,20.0Z\"/><path class=\"fe\" d=\"M173.2,100.0 L103.9,140.0 L103.9,120.0 L173.2,80.0Z\"/><path class=\"fl\" d=\"M103.9,140.0 L-69.3,40.0 L-69.3,20.0 L103.9,120.0Z\"/><path class=\"ft\" d=\"M-69.3,20.0 L103.9,120.0 L34.6,160.0 L-138.6,60.0Z\"/><path class=\"fe\" d=\"M103.9,140.0 L34.6,180.0 L34.6,160.0 L103.9,120.0Z\"/><path class=\"fl\" d=\"M34.6,180.0 L-138.6,80.0 L-138.6,60.0 L34.6,160.0Z\"/><path class=\"met\" d=\"M-59.8,99.5 L-44.2,108.5 L-56.3,115.5 L-71.9,106.5Z\"/><path class=\"met2\" d=\"M-44.2,138.5 L-56.3,145.5 L-56.3,115.5 L-44.2,108.5Z\"/><path class=\"met3\" d=\"M-56.3,145.5 L-71.9,136.5 L-71.9,106.5 L-56.3,115.5Z\"/><path class=\"collab\" d=\"M-65.3,21.3 L-61.4,24.7 L-56.9,27.0 L-51.9,28.4 L-47.2,30.5 L-43.3,33.7 L-39.5,37.2 L-35.1,39.8 L-30.2,41.3 L-25.4,43.1 L-21.3,46.1 L-17.5,49.7 L-13.3,52.5 L-8.5,54.2 L-3.5,55.8 L0.7,58.5 L4.5,62.1 L8.5,65.2 L13.3,67.1 L18.3,68.6 L22.7,71.0 L26.5,74.5 L30.4,77.8 L35.0,79.9 L40.0,81.4 L44.6,83.5 L48.5,86.9 L52.4,90.3 L56.8,92.8 L61.8,94.3 L66.5,96.1 L70.6,99.2 L74.3,102.8 L78.6,105.5 L83.5,107.1 L88.4,108.8 L92.6,111.7 L96.3,115.3 L101.0,117.3\"/><path class=\"colla\" d=\"M-65.3,21.3 L-61.4,24.7 L-56.9,27.0 L-51.9,28.4 L-47.2,30.5 L-43.3,33.7 L-39.5,37.2 L-35.1,39.8 L-30.2,41.3 L-25.4,43.1 L-21.3,46.1 L-17.5,49.7 L-13.3,52.5 L-8.5,54.2 L-3.5,55.8 L0.7,58.5 L4.5,62.1 L8.5,65.2 L13.3,67.1 L18.3,68.6 L22.7,71.0 L26.5,74.5 L30.4,77.8 L35.0,79.9 L40.0,81.4 L44.6,83.5 L48.5,86.9 L52.4,90.3 L56.8,92.8 L61.8,94.3 L66.5,96.1 L70.6,99.2 L74.3,102.8 L78.6,105.5 L83.5,107.1 L88.4,108.8 L92.6,111.7 L96.3,115.3 L101.0,117.3\"/><text class=\"qs\" x=\"44.6\" y=\"192.0\" text-anchor=\"start\">la lamella si gonfia</text></svg>"
  ],
  "vite-a-tasca": [
   "<svg class=\"iso passo-dis\" viewBox=\"-162 -171 380 380\" role=\"img\" aria-label=\"La dima e il fermo sulla punta, regolati sullo spessore del legno coi segni incisi\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"p1t\" d=\"M0.0,-104.0 L67.5,-65.0 L11.3,-32.5 L-56.3,-71.5Z\"/><path class=\"p1\" d=\"M67.5,39.0 L11.3,71.5 L11.3,-32.5 L67.5,-65.0Z\"/><path class=\"p1\" d=\"M11.3,71.5 L-56.3,32.5 L-56.3,-71.5 L11.3,-32.5Z\"/><path class=\"mk\" d=\"M-33.8,-45.5 L-33.8,-29.9\"/><path class=\"mk\" d=\"M-27.0,-41.6 L-27.0,-31.2\"/><path class=\"mk\" d=\"M-20.3,-37.7 L-20.3,-22.1\"/><path class=\"mk\" d=\"M-13.5,-33.8 L-13.5,-23.4\"/><path class=\"mk\" d=\"M-6.8,-29.9 L-6.8,-14.3\"/><path class=\"ac\" d=\"M56.6,63.5 L56.6,62.4 L56.9,61.2 L57.3,60.0 L57.8,58.9 L58.5,57.7 L59.2,56.6 L60.1,55.7 L61.0,54.9 L61.9,54.3 L62.9,53.8 L63.8,53.6 L64.6,53.6 L65.4,53.7 L66.0,54.1 L178.6,119.1 L179.1,119.7 L179.5,120.4 L179.8,121.3 L179.8,122.4 L179.8,123.5 L179.5,124.7 L179.1,125.9 L178.6,127.0 L177.9,128.2 L177.2,129.2 L176.3,130.2 L175.4,131.0 L174.5,131.6 L173.6,132.1 L172.7,132.3 L171.8,132.3 L171.1,132.2 L170.4,131.8 L57.8,66.8 L57.3,66.2 L56.9,65.5 L56.6,64.6Z\"/><path class=\"ac\" d=\"M172.2,126.8 L172.3,126.3 L172.4,125.8 L172.6,125.3 L172.8,124.8 L173.1,124.3 L173.4,123.8 L173.7,123.5 L174.1,123.1 L174.5,122.8 L174.9,122.7 L175.3,122.6 L175.6,122.5 L175.9,122.6 L176.2,122.8 L198.8,135.8 L199.0,136.0 L199.1,136.3 L199.2,136.7 L199.3,137.2 L199.2,137.6 L199.1,138.1 L199.0,138.6 L198.8,139.1 L198.5,139.6 L198.2,140.1 L197.8,140.4 L197.4,140.8 L197.0,141.1 L196.6,141.2 L196.2,141.3 L195.9,141.3 L195.6,141.3 L172.8,128.1 L172.6,127.9 L172.4,127.6 L172.3,127.2Z\"/><path class=\"nas\" d=\"M121.6,104.0 L121.7,102.3 L122.1,100.6 L122.7,98.8 L123.4,97.1 L124.4,95.4 L125.5,93.8 L126.8,92.5 L128.1,91.3 L129.5,90.3 L130.8,89.7 L132.2,89.3 L133.4,89.3 L134.5,89.5 L143.5,94.8 L144.5,95.3 L145.3,96.2 L145.9,97.3 L146.2,98.6 L146.4,100.1 L146.2,101.8 L145.9,103.5 L145.3,105.3 L144.5,107.0 L143.5,108.7 L142.4,110.3 L141.2,111.7 L139.8,112.8 L138.5,113.8 L137.1,114.4 L135.8,114.8 L134.5,114.8 L133.4,114.5 L124.4,109.3 L123.4,108.8 L122.7,107.9 L122.1,106.8 L121.7,105.5Z\"/><path class=\"nas\" d=\"M146.4,100.1 L146.2,101.7 L145.9,103.5 L145.3,105.3 L144.5,107.0 L143.5,108.7 L142.4,110.3 L141.2,111.6 L139.8,112.8 L138.5,113.8 L137.1,114.4 L135.8,114.8 L134.5,114.8 L133.4,114.5 L132.4,114.0 L131.7,113.1 L131.1,112.0 L130.7,110.7 L130.6,109.2 L130.7,107.6 L131.1,105.8 L131.7,104.0 L132.4,102.3 L133.4,100.6 L134.5,99.0 L135.8,97.7 L137.1,96.5 L138.5,95.5 L139.8,94.9 L141.2,94.5 L142.4,94.5 L143.5,94.8 L144.5,95.3 L145.3,96.2 L145.9,97.3 L146.2,98.6Z\"/><text class=\"qs\" x=\"-32.5\" y=\"-9.4\" text-anchor=\"end\">segni incisi</text><text class=\"qs\" x=\"134.0\" y=\"86.1\" text-anchor=\"middle\">fermo</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-76 -167 426 426\" role=\"img\" aria-label=\"La punta entra a 15 gradi nel primo pezzo e lascia una tasca allungata\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-23.4 L225.2,106.6 L157.6,145.6 L-67.5,15.6Z\"/><path class=\"fe\" d=\"M225.2,130.0 L157.6,169.0 L157.6,145.6 L225.2,106.6Z\"/><path class=\"fl\" d=\"M157.6,169.0 L-67.5,39.0 L-67.5,15.6 L157.6,145.6Z\"/><path class=\"fh\" d=\"M152.6,129.1 L155.0,130.0 L157.9,130.4 L160.8,130.0 L163.2,129.1 L164.9,127.7 L165.5,126.0 L164.9,124.3 L163.2,122.9 L140.2,109.6 L137.7,108.6 L134.8,108.3 L131.9,108.6 L129.5,109.6 L127.8,111.0 L127.3,112.7 L127.8,114.3 L129.5,115.8Z\"/><path class=\"fh\" d=\"M186.3,109.6 L188.8,110.5 L191.7,110.9 L194.6,110.5 L197.0,109.6 L198.7,108.2 L199.2,106.5 L198.7,104.8 L197.0,103.4 L173.9,90.1 L171.5,89.1 L168.6,88.8 L165.7,89.1 L163.2,90.1 L161.6,91.5 L161.0,93.2 L161.6,94.8 L163.2,96.3Z\"/><path class=\"p1\" d=\"M-52.2,-61.0 L-51.5,-65.3 L-49.8,-70.1 L-47.4,-75.2 L-44.3,-80.4 L-40.6,-85.7 L-36.4,-90.9 L-31.9,-95.7 L-27.1,-100.1 L-22.2,-103.9 L-17.4,-107.0 L-12.8,-109.3 L-8.6,-110.8 L-4.9,-111.3 L-1.7,-110.9 L0.8,-109.6 L79.1,-40.2 L80.8,-38.0 L81.7,-35.0 L81.7,-31.4 L80.9,-27.1 L79.3,-22.3 L76.9,-17.2 L73.8,-11.9 L70.1,-6.6 L65.9,-1.5 L61.3,3.3 L56.5,7.7 L51.7,11.5 L46.9,14.6 L42.3,16.9 L38.1,18.4 L34.3,18.9 L31.1,18.6 L28.7,17.3 L-49.6,-52.2 L-51.3,-54.3 L-52.2,-57.3Z\"/><path class=\"p1t\" d=\"M26.9,4.1 L26.0,8.4 L26.1,12.1 L27.0,15.1 L28.7,17.3 L31.1,18.6 L34.3,18.9 L38.1,18.4 L42.3,16.9 L46.9,14.6 L51.7,11.5 L56.5,7.7 L61.3,3.3 L65.9,-1.5 L70.1,-6.6 L73.8,-11.9 L76.9,-17.2 L79.3,-22.3 L80.9,-27.1 L81.7,-31.4 L81.7,-35.1 L80.8,-38.0 L79.1,-40.2 L76.6,-41.5 L73.4,-41.9 L69.7,-41.3 L65.5,-39.9 L60.9,-37.6 L56.1,-34.5 L51.2,-30.7 L46.4,-26.3 L41.9,-21.4 L37.7,-16.3 L34.0,-11.0 L30.9,-5.7 L28.5,-0.6Z\"/><path class=\"mand\" d=\"M38.8,-0.7 L39.2,-3.0 L40.1,-5.6 L41.4,-8.4 L43.1,-11.2 L45.1,-14.1 L47.4,-16.9 L49.8,-19.5 L52.4,-21.9 L55.1,-23.9 L57.7,-25.6 L60.1,-26.9 L62.4,-27.6 L64.5,-27.9 L66.2,-27.7 L67.5,-27.0 L98.0,-0.0 L98.9,1.1 L99.4,2.8 L99.4,4.8 L99.0,7.1 L98.1,9.7 L96.8,12.4 L95.1,15.3 L93.1,18.1 L90.8,20.9 L88.4,23.6 L85.8,25.9 L83.1,28.0 L80.5,29.7 L78.0,30.9 L75.8,31.7 L73.7,32.0 L72.0,31.8 L70.7,31.1 L40.2,4.1 L39.3,2.9 L38.8,1.3Z\"/><path class=\"mand2\" d=\"M69.7,24.0 L69.2,26.3 L69.3,28.3 L69.8,29.9 L70.7,31.1 L72.0,31.8 L73.7,32.0 L75.8,31.7 L78.0,30.9 L80.5,29.7 L83.1,28.0 L85.8,25.9 L88.4,23.6 L90.8,20.9 L93.1,18.1 L95.1,15.3 L96.8,12.4 L98.1,9.7 L99.0,7.1 L99.4,4.8 L99.4,2.8 L98.9,1.1 L98.0,-0.0 L96.6,-0.7 L94.9,-0.9 L92.9,-0.6 L90.6,0.1 L88.1,1.4 L85.5,3.1 L82.9,5.1 L80.3,7.5 L77.8,10.1 L75.5,12.9 L73.5,15.8 L71.9,18.6 L70.6,21.4Z\"/><path class=\"ac\" d=\"M78.8,19.5 L79.0,18.6 L79.3,17.7 L79.8,16.7 L80.4,15.6 L81.1,14.6 L81.9,13.6 L82.8,12.6 L83.8,11.7 L84.8,11.0 L85.7,10.4 L86.6,9.9 L87.5,9.6 L88.2,9.5 L88.8,9.6 L89.3,9.8 L181.7,91.8 L182.1,92.2 L182.2,92.8 L182.3,93.6 L182.1,94.4 L181.8,95.4 L181.3,96.4 L180.7,97.4 L180.0,98.5 L179.1,99.5 L178.2,100.4 L177.3,101.3 L176.3,102.0 L175.4,102.7 L174.5,103.1 L173.6,103.4 L172.9,103.5 L172.3,103.4 L171.8,103.2 L79.3,21.2 L79.0,20.8 L78.8,20.2Z\"/><text class=\"q\" x=\"167.6\" y=\"181.0\" text-anchor=\"start\">15°</text><text class=\"qs\" x=\"167.6\" y=\"199.0\" text-anchor=\"start\">solo il primo pezzo</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-285 -98 389 389\" role=\"img\" aria-label=\"Una tasca vicino a ogni estremità e poi una ogni 15–20 cm\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-14.4 L83.1,33.6 L-194.0,193.6 L-277.1,145.6Z\"/><path class=\"fe\" d=\"M83.1,48.0 L-194.0,208.0 L-194.0,193.6 L83.1,33.6Z\"/><path class=\"fl\" d=\"M-194.0,208.0 L-277.1,160.0 L-277.1,145.6 L-194.0,193.6Z\"/><path class=\"fh\" d=\"M48.8,41.4 L50.4,42.0 L52.1,42.2 L53.9,42.0 L55.4,41.4 L56.4,40.6 L56.8,39.5 L56.4,38.5 L55.4,37.6 L41.2,29.4 L39.7,28.9 L37.9,28.7 L36.2,28.9 L34.6,29.4 L33.6,30.3 L33.3,31.3 L33.6,32.4 L34.6,33.2Z\"/><path class=\"fh\" d=\"M-68.9,109.4 L-67.4,110.0 L-65.6,110.2 L-63.9,110.0 L-62.4,109.4 L-61.3,108.6 L-61.0,107.5 L-61.3,106.5 L-62.4,105.6 L-76.6,97.4 L-78.1,96.9 L-79.8,96.7 L-81.6,96.9 L-83.1,97.4 L-84.1,98.3 L-84.5,99.3 L-84.1,100.4 L-83.1,101.2Z\"/><path class=\"fh\" d=\"M-186.7,177.4 L-185.2,178.0 L-183.4,178.2 L-181.6,178.0 L-180.1,177.4 L-179.1,176.6 L-178.8,175.5 L-179.1,174.5 L-180.1,173.6 L-194.3,165.4 L-195.8,164.9 L-197.6,164.7 L-199.4,164.9 L-200.9,165.4 L-201.9,166.3 L-202.3,167.3 L-201.9,168.4 L-200.9,169.2Z\"/><path class=\"dim\" d=\"M67.3,48.5 L93.4,63.5\"/><path class=\"dim\" d=\"M-50.4,116.5 L-24.4,131.5\"/><path class=\"dim\" d=\"M90.1,61.6 L-27.7,129.6\"/><path class=\"dimt\" d=\"M87.1,64.6 L93.1,58.6\"/><path class=\"dimt\" d=\"M-30.7,132.6 L-24.7,126.6\"/><text class=\"q\" x=\"41.2\" y=\"95.6\" text-anchor=\"start\">15–20 cm</text><path class=\"dim\" d=\"M-50.4,116.5 L-24.4,131.5\"/><path class=\"dim\" d=\"M-168.2,184.5 L-142.2,199.5\"/><path class=\"dim\" d=\"M-27.7,129.6 L-145.5,197.6\"/><path class=\"dimt\" d=\"M-30.7,132.6 L-24.7,126.6\"/><path class=\"dimt\" d=\"M-148.5,200.6 L-142.5,194.6\"/><text class=\"q\" x=\"-76.6\" y=\"163.6\" text-anchor=\"start\">15–20 cm</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-81 -98 380 380\" role=\"img\" aria-label=\"I due pezzi stretti da un morsetto proprio sul giunto\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"met\" d=\"M144.6,107.5 L246.8,166.5 L236.4,172.5 L134.2,113.5Z\"/><path class=\"met2\" d=\"M246.8,178.5 L236.4,184.5 L236.4,172.5 L246.8,166.5Z\"/><path class=\"met3\" d=\"M236.4,184.5 L134.2,125.5 L134.2,113.5 L236.4,172.5Z\"/><path class=\"met\" d=\"M234.7,160.5 L241.6,164.5 L233.0,169.5 L226.0,165.5Z\"/><path class=\"met2\" d=\"M241.6,176.5 L233.0,181.5 L233.0,169.5 L241.6,164.5Z\"/><path class=\"met3\" d=\"M233.0,181.5 L226.0,177.5 L226.0,165.5 L233.0,169.5Z\"/><path class=\"ft\" d=\"M0.0,-18.0 L173.2,82.0 L121.2,112.0 L-52.0,12.0Z\"/><path class=\"fe\" d=\"M173.2,100.0 L121.2,130.0 L121.2,112.0 L173.2,82.0Z\"/><path class=\"fl\" d=\"M121.2,130.0 L-52.0,30.0 L-52.0,12.0 L121.2,112.0Z\"/><path class=\"ft\" d=\"M225.2,52.0 L268.5,77.0 L112.6,167.0 L69.3,142.0Z\"/><path class=\"fr\" d=\"M268.5,95.0 L112.6,185.0 L112.6,167.0 L268.5,77.0Z\"/><path class=\"fe\" d=\"M112.6,185.0 L69.3,160.0 L69.3,142.0 L112.6,167.0Z\"/><path class=\"fh\" d=\"M117.3,99.3 L119.2,100.0 L121.5,100.3 L123.7,100.0 L125.6,99.3 L126.8,98.2 L127.3,96.9 L126.8,95.6 L125.6,94.5 L107.8,84.3 L105.9,83.6 L103.7,83.3 L101.5,83.6 L99.6,84.3 L98.3,85.4 L97.9,86.7 L98.3,88.0 L99.6,89.0Z\"/><path class=\"fh\" d=\"M143.3,84.3 L145.2,85.0 L147.4,85.3 L149.7,85.0 L151.6,84.3 L152.8,83.2 L153.3,81.9 L152.8,80.6 L151.6,79.5 L133.8,69.3 L131.9,68.6 L129.7,68.3 L127.5,68.6 L125.6,69.3 L124.3,70.4 L123.9,71.7 L124.3,73.0 L125.6,74.0Z\"/><path class=\"met\" d=\"M144.6,67.5 L246.8,126.5 L236.4,132.5 L134.2,73.5Z\"/><path class=\"met2\" d=\"M246.8,136.5 L236.4,142.5 L236.4,132.5 L246.8,126.5Z\"/><path class=\"met3\" d=\"M236.4,142.5 L134.2,83.5 L134.2,73.5 L236.4,132.5Z\"/><path class=\"met2\" d=\"M143.6,84.8 L143.7,84.5 L143.9,84.1 L144.2,83.8 L144.6,83.5 L145.1,83.3 L145.7,83.1 L146.3,83.0 L146.9,82.9 L147.5,82.9 L148.2,83.0 L148.8,83.1 L149.3,83.3 L149.8,83.5 L150.2,83.8 L150.6,84.1 L150.8,84.5 L150.9,84.8 L150.9,94.2 L150.8,94.5 L150.6,94.9 L150.2,95.2 L149.8,95.5 L149.3,95.7 L148.8,95.9 L148.2,96.0 L147.5,96.1 L146.9,96.1 L146.3,96.0 L145.7,95.9 L145.1,95.7 L144.6,95.5 L144.2,95.2 L143.9,94.9 L143.7,94.5 L143.6,94.2Z\"/><path class=\"met\" d=\"M136.2,93.5 L136.6,92.3 L137.2,91.3 L138.2,90.3 L139.4,89.5 L140.9,88.8 L142.6,88.2 L144.4,87.8 L146.3,87.7 L148.2,87.7 L150.1,87.8 L151.9,88.2 L153.6,88.8 L155.0,89.5 L156.2,90.3 L157.2,91.3 L157.9,92.3 L158.2,93.5 L158.2,97.5 L157.9,98.7 L157.2,99.7 L156.2,100.7 L155.0,101.5 L153.6,102.2 L151.9,102.8 L150.1,103.2 L148.2,103.3 L146.3,103.3 L144.4,103.2 L142.6,102.8 L140.9,102.2 L139.4,101.5 L138.2,100.7 L137.2,99.7 L136.6,98.7 L136.2,97.5Z\"/><path class=\"met\" d=\"M139.4,98.5 L138.2,97.7 L137.2,96.7 L136.6,95.6 L136.2,94.6 L136.2,93.4 L136.6,92.4 L137.2,91.3 L138.2,90.3 L139.4,89.5 L140.9,88.8 L142.6,88.2 L144.4,87.9 L146.3,87.7 L148.2,87.7 L150.1,87.9 L151.9,88.2 L153.5,88.8 L155.0,89.5 L156.3,90.3 L157.2,91.3 L157.9,92.4 L158.2,93.4 L158.2,94.6 L157.9,95.6 L157.2,96.7 L156.3,97.7 L155.0,98.5 L153.5,99.2 L151.9,99.8 L150.1,100.1 L148.2,100.3 L146.3,100.3 L144.4,100.1 L142.6,99.8 L140.9,99.2Z\"/><path class=\"met\" d=\"M234.7,112.5 L241.6,116.5 L233.0,121.5 L226.0,117.5Z\"/><path class=\"met2\" d=\"M241.6,176.5 L233.0,181.5 L233.0,121.5 L241.6,116.5Z\"/><path class=\"met3\" d=\"M233.0,181.5 L226.0,177.5 L226.0,117.5 L233.0,121.5Z\"/><path class=\"man\" d=\"M141.1,46.7 L141.3,46.1 L141.7,45.5 L142.2,45.0 L142.9,44.5 L143.7,44.1 L144.6,43.8 L145.6,43.6 L146.7,43.5 L147.8,43.5 L148.8,43.6 L149.8,43.8 L150.7,44.1 L151.6,44.5 L152.2,45.0 L152.8,45.5 L153.1,46.1 L153.3,46.7 L153.3,75.3 L153.1,75.9 L152.8,76.5 L152.2,77.0 L151.6,77.5 L150.7,77.9 L149.8,78.2 L148.8,78.4 L147.8,78.5 L146.7,78.5 L145.6,78.4 L144.6,78.2 L143.7,77.9 L142.9,77.5 L142.2,77.0 L141.7,76.5 L141.3,75.9 L141.1,75.3Z\"/><path class=\"mant\" d=\"M142.9,49.5 L142.2,49.0 L141.7,48.5 L141.3,47.9 L141.1,47.3 L141.1,46.7 L141.3,46.1 L141.7,45.5 L142.2,45.0 L142.9,44.5 L143.7,44.1 L144.6,43.8 L145.6,43.6 L146.7,43.5 L147.8,43.5 L148.8,43.6 L149.8,43.8 L150.7,44.1 L151.6,44.5 L152.2,45.0 L152.8,45.5 L153.1,46.1 L153.3,46.7 L153.3,47.3 L153.1,47.9 L152.8,48.5 L152.2,49.0 L151.6,49.5 L150.7,49.9 L149.8,50.2 L148.8,50.4 L147.8,50.5 L146.7,50.5 L145.6,50.4 L144.6,50.2 L143.7,49.9Z\"/><text class=\"qs\" x=\"122.6\" y=\"199.0\" text-anchor=\"start\">così non scivola</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-82 -124 380 380\" role=\"img\" aria-label=\"La vite entra nella tasca col trapano a frizione bassa e tira il giunto\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-18.0 L173.2,82.0 L121.2,112.0 L-52.0,12.0Z\"/><path class=\"fe\" d=\"M173.2,100.0 L121.2,130.0 L121.2,112.0 L173.2,82.0Z\"/><path class=\"fl\" d=\"M121.2,130.0 L-52.0,30.0 L-52.0,12.0 L121.2,112.0Z\"/><path class=\"ft\" d=\"M225.2,52.0 L268.5,77.0 L112.6,167.0 L69.3,142.0Z\"/><path class=\"fr\" d=\"M268.5,95.0 L112.6,185.0 L112.6,167.0 L268.5,77.0Z\"/><path class=\"fe\" d=\"M112.6,185.0 L69.3,160.0 L69.3,142.0 L112.6,167.0Z\"/><path class=\"fh\" d=\"M117.3,99.3 L119.2,100.0 L121.5,100.3 L123.7,100.0 L125.6,99.3 L126.8,98.2 L127.3,96.9 L126.8,95.6 L125.6,94.5 L107.8,84.3 L105.9,83.6 L103.7,83.3 L101.5,83.6 L99.6,84.3 L98.3,85.4 L97.9,86.7 L98.3,88.0 L99.6,89.0Z\"/><path class=\"fh\" d=\"M143.3,84.3 L145.2,85.0 L147.4,85.3 L149.7,85.0 L151.6,84.3 L152.8,83.2 L153.3,81.9 L152.8,80.6 L151.6,79.5 L133.8,69.3 L131.9,68.6 L129.7,68.3 L127.5,68.6 L125.6,69.3 L124.3,70.4 L123.9,71.7 L124.3,73.0 L125.6,74.0Z\"/><path class=\"ac2\" d=\"M114.7,97.5 L114.2,97.1 L113.7,96.6 L113.4,96.2 L113.2,95.7 L113.1,95.2 L113.2,94.7 L113.4,94.2 L113.7,93.8 L114.2,93.3 L114.7,93.0 L115.4,92.6 L116.1,92.4 L116.9,92.2 L117.8,92.1 L118.6,92.0 L119.5,92.1 L120.3,92.2 L121.1,92.4 L121.9,92.6 L122.5,93.0 L123.1,93.3 L123.6,93.8 L123.9,94.2 L124.1,94.7 L124.2,95.2 L124.1,95.7 L123.9,96.2 L123.6,96.6 L123.1,97.1 L122.5,97.5 L121.9,97.8 L121.1,98.0 L120.3,98.2 L119.5,98.3 L118.6,98.4 L117.8,98.3 L116.9,98.2 L116.1,98.0 L115.4,97.8Z\"/><path class=\"p1\" d=\"M-20.7,-32.3 L-20.1,-35.6 L-18.9,-39.3 L-17.0,-43.2 L-14.6,-47.2 L-11.8,-51.3 L-8.6,-55.3 L-5.0,-59.0 L-1.4,-62.4 L2.4,-65.3 L6.1,-67.7 L9.6,-69.5 L12.8,-70.6 L15.7,-71.0 L18.2,-70.7 L20.1,-69.7 L80.3,-16.3 L81.6,-14.6 L82.3,-12.3 L82.3,-9.5 L81.7,-6.2 L80.5,-2.5 L78.6,1.4 L76.2,5.5 L73.4,9.5 L70.2,13.5 L66.7,17.2 L63.0,20.6 L59.2,23.5 L55.5,25.9 L52.0,27.7 L48.8,28.8 L45.9,29.2 L43.4,28.9 L41.5,27.9 L-18.7,-25.5 L-20.0,-27.2 L-20.7,-29.5Z\"/><path class=\"p1t\" d=\"M40.1,17.8 L39.5,21.1 L39.5,23.9 L40.2,26.2 L41.5,27.9 L43.4,28.9 L45.9,29.2 L48.8,28.8 L52.0,27.7 L55.5,25.9 L59.2,23.5 L63.0,20.6 L66.6,17.2 L70.2,13.5 L73.4,9.5 L76.2,5.5 L78.6,1.4 L80.5,-2.5 L81.7,-6.2 L82.3,-9.5 L82.3,-12.3 L81.6,-14.6 L80.3,-16.3 L78.4,-17.3 L76.0,-17.6 L73.1,-17.2 L69.8,-16.0 L66.3,-14.3 L62.6,-11.9 L58.9,-9.0 L55.2,-5.6 L51.7,-1.9 L48.5,2.1 L45.6,6.2 L43.2,10.2 L41.4,14.1Z\"/><path class=\"mand\" d=\"M49.3,14.1 L49.7,12.3 L50.3,10.3 L51.3,8.2 L52.6,6.0 L54.2,3.8 L55.9,1.6 L57.8,-0.4 L59.8,-2.2 L61.8,-3.8 L63.8,-5.1 L65.7,-6.0 L67.5,-6.6 L69.1,-6.9 L70.4,-6.7 L71.4,-6.2 L94.8,14.6 L95.5,15.5 L95.9,16.8 L95.9,18.3 L95.6,20.1 L94.9,22.1 L93.9,24.2 L92.6,26.4 L91.1,28.6 L89.3,30.7 L87.4,32.7 L85.5,34.6 L83.4,36.2 L81.4,37.5 L79.5,38.4 L77.8,39.0 L76.2,39.2 L74.9,39.1 L73.8,38.5 L50.4,17.8 L49.7,16.9 L49.3,15.6Z\"/><path class=\"mand2\" d=\"M73.1,33.1 L72.7,34.9 L72.8,36.4 L73.1,37.6 L73.8,38.5 L74.9,39.1 L76.2,39.2 L77.7,39.0 L79.5,38.4 L81.4,37.4 L83.4,36.2 L85.5,34.6 L87.4,32.7 L89.3,30.7 L91.1,28.6 L92.6,26.4 L93.9,24.2 L94.9,22.1 L95.6,20.1 L95.9,18.3 L95.9,16.7 L95.5,15.5 L94.8,14.6 L93.8,14.1 L92.5,13.9 L90.9,14.1 L89.2,14.7 L87.3,15.7 L85.3,17.0 L83.2,18.6 L81.2,20.4 L79.3,22.4 L77.6,24.6 L76.0,26.8 L74.8,29.0 L73.8,31.1Z\"/><path class=\"ac\" d=\"M82.1,28.2 L82.2,27.8 L82.3,27.4 L82.5,27.0 L82.7,26.6 L83.0,26.2 L83.4,25.8 L83.7,25.4 L84.1,25.0 L84.5,24.7 L84.9,24.5 L85.3,24.3 L85.6,24.2 L85.9,24.1 L86.2,24.2 L86.4,24.3 L144.9,76.2 L145.1,76.4 L145.1,76.6 L145.1,76.9 L145.1,77.2 L144.9,77.6 L144.7,78.0 L144.5,78.5 L144.2,78.9 L143.9,79.3 L143.5,79.7 L143.1,80.0 L142.7,80.3 L142.3,80.6 L142.0,80.8 L141.6,80.9 L141.3,80.9 L141.1,80.9 L140.9,80.8 L82.3,28.9 L82.2,28.7 L82.1,28.5Z\"/><text class=\"qs\" x=\"122.6\" y=\"199.0\" text-anchor=\"start\">frizione bassa</text></svg>"
  ],
  "eccentrico": [
   "<svg class=\"iso passo-dis\" viewBox=\"-143 -100 399 399\" role=\"img\" aria-label=\"Il centro del foro grande segnato a 24 o 34 mm dal bordo\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-23.4 L247.7,119.6 L112.6,197.6 L-135.1,54.6Z\"/><path class=\"fe\" d=\"M247.7,143.0 L112.6,221.0 L112.6,197.6 L247.7,119.6Z\"/><path class=\"fl\" d=\"M112.6,221.0 L-135.1,78.0 L-135.1,54.6 L112.6,197.6Z\"/><path class=\"mk\" d=\"M130.6,130.0 L153.1,143.0\"/><path class=\"mk\" d=\"M153.1,130.0 L130.6,143.0\"/><path class=\"dim\" d=\"M69.4,178.3 L44.0,193.0\"/><path class=\"dim\" d=\"M107.7,200.4 L82.3,215.1\"/><path class=\"dim\" d=\"M47.3,191.1 L85.6,213.2\"/><path class=\"dimt\" d=\"M44.3,194.1 L50.3,188.1\"/><path class=\"dimt\" d=\"M82.6,216.2 L88.6,210.2\"/><text class=\"q\" x=\"58.4\" y=\"218.2\" text-anchor=\"end\">24 o 34 mm</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-153 -154 480 480\" role=\"img\" aria-label=\"La punta da 15 mm, col fermo a 13,5 mm di profondità\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-25.2 L266.7,128.8 L121.2,212.8 L-145.5,58.8Z\"/><path class=\"fe\" d=\"M266.7,154.0 L121.2,238.0 L121.2,212.8 L266.7,128.8Z\"/><path class=\"fl\" d=\"M121.2,238.0 L-145.5,84.0 L-145.5,58.8 L121.2,212.8Z\"/><path class=\"mk\" d=\"M143.7,152.2 L142.4,151.4 L141.3,150.4 L140.5,149.3 L140.1,148.2 L139.9,147.0 L140.1,145.8 L140.5,144.7 L141.3,143.6 L142.4,142.6 L143.7,141.8 L145.2,141.0 L146.9,140.4 L148.8,139.9 L150.8,139.7 L152.8,139.6 L154.8,139.7 L156.7,139.9 L158.6,140.4 L160.3,141.0 L161.9,141.8 L163.2,142.6 L164.2,143.6 L165.0,144.7 L165.5,145.8 L165.6,147.0 L165.5,148.2 L165.0,149.3 L164.2,150.4 L163.2,151.4 L161.9,152.2 L160.3,153.0 L158.6,153.6 L156.7,154.1 L154.8,154.3 L152.8,154.4 L150.8,154.3 L148.8,154.1 L146.9,153.6 L145.2,153.0Z\"/><path class=\"ac\" d=\"M140.0,65.2 L140.3,63.9 L141.1,62.7 L142.2,61.5 L143.7,60.5 L145.4,59.7 L147.3,59.1 L149.4,58.6 L151.7,58.4 L153.9,58.4 L156.1,58.6 L158.2,59.1 L160.1,59.7 L161.9,60.5 L163.3,61.5 L164.4,62.7 L165.2,63.9 L165.6,65.2 L165.6,108.5 L165.2,109.7 L164.4,110.9 L163.3,112.1 L161.9,113.0 L160.1,113.9 L158.2,114.5 L156.1,115.0 L153.9,115.2 L151.7,115.2 L149.4,115.0 L147.3,114.5 L145.4,113.9 L143.7,113.0 L142.2,112.1 L141.1,110.9 L140.3,109.7 L140.0,108.5Z\"/><path class=\"nas\" d=\"M137.9,78.3 L138.4,76.9 L139.2,75.5 L140.6,74.2 L142.2,73.0 L144.2,72.0 L146.5,71.3 L148.9,70.8 L151.5,70.5 L154.1,70.5 L156.6,70.8 L159.1,71.3 L161.3,72.0 L163.3,73.0 L165.0,74.2 L166.3,75.5 L167.2,76.9 L167.6,78.3 L167.6,89.7 L167.2,91.1 L166.3,92.5 L165.0,93.8 L163.3,95.0 L161.3,96.0 L159.1,96.7 L156.6,97.2 L154.1,97.5 L151.5,97.5 L148.9,97.2 L146.5,96.7 L144.2,96.0 L142.2,95.0 L140.6,93.8 L139.2,92.5 L138.4,91.1 L137.9,89.7Z\"/><path class=\"nas\" d=\"M142.2,85.2 L140.5,84.0 L139.2,82.7 L138.4,81.3 L137.9,79.9 L137.9,78.3 L138.4,76.9 L139.2,75.5 L140.5,74.2 L142.2,73.0 L144.2,72.0 L146.5,71.3 L148.9,70.8 L151.5,70.5 L154.1,70.5 L156.6,70.8 L159.1,71.3 L161.3,72.0 L163.3,73.0 L165.0,74.2 L166.3,75.5 L167.2,76.9 L167.6,78.3 L167.6,79.9 L167.2,81.3 L166.3,82.7 L165.0,84.0 L163.3,85.2 L161.3,86.2 L159.1,86.9 L156.6,87.4 L154.1,87.7 L151.5,87.7 L148.9,87.4 L146.5,86.9 L144.2,86.2Z\"/><path class=\"mand\" d=\"M130.6,25.5 L131.2,23.3 L132.6,21.2 L134.5,19.2 L137.0,17.5 L140.0,16.1 L143.3,14.9 L147.0,14.2 L150.8,13.8 L154.7,13.8 L158.5,14.2 L162.2,14.9 L165.6,16.1 L168.5,17.5 L171.0,19.2 L173.0,21.2 L174.3,23.3 L175.0,25.5 L175.0,66.9 L174.3,69.1 L173.0,71.2 L171.0,73.2 L168.5,74.9 L165.6,76.3 L162.2,77.5 L158.5,78.2 L154.7,78.6 L150.8,78.6 L147.0,78.2 L143.3,77.5 L140.0,76.3 L137.0,74.9 L134.5,73.2 L132.6,71.2 L131.2,69.1 L130.6,66.9Z\"/><path class=\"mand2\" d=\"M137.0,35.7 L134.5,34.0 L132.6,32.0 L131.2,29.9 L130.6,27.7 L130.6,25.5 L131.2,23.3 L132.6,21.2 L134.5,19.2 L137.0,17.5 L140.0,16.1 L143.3,14.9 L147.0,14.2 L150.8,13.8 L154.7,13.8 L158.5,14.2 L162.2,14.9 L165.6,16.1 L168.5,17.5 L171.0,19.2 L173.0,21.2 L174.3,23.3 L175.0,25.5 L175.0,27.7 L174.3,29.9 L173.0,32.0 L171.0,34.0 L168.5,35.7 L165.6,37.1 L162.2,38.3 L158.5,39.0 L154.7,39.4 L150.8,39.4 L147.0,39.0 L143.3,38.3 L140.0,37.1Z\"/><path class=\"p1\" d=\"M111.8,-76.3 L113.0,-80.3 L115.5,-84.2 L119.1,-87.8 L123.7,-91.0 L129.2,-93.7 L135.4,-95.7 L142.1,-97.2 L149.2,-97.9 L156.3,-97.9 L163.4,-97.2 L170.2,-95.7 L176.4,-93.7 L181.9,-91.0 L186.5,-87.8 L190.1,-84.2 L192.5,-80.3 L193.8,-76.3 L193.8,28.7 L192.5,32.8 L190.1,36.6 L186.5,40.2 L181.9,43.4 L176.4,46.1 L170.2,48.1 L163.4,49.5 L156.3,50.3 L149.2,50.3 L142.1,49.5 L135.4,48.1 L129.2,46.1 L123.7,43.4 L119.1,40.2 L115.5,36.6 L113.0,32.8 L111.8,28.7Z\"/><path class=\"p1t\" d=\"M123.7,-57.4 L119.1,-60.6 L115.5,-64.2 L113.0,-68.1 L111.8,-72.1 L111.8,-76.3 L113.0,-80.3 L115.5,-84.2 L119.1,-87.8 L123.7,-91.0 L129.2,-93.7 L135.4,-95.7 L142.1,-97.1 L149.2,-97.9 L156.4,-97.9 L163.4,-97.1 L170.2,-95.7 L176.4,-93.7 L181.9,-91.0 L186.5,-87.8 L190.1,-84.2 L192.5,-80.3 L193.8,-76.3 L193.8,-72.1 L192.5,-68.1 L190.1,-64.2 L186.5,-60.6 L181.9,-57.4 L176.4,-54.7 L170.2,-52.7 L163.4,-51.3 L156.4,-50.5 L149.2,-50.5 L142.1,-51.3 L135.4,-52.7 L129.2,-54.7Z\"/><path class=\"frc\" d=\"M189.1,95.2 L189.1,131.6\"/><path class=\"frh\" d=\"M189.1,137.2 L186.1,130.9 L192.2,130.9Z\"/><text class=\"q\" x=\"124.8\" y=\"157.0\" text-anchor=\"end\">Ø 15</text><text class=\"qs\" x=\"61.2\" y=\"266.0\" text-anchor=\"start\">13,5 mm in un pannello da 18</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-153 -142 609 609\" role=\"img\" aria-label=\"Il foro da 8 mm nel bordo, in linea col centro, fino al foro grande\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-25.2 L266.7,128.8 L121.2,212.8 L-145.5,58.8Z\"/><path class=\"fe\" d=\"M266.7,154.0 L121.2,238.0 L121.2,212.8 L266.7,128.8Z\"/><path class=\"fl\" d=\"M121.2,238.0 L-145.5,84.0 L-145.5,58.8 L121.2,212.8Z\"/><path class=\"fh\" d=\"M143.7,152.0 L142.4,151.1 L141.3,150.1 L140.5,149.0 L140.1,147.9 L139.9,146.7 L140.1,145.6 L140.5,144.4 L141.3,143.3 L142.4,142.4 L143.7,141.5 L145.2,140.7 L146.9,140.1 L148.8,139.7 L150.8,139.4 L152.8,139.3 L154.8,139.4 L156.7,139.7 L158.6,140.1 L160.3,140.7 L161.9,141.5 L163.2,142.4 L164.2,143.3 L165.0,144.4 L165.5,145.6 L165.6,146.7 L165.5,147.9 L165.0,149.0 L164.2,150.1 L163.2,151.1 L161.9,152.0 L160.3,152.7 L158.6,153.3 L156.7,153.8 L154.8,154.1 L152.8,154.1 L150.8,154.1 L148.8,153.8 L146.9,153.3 L145.2,152.7Z\"/><path class=\"hid\" d=\"M194.0,183.4 L152.8,159.6\"/><path class=\"ac\" d=\"M189.1,186.2 L189.2,185.2 L189.4,184.1 L189.8,183.0 L190.3,181.9 L190.9,180.9 L191.6,179.9 L192.3,179.1 L193.2,178.4 L194.0,177.8 L194.8,177.4 L195.7,177.2 L196.4,177.2 L197.1,177.3 L300.2,236.8 L300.8,237.2 L301.2,237.7 L301.6,238.3 L301.8,239.2 L301.9,240.1 L301.8,241.1 L301.6,242.2 L301.2,243.3 L300.8,244.3 L300.2,245.4 L299.5,246.3 L298.7,247.2 L297.9,247.9 L297.1,248.5 L296.2,248.9 L295.4,249.1 L294.6,249.2 L293.9,249.0 L190.9,189.5 L190.3,189.1 L189.8,188.6 L189.4,187.9 L189.2,187.1Z\"/><path class=\"mand\" d=\"M281.3,252.0 L281.5,248.7 L282.2,245.2 L283.4,241.7 L285.0,238.2 L286.9,234.8 L289.2,231.7 L291.7,228.9 L294.3,226.6 L297.1,224.7 L299.8,223.4 L302.4,222.7 L304.9,222.6 L307.2,223.1 L309.1,224.2 L341.1,242.7 L343.1,243.8 L344.6,245.5 L345.8,247.7 L346.5,250.4 L346.8,253.4 L346.5,256.7 L345.8,260.2 L344.6,263.7 L343.1,267.2 L341.1,270.6 L338.9,273.7 L336.4,276.5 L333.7,278.8 L331.0,280.7 L328.3,282.0 L325.6,282.7 L323.1,282.8 L320.9,282.3 L285.0,261.6 L283.4,259.9 L282.2,257.7 L281.5,255.0Z\"/><path class=\"mand2\" d=\"M346.8,253.4 L346.5,256.7 L345.8,260.2 L344.6,263.7 L343.1,267.2 L341.1,270.6 L338.9,273.7 L336.4,276.5 L333.7,278.8 L331.0,280.7 L328.3,282.0 L325.6,282.7 L323.1,282.8 L320.9,282.3 L318.9,281.2 L317.3,279.5 L316.2,277.3 L315.5,274.6 L315.2,271.6 L315.5,268.3 L316.2,264.8 L317.3,261.3 L318.9,257.8 L320.9,254.4 L323.1,251.3 L325.6,248.5 L328.3,246.2 L331.0,244.3 L333.7,243.0 L336.4,242.3 L338.9,242.2 L341.1,242.7 L343.1,243.8 L344.6,245.5 L345.8,247.7 L346.5,250.4Z\"/><path class=\"p1\" d=\"M301.9,279.3 L302.3,273.2 L303.6,266.8 L305.8,260.2 L308.7,253.8 L312.3,247.6 L316.4,241.8 L321.0,236.7 L325.9,232.3 L331.0,228.9 L336.1,226.5 L340.9,225.2 L345.5,225.0 L349.7,226.0 L353.3,228.0 L440.6,278.4 L443.5,281.6 L445.6,285.6 L446.9,290.5 L447.4,296.1 L446.9,302.2 L445.6,308.6 L443.5,315.1 L440.6,321.6 L437.0,327.8 L432.8,333.6 L428.2,338.7 L423.3,343.1 L418.3,346.5 L413.2,348.9 L408.3,350.2 L403.7,350.4 L399.6,349.4 L396.0,347.4 L308.7,297.0 L305.8,293.9 L303.6,289.8 L302.3,284.9Z\"/><path class=\"p1t\" d=\"M447.4,296.1 L446.9,302.2 L445.6,308.6 L443.5,315.2 L440.6,321.6 L437.0,327.8 L432.8,333.6 L428.2,338.7 L423.3,343.1 L418.3,346.5 L413.2,348.9 L408.3,350.2 L403.7,350.4 L399.6,349.4 L396.0,347.4 L393.1,344.2 L390.9,340.2 L389.6,335.3 L389.2,329.7 L389.6,323.6 L390.9,317.2 L393.1,310.6 L396.0,304.2 L399.6,298.0 L403.7,292.2 L408.3,287.1 L413.2,282.7 L418.3,279.3 L423.3,276.9 L428.2,275.6 L432.8,275.4 L437.0,276.4 L440.6,278.4 L443.5,281.6 L445.6,285.6 L446.9,290.5Z\"/><text class=\"qs\" x=\"81.2\" y=\"266.0\" text-anchor=\"start\">Ø 8 fino al foro grande</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-164 -84 380 380\" role=\"img\" aria-label=\"Il perno avvitato nella faccia dell’altro pezzo\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-27.0 L207.8,93.0 L52.0,183.0 L-155.9,63.0Z\"/><path class=\"fe\" d=\"M207.8,120.0 L52.0,210.0 L52.0,183.0 L207.8,93.0Z\"/><path class=\"fl\" d=\"M52.0,210.0 L-155.9,90.0 L-155.9,63.0 L52.0,183.0Z\"/><path class=\"met2\" d=\"M-11.9,57.9 L-11.5,56.7 L-10.8,55.6 L-9.8,54.5 L-8.4,53.6 L-6.8,52.9 L-5.0,52.2 L-3.1,51.8 L-1.0,51.6 L1.0,51.6 L3.1,51.8 L5.0,52.2 L6.8,52.9 L8.4,53.6 L9.8,54.5 L10.8,55.6 L11.5,56.7 L11.9,57.9 L11.9,63.6 L11.5,64.8 L10.8,65.9 L9.8,67.0 L8.4,67.9 L6.8,68.7 L5.0,69.2 L3.1,69.7 L1.0,69.9 L-1.0,69.9 L-3.1,69.7 L-5.0,69.2 L-6.8,68.7 L-8.4,67.9 L-9.8,67.0 L-10.8,65.9 L-11.5,64.8 L-11.9,63.6Z\"/><path class=\"met\" d=\"M-8.4,63.4 L-9.8,62.5 L-10.8,61.4 L-11.5,60.3 L-11.9,59.1 L-11.9,57.9 L-11.5,56.7 L-10.8,55.6 L-9.8,54.5 L-8.4,53.6 L-6.8,52.9 L-5.0,52.3 L-3.1,51.8 L-1.0,51.6 L1.0,51.6 L3.1,51.8 L5.0,52.3 L6.8,52.9 L8.4,53.6 L9.8,54.5 L10.8,55.6 L11.5,56.7 L11.9,57.9 L11.9,59.1 L11.5,60.3 L10.8,61.4 L9.8,62.5 L8.4,63.4 L6.8,64.1 L5.0,64.7 L3.1,65.2 L1.0,65.4 L-1.0,65.4 L-3.1,65.2 L-5.0,64.7 L-6.8,64.1Z\"/><path class=\"met\" d=\"M-6.4,20.7 L-6.2,20.0 L-5.8,19.4 L-5.3,18.9 L-4.5,18.4 L-3.7,18.0 L-2.7,17.6 L-1.7,17.4 L-0.6,17.3 L0.6,17.3 L1.7,17.4 L2.7,17.6 L3.7,18.0 L4.5,18.4 L5.3,18.9 L5.8,19.4 L6.2,20.0 L6.4,20.7 L6.4,58.8 L6.2,59.5 L5.8,60.1 L5.3,60.6 L4.5,61.1 L3.7,61.5 L2.7,61.9 L1.7,62.1 L0.6,62.2 L-0.6,62.2 L-1.7,62.1 L-2.7,61.9 L-3.7,61.5 L-4.5,61.1 L-5.3,60.6 L-5.8,60.1 L-6.2,59.5 L-6.4,58.8Z\"/><path class=\"met\" d=\"M-10.1,11.5 L-9.8,10.5 L-9.2,9.5 L-8.3,8.7 L-7.1,7.9 L-5.8,7.2 L-4.3,6.7 L-2.6,6.4 L-0.9,6.2 L0.9,6.2 L2.6,6.4 L4.3,6.7 L5.8,7.2 L7.1,7.9 L8.3,8.7 L9.2,9.5 L9.8,10.5 L10.1,11.5 L10.1,21.5 L9.8,22.5 L9.2,23.5 L8.3,24.4 L7.1,25.1 L5.8,25.8 L4.3,26.3 L2.6,26.6 L0.9,26.8 L-0.9,26.8 L-2.6,26.6 L-4.3,26.3 L-5.8,25.8 L-7.1,25.1 L-8.3,24.4 L-9.2,23.5 L-9.8,22.5 L-10.1,21.5Z\"/><path class=\"met2\" d=\"M-7.1,16.1 L-8.3,15.3 L-9.2,14.5 L-9.8,13.5 L-10.1,12.5 L-10.1,11.5 L-9.8,10.5 L-9.2,9.5 L-8.3,8.7 L-7.1,7.9 L-5.8,7.2 L-4.3,6.7 L-2.6,6.4 L-0.9,6.2 L0.9,6.2 L2.6,6.4 L4.3,6.7 L5.8,7.2 L7.1,7.9 L8.3,8.7 L9.2,9.5 L9.8,10.5 L10.1,11.5 L10.1,12.5 L9.8,13.5 L9.2,14.5 L8.3,15.3 L7.1,16.1 L5.8,16.8 L4.3,17.3 L2.6,17.6 L0.9,17.8 L-0.9,17.8 L-2.6,17.6 L-4.3,17.3 L-5.8,16.8Z\"/><path class=\"fh\" d=\"M61.1,102.5 L60.5,102.1 L60.0,101.6 L59.7,101.2 L59.5,100.7 L59.4,100.2 L59.5,99.7 L59.7,99.2 L60.0,98.8 L60.5,98.3 L61.1,98.0 L61.7,97.6 L62.4,97.4 L63.2,97.2 L64.1,97.1 L65.0,97.0 L65.8,97.1 L66.7,97.2 L67.5,97.4 L68.2,97.6 L68.8,98.0 L69.4,98.3 L69.9,98.8 L70.2,99.2 L70.4,99.7 L70.5,100.2 L70.4,100.7 L70.2,101.2 L69.9,101.6 L69.4,102.1 L68.8,102.5 L68.2,102.8 L67.5,103.0 L66.7,103.2 L65.8,103.3 L65.0,103.4 L64.1,103.3 L63.2,103.2 L62.4,103.0 L61.7,102.8Z\"/><text class=\"q\" x=\"77.0\" y=\"104.5\" text-anchor=\"start\">Ø 5, 7 o 8</text><text class=\"qs\" x=\"12.0\" y=\"236.0\" text-anchor=\"start\">secondo il perno</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-227 -266 384 384\" role=\"img\" aria-label=\"L’eccentrico nel foro grande; il pezzo scende e la testa del perno ci entra\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M-103.9,-78.0 L86.6,32.0 L-17.3,92.0 L-207.8,-18.0Z\"/><path class=\"fe\" d=\"M86.6,50.0 L-17.3,110.0 L-17.3,92.0 L86.6,32.0Z\"/><path class=\"fl\" d=\"M-17.3,110.0 L-207.8,0.0 L-207.8,-18.0 L-17.3,92.0Z\"/><path class=\"met2\" d=\"M-52.1,13.1 L-51.9,12.3 L-51.4,11.6 L-50.7,10.9 L-49.8,10.2 L-48.7,9.7 L-47.5,9.3 L-46.2,9.1 L-44.9,8.9 L-43.5,8.9 L-42.1,9.1 L-40.8,9.3 L-39.6,9.7 L-38.5,10.2 L-37.6,10.9 L-37.0,11.6 L-36.5,12.3 L-36.2,13.1 L-36.2,16.9 L-36.5,17.7 L-37.0,18.4 L-37.6,19.1 L-38.5,19.8 L-39.6,20.3 L-40.8,20.7 L-42.1,20.9 L-43.5,21.1 L-44.9,21.1 L-46.2,20.9 L-47.5,20.7 L-48.7,20.3 L-49.8,19.8 L-50.7,19.1 L-51.4,18.4 L-51.9,17.7 L-52.1,16.9Z\"/><path class=\"met\" d=\"M-49.8,16.8 L-50.7,16.1 L-51.4,15.4 L-51.9,14.7 L-52.1,13.9 L-52.1,13.1 L-51.9,12.3 L-51.4,11.6 L-50.7,10.9 L-49.8,10.2 L-48.7,9.7 L-47.5,9.3 L-46.2,9.1 L-44.9,8.9 L-43.5,8.9 L-42.1,9.1 L-40.8,9.3 L-39.6,9.7 L-38.5,10.2 L-37.6,10.9 L-37.0,11.6 L-36.5,12.3 L-36.2,13.1 L-36.2,13.9 L-36.5,14.7 L-37.0,15.4 L-37.6,16.1 L-38.5,16.8 L-39.6,17.3 L-40.8,17.7 L-42.1,17.9 L-43.5,18.1 L-44.9,18.1 L-46.2,17.9 L-47.5,17.7 L-48.7,17.3Z\"/><path class=\"met\" d=\"M-48.4,-11.7 L-48.3,-12.1 L-48.0,-12.6 L-47.7,-12.9 L-47.2,-13.2 L-46.6,-13.5 L-46.0,-13.7 L-45.3,-13.9 L-44.5,-14.0 L-43.8,-14.0 L-43.1,-13.9 L-42.4,-13.7 L-41.7,-13.5 L-41.1,-13.2 L-40.7,-12.9 L-40.3,-12.6 L-40.0,-12.1 L-39.9,-11.7 L-39.9,13.7 L-40.0,14.1 L-40.3,14.6 L-40.7,14.9 L-41.1,15.2 L-41.7,15.5 L-42.4,15.7 L-43.1,15.9 L-43.8,16.0 L-44.5,16.0 L-45.3,15.9 L-46.0,15.7 L-46.6,15.5 L-47.2,15.2 L-47.7,14.9 L-48.0,14.6 L-48.3,14.1 L-48.4,13.7Z\"/><path class=\"met\" d=\"M-50.9,-17.8 L-50.7,-18.5 L-50.3,-19.1 L-49.7,-19.7 L-48.9,-20.2 L-48.0,-20.7 L-47.0,-21.0 L-45.9,-21.3 L-44.8,-21.4 L-43.6,-21.4 L-42.4,-21.3 L-41.3,-21.0 L-40.3,-20.7 L-39.4,-20.2 L-38.6,-19.7 L-38.1,-19.1 L-37.7,-18.5 L-37.5,-17.8 L-37.5,-11.2 L-37.7,-10.5 L-38.1,-9.9 L-38.6,-9.3 L-39.4,-8.8 L-40.3,-8.3 L-41.3,-8.0 L-42.4,-7.7 L-43.6,-7.6 L-44.8,-7.6 L-45.9,-7.7 L-47.0,-8.0 L-48.0,-8.3 L-48.9,-8.8 L-49.7,-9.3 L-50.3,-9.9 L-50.7,-10.5 L-50.9,-11.2Z\"/><path class=\"met2\" d=\"M-48.9,-14.8 L-49.7,-15.3 L-50.3,-15.9 L-50.7,-16.5 L-50.9,-17.2 L-50.9,-17.8 L-50.7,-18.5 L-50.3,-19.1 L-49.7,-19.7 L-48.9,-20.2 L-48.0,-20.7 L-47.0,-21.0 L-45.9,-21.3 L-44.8,-21.4 L-43.6,-21.4 L-42.4,-21.3 L-41.3,-21.0 L-40.3,-20.7 L-39.4,-20.2 L-38.6,-19.7 L-38.1,-19.1 L-37.7,-18.5 L-37.5,-17.8 L-37.5,-17.2 L-37.7,-16.5 L-38.1,-15.9 L-38.6,-15.3 L-39.4,-14.8 L-40.3,-14.3 L-41.3,-14.0 L-42.4,-13.7 L-43.6,-13.6 L-44.8,-13.6 L-45.9,-13.7 L-47.0,-14.0 L-48.0,-14.3Z\"/><path class=\"fe\" d=\"M0.0,-258.0 L15.6,-249.0 L-88.3,-189.0 L-103.9,-198.0Z\"/><path class=\"fr\" d=\"M15.6,-69.0 L-88.3,-9.0 L-88.3,-189.0 L15.6,-249.0Z\"/><path class=\"fl\" d=\"M-88.3,-9.0 L-103.9,-18.0 L-103.9,-198.0 L-88.3,-189.0Z\"/><path class=\"fh\" d=\"M-29.6,-76.9 L-29.7,-75.6 L-29.9,-74.3 L-30.4,-72.9 L-30.9,-71.6 L-31.6,-70.2 L-32.4,-69.0 L-33.3,-67.8 L-34.3,-66.8 L-35.3,-65.9 L-36.4,-65.2 L-37.4,-64.7 L-38.5,-64.4 L-39.4,-64.3 L-40.3,-64.4 L-41.1,-64.7 L-41.8,-65.3 L-42.4,-66.0 L-42.8,-66.9 L-43.0,-67.9 L-43.1,-69.1 L-43.0,-70.4 L-42.8,-71.7 L-42.4,-73.1 L-41.8,-74.4 L-41.1,-75.8 L-40.3,-77.0 L-39.4,-78.2 L-38.5,-79.2 L-37.4,-80.1 L-36.4,-80.8 L-35.3,-81.3 L-34.3,-81.6 L-33.3,-81.7 L-32.4,-81.6 L-31.6,-81.3 L-30.9,-80.7 L-30.4,-80.0 L-29.9,-79.1 L-29.7,-78.1Z\"/><path class=\"met\" d=\"M-45.0,-71.0 L-44.9,-72.3 L-44.7,-73.6 L-44.2,-75.0 L-43.6,-76.3 L-42.9,-77.6 L-42.0,-78.8 L-41.0,-79.9 L-40.0,-80.8 L-39.0,-81.5 L-37.9,-82.0 L-36.9,-82.3 L-35.9,-82.3 L-35.1,-82.1 L-31.5,-80.0 L-30.9,-79.4 L-30.4,-78.5 L-30.1,-77.5 L-30.1,-76.3 L-30.1,-75.1 L-30.4,-73.7 L-30.9,-72.4 L-31.5,-71.0 L-32.2,-69.7 L-33.1,-68.5 L-34.0,-67.5 L-35.1,-66.6 L-36.1,-65.8 L-37.2,-65.3 L-38.2,-65.1 L-39.1,-65.0 L-40.0,-65.2 L-40.8,-65.7 L-43.6,-67.3 L-44.2,-68.0 L-44.7,-68.8 L-44.9,-69.8Z\"/><path class=\"met2\" d=\"M-30.1,-76.3 L-30.1,-75.1 L-30.4,-73.7 L-30.9,-72.4 L-31.5,-71.0 L-32.2,-69.7 L-33.1,-68.5 L-34.0,-67.5 L-35.1,-66.6 L-36.1,-65.8 L-37.2,-65.3 L-38.2,-65.1 L-39.1,-65.0 L-40.0,-65.2 L-40.8,-65.7 L-41.4,-66.3 L-41.8,-67.2 L-42.1,-68.2 L-42.2,-69.3 L-42.1,-70.6 L-41.8,-72.0 L-41.4,-73.3 L-40.8,-74.7 L-40.0,-76.0 L-39.1,-77.2 L-38.2,-78.2 L-37.2,-79.1 L-36.1,-79.8 L-35.1,-80.4 L-34.0,-80.6 L-33.1,-80.7 L-32.2,-80.5 L-31.5,-80.0 L-30.9,-79.4 L-30.4,-78.5 L-30.1,-77.5Z\"/><path class=\"taglio\" d=\"M-31.5,-75.2 L-40.2,-70.2\"/><path class=\"frc\" d=\"M0.0,-60.0 L-0.0,-15.6\"/><path class=\"frh\" d=\"M0.0,-10.0 L-3.0,-16.3 L3.0,-16.3Z\"/><text class=\"qs\" x=\"10.0\" y=\"-66.0\" text-anchor=\"start\">la testa entra</text></svg>",
   "<svg class=\"iso passo-dis\" viewBox=\"-242 -220 380 380\" role=\"img\" aria-label=\"Un giro di cacciavite: l’eccentrico aggancia la testa del perno\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M-103.9,-78.0 L86.6,32.0 L-17.3,92.0 L-207.8,-18.0Z\"/><path class=\"fe\" d=\"M86.6,50.0 L-17.3,110.0 L-17.3,92.0 L86.6,32.0Z\"/><path class=\"fl\" d=\"M-17.3,110.0 L-207.8,0.0 L-207.8,-18.0 L-17.3,92.0Z\"/><path class=\"fe\" d=\"M0.0,-198.0 L15.6,-189.0 L-88.3,-129.0 L-103.9,-138.0Z\"/><path class=\"fr\" d=\"M15.6,-9.0 L-88.3,51.0 L-88.3,-129.0 L15.6,-189.0Z\"/><path class=\"fl\" d=\"M-88.3,51.0 L-103.9,42.0 L-103.9,-138.0 L-88.3,-129.0Z\"/><path class=\"fh\" d=\"M-29.6,-16.9 L-29.7,-15.6 L-29.9,-14.3 L-30.4,-12.9 L-30.9,-11.6 L-31.6,-10.2 L-32.4,-9.0 L-33.3,-7.8 L-34.3,-6.8 L-35.3,-5.9 L-36.4,-5.2 L-37.4,-4.7 L-38.5,-4.4 L-39.4,-4.3 L-40.3,-4.4 L-41.1,-4.7 L-41.8,-5.3 L-42.4,-6.0 L-42.8,-6.9 L-43.0,-7.9 L-43.1,-9.1 L-43.0,-10.4 L-42.8,-11.7 L-42.4,-13.1 L-41.8,-14.4 L-41.1,-15.8 L-40.3,-17.0 L-39.4,-18.2 L-38.5,-19.2 L-37.4,-20.1 L-36.4,-20.8 L-35.3,-21.3 L-34.3,-21.6 L-33.3,-21.7 L-32.4,-21.6 L-31.6,-21.3 L-30.9,-20.7 L-30.4,-20.0 L-29.9,-19.1 L-29.7,-18.1Z\"/><path class=\"met\" d=\"M-45.0,-11.0 L-44.9,-12.3 L-44.7,-13.6 L-44.2,-15.0 L-43.6,-16.3 L-42.9,-17.6 L-42.0,-18.8 L-41.0,-19.9 L-40.0,-20.8 L-39.0,-21.5 L-37.9,-22.0 L-36.9,-22.3 L-35.9,-22.3 L-35.1,-22.1 L-31.5,-20.0 L-30.9,-19.4 L-30.4,-18.5 L-30.1,-17.5 L-30.1,-16.4 L-30.1,-15.1 L-30.4,-13.7 L-30.9,-12.4 L-31.5,-11.0 L-32.2,-9.7 L-33.1,-8.5 L-34.0,-7.5 L-35.1,-6.6 L-36.1,-5.8 L-37.2,-5.3 L-38.2,-5.1 L-39.1,-5.0 L-40.0,-5.2 L-40.8,-5.7 L-43.6,-7.3 L-44.2,-8.0 L-44.7,-8.8 L-44.9,-9.8Z\"/><path class=\"met2\" d=\"M-30.1,-16.4 L-30.1,-15.1 L-30.4,-13.7 L-30.9,-12.4 L-31.5,-11.0 L-32.2,-9.7 L-33.1,-8.5 L-34.0,-7.5 L-35.1,-6.6 L-36.1,-5.9 L-37.2,-5.3 L-38.2,-5.1 L-39.1,-5.0 L-40.0,-5.2 L-40.8,-5.7 L-41.4,-6.3 L-41.8,-7.2 L-42.1,-8.2 L-42.2,-9.4 L-42.1,-10.6 L-41.8,-12.0 L-41.4,-13.3 L-40.8,-14.7 L-40.0,-16.0 L-39.1,-17.2 L-38.2,-18.2 L-37.2,-19.1 L-36.1,-19.9 L-35.1,-20.4 L-34.0,-20.6 L-33.1,-20.7 L-32.2,-20.5 L-31.5,-20.0 L-30.9,-19.4 L-30.4,-18.5 L-30.1,-17.5Z\"/><path class=\"taglio\" d=\"M-31.5,-15.2 L-40.2,-10.2\"/><path class=\"hid\" d=\"M-44.2,16.5 L-44.2,-17.5\"/><path class=\"ac\" d=\"M-38.5,-11.2 L-38.5,-11.8 L-38.4,-12.4 L-38.2,-12.9 L-37.9,-13.5 L-37.6,-14.1 L-37.2,-14.6 L-36.8,-15.1 L-36.4,-15.4 L-35.9,-15.8 L-35.5,-16.0 L-35.0,-16.1 L-34.6,-16.1 L-34.3,-16.0 L-34.0,-15.8 L26.7,19.2 L26.9,19.4 L27.1,19.8 L27.2,20.2 L27.3,20.8 L27.2,21.3 L27.1,21.9 L26.9,22.4 L26.7,23.0 L26.4,23.6 L26.0,24.1 L25.6,24.6 L25.1,24.9 L24.7,25.2 L24.2,25.5 L23.8,25.6 L23.4,25.6 L23.0,25.5 L22.7,25.3 L-37.9,-9.7 L-38.2,-9.9 L-38.4,-10.3 L-38.5,-10.8Z\"/><path class=\"man\" d=\"M15.2,27.8 L15.3,25.8 L15.7,23.7 L16.4,21.5 L17.4,19.4 L18.6,17.4 L19.9,15.5 L21.4,13.8 L23.0,12.4 L24.7,11.2 L26.3,10.5 L27.9,10.0 L29.4,10.0 L30.8,10.3 L100.1,50.3 L101.3,51.0 L102.2,52.0 L102.9,53.3 L103.3,54.9 L103.5,56.8 L103.3,58.7 L102.9,60.8 L102.2,63.0 L101.3,65.1 L100.1,67.1 L98.7,69.0 L97.2,70.7 L95.6,72.1 L94.0,73.2 L92.3,74.0 L90.7,74.5 L89.2,74.5 L87.8,74.2 L17.4,33.5 L16.4,32.5 L15.7,31.2 L15.3,29.6Z\"/><path class=\"mant\" d=\"M103.5,56.8 L103.3,58.7 L102.9,60.8 L102.2,63.0 L101.3,65.1 L100.1,67.1 L98.7,69.0 L97.2,70.7 L95.6,72.1 L94.0,73.2 L92.3,74.0 L90.7,74.5 L89.2,74.5 L87.8,74.2 L86.7,73.5 L85.7,72.5 L85.0,71.2 L84.6,69.6 L84.4,67.8 L84.6,65.8 L85.0,63.7 L85.7,61.5 L86.7,59.4 L87.8,57.4 L89.2,55.5 L90.7,53.8 L92.3,52.4 L94.0,51.2 L95.6,50.5 L97.2,50.0 L98.7,50.0 L100.1,50.3 L101.3,51.0 L102.2,52.0 L102.9,53.3 L103.3,54.9Z\"/><path class=\"frc\" d=\"M-21.4,-32.5 L-19.8,-30.9 L-18.6,-28.8 L-17.8,-26.2 L-17.4,-23.4 L-17.4,-20.2 L-17.8,-16.9 L-18.7,-13.4 L-20.0,-9.9 L-21.6,-6.4 L-23.5,-3.1 L-25.7,-0.0 L-28.2,2.8 L-30.7,5.2 L-33.4,7.3 L-36.2,8.8 L-38.8,9.8 L-41.4,10.3 L-43.8,10.3 L-46.0,9.7 L-47.9,8.5 L-49.5,6.9 L-50.7,4.8 L-51.5,2.2 L-51.9,-0.6 L-51.9,-3.8 L-51.4,-7.1 L-50.6,-10.6 L-49.3,-14.1\"/><path class=\"frc\" d=\"M-50.6,-10.6 L-47.8,-16.5\"/><path class=\"frh\" d=\"M-45.8,-20.9 L-45.7,-14.9 L-50.4,-17.1Z\"/><text class=\"qs\" x=\"-37.3\" y=\"134.0\" text-anchor=\"start\">aggancia</text></svg>"
  ]
 },
 "icone": {
  "mezzo-legno": "<svg class=\"iso passo-dis\" viewBox=\"-65 -30 397 181\" role=\"img\" aria-label=\"Il giunto finito: Due pezzi assottigliati della metà dello spessore, uno sopra l’altro: l’angolo resta a filo.\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M266.7,-22.0 L323.9,11.0 L190.5,88.0 L133.4,55.0Z\"/><path class=\"fr\" d=\"M323.9,33.0 L190.5,110.0 L190.5,88.0 L323.9,11.0Z\"/><path class=\"fe\" d=\"M190.5,110.0 L133.4,77.0 L133.4,55.0 L190.5,88.0Z\"/><path class=\"ft\" d=\"M0.0,-22.0 L133.4,55.0 L76.2,88.0 L-57.2,11.0Z\"/><path class=\"fe\" d=\"M133.4,77.0 L76.2,110.0 L76.2,88.0 L133.4,55.0Z\"/><path class=\"fl\" d=\"M76.2,110.0 L-57.2,33.0 L-57.2,11.0 L76.2,88.0Z\"/><path class=\"ft\" d=\"M133.4,66.0 L190.5,99.0 L133.4,132.0 L76.2,99.0Z\"/><path class=\"fe\" d=\"M190.5,110.0 L133.4,143.0 L133.4,132.0 L190.5,99.0Z\"/><path class=\"fl\" d=\"M133.4,143.0 L76.2,110.0 L76.2,99.0 L133.4,132.0Z\"/><path class=\"ft\" d=\"M133.4,55.0 L190.5,88.0 L133.4,121.0 L76.2,88.0Z\"/><path class=\"fr\" d=\"M190.5,99.0 L133.4,132.0 L133.4,121.0 L190.5,88.0Z\"/><path class=\"fe\" d=\"M133.4,132.0 L76.2,99.0 L76.2,88.0 L133.4,121.0Z\"/></svg>",
  "quartabuono": "<svg class=\"iso passo-dis\" viewBox=\"-75 -32 473 212\" role=\"img\" aria-label=\"Il giunto finito: Due pezzi tagliati a 45 gradi che si toccano in diagonale e chiudono un angolo retto, come nelle cornici.\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-24.0 L93.2,91.4 L57.6,147.7 L-66.6,-6.1Z\"/><path class=\"fr\" d=\"M93.2,115.4 L57.6,171.7 L57.6,147.7 L93.2,91.4Z\"/><path class=\"fl\" d=\"M57.6,171.7 L-66.6,17.9 L-66.6,-6.1 L57.6,147.7Z\"/><path class=\"ft\" d=\"M359.6,19.6 L390.6,58.1 L57.6,147.7 L93.2,91.4Z\"/><path class=\"fr\" d=\"M390.6,82.1 L57.6,171.7 L57.6,147.7 L390.6,58.1Z\"/></svg>",
  "coda-di-rondine": "<svg class=\"iso passo-dis\" viewBox=\"-95 -73 198 186\" role=\"img\" aria-label=\"Il giunto finito: Code a forma di coda di rondine in una tavola e perni nell’altra, che si incastrano: tutto a mano, con sega e scalpello.\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-20.0 L77.9,25.0 L-8.7,75.0 L-86.6,30.0Z\"/><path class=\"fe\" d=\"M77.9,45.0 L-8.7,95.0 L-8.7,75.0 L77.9,25.0Z\"/><path class=\"fl\" d=\"M-8.7,95.0 L-86.6,50.0 L-86.6,30.0 L-8.7,75.0Z\"/><path class=\"fe\" d=\"M95.3,55.0 L84.0,61.5 L81.1,43.2 L95.3,35.0Z\"/><path class=\"fl\" d=\"M66.7,51.5 L63.8,33.2 L81.1,43.2 L84.0,61.5Z\"/><path class=\"ft\" d=\"M63.8,33.2 L77.9,25.0 L95.3,35.0 L81.1,43.2Z\"/><path class=\"fr\" d=\"M84.0,61.5 L58.0,76.5 L60.9,54.8 L81.1,43.2Z\"/><path class=\"fl\" d=\"M40.7,66.5 L43.6,44.8 L60.9,54.8 L58.0,76.5Z\"/><path class=\"fe\" d=\"M43.6,44.8 L63.8,33.2 L81.1,43.2 L60.9,54.8Z\"/><path class=\"fe\" d=\"M58.0,76.5 L45.9,83.5 L43.0,65.2 L60.9,54.8Z\"/><path class=\"fl\" d=\"M28.6,73.5 L25.7,55.2 L43.0,65.2 L45.9,83.5Z\"/><path class=\"ft\" d=\"M25.7,55.2 L43.6,44.8 L60.9,54.8 L43.0,65.2Z\"/><path class=\"fr\" d=\"M45.9,83.5 L19.9,98.5 L22.8,76.8 L43.0,65.2Z\"/><path class=\"fl\" d=\"M2.6,88.5 L5.5,66.8 L22.8,76.8 L19.9,98.5Z\"/><path class=\"fe\" d=\"M5.5,66.8 L25.7,55.2 L43.0,65.2 L22.8,76.8Z\"/><path class=\"fe\" d=\"M19.9,98.5 L8.7,105.0 L8.7,85.0 L22.8,76.8Z\"/><path class=\"fl\" d=\"M-8.7,95.0 L-8.7,75.0 L8.7,85.0 L8.7,105.0Z\"/><path class=\"ft\" d=\"M-8.7,75.0 L5.5,66.8 L22.8,76.8 L8.7,85.0Z\"/><path class=\"fe\" d=\"M77.9,-65.0 L95.3,-55.0 L8.7,-5.0 L-8.7,-15.0Z\"/><path class=\"fr\" d=\"M95.3,35.0 L8.7,85.0 L8.7,-5.0 L95.3,-55.0Z\"/><path class=\"fl\" d=\"M8.7,85.0 L-8.7,75.0 L-8.7,-15.0 L8.7,-5.0Z\"/></svg>",
  "incastro-a-dita": "<svg class=\"iso passo-dis\" viewBox=\"-95 -78 207 196\" role=\"img\" aria-label=\"Il giunto finito: Dita dritte, tutte uguali, che si incastrano ad angolo. Di solito si fa con una dima; a mano si può, con pazienza.\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-20.0 L86.6,30.0 L0.0,80.0 L-86.6,30.0Z\"/><path class=\"fe\" d=\"M86.6,50.0 L0.0,100.0 L0.0,80.0 L86.6,30.0Z\"/><path class=\"fl\" d=\"M0.0,100.0 L-86.6,50.0 L-86.6,30.0 L0.0,80.0Z\"/><path class=\"fe\" d=\"M86.6,30.0 L103.9,40.0 L86.6,50.0 L69.3,40.0Z\"/><path class=\"fr\" d=\"M103.9,60.0 L86.6,70.0 L86.6,50.0 L103.9,40.0Z\"/><path class=\"fl\" d=\"M86.6,70.0 L69.3,60.0 L69.3,40.0 L86.6,50.0Z\"/><path class=\"ft\" d=\"M69.3,40.0 L86.6,50.0 L69.3,60.0 L52.0,50.0Z\"/><path class=\"fe\" d=\"M86.6,70.0 L69.3,80.0 L69.3,60.0 L86.6,50.0Z\"/><path class=\"fl\" d=\"M69.3,80.0 L52.0,70.0 L52.0,50.0 L69.3,60.0Z\"/><path class=\"fe\" d=\"M52.0,50.0 L69.3,60.0 L52.0,70.0 L34.6,60.0Z\"/><path class=\"fr\" d=\"M69.3,80.0 L52.0,90.0 L52.0,70.0 L69.3,60.0Z\"/><path class=\"fl\" d=\"M52.0,90.0 L34.6,80.0 L34.6,60.0 L52.0,70.0Z\"/><path class=\"ft\" d=\"M34.6,60.0 L52.0,70.0 L34.6,80.0 L17.3,70.0Z\"/><path class=\"fe\" d=\"M52.0,90.0 L34.6,100.0 L34.6,80.0 L52.0,70.0Z\"/><path class=\"fl\" d=\"M34.6,100.0 L17.3,90.0 L17.3,70.0 L34.6,80.0Z\"/><path class=\"fe\" d=\"M17.3,70.0 L34.6,80.0 L17.3,90.0 L0.0,80.0Z\"/><path class=\"fr\" d=\"M34.6,100.0 L17.3,110.0 L17.3,90.0 L34.6,80.0Z\"/><path class=\"fl\" d=\"M17.3,110.0 L0.0,100.0 L0.0,80.0 L17.3,90.0Z\"/><path class=\"fe\" d=\"M86.6,-70.0 L103.9,-60.0 L17.3,-10.0 L0.0,-20.0Z\"/><path class=\"fr\" d=\"M103.9,40.0 L17.3,90.0 L17.3,-10.0 L103.9,-60.0Z\"/><path class=\"fl\" d=\"M17.3,90.0 L0.0,80.0 L0.0,-20.0 L17.3,-10.0Z\"/></svg>",
  "battuta": "<svg class=\"iso passo-dis\" viewBox=\"-91 -66 265 218\" role=\"img\" aria-label=\"Il giunto finito: Un gradino lungo il bordo o sulla testa: l’altro pezzo ci si appoggia dentro.\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-24.0 L149.6,62.4 L66.5,110.4 L-83.1,24.0Z\"/><path class=\"fe\" d=\"M149.6,86.4 L66.5,134.4 L66.5,110.4 L149.6,62.4Z\"/><path class=\"fl\" d=\"M66.5,134.4 L-83.1,48.0 L-83.1,24.0 L66.5,110.4Z\"/><path class=\"ft\" d=\"M149.6,74.4 L166.3,84.0 L83.1,132.0 L66.5,122.4Z\"/><path class=\"fe\" d=\"M166.3,96.0 L83.1,144.0 L83.1,132.0 L166.3,84.0Z\"/><path class=\"fl\" d=\"M83.1,144.0 L66.5,134.4 L66.5,122.4 L83.1,132.0Z\"/><path class=\"fe\" d=\"M149.6,-57.6 L166.3,-48.0 L83.1,0.0 L66.5,-9.6Z\"/><path class=\"fr\" d=\"M166.3,84.0 L83.1,132.0 L83.1,0.0 L166.3,-48.0Z\"/><path class=\"fl\" d=\"M83.1,132.0 L66.5,122.4 L66.5,-9.6 L83.1,0.0Z\"/></svg>",
  "tenone-e-mortasa": "<svg class=\"iso passo-dis\" viewBox=\"-43 -228 217 276\" role=\"img\" aria-label=\"Il giunto finito: Un tenone ricavato in testa a un pezzo entra in una mortasa scavata nell’altro: il giunto a T dei telai.\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"fe\" d=\"M0.0,-220.0 L34.6,-200.0 L0.0,-180.0 L-34.6,-200.0Z\"/><path class=\"fr\" d=\"M34.6,20.0 L0.0,40.0 L0.0,-180.0 L34.6,-200.0Z\"/><path class=\"fl\" d=\"M0.0,40.0 L-34.6,20.0 L-34.6,-200.0 L0.0,-180.0Z\"/><path class=\"ft\" d=\"M27.7,-156.0 L166.3,-76.0 L145.5,-64.0 L6.9,-144.0Z\"/><path class=\"fe\" d=\"M166.3,-16.0 L145.5,-4.0 L145.5,-64.0 L166.3,-76.0Z\"/><path class=\"fl\" d=\"M145.5,-4.0 L6.9,-84.0 L6.9,-144.0 L145.5,-64.0Z\"/></svg>",
  "tenone-libero": "<svg class=\"iso passo-dis\" viewBox=\"-95 -7 388 255\" role=\"img\" aria-label=\"Il giunto finito: Due mortase uguali, una per pezzo, e una spina piatta che le unisce: un tenone fatto a parte.\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M-43.3,1.0 L129.9,101.0 L86.6,126.0 L-86.6,26.0Z\"/><path class=\"fe\" d=\"M129.9,125.0 L86.6,150.0 L86.6,126.0 L129.9,101.0Z\"/><path class=\"fl\" d=\"M86.6,150.0 L-86.6,50.0 L-86.6,26.0 L86.6,126.0Z\"/><path class=\"fe\" d=\"M118.6,137.5 L117.3,138.6 L116.2,140.1 L115.4,141.8 L115.2,143.5 L115.4,144.9 L116.2,145.7 L117.3,146.0 L118.6,145.5 L136.0,135.5 L137.3,134.4 L138.4,132.9 L139.2,131.2 L139.4,129.5 L139.2,128.1 L138.4,127.3 L137.3,127.0 L136.0,127.5Z\"/><path class=\"ft\" d=\"M99.6,126.5 L98.3,127.6 L117.3,138.6 L118.6,137.5Z\"/><path class=\"ft\" d=\"M98.3,127.6 L97.1,129.1 L116.2,140.1 L117.3,138.6Z\"/><path class=\"fl\" d=\"M97.1,129.1 L96.4,130.8 L115.4,141.8 L116.2,140.1Z\"/><path class=\"fl\" d=\"M96.4,130.8 L96.1,132.5 L115.2,143.5 L115.4,141.8Z\"/><path class=\"fl\" d=\"M96.1,132.5 L96.4,133.9 L115.4,144.9 L115.2,143.5Z\"/><path class=\"fl\" d=\"M96.4,133.9 L97.1,134.7 L116.2,145.7 L115.4,144.9Z\"/><path class=\"ft\" d=\"M119.4,116.3 L118.2,116.0 L137.3,127.0 L138.4,127.3Z\"/><path class=\"ft\" d=\"M118.2,116.0 L116.9,116.5 L136.0,127.5 L137.3,127.0Z\"/><path class=\"ft\" d=\"M116.9,116.5 L99.6,126.5 L118.6,137.5 L136.0,127.5Z\"/><path class=\"ft\" d=\"M242.5,76.0 L285.8,101.0 L86.6,216.0 L43.3,191.0Z\"/><path class=\"fr\" d=\"M285.8,125.0 L86.6,240.0 L86.6,216.0 L285.8,101.0Z\"/><path class=\"fe\" d=\"M86.6,240.0 L43.3,215.0 L43.3,191.0 L86.6,216.0Z\"/></svg>",
  "scanalatura": "<svg class=\"iso passo-dis\" viewBox=\"-112 -80 328 268\" role=\"img\" aria-label=\"Il giunto finito: Un canale di traverso nella tavola, largo come il ripiano che ci entra.\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-18.0 L86.6,32.0 L-17.3,92.0 L-103.9,42.0Z\"/><path class=\"fe\" d=\"M86.6,50.0 L-17.3,110.0 L-17.3,92.0 L86.6,32.0Z\"/><path class=\"fl\" d=\"M-17.3,110.0 L-103.9,60.0 L-103.9,42.0 L-17.3,92.0Z\"/><path class=\"ft\" d=\"M86.6,38.0 L102.2,47.0 L-1.7,107.0 L-17.3,98.0Z\"/><path class=\"fe\" d=\"M102.2,59.0 L-1.7,119.0 L-1.7,107.0 L102.2,47.0Z\"/><path class=\"fl\" d=\"M-1.7,119.0 L-17.3,110.0 L-17.3,98.0 L-1.7,107.0Z\"/><path class=\"ft\" d=\"M86.6,-72.0 L102.2,-63.0 L-1.7,-3.0 L-17.3,-12.0Z\"/><path class=\"fr\" d=\"M102.2,47.0 L-1.7,107.0 L-1.7,-3.0 L102.2,-63.0Z\"/><path class=\"fe\" d=\"M-1.7,107.0 L-17.3,98.0 L-17.3,-12.0 L-1.7,-3.0Z\"/><path class=\"ft\" d=\"M102.2,41.0 L207.8,102.0 L103.9,162.0 L-1.7,101.0Z\"/><path class=\"fe\" d=\"M207.8,120.0 L103.9,180.0 L103.9,162.0 L207.8,102.0Z\"/><path class=\"fl\" d=\"M103.9,180.0 L-1.7,119.0 L-1.7,101.0 L103.9,162.0Z\"/></svg>",
  "maschio-e-femmina": "<svg class=\"iso passo-dis\" viewBox=\"-147 -28 215 151\" role=\"img\" aria-label=\"Il giunto finito: Un canale lungo il bordo di un pezzo e una lingua sul bordo dell’altro, che ci entra.\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-20.0 L60.6,15.0 L0.0,50.0 L-60.6,15.0Z\"/><path class=\"fe\" d=\"M60.6,35.0 L0.0,70.0 L0.0,50.0 L60.6,15.0Z\"/><path class=\"fl\" d=\"M0.0,70.0 L-60.6,35.0 L-60.6,15.0 L0.0,50.0Z\"/><path class=\"ft\" d=\"M-60.6,28.0 L0.0,63.0 L-8.7,68.0 L-69.3,33.0Z\"/><path class=\"fe\" d=\"M0.0,70.0 L-8.7,75.0 L-8.7,68.0 L0.0,63.0Z\"/><path class=\"fl\" d=\"M-8.7,75.0 L-69.3,40.0 L-69.3,33.0 L-8.7,68.0Z\"/><path class=\"ft\" d=\"M-60.6,22.0 L0.0,57.0 L-8.7,62.0 L-69.3,27.0Z\"/><path class=\"fe\" d=\"M0.0,63.0 L-8.7,68.0 L-8.7,62.0 L0.0,57.0Z\"/><path class=\"fl\" d=\"M-8.7,68.0 L-69.3,33.0 L-69.3,27.0 L-8.7,62.0Z\"/><path class=\"ft\" d=\"M-60.6,15.0 L0.0,50.0 L-8.7,55.0 L-69.3,20.0Z\"/><path class=\"fe\" d=\"M0.0,57.0 L-8.7,62.0 L-8.7,55.0 L0.0,50.0Z\"/><path class=\"fl\" d=\"M-8.7,62.0 L-69.3,27.0 L-69.3,20.0 L-8.7,55.0Z\"/><path class=\"ft\" d=\"M-69.3,20.0 L-8.7,55.0 L-77.9,95.0 L-138.6,60.0Z\"/><path class=\"fe\" d=\"M-8.7,75.0 L-77.9,115.0 L-77.9,95.0 L-8.7,55.0Z\"/><path class=\"fl\" d=\"M-77.9,115.0 L-138.6,80.0 L-138.6,60.0 L-77.9,95.0Z\"/></svg>",
  "linguetta": "<svg class=\"iso passo-dis\" viewBox=\"-147 -28 258 176\" role=\"img\" aria-label=\"Il giunto finito: Un canale uguale nei due pezzi e una linguetta di legno, fatta a parte, che li unisce.\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-20.0 L103.9,40.0 L43.3,75.0 L-60.6,15.0Z\"/><path class=\"fe\" d=\"M103.9,60.0 L43.3,95.0 L43.3,75.0 L103.9,40.0Z\"/><path class=\"fl\" d=\"M43.3,95.0 L-60.6,35.0 L-60.6,15.0 L43.3,75.0Z\"/><path class=\"ft\" d=\"M-60.6,28.0 L43.3,88.0 L34.6,93.0 L-69.3,33.0Z\"/><path class=\"fe\" d=\"M43.3,95.0 L34.6,100.0 L34.6,93.0 L43.3,88.0Z\"/><path class=\"fl\" d=\"M34.6,100.0 L-69.3,40.0 L-69.3,33.0 L34.6,93.0Z\"/><path class=\"ft\" d=\"M-69.3,33.0 L34.6,93.0 L26.0,98.0 L-77.9,38.0Z\"/><path class=\"fe\" d=\"M34.6,100.0 L26.0,105.0 L26.0,98.0 L34.6,93.0Z\"/><path class=\"fl\" d=\"M26.0,105.0 L-77.9,45.0 L-77.9,38.0 L26.0,98.0Z\"/><path class=\"ft\" d=\"M42.9,82.2 L49.8,86.2 L33.3,95.8 L26.4,91.8Z\"/><path class=\"fe\" d=\"M49.8,92.2 L33.3,101.8 L33.3,95.8 L49.8,86.2Z\"/><path class=\"fl\" d=\"M33.3,101.8 L26.4,97.8 L26.4,91.8 L33.3,95.8Z\"/><path class=\"ft\" d=\"M-60.6,15.0 L43.3,75.0 L34.6,80.0 L-69.3,20.0Z\"/><path class=\"fe\" d=\"M43.3,82.0 L34.6,87.0 L34.6,80.0 L43.3,75.0Z\"/><path class=\"fl\" d=\"M34.6,87.0 L-69.3,27.0 L-69.3,20.0 L34.6,80.0Z\"/><path class=\"ft\" d=\"M-69.3,20.0 L34.6,80.0 L26.0,85.0 L-77.9,25.0Z\"/><path class=\"fe\" d=\"M34.6,87.0 L26.0,92.0 L26.0,85.0 L34.6,80.0Z\"/><path class=\"fl\" d=\"M26.0,92.0 L-77.9,32.0 L-77.9,25.0 L26.0,85.0Z\"/><path class=\"ft\" d=\"M-77.9,25.0 L26.0,85.0 L-34.6,120.0 L-138.6,60.0Z\"/><path class=\"fe\" d=\"M26.0,105.0 L-34.6,140.0 L-34.6,120.0 L26.0,85.0Z\"/><path class=\"fl\" d=\"M-34.6,140.0 L-138.6,80.0 L-138.6,60.0 L-34.6,120.0Z\"/></svg>",
  "pettine": "<svg class=\"iso passo-dis\" viewBox=\"-50 -32 265 184\" role=\"img\" aria-label=\"Il giunto finito: Dita a punta in testa a pezzi corti, incollate testa contro testa: così il legno diventa lungo quanto serve. Si fa in fabbrica.\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-24.0 L207.8,96.0 L166.3,120.0 L-41.6,0.0Z\"/><path class=\"fe\" d=\"M207.8,120.0 L166.3,144.0 L166.3,120.0 L207.8,96.0Z\"/><path class=\"fl\" d=\"M166.3,144.0 L-41.6,24.0 L-41.6,0.0 L166.3,120.0Z\"/><path class=\"mk\" d=\"M92.5,29.2 L110.2,45.4 L82.1,35.2 L99.8,51.4 L71.7,41.2 L89.4,57.4 L61.3,47.2 L79.0,63.4 L50.9,53.2\"/></svg>",
  "spine-tonde": "<svg class=\"iso passo-dis\" viewBox=\"-65 -140 264 291\" role=\"img\" aria-label=\"Il giunto finito: Spine tonde di legno incollate in fori allineati nei due pezzi.\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-22.0 L190.5,88.0 L133.4,121.0 L-57.2,11.0Z\"/><path class=\"fe\" d=\"M190.5,110.0 L133.4,143.0 L133.4,121.0 L190.5,88.0Z\"/><path class=\"fl\" d=\"M133.4,143.0 L-57.2,33.0 L-57.2,11.0 L133.4,121.0Z\"/><path class=\"fh\" d=\"M162.9,92.7 L162.4,92.4 L161.9,91.9 L161.6,91.5 L161.4,91.0 L161.3,90.5 L161.4,90.0 L161.6,89.6 L161.9,89.1 L162.4,88.7 L162.9,88.3 L163.5,88.0 L164.3,87.8 L165.0,87.6 L165.9,87.5 L166.7,87.4 L167.6,87.5 L168.4,87.6 L169.2,87.8 L169.9,88.0 L170.5,88.3 L171.1,88.7 L171.5,89.1 L171.8,89.6 L172.0,90.0 L172.1,90.5 L172.0,91.0 L171.8,91.5 L171.5,91.9 L171.1,92.4 L170.5,92.7 L169.9,93.0 L169.2,93.3 L168.4,93.5 L167.6,93.6 L166.7,93.6 L165.9,93.6 L165.0,93.5 L164.3,93.3 L163.5,93.0Z\"/><path class=\"fh\" d=\"M134.3,109.2 L133.8,108.9 L133.3,108.4 L133.0,108.0 L132.8,107.5 L132.7,107.0 L132.8,106.5 L133.0,106.1 L133.3,105.6 L133.8,105.2 L134.3,104.8 L135.0,104.5 L135.7,104.3 L136.5,104.1 L137.3,104.0 L138.1,103.9 L139.0,104.0 L139.8,104.1 L140.6,104.3 L141.3,104.5 L141.9,104.8 L142.5,105.2 L142.9,105.6 L143.3,106.1 L143.5,106.5 L143.5,107.0 L143.5,107.5 L143.3,108.0 L142.9,108.4 L142.5,108.9 L141.9,109.2 L141.3,109.5 L140.6,109.8 L139.8,110.0 L139.0,110.1 L138.1,110.1 L137.3,110.1 L136.5,110.0 L135.7,109.8 L135.0,109.5Z\"/><path class=\"fs\" d=\"M161.3,70.7 L161.5,70.1 L161.8,69.6 L162.3,69.2 L162.9,68.8 L163.6,68.4 L164.4,68.1 L165.3,67.9 L166.2,67.8 L167.2,67.8 L168.1,67.9 L169.0,68.1 L169.8,68.4 L170.5,68.8 L171.1,69.2 L171.6,69.6 L171.9,70.1 L172.1,70.7 L172.1,91.0 L171.9,91.6 L171.6,92.1 L171.1,92.5 L170.5,93.0 L169.8,93.3 L169.0,93.6 L168.1,93.8 L167.2,93.8 L166.2,93.8 L165.3,93.8 L164.4,93.6 L163.6,93.3 L162.9,93.0 L162.3,92.5 L161.8,92.1 L161.5,91.6 L161.3,91.0Z\"/><path class=\"fe\" d=\"M162.9,73.2 L162.3,72.7 L161.8,72.3 L161.5,71.8 L161.3,71.2 L161.3,70.7 L161.5,70.1 L161.8,69.6 L162.3,69.2 L162.9,68.8 L163.6,68.4 L164.4,68.1 L165.3,67.9 L166.2,67.9 L167.2,67.9 L168.1,67.9 L169.0,68.1 L169.8,68.4 L170.5,68.8 L171.1,69.2 L171.6,69.6 L171.9,70.1 L172.1,70.7 L172.1,71.2 L171.9,71.8 L171.6,72.3 L171.1,72.7 L170.5,73.2 L169.8,73.5 L169.0,73.8 L168.1,74.0 L167.2,74.0 L166.2,74.0 L165.3,74.0 L164.4,73.8 L163.6,73.5Z\"/><path class=\"fs\" d=\"M132.8,87.2 L132.9,86.6 L133.2,86.1 L133.7,85.7 L134.3,85.2 L135.0,84.9 L135.8,84.6 L136.7,84.4 L137.7,84.3 L138.6,84.3 L139.5,84.4 L140.4,84.6 L141.2,84.9 L141.9,85.2 L142.6,85.7 L143.0,86.1 L143.3,86.6 L143.5,87.2 L143.5,107.5 L143.3,108.1 L143.0,108.6 L142.6,109.0 L141.9,109.5 L141.2,109.8 L140.4,110.1 L139.5,110.3 L138.6,110.3 L137.7,110.3 L136.7,110.3 L135.8,110.1 L135.0,109.8 L134.3,109.5 L133.7,109.0 L133.2,108.6 L132.9,108.1 L132.8,107.5Z\"/><path class=\"fe\" d=\"M134.3,89.7 L133.7,89.2 L133.2,88.8 L132.9,88.3 L132.8,87.7 L132.8,87.2 L132.9,86.6 L133.2,86.1 L133.7,85.7 L134.3,85.2 L135.0,84.9 L135.9,84.6 L136.7,84.4 L137.7,84.4 L138.6,84.4 L139.5,84.4 L140.4,84.6 L141.2,84.9 L141.9,85.2 L142.5,85.7 L143.0,86.1 L143.3,86.6 L143.5,87.2 L143.5,87.7 L143.3,88.3 L143.0,88.8 L142.5,89.2 L141.9,89.7 L141.2,90.0 L140.4,90.3 L139.5,90.5 L138.6,90.5 L137.7,90.5 L136.7,90.5 L135.9,90.3 L135.0,90.0Z\"/><path class=\"fe\" d=\"M171.5,-132.0 L190.5,-121.0 L133.4,-88.0 L114.3,-99.0Z\"/><path class=\"fr\" d=\"M190.5,44.0 L133.4,77.0 L133.4,-88.0 L190.5,-121.0Z\"/><path class=\"fl\" d=\"M133.4,77.0 L114.3,66.0 L114.3,-99.0 L133.4,-88.0Z\"/></svg>",
  "lamella": "<svg class=\"iso passo-dis\" viewBox=\"-199 -28 380 246\" role=\"img\" aria-label=\"Il giunto finito: Una pastiglia di legno pressato a forma di biscotto, incollata in due fessure uguali: la colla la gonfia e il giunto si stringe.\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-20.0 L173.2,80.0 L103.9,120.0 L-69.3,20.0Z\"/><path class=\"fe\" d=\"M173.2,100.0 L103.9,140.0 L103.9,120.0 L173.2,80.0Z\"/><path class=\"fl\" d=\"M103.9,140.0 L-69.3,40.0 L-69.3,20.0 L103.9,120.0Z\"/><path class=\"fh\" d=\"M-52.1,42.1 L-0.2,72.1 L-0.2,68.1 L-52.1,38.1Z\"/><path class=\"fh\" d=\"M34.5,92.1 L86.4,122.1 L86.4,118.1 L34.5,88.1Z\"/><path class=\"ft\" d=\"M-50.2,39.0 L-50.0,41.7 L-49.2,44.5 L-48.1,47.1 L-46.5,49.7 L-44.4,52.2 L-42.0,54.5 L-39.1,56.7 L-35.9,58.8 L-32.4,60.6 L-28.6,62.2 L-24.5,63.6 L-20.2,64.8 L-15.8,65.8 L-11.2,66.4 L-6.5,66.9 L-1.7,67.0Z\"/><path class=\"fl\" d=\"M-50.2,43.0 L-50.0,45.7 L-50.0,41.7 L-50.2,39.0Z\"/><path class=\"fl\" d=\"M-50.0,45.7 L-49.2,48.5 L-49.2,44.5 L-50.0,41.7Z\"/><path class=\"fl\" d=\"M-49.2,48.5 L-48.1,51.1 L-48.1,47.1 L-49.2,44.5Z\"/><path class=\"fl\" d=\"M-48.1,51.1 L-46.5,53.7 L-46.5,49.7 L-48.1,47.1Z\"/><path class=\"fl\" d=\"M-46.5,53.7 L-44.4,56.2 L-44.4,52.2 L-46.5,49.7Z\"/><path class=\"fl\" d=\"M-44.4,56.2 L-42.0,58.5 L-42.0,54.5 L-44.4,52.2Z\"/><path class=\"fl\" d=\"M-42.0,58.5 L-39.1,60.7 L-39.1,56.7 L-42.0,54.5Z\"/><path class=\"fl\" d=\"M-39.1,60.7 L-35.9,62.8 L-35.9,58.8 L-39.1,56.7Z\"/><path class=\"fl\" d=\"M-35.9,62.8 L-32.4,64.6 L-32.4,60.6 L-35.9,58.8Z\"/><path class=\"fl\" d=\"M-32.4,64.6 L-28.6,66.2 L-28.6,62.2 L-32.4,60.6Z\"/><path class=\"fl\" d=\"M-28.6,66.2 L-24.5,67.6 L-24.5,63.6 L-28.6,62.2Z\"/><path class=\"fl\" d=\"M-24.5,67.6 L-20.2,68.8 L-20.2,64.8 L-24.5,63.6Z\"/><path class=\"fl\" d=\"M-20.2,68.8 L-15.8,69.8 L-15.8,65.8 L-20.2,64.8Z\"/><path class=\"fl\" d=\"M-15.8,69.8 L-11.2,70.4 L-11.2,66.4 L-15.8,65.8Z\"/><path class=\"fl\" d=\"M-11.2,70.4 L-6.5,70.9 L-6.5,66.9 L-11.2,66.4Z\"/><path class=\"fl\" d=\"M-6.5,70.9 L-1.7,71.0 L-1.7,67.0 L-6.5,66.9Z\"/><path class=\"ft\" d=\"M36.4,89.0 L36.6,91.7 L37.4,94.5 L38.5,97.1 L40.1,99.7 L42.2,102.2 L44.6,104.5 L47.5,106.7 L50.7,108.8 L54.2,110.6 L58.0,112.2 L62.1,113.6 L66.4,114.8 L70.8,115.8 L75.4,116.4 L80.1,116.9 L84.9,117.0Z\"/><path class=\"fl\" d=\"M36.4,93.0 L36.6,95.7 L36.6,91.7 L36.4,89.0Z\"/><path class=\"fl\" d=\"M36.6,95.7 L37.4,98.5 L37.4,94.5 L36.6,91.7Z\"/><path class=\"fl\" d=\"M37.4,98.5 L38.5,101.1 L38.5,97.1 L37.4,94.5Z\"/><path class=\"fl\" d=\"M38.5,101.1 L40.1,103.7 L40.1,99.7 L38.5,97.1Z\"/><path class=\"fl\" d=\"M40.1,103.7 L42.2,106.2 L42.2,102.2 L40.1,99.7Z\"/><path class=\"fl\" d=\"M42.2,106.2 L44.6,108.5 L44.6,104.5 L42.2,102.2Z\"/><path class=\"fl\" d=\"M44.6,108.5 L47.5,110.7 L47.5,106.7 L44.6,104.5Z\"/><path class=\"fl\" d=\"M47.5,110.7 L50.7,112.8 L50.7,108.8 L47.5,106.7Z\"/><path class=\"fl\" d=\"M50.7,112.8 L54.2,114.6 L54.2,110.6 L50.7,108.8Z\"/><path class=\"fl\" d=\"M54.2,114.6 L58.0,116.2 L58.0,112.2 L54.2,110.6Z\"/><path class=\"fl\" d=\"M58.0,116.2 L62.1,117.6 L62.1,113.6 L58.0,112.2Z\"/><path class=\"fl\" d=\"M62.1,117.6 L66.4,118.8 L66.4,114.8 L62.1,113.6Z\"/><path class=\"fl\" d=\"M66.4,118.8 L70.8,119.8 L70.8,115.8 L66.4,114.8Z\"/><path class=\"fl\" d=\"M70.8,119.8 L75.4,120.4 L75.4,116.4 L70.8,115.8Z\"/><path class=\"fl\" d=\"M75.4,120.4 L80.1,120.9 L80.1,116.9 L75.4,116.4Z\"/><path class=\"fl\" d=\"M80.1,120.9 L84.9,121.0 L84.9,117.0 L80.1,116.9Z\"/><path class=\"ft\" d=\"M-121.2,50.0 L52.0,150.0 L-17.3,190.0 L-190.5,90.0Z\"/><path class=\"fe\" d=\"M52.0,170.0 L-17.3,210.0 L-17.3,190.0 L52.0,150.0Z\"/><path class=\"fl\" d=\"M-17.3,210.0 L-190.5,110.0 L-190.5,90.0 L-17.3,190.0Z\"/></svg>",
  "vite-a-tasca": "<svg class=\"iso passo-dis\" viewBox=\"-60 -26 336 219\" role=\"img\" aria-label=\"Il giunto finito: Una vite infilata di sbieco da un foro a tasca nel primo pezzo, che entra nel secondo: nell’altro pezzo non si fora.\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M0.0,-18.0 L173.2,82.0 L121.2,112.0 L-52.0,12.0Z\"/><path class=\"fe\" d=\"M173.2,100.0 L121.2,130.0 L121.2,112.0 L173.2,82.0Z\"/><path class=\"fl\" d=\"M121.2,130.0 L-52.0,30.0 L-52.0,12.0 L121.2,112.0Z\"/><path class=\"ft\" d=\"M225.2,52.0 L268.5,77.0 L112.6,167.0 L69.3,142.0Z\"/><path class=\"fr\" d=\"M268.5,95.0 L112.6,185.0 L112.6,167.0 L268.5,77.0Z\"/><path class=\"fe\" d=\"M112.6,185.0 L69.3,160.0 L69.3,142.0 L112.6,167.0Z\"/><path class=\"fh\" d=\"M117.3,99.3 L119.2,100.0 L121.5,100.3 L123.7,100.0 L125.6,99.3 L126.8,98.2 L127.3,96.9 L126.8,95.6 L125.6,94.5 L107.8,84.3 L105.9,83.6 L103.7,83.3 L101.5,83.6 L99.6,84.3 L98.3,85.4 L97.9,86.7 L98.3,88.0 L99.6,89.0Z\"/><path class=\"fh\" d=\"M143.3,84.3 L145.2,85.0 L147.4,85.3 L149.7,85.0 L151.6,84.3 L152.8,83.2 L153.3,81.9 L152.8,80.6 L151.6,79.5 L133.8,69.3 L131.9,68.6 L129.7,68.3 L127.5,68.6 L125.6,69.3 L124.3,70.4 L123.9,71.7 L124.3,73.0 L125.6,74.0Z\"/></svg>",
  "eccentrico": "<svg class=\"iso passo-dis\" viewBox=\"-216 -206 310 324\" role=\"img\" aria-label=\"Il giunto finito: Un perno avvitato in un pezzo e un eccentrico nell’altro che, girando, lo aggancia.\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"ft\" d=\"M-103.9,-78.0 L86.6,32.0 L-17.3,92.0 L-207.8,-18.0Z\"/><path class=\"fe\" d=\"M86.6,50.0 L-17.3,110.0 L-17.3,92.0 L86.6,32.0Z\"/><path class=\"fl\" d=\"M-17.3,110.0 L-207.8,0.0 L-207.8,-18.0 L-17.3,92.0Z\"/><path class=\"fe\" d=\"M0.0,-198.0 L15.6,-189.0 L-88.3,-129.0 L-103.9,-138.0Z\"/><path class=\"fr\" d=\"M15.6,-9.0 L-88.3,51.0 L-88.3,-129.0 L15.6,-189.0Z\"/><path class=\"fl\" d=\"M-88.3,51.0 L-103.9,42.0 L-103.9,-138.0 L-88.3,-129.0Z\"/><path class=\"fh\" d=\"M-29.6,-16.9 L-29.7,-15.6 L-29.9,-14.3 L-30.4,-12.9 L-30.9,-11.6 L-31.6,-10.2 L-32.4,-9.0 L-33.3,-7.8 L-34.3,-6.8 L-35.3,-5.9 L-36.4,-5.2 L-37.4,-4.7 L-38.5,-4.4 L-39.4,-4.3 L-40.3,-4.4 L-41.1,-4.7 L-41.8,-5.3 L-42.4,-6.0 L-42.8,-6.9 L-43.0,-7.9 L-43.1,-9.1 L-43.0,-10.4 L-42.8,-11.7 L-42.4,-13.1 L-41.8,-14.4 L-41.1,-15.8 L-40.3,-17.0 L-39.4,-18.2 L-38.5,-19.2 L-37.4,-20.1 L-36.4,-20.8 L-35.3,-21.3 L-34.3,-21.6 L-33.3,-21.7 L-32.4,-21.6 L-31.6,-21.3 L-30.9,-20.7 L-30.4,-20.0 L-29.9,-19.1 L-29.7,-18.1Z\"/><path class=\"met\" d=\"M-45.0,-11.0 L-44.9,-12.3 L-44.7,-13.6 L-44.2,-15.0 L-43.6,-16.3 L-42.9,-17.6 L-42.0,-18.8 L-41.0,-19.9 L-40.0,-20.8 L-39.0,-21.5 L-37.9,-22.0 L-36.9,-22.3 L-35.9,-22.3 L-35.1,-22.1 L-31.5,-20.0 L-30.9,-19.4 L-30.4,-18.5 L-30.1,-17.5 L-30.1,-16.4 L-30.1,-15.1 L-30.4,-13.7 L-30.9,-12.4 L-31.5,-11.0 L-32.2,-9.7 L-33.1,-8.5 L-34.0,-7.5 L-35.1,-6.6 L-36.1,-5.8 L-37.2,-5.3 L-38.2,-5.1 L-39.1,-5.0 L-40.0,-5.2 L-40.8,-5.7 L-43.6,-7.3 L-44.2,-8.0 L-44.7,-8.8 L-44.9,-9.8Z\"/><path class=\"met2\" d=\"M-30.1,-16.4 L-30.1,-15.1 L-30.4,-13.7 L-30.9,-12.4 L-31.5,-11.0 L-32.2,-9.7 L-33.1,-8.5 L-34.0,-7.5 L-35.1,-6.6 L-36.1,-5.9 L-37.2,-5.3 L-38.2,-5.1 L-39.1,-5.0 L-40.0,-5.2 L-40.8,-5.7 L-41.4,-6.3 L-41.8,-7.2 L-42.1,-8.2 L-42.2,-9.4 L-42.1,-10.6 L-41.8,-12.0 L-41.4,-13.3 L-40.8,-14.7 L-40.0,-16.0 L-39.1,-17.2 L-38.2,-18.2 L-37.2,-19.1 L-36.1,-19.9 L-35.1,-20.4 L-34.0,-20.6 L-33.1,-20.7 L-32.2,-20.5 L-31.5,-20.0 L-30.9,-19.4 L-30.4,-18.5 L-30.1,-17.5Z\"/><path class=\"taglio\" d=\"M-31.5,-15.2 L-40.2,-10.2\"/></svg>"
 }
};
