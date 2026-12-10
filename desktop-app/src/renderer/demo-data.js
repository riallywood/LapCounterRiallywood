/**
 * RIALLYWOOD — Dati demo / fittizi
 * Piloti inventati + Auto reali dalla collezione Airtable di Marco
 *
 * Questo file viene caricato dall'app quando NON è configurato Airtable,
 * o quando l'utente clicca "Carica dati demo" nelle Impostazioni.
 */

const DEMO_PILOTI = [
  { id: 'p01', Nome: 'Luca',      Cognome: 'Ferretti',   Nickname: 'Il Falco',       Attivo: true  },
  { id: 'p02', Nome: 'Marco',     Cognome: 'Bianchi',    Nickname: 'The Rocket',     Attivo: true  },
  { id: 'p03', Nome: 'Gianni',    Cognome: 'Morandi',    Nickname: 'Il Professore',  Attivo: true  },
  { id: 'p04', Nome: 'Davide',    Cognome: 'Conti',      Nickname: 'Speed King',     Attivo: true  },
  { id: 'p05', Nome: 'Roberto',   Cognome: 'Mancini',    Nickname: 'Il Mago',        Attivo: true  },
  { id: 'p06', Nome: 'Stefano',   Cognome: 'Ricci',      Nickname: 'Turbo',          Attivo: true  },
  { id: 'p07', Nome: 'Andrea',    Cognome: 'Neri',       Nickname: 'Drift King',     Attivo: true  },
  { id: 'p08', Nome: 'Paolo',     Cognome: 'Verdi',      Nickname: 'Il Bulldozer',   Attivo: true  },
  { id: 'p09', Nome: 'Matteo',    Cognome: 'Russo',      Nickname: 'Ghost',          Attivo: false },
  { id: 'p10', Nome: 'Francesco', Cognome: 'Lombardi',   Nickname: 'Il Veterano',    Attivo: true  },
];

// Auto prese direttamente dal database Airtable "Slot Car Riallywood"
const DEMO_AUTO = [
  { id: 'a01', Auto: 'Ferrari F40',                           Produttore: 'Slot.it',    Colore: 'Blu',              BestLap: null },
  { id: 'a02', Auto: 'Ferrari 499P',                          Produttore: 'NonnoSlot',  Colore: 'Rossa',            BestLap: null },
  { id: 'a03', Auto: 'Maserati MC12 Superslot',               Produttore: 'Scalextric', Colore: 'Blu/Rosso',        BestLap: null },
  { id: 'a04', Auto: 'Porsche 911 GT1-98 "Marlboro/Shell" #3',Produttore: 'FLY',        Colore: 'Bianco/Rosso',     BestLap: null },
  { id: 'a05', Auto: 'Audi R8 Crocodile #77 - Adelaide 2002', Produttore: 'SCX',        Colore: 'Verde/Bianco/Az',  BestLap: null },
  { id: 'a06', Auto: 'Subaru BRZ',                            Produttore: 'Policar',    Colore: 'Rosso',            BestLap: null },
  { id: 'a07', Auto: 'Williams Saudia',                       Produttore: 'Scalextric', Colore: 'Verde',            BestLap: null },
  { id: 'a08', Auto: 'Tyrrel 019',                            Produttore: 'Scalextric', Colore: 'Bianco/Blu',       BestLap: null },
  { id: 'a09', Auto: 'Lola MG',                               Produttore: 'Hornby',     Colore: 'Verde',            BestLap: null },
  { id: 'a10', Auto: 'TVR Speed 12',                          Produttore: 'Hornby',     Colore: 'Grigio/Viola',     BestLap: null },
];
