/*
 * Guide di configurazione delle stampanti fiscali.
 *
 * Per aggiungere una procedura basta aggiungere un oggetto all'array PRINTERS.
 * printer: modello (uno dei models di PRINTER_BRANDS, oppure un array se la procedura vale per più modelli)
 * op: tipo di operazione (uno di OPERATIONS). Menu e home si costruiscono da questi due campi.
 * needs (cosa serve) e legend (legenda tasti) sono facoltativi.
 *
 * Ogni step ha:
 *   phase   nome della fase (gli step consecutivi con la stessa fase vengono raggruppati)
 *   title   titolo dello step
 *   where   dove si opera: 'printer' | 'pc' | 'web' | 'react' | 'emotiq' | 'rch' | 'winbox' | 'office'
 *   intro   (facoltativo) frase introduttiva
 *   blocks  contenuto dello step:
 *     { type: 'seq',   label?, seq: [token, ...] }      sequenza di tasti
 *     { type: 'list',  items: ['...'] }                 elenco puntato
 *     { type: 'table', head: [...], rows: [[...], ...] }
 *     { type: 'note',  kind: 'info'|'warn'|'tip', text }
 *     { type: 'input', var: 'ip', label, placeholder }  valore da annotare (riusabile con { v: 'ip' })
 *     { type: 'link',  href, label }                    link a un sito (si apre in una nuova scheda)
 *     { type: 'image', src, alt, caption? }             immagine (es. un tasto da premere)
 *
 * Token di una sequenza:
 *   { key: true }        tasto chiave (icona)
 *   { k: 'SUBTOT' }      tasto della stampante
 *   { n: '690' }         numero da digitare
 *   { m: 'MENU TECNICO'} voce di menu da selezionare
 *   { t: 'testo' }       azione libera
 *   { v: 'ip' }          valore annotato in uno step precedente (empty: testo se non annotato)
 *   proprietà facoltative: cap (didascalia sotto il token), x (numero di ripetizioni)
 */

// Labware Basiq: legenda dei tasti
const LABWARE_LEGEND = [
  { tok: { key: true }, text: 'Tasto chiave: Chiave 1 = X, Chiave 2 = Z, Chiave 3 = SET' },
  { tok: { k: 'CONTANTI' }, text: 'Conferma e passa al campo successivo' },
  { tok: { k: 'ANNULLO SCONTRINO' }, text: 'Conferma le operazioni verso l\'AdE (50-63, 80)' },
  { tok: { k: 'FN' }, text: 'Seconda funzione del tasto' }
];

// Emotiq: legenda e annullo scontrino, usati da più procedure
const EMOTIQ_LEGEND = [
  { tok: { k: 'SBT' }, text: 'Subtotale: conferma' },
  { tok: { k: 'CHIUSURA' }, text: 'Tasto punto con sopra la freccia' },
  { tok: { n: '15290' }, text: 'Codice tecnico, quando richiesto' }
];
const EMOTIQ_ANNULLO = [
  { n: '87' }, { k: 'SBT' }, { t: 'data di emissione' },
  { t: 'n. documento', cap: '8 cifre, senza il -' }, { k: 'SBT' }, { k: 'SBT' }
];

// Marche e modelli, nell'ordine in cui compaiono nel menu e in home.
// Le marche con più modelli diventano una categoria con dentro i modelli.
const PRINTER_BRANDS = [
  { brand: 'Custom', models: ['Custom Big', 'Custom K3'] },
  { brand: 'Labware', models: ['Labware Smart RT', 'Labware Basiq'] },
  { brand: '3i', models: ['3i RT 30', '3i RT 40'] },
  { brand: 'Emotiq', models: ['Emotiq Model M', 'Emotiq Nota', 'Emotiq Opera 2'] },
  { brand: 'Epson', models: ['Epson FP-81 II RT'] },
  { brand: 'RCH', models: ['RCH Print F', 'RCH Honda'] },
  { brand: 'Cassa in Cloud', models: ['Cassa in Cloud'] }
];

// Foto delle stampanti (in assets/printers), mostrate nel menu, in home e nella pagina della procedura.
// Se un modello non ha foto si vede l'icona della stampante.
const PRINTER_PHOTOS = {
  'Custom Big': ['assets/printers/custom.jpg'],
  'Labware Smart RT': ['assets/printers/labware-smart-rt.jpg'],
  'Labware Basiq': ['assets/printers/labware-basiq.jpg'],
  '3i RT 30': ['assets/printers/3i-rt-1.jpg'],
  '3i RT 40': ['assets/printers/3i-rt-2.jpg'],
  'Emotiq Model M': ['assets/printers/emotiq-model-m.jpg'],
  'Emotiq Nota': ['assets/printers/emotiq-nota.jpg'],
  'Emotiq Opera 2': ['assets/printers/emotiq-opera-2.jpg'],
  'Epson FP-81 II RT': ['assets/printers/epson-fp-81.jpg'],
  'RCH Print F': ['assets/printers/rch-print-f.jpg'],
  'Cassa in Cloud': ['assets/cic/cassa-in-cloud-icon.png']
};

const OPERATIONS = [
  'Installazione iniziale',
  'Configurazione MikroTik',
  'Preparazione',
  'Verifica periodica',
  'Annullo scontrino',
  'Lettura giornaliera',
  'Sostituzione DGFE',
  'Estensione DGFE',
  'Cambio ragione sociale',
  'Disattivazione',
  'Disattivazione lotteria',
  'Registrazione intervento',
  'Aggiornamento firmware',
  'Verifica indirizzo IP',
  'Cambio indirizzo IP',
  'Logo sullo scontrino',
  'Corrispettivi non inviati',
  'Opera non invia',
  'Ripristino Opera',
  'Fuori servizio',
  'Programmazione nuovo tasto',
  'Tastierino K3'
];

const PRINTERS = [
  {
    id: 'custom-big',
    name: 'Configurazione Custom Big',
    brand: 'Custom',
    printer: 'Custom Big',
    op: 'Preparazione',
    summary: 'Fiscalizzazione, censimento, attivazione, configurazione con RX Config e verifica finale.',
    needs: [
      'Stampante collegata alla rete con cavo Ethernet',
      'PC con il programma RX Config',
      'Dati del cliente per l\'intestazione dello scontrino',
      'Accesso al portale Custom4U'
    ],
    legend: [
      { tok: { key: true }, text: 'Tasto chiave' },
      { tok: { k: 'PROGRAMMAZIONE' }, text: 'Tasto programmazione' },
      { tok: { k: 'SUBTOT' }, text: 'Conferma (SBT)' },
      { tok: { n: '00' }, text: 'Sposta tra le opzioni' }
    ],
    steps: [
      {
        phase: 'Fiscalizzazione',
        title: 'Fiscalizzazione',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [
            { key: true }, { k: 'PROGRAMMAZIONE' }, { n: '690' }, { k: 'SUBTOT' },
            { n: '147896', cap: 'password' }, { k: 'SUBTOT' },
            { n: '00', cap: 'seleziona SÌ' }, { k: 'SUBTOT' }
          ] },
          { type: 'note', kind: 'info', text: 'Il tasto 00 serve per spostarsi da un\'opzione all\'altra: premilo finché è selezionato SÌ, poi conferma con SUBTOT.' }
        ]
      },
      {
        phase: 'Attivazione DGFE',
        title: 'Attivazione DGFE',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { k: 'PROGRAMMAZIONE' }, { n: '693' }, { k: 'SUBTOT' }] }
        ]
      },
      {
        phase: 'Censimento',
        title: 'Censimento',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [
            { key: true }, { k: 'PROGRAMMAZIONE' }, { n: '699' }, { k: 'SUBTOT' },
            { m: 'MENU TECNICO', cap: 'scorri con 00' }, { k: 'SUBTOT' },
            { m: 'CENSIMENTO' }, { k: 'SUBTOT' }
          ] },
          { type: 'note', kind: 'warn', text: 'Se il censimento non va a buon fine, dal MENU TECNICO genera le chiavi e poi ripeti il censimento.' }
        ]
      },
      {
        phase: 'Attivazione',
        title: 'Attivazione',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [
            { key: true }, { k: 'PROGRAMMAZIONE' }, { n: '699' }, { k: 'SUBTOT' },
            { m: 'MENU TECNICO' }, { k: 'SUBTOT' }, { m: 'ATTIVAZIONE' }
          ] },
          { type: 'table', head: ['Dentro ATTIVAZIONE', 'Valore'], rows: [
            ['Data', 'Lasciare vuoto'],
            ['Flag telematico', 'ABILITATO']
          ] }
        ]
      },
      {
        phase: 'Indirizzo IP',
        title: 'Trova l\'indirizzo IP',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { k: 'PROGRAMMAZIONE' }, { n: '911' }, { k: 'SUBTOT' }, { k: 'SUBTOT' }] },
          { type: 'note', kind: 'info', text: 'L\'indirizzo IP viene mostrato sul display o stampato. Annotalo: serve nel prossimo step.' },
          { type: 'input', var: 'ip', label: 'Indirizzo IP della stampante', placeholder: 'es. 192.168.1.100' }
        ]
      },
      {
        phase: 'RX Config',
        title: 'Collegamento alla stampante',
        where: 'pc',
        intro: 'Apri RX Config sul PC.',
        blocks: [
          { type: 'seq', seq: [
            { m: 'Comunicazione' }, { m: 'Config. porta ETH' },
            { v: 'ip', cap: 'inserisci l\'IP', empty: 'IP non annotato' }, { m: 'Carica dati da stampante' }
          ] }
        ]
      },
      {
        phase: 'RX Config',
        title: 'Intestazione scontrino',
        where: 'pc',
        blocks: [
          { type: 'seq', seq: [{ m: 'Intestazione scontrino' }] },
          { type: 'list', items: ['Inserisci i dati del cliente: ragione sociale, indirizzo, partita IVA.'] }
        ]
      },
      {
        phase: 'RX Config',
        title: 'Programmazione reparti',
        where: 'pc',
        blocks: [
          { type: 'seq', seq: [{ m: 'Prog. reparti' }] },
          { type: 'table', head: ['Reparto', 'Aliquota IVA'], rows: [
            ['1', '22%'],
            ['2', '10%'],
            ['3', '4%'],
            ['8', 'Forfettario']
          ] }
        ]
      },
      {
        phase: 'RX Config',
        title: 'Configurazione tastiera',
        where: 'pc',
        blocks: [
          { type: 'seq', seq: [{ m: 'Config. tastiera' }, { k: '24', cap: 'tasto n. 24' }] },
          { type: 'table', head: ['Tasto 24', 'Impostazione'], rows: [
            ['Tipo', 'POS'],
            ['Pagamento', 'Carta di credito']
          ] },
          { type: 'note', kind: 'info', text: 'Il tasto 24 è sempre quello dei pagamenti elettronici.' }
        ]
      },
      {
        phase: 'RX Config',
        title: 'Salva dati su stampante',
        where: 'pc',
        blocks: [
          { type: 'seq', seq: [{ m: 'Salva dati su stampante' }] },
          { type: 'note', kind: 'tip', text: 'Attendi che il salvataggio sia completato prima di proseguire.' }
        ]
      },
      {
        phase: 'Portale',
        title: 'Registra la macchina nel portale',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [
            { key: true }, { k: 'PROGRAMMAZIONE' }, { n: '699' }, { k: 'SUBTOT' },
            { m: 'MENU TECNICO' }, { k: 'SUBTOT' }, { m: 'PARAMETRI UPGRADE' }
          ] },
          { type: 'note', kind: 'info', text: 'Basta selezionare PARAMETRI UPGRADE.' }
        ]
      },
      {
        phase: 'Portale',
        title: 'Disabilita la Lotteria',
        where: 'web',
        blocks: [
          { type: 'list', items: [
            'Accedi al portale Custom4U.',
            'Apri la stampante appena registrata.',
            'Togli la spunta dal flag Lotteria e salva.'
          ] }
        ]
      },
      {
        phase: 'Portale',
        title: 'Aggiornamento software',
        where: 'web',
        blocks: [
          { type: 'list', items: ['Avvia l\'aggiornamento software della stampante dal sito Custom4U.'] },
          { type: 'note', kind: 'tip', text: 'Non spegnere la stampante durante l\'aggiornamento.' }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Scontrini di prova',
        where: 'printer',
        intro: 'Emetti due scontrini manuali:',
        blocks: [
          { type: 'table', head: ['Scontrino', 'Importo', 'Pagamento'], rows: [
            ['1', '1,39 €', 'Contanti'],
            ['2', '1,25 €', 'Elettronico (tasto 24)']
          ] }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Annulla gli scontrini',
        where: 'printer',
        intro: 'Annulla entrambi gli scontrini, uno alla volta.',
        blocks: [
          { type: 'seq', seq: [
            { k: 'SHIFT' }, { k: 'VAT', x: 3 }, { t: 'dati scontrino' }, { k: 'VAT' }, { k: 'CONTANTI' }
          ] },
          { type: 'note', kind: 'info', text: 'Ripeti la sequenza per il secondo scontrino.' }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Chiusura cassa',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Esegui la chiusura cassa.'] }
        ]
      }
    ]
  },

  {
    id: 'smart',
    name: 'Preparazione Smart RT',
    brand: 'Labware',
    printer: 'Labware Smart RT',
    op: 'Preparazione',
    summary: 'Data e ora, censimento, aggiornamenti, configurazione con la React app e verifica finale.',
    needs: [
      'Stampante accesa e collegata alla rete',
      'PC con la React app',
      'Codice rivenditore: 981602'
    ],
    legend: [
      { tok: { key: true }, text: 'Tasto chiave' },
      { tok: { n: '9626' }, text: 'Codice da digitare dopo la chiave' },
      { tok: { k: 'CONTANTI' }, text: 'Conferma il codice' },
      { tok: { k: 'ANNULLO' }, text: 'Al posto di CONTANTI, solo dove indicato' }
    ],
    steps: [
      {
        phase: 'Data e ora',
        title: 'Data e ora',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '3' }, { key: true }, { n: '01' }, { k: 'CONTANTI' }] },
          { type: 'list', items: ['Imposta data e ora e conferma sul touch screen.'] }
        ]
      },
      {
        phase: 'Censimento',
        title: 'Censimento',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '2' }, { key: true }, { n: '50' }, { k: 'ANNULLO' }] }
        ]
      },
      {
        phase: 'Chiusura',
        title: 'Chiusura',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Esegui la chiusura giornaliera.'] },
          { type: 'note', kind: 'warn', text: 'La chiusura va fatta prima degli aggiornamenti.' }
        ]
      },
      {
        phase: 'React app',
        title: 'Nuovo modello',
        where: 'react',
        blocks: [
          { type: 'seq', seq: [{ m: 'Modelli' }, { m: 'Nuovo modello' }] },
          { type: 'list', items: ['Imposta reparti, IVA e intestazione.'] },
          { type: 'seq', label: 'Nella voce Sistema:', seq: [{ m: 'Sistema' }] },
          { type: 'table', head: ['Impostazione', 'Valore'], rows: [
            ['Intensità stampa', 'Media'],
            ['Richiesta dati pagamento elettronico offline', 'Automatico'],
            ['Flag 40', 'ON'],
            ['Canale pagamento 1', 'POS']
          ] },
          { type: 'note', kind: 'info', text: 'Annota il numero che appare nella React app: serve nel prossimo step.' },
          { type: 'input', var: 'modello', label: 'Numero mostrato dalla React app', placeholder: 'es. 12' }
        ]
      },
      {
        phase: 'Configurazione',
        title: 'Configura la stampante',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [
            { key: true }, { n: '9626' }, { key: true }, { n: '47' },
            { v: 'modello', cap: 'numero della React app', empty: 'numero non annotato' }, { k: 'ANNULLO' }
          ] }
        ]
      },
      {
        phase: 'Configurazione',
        title: 'Attivazione',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Per l\'attivazione seleziona OK.'] }
        ]
      },
      {
        phase: 'Aggiornamenti',
        title: 'Aggiornamento tastiera',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '9626' }, { key: true }, { n: '80' }, { k: 'CONTANTI' }] }
        ]
      },
      {
        phase: 'Aggiornamenti',
        title: 'Aggiornamento software',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '2' }, { key: true }, { n: '80' }, { k: 'ANNULLO' }] },
          { type: 'note', kind: 'tip', text: 'Non spegnere la stampante durante l\'aggiornamento.' }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Scontrini di prova',
        where: 'printer',
        intro: 'Emetti due scontrini:',
        blocks: [
          { type: 'table', head: ['Scontrino', 'Importo', 'Pagamento'], rows: [
            ['1', '1,39 €', 'Contanti'],
            ['2', '1,25 €', 'Elettronico']
          ] }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Annulla gli scontrini',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Annulla entrambi gli scontrini di prova.'] }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Procedura finale',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '9626' }, { key: true }, { n: '20' }, { k: 'CONTANTI' }] }
        ]
      },
      {
        phase: 'Consegna',
        title: 'Tastini e QR code',
        where: 'printer',
        blocks: [
          { type: 'list', items: [
            'Crea i tastini con i reparti indicati dal cliente.',
            'Chiama il commercialista del cliente per il QR code. Quando arriva, leggilo con la pistola, stampalo e attaccalo sulla macchina.'
          ] }
        ]
      },
      {
        phase: 'Consegna',
        title: 'Scontrini per la check-list',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Fai 3 scontrini: 2 attaccali alla check-list e 1 lascialo attaccato alla macchina.'] }
        ]
      }
    ]
  },

  // ---------- Custom ----------

  {
    id: 'custom-verifica',
    name: 'Verifica periodica Custom',
    brand: 'Custom',
    printer: 'Custom Big',
    op: 'Verifica periodica',
    summary: 'QR code, chiusura, aggiornamento firmware, scontrini di prova con annullo, registrazione intervento.',
    steps: [
      {
        phase: 'QR code',
        title: 'Controllo QR code',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Controlla il QR code della macchina.'] }
        ]
      },
      {
        phase: 'Chiusura',
        title: 'Chiusura',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { key: true }, { k: 'TOTALE' }] }
        ]
      },
      {
        phase: 'Firmware',
        title: 'Lancia l\'aggiornamento',
        where: 'web',
        blocks: [
          { type: 'list', items: ['Collegati al sito Custom e lancia l\'aggiornamento del firmware.'] }
        ]
      },
      {
        phase: 'Firmware',
        title: 'Aggiorna la stampante',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { k: 'PROGRAMMAZIONE' }, { n: '698' }, { k: 'SUBTOT' }] },
          { type: 'note', kind: 'tip', text: 'Non spegnere la stampante durante l\'aggiornamento.' }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Scontrini di prova',
        where: 'printer',
        intro: 'Emetti due scontrini:',
        blocks: [
          { type: 'table', head: ['Scontrino', 'Importo', 'Pagamento'], rows: [
            ['1', '1,39 €', 'Contanti'],
            ['2', '1,25 €', 'Elettronico, con lotteria']
          ] }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Annulla gli scontrini',
        where: 'printer',
        intro: 'Annulla entrambi gli scontrini, uno alla volta.',
        blocks: [
          { type: 'seq', seq: [
            { k: 'SHIFT' }, { k: 'VAT', x: 3 }, { t: 'dati richiesti' }, { k: 'VAT' }, { k: 'TOTALE' }
          ] },
          { type: 'note', kind: 'info', text: 'Ripeti la sequenza per il secondo scontrino.' }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Chiusura',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { key: true }, { k: 'TOTALE' }] }
        ]
      },
      {
        phase: 'Intervento',
        title: 'Registra l\'intervento tecnico',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { k: 'PROGRAMMAZIONE' }, { n: '699' }, { k: 'SUBTOT' }, { m: 'REGISTRAZIONE INT. TECNICO' }] },
          { type: 'note', kind: 'info', text: 'Al termine premi 3 volte KEY e lascia la cassa in REG.' }
        ]
      },
      {
        phase: 'Intervento',
        title: 'Verifica QR code',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Controlla di nuovo il QR code.'] }
        ]
      }
    ]
  },

  {
    id: 'custom-registrazione',
    name: 'Registrazione intervento Custom',
    brand: 'Custom',
    printer: 'Custom Big',
    op: 'Registrazione intervento',
    summary: 'Chiusura e registrazione dell\'intervento tecnico.',
    steps: [
      {
        phase: 'Chiusura',
        title: 'Chiusura',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { key: true }, { k: 'SUBTOT' }] }
        ]
      },
      {
        phase: 'Registrazione',
        title: 'Registrazione intervento tecnico',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { k: 'PROGRAMMAZIONE' }, { n: '699' }, { k: 'SUBTOT' }, { m: 'REGISTRAZIONE INT. TECNICO' }] }
        ]
      },
      {
        phase: 'Registrazione',
        title: 'Torna in REG',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true, x: 3 }] },
          { type: 'note', kind: 'info', text: 'Al termine lascia la cassa in REG.' }
        ]
      }
    ]
  },

  {
    id: 'custom-annullo',
    name: 'Annullo scontrino Custom',
    brand: 'Custom',
    printer: 'Custom Big',
    op: 'Annullo scontrino',
    summary: 'Annullamento di uno scontrino.',
    steps: [
      {
        phase: 'Annullo',
        title: 'Annulla lo scontrino',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [
            { k: 'SHIFT' }, { k: 'VAT', x: 3 }, { t: 'dati richiesti' }, { k: 'VAT' }, { k: 'TOTALE' }
          ] }
        ]
      }
    ]
  },

  {
    id: 'custom-k3',
    name: 'Tastierino K3',
    brand: 'Custom',
    printer: ['Custom Big', 'Custom K3'],
    op: 'Tastierino K3',
    summary: 'Passaggio da FPU a LOCAL e stampa dell\'elenco delle programmazioni.',
    steps: [
      {
        phase: 'Modalità',
        title: 'Da FPU a LOCAL',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '222' }, { key: true }] },
          { type: 'table', head: ['Modalità', 'Significato'], rows: [
            ['FPU', 'Lavora da PC'],
            ['LOCAL', 'Lavora in manuale']
          ] },
          { type: 'note', kind: 'warn', text: 'Queste impostazioni valgono solo per le Custom di 3ª generazione.' }
        ]
      },
      {
        phase: 'Programmazioni',
        title: 'Stampa l\'elenco delle programmazioni',
        where: 'printer',
        intro: 'Porta la chiave fino a REG, in lettura.',
        blocks: [
          { type: 'seq', seq: [{ n: '0' }, { k: 'SUBTOT' }] },
          { type: 'note', kind: 'info', text: 'Stampa l\'elenco di tutto quello che si può fare in programmazione.' }
        ]
      }
    ]
  },

  {
    id: 'custom-big-disattivazione',
    name: 'Disattivazione Custom Big',
    brand: 'Custom',
    printer: 'Custom Big',
    op: 'Disattivazione',
    summary: 'Disattivazione dal menu tecnico dei servizi telematici.',
    legend: [
      { tok: { key: true }, text: 'Tasto chiave' },
      { tok: { k: 'PROGRAMMAZIONE' }, text: 'Tasto programmazione' },
      { tok: { k: 'SUBTOT' }, text: 'Conferma (SBT)' },
      { tok: { n: '00' }, text: 'Sposta tra le opzioni' }
    ],
    steps: [
      {
        phase: 'Menu tecnico',
        title: 'Servizi telematici',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { k: 'PROGRAMMAZIONE' }, { n: '699' }, { k: 'SUBTOT' }] }
        ]
      },
      {
        phase: 'Menu tecnico',
        title: 'Menu tecnico',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ m: 'MENU TECNICO' }, { k: 'SUBTOT' }] }
        ]
      },
      {
        phase: 'Disattivazione',
        title: 'Evento',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '00', cap: 'fino a EVENTO' }, { m: 'EVENTO' }, { k: 'SUBTOT' }] }
        ]
      },
      {
        phase: 'Disattivazione',
        title: 'Disattivazione',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '00', cap: 'fino a DISATTIVAZIONE' }, { m: 'DISATTIVAZIONE' }, { k: 'SUBTOT' }] }
        ]
      },
      {
        phase: 'Disattivazione',
        title: 'Codice e note',
        where: 'printer',
        blocks: [
          { type: 'table', head: ['Campo', 'Valore'], rows: [
            ['Codice', 'ALTRO'],
            ['Note', 'Vuoto, oppure il motivo (es. chiusura attività)']
          ] }
        ]
      },
      {
        phase: 'Conferma',
        title: 'Conferma',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '00', cap: 'fino a SÌ' }, { m: 'SÌ' }, { k: 'SUBTOT' }] }
        ]
      }
    ]
  },

  // ---------- Labware ----------

  {
    id: 'labware-dgfe',
    name: 'Sostituzione DGFE Smart RT',
    brand: 'Labware',
    printer: 'Labware Smart RT',
    op: 'Sostituzione DGFE',
    summary: 'Chiusura, sostituzione fisica della DGFE, inizializzazione, registrazione intervento e verifica.',
    needs: [
      'DGFE nuova',
      'Piombo',
      'C.F. del tecnico e P.IVA di S.C.'
    ],
    steps: [
      {
        phase: 'Preparazione',
        title: 'Leggi il QR code',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Leggi il QR code della macchina.'] }
        ]
      },
      {
        phase: 'Preparazione',
        title: 'Chiusura fiscale',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { k: 'CHIUSURA' }] }
        ]
      },
      {
        phase: 'Sostituzione',
        title: 'Spegni la macchina',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Spegni la macchina e togli il cavo della corrente.'] }
        ]
      },
      {
        phase: 'Sostituzione',
        title: 'Apri la macchina',
        where: 'printer',
        blocks: [
          { type: 'list', items: [
            'Togli le 2 viti sotto la tastiera.',
            'Sfila la tastiera, togli il piombo e svita la vite.',
            'Sfila verso il basso la cover nera.'
          ] }
        ]
      },
      {
        phase: 'Sostituzione',
        title: 'Sostituisci la DGFE',
        where: 'printer',
        blocks: [
          { type: 'list', items: [
            'Sfila la DGFE esausta e inserisci la nuova.',
            'Chiudi la cover nera.',
            'Accendi la macchina.'
          ] }
        ]
      },
      {
        phase: 'Inizializzazione',
        title: 'Inizializza la DGFE',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '2' }, { key: true }, { n: '18' }, { k: 'ANNULLO' }] },
          { type: 'note', kind: 'info', text: 'Z 18 = inizializzazione DGFE: la cassa stampa uno scontrino con numero DGFE, data, ora di attivazione e matricola.' }
        ]
      },
      {
        phase: 'Inizializzazione',
        title: 'Registra l\'intervento tecnico',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [
            { key: true }, { n: '9626' }, { key: true }, { n: '24' },
            { t: 'C.F. tecnico e P.IVA S.C.' }
          ] }
        ]
      },
      {
        phase: 'Chiusura',
        title: 'Rimonta la macchina',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Completa rimontando tutto e metti il piombo.'] }
        ]
      },
      {
        phase: 'Chiusura',
        title: 'Verifica finale',
        where: 'printer',
        blocks: [
          { type: 'list', items: [
            'Fai il test a zero e la chiusura.',
            'Leggi il QR code per la verifica.'
          ] }
        ]
      }
    ]
  },

  {
    id: 'labware-basic',
    name: 'Preparazione Labware Basiq',
    brand: 'Labware',
    printer: 'Labware Basiq',
    op: 'Preparazione',
    summary: 'Data e ora, rete, censimento, attivazione, aggiornamenti, intestazione, aliquote IVA e reparti.',
    needs: [
      'Cassa collegata a internet (porta LAN1)',
      'C.F. del tecnico abilitato e P.IVA del centro assistenza',
      'P.IVA del cliente e dati per l\'intestazione',
      'Reparti e aliquote IVA del cliente'
    ],
    legend: LABWARE_LEGEND,
    steps: [
      {
        phase: 'Data e ora',
        title: 'Data e ora',
        where: 'printer',
        blocks: [
          { type: 'seq', label: 'Entra in programmazione (SET), codice 01:', seq: [{ key: true }, { n: '3' }, { key: true }, { n: '01' }] },
          { type: 'seq', label: 'Data:', seq: [{ t: 'GGMMAAAA' }, { k: 'FN' }, { k: ',' }] },
          { type: 'note', kind: 'info', text: 'Se compare PRIMA CONFERMA (data più avanti di oltre un giorno), ricontrolla la data e premi 2 volte SUB-TOTALE: compaiono SECONDA CONFERMA e DATA CONFERMATA.' },
          { type: 'seq', label: 'Ora:', seq: [{ k: 'CONTANTI' }, { t: 'HHMM' }, { k: 'FN' }, { k: ',' }] },
          { type: 'note', kind: 'warn', text: 'Si può fare solo dopo una chiusura. Non si può mettere una data precedente all\'ultima operazione fiscale: un errore sulla data può bloccare la cassa in modo irreparabile.' }
        ]
      },
      {
        phase: 'Rete',
        title: 'Indirizzo IP',
        where: 'printer',
        intro: 'Serve solo se la rete del cliente non assegna l\'indirizzo in automatico.',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '3' }, { key: true }, { n: '22' }] },
          { type: 'table', head: ['Campo', 'Esempio'], rows: [
            ['Abilita DHCP', '0 = no, 1 = sì'],
            ['Indirizzo IP', '192168001025'],
            ['Subnet mask', '255255255000'],
            ['Gateway', '192168001254'],
            ['DNS 1', '008008008008'],
            ['DNS 2', '008008004004']
          ] },
          { type: 'note', kind: 'info', text: 'Gli indirizzi si scrivono senza punti, completando ogni gruppo con gli zeri. Conferma ogni campo con CONTANTI; alla fine premi di nuovo CONTANTI per tornare al menu SET.' }
        ]
      },
      {
        phase: 'Censimento',
        title: 'Censimento',
        where: 'printer',
        intro: 'Seleziona la tastiera dal menu (le 3 linee).',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '2' }, { key: true }, { n: '50' }] },
          { type: 'table', head: ['Dato richiesto', ''], rows: [
            ['C.F. tecnico abilitato', 'poi CONTANTI'],
            ['P.IVA centro assistenza', 'poi CONTANTI']
          ] },
          { type: 'seq', label: 'Conferma:', seq: [{ k: 'ANNULLO SCONTRINO' }] },
          { type: 'note', kind: 'info', text: 'A censimento riuscito la cassa salva il certificato del dispositivo, valido 8 anni.' }
        ]
      },
      {
        phase: 'Attivazione',
        title: 'Attivazione',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '2' }, { key: true }, { n: '53' }] },
          { type: 'table', head: ['Dato richiesto', ''], rows: [
            ['P.IVA esercente', 'poi CONTANTI'],
            ['C.F. tecnico abilitato', 'poi CONTANTI'],
            ['P.IVA centro assistenza', 'poi CONTANTI']
          ] },
          { type: 'seq', label: 'Conferma:', seq: [{ k: 'ANNULLO SCONTRINO' }] },
          { type: 'note', kind: 'info', text: 'Il 53 attiva la cassa e la mette subito in servizio. Per comunicare una data di messa in servizio futura si usa il 51.' }
        ]
      },
      {
        phase: 'Aggiornamenti',
        title: 'Aggiornamento firmware (parte fiscale)',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '2' }, { key: true }, { n: '80' }, { k: 'ANNULLO SCONTRINO' }] },
          { type: 'seq', label: 'Finito lo scaricamento, conferma:', seq: [{ key: true, cap: 'oppure CL per annullare' }] },
          { type: 'note', kind: 'warn', text: 'Non spegnere la cassa: durante l\'aggiornamento il led frontale lampeggia blu. Alla fine torna da sola in REG.' }
        ]
      },
      {
        phase: 'Aggiornamenti',
        title: 'Aggiornamento software',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [
            { m: 'Menu (3 linee)' }, { m: 'Impostazioni' }, { n: '1234', cap: 'per entrare' },
            { m: 'Utilità' }, { m: 'Aggiornamento' }, { m: 'Software' }
          ] },
          { type: 'note', kind: 'tip', text: 'Prendi sempre la versione più in alto.' }
        ]
      },
      {
        phase: 'Programmazione',
        title: 'Intestazione (ragione sociale)',
        where: 'printer',
        intro: '10 righe da 48 caratteri. Con CONTANTI passi alla riga successiva.',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '2' }, { key: true }, { n: '16' }, { k: 'CONTANTI' }, { t: 'righe intestazione' }] },
          { type: 'table', head: ['Tasto', 'Funzione'], rows: [
            ['%+ / %-', 'Sposta il cursore a destra / sinistra'],
            ['FN + 7', 'Centra la riga'],
            ['FN + 5', 'Cancella la riga'],
            ['SUB-TOTALE', 'Stampa le righe per controllarle']
          ] },
          { type: 'seq', label: 'Alla fine, per tornare in REG:', seq: [{ key: true }] },
          { type: 'note', kind: 'warn', text: 'Si può fare solo se dopo l\'ultima chiusura non sono stati emessi scontrini: altrimenti fai prima la chiusura giornaliera.' }
        ]
      },
      {
        phase: 'Programmazione',
        title: 'Aliquote IVA',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '3' }, { key: true }, { n: '05' }] },
          { type: 'list', items: ['Per ogni gruppo IVA (1, 2, 3…) scrivi l\'aliquota e premi CONTANTI.'] },
          { type: 'table', head: ['Codice esenzione', 'Natura'], rows: [
            ['0 · EE', 'N1 escluse ex art. 15'],
            ['1 · NS', 'N2 non soggette'],
            ['2 · NI', 'N3 non imponibili'],
            ['3 · ES', 'N4 esenti'],
            ['4 · RM', 'N5 regime del margine'],
            ['5 · AL', 'N6 altro non IVA']
          ] }
        ]
      },
      {
        phase: 'Programmazione',
        title: 'Reparti',
        where: 'printer',
        intro: 'Programma i reparti con prezzi e IVA corretti.',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '3' }, { key: true }, { n: '02' }] },
          { type: 'table', head: ['Campo', 'Come'], rows: [
            ['Numero reparto', 'Numero, poi CONTANTI'],
            ['Descrizione', 'Max 20 caratteri, poi CONTANTI'],
            ['Prezzo', 'Prezzo unitario, poi CONTANTI'],
            ['Articolo singolo', 'FN + , per SÌ/NO, poi CONTANTI'],
            ['Gruppo IVA', 'Numero del gruppo (1-10), poi CONTANTI'],
            ['Limite prezzo', '0 = nessun controllo, poi CONTANTI'],
            ['Unità di misura · Bene/Servizio/Ventilazione', 'CONTANTI passa al reparto successivo']
          ] },
          { type: 'note', kind: 'tip', text: 'Per stampare i reparti programmati, da SET 02 premi SUB-TOTALE. Per passare a un\'altra programmazione premi , seguito dal codice.' }
        ]
      }
    ]
  },

  {
    id: 'labware-disattivazione',
    name: 'Disattivazione Labware Smart RT / Basiq',
    brand: 'Labware',
    printer: ['Labware Smart RT', 'Labware Basiq'],
    op: 'Disattivazione',
    summary: 'Disattivazione della cassa all\'Agenzia delle Entrate.',
    needs: ['C.F. del tecnico abilitato e P.IVA del centro assistenza'],
    steps: [
      {
        phase: 'Disattivazione',
        title: 'Disattiva la cassa',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '2' }, { key: true }, { n: '55' }] },
          { type: 'table', head: ['Dato richiesto', ''], rows: [
            ['C.F. tecnico abilitato', 'poi CONTANTI'],
            ['P.IVA centro assistenza', 'poi CONTANTI']
          ] },
          { type: 'seq', label: 'Conferma:', seq: [{ k: 'ANNULLO', cap: 'ANNULLO SCONTRINO sulla Basiq' }] },
          { type: 'note', kind: 'info', text: '55 = disattivazione per cessione. Per un altro motivo si usa il 56, che chiede di scrivere il motivo. Dopo la disattivazione la cassa non è più associata all\'esercente.' }
        ]
      }
    ]
  },

  {
    id: 'labware-verifica',
    name: 'Verifica periodica Labware',
    brand: 'Labware',
    printer: ['Labware Smart RT', 'Labware Basiq'],
    op: 'Verifica periodica',
    summary: 'Scontrini di prova con annullo, registrazione della verifica e chiusura.',
    steps: [
      {
        phase: 'Scontrini',
        title: 'Scontrini di prova',
        where: 'printer',
        intro: 'Emetti due scontrini:',
        blocks: [
          { type: 'table', head: ['Scontrino', 'Importo', 'Pagamento'], rows: [
            ['1', '1,39 €', 'Contanti'],
            ['2', '1,25 €', 'Elettronico']
          ] }
        ]
      },
      {
        phase: 'Scontrini',
        title: 'Annulla gli scontrini',
        where: 'printer',
        intro: 'Annulla entrambi gli scontrini, uno alla volta.',
        blocks: [
          { type: 'seq', label: 'Sulla Basiq (in REG):', seq: [
            { k: 'ANNULLO' }, { k: ',', cap: 'matricola' }, { t: 'n. chiusura + n. documento' }, { k: ',' }, { t: 'data' }, { k: ',' }
          ] },
          { type: 'note', kind: 'info', text: 'Ripeti per il secondo scontrino.' }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Registra la verifica',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '9626' }, { key: true }, { n: '20' }] },
          { type: 'list', items: ['Inserisci i dati richiesti.'] }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Chiusura',
        where: 'printer',
        blocks: [
          { type: 'seq', label: 'Smart RT:', seq: [{ key: true }, { k: 'CHIUSURA' }] },
          { type: 'seq', label: 'Basiq (rapporto fiscale giornaliero):', seq: [{ key: true }, { n: '2' }, { key: true }, { n: '01' }, { k: 'CONTANTI' }] }
        ]
      }
    ]
  },

  {
    id: 'labware-logo',
    name: 'Logo sullo scontrino Labware',
    brand: 'Labware',
    printer: ['Labware Smart RT', 'Labware Basiq'],
    op: 'Logo sullo scontrino',
    summary: 'Controllo e attivazione o disattivazione del logo sullo scontrino.',
    steps: [
      {
        phase: 'Logo',
        title: 'Logo sullo scontrino',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '309' }, { k: 'SUB-TOTALE' }] },
          { type: 'table', head: ['Valore', 'Logo'], rows: [
            ['1', 'Abilitato'],
            ['0', 'Disabilitato']
          ] },
          { type: 'note', kind: 'info', text: 'Per cambiarlo imposta 1 per abilitare il logo o 0 per disabilitarlo.' }
        ]
      }
    ]
  },

  {
    id: 'labware-basiq-dgfe',
    name: 'Sostituzione DGFE Labware Basiq',
    brand: 'Labware',
    printer: 'Labware Basiq',
    op: 'Sostituzione DGFE',
    summary: 'Chiusura, aggiornamento, sostituzione fisica della DGFE, attivazione e registrazione dell\'intervento.',
    needs: ['DGFE nuova', 'Piombo', 'C.F. del tecnico e P.IVA di S.C.'],
    legend: LABWARE_LEGEND,
    steps: [
      {
        phase: 'Preparazione',
        title: 'Chiusura',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '2' }, { key: true }, { n: '01' }, { k: 'CONTANTI' }] }
        ]
      },
      {
        phase: 'Preparazione',
        title: 'Aggiornamento',
        where: 'printer',
        intro: 'Solo se c\'è un aggiornamento da fare.',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '2' }, { key: true }, { n: '80' }, { k: 'ANNULLO SCONTRINO' }] },
          { type: 'note', kind: 'warn', text: 'Dura circa 5-6 minuti: non spegnere la cassa finché non ha finito.' }
        ]
      },
      {
        phase: 'Sostituzione',
        title: 'Stacca la corrente',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Stacca il cavo di alimentazione.'] }
        ]
      },
      {
        phase: 'Sostituzione',
        title: 'Apri la cassa',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Togli il piombo e sfila la placca grigia.'] }
        ]
      },
      {
        phase: 'Sostituzione',
        title: 'Sostituisci la DGFE',
        where: 'printer',
        blocks: [
          { type: 'list', items: [
            'Sfila la DGFE e inserisci quella nuova.',
            'Rimetti la placca grigia e ricollega la corrente.'
          ] }
        ]
      },
      {
        phase: 'Attivazione',
        title: 'Attiva la DGFE',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '2' }, { key: true }, { n: '18' }] },
          { type: 'note', kind: 'info', text: 'L\'attivazione parte da sola.' }
        ]
      },
      {
        phase: 'Attivazione',
        title: 'Registra l\'intervento',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '9626' }, { key: true }, { n: '24' }, { t: 'dati richiesti' }] },
          { type: 'list', items: ['Alla fine rimetti il piombo.'] }
        ]
      }
    ]
  },

  {
    id: 'labware-annullo',
    name: 'Annullo scontrino Labware Basiq',
    brand: 'Labware',
    printer: 'Labware Basiq',
    op: 'Annullo scontrino',
    summary: 'Documento commerciale di annullamento di uno scontrino già emesso.',
    legend: LABWARE_LEGEND,
    steps: [
      {
        phase: 'Annullo',
        title: 'Avvia l\'annullo',
        where: 'printer',
        intro: 'Tieni a portata di mano lo scontrino da annullare. La cassa deve essere in REG.',
        blocks: [
          { type: 'seq', seq: [{ k: 'ANNULLO' }] }
        ]
      },
      {
        phase: 'Annullo',
        title: 'Matricola',
        where: 'printer',
        intro: 'Il display mostra la matricola della cassa.',
        blocks: [
          { type: 'seq', seq: [{ k: ',', cap: 'conferma' }] },
          { type: 'note', kind: 'info', text: 'Se lo scontrino è di un\'altra Basiq, scrivi la sua matricola e conferma con ,.' }
        ]
      },
      {
        phase: 'Annullo',
        title: 'Numero del documento',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ t: 'n. chiusura' }, { t: 'n. documento' }, { k: ',' }] },
          { type: 'note', kind: 'info', text: 'Sullo scontrino: Doc. N. 0002-0010 → chiusura 0002, documento 0010.' }
        ]
      },
      {
        phase: 'Annullo',
        title: 'Data del documento',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ t: 'GGMMAAAA' }, { k: ',' }] },
          { type: 'note', kind: 'info', text: 'La cassa cerca lo scontrino nel DGFE e stampa il documento commerciale emesso per ANNULLAMENTO.' }
        ]
      }
    ]
  },

  {
    id: 'labware-pendenti',
    name: 'Corrispettivi non inviati Labware Basiq',
    brand: 'Labware',
    printer: 'Labware Basiq',
    op: 'Corrispettivi non inviati',
    summary: 'Controllo e invio forzato dei corrispettivi e delle lotterie pendenti.',
    legend: LABWARE_LEGEND,
    steps: [
      {
        phase: 'Controllo',
        title: 'Stampa i pendenti',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '2' }, { key: true }, { n: '42' }, { k: 'CONTANTI' }] },
          { type: 'note', kind: 'info', text: 'Stampa l\'elenco dei corrispettivi e delle lotterie non ancora trasmessi all\'AdE.' }
        ]
      },
      {
        phase: 'Invio',
        title: 'Invia i pendenti',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '2' }, { key: true }, { n: '40' }, { k: 'CONTANTI' }] },
          { type: 'note', kind: 'info', text: 'Durante la trasmissione il led frontale diventa giallo.' }
        ]
      },
      {
        phase: 'Invio',
        title: 'Invio di un singolo corrispettivo',
        where: 'printer',
        intro: 'Solo se un corrispettivo resta pendente.',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '2' }, { key: true }, { n: '41' }, { k: 'CONTANTI' }, { t: 'n. corrispettivo' }, { k: 'CONTANTI' }] },
          { type: 'note', kind: 'info', text: 'Per una fornitura lotteria usa il codice 47 al posto del 41.' }
        ]
      },
      {
        phase: 'Controllo',
        title: 'Controlla gli esiti',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '2' }, { key: true }, { n: '43' }, { k: 'CONTANTI' }] },
          { type: 'note', kind: 'info', text: 'Stampa gli esiti degli invii dei corrispettivi (45 per le lotterie).' }
        ]
      }
    ]
  },

  {
    id: 'labware-fuori-servizio',
    name: 'Fuori servizio Labware Basiq',
    brand: 'Labware',
    printer: 'Labware Basiq',
    op: 'Fuori servizio',
    summary: 'Segnalazione di fuori servizio all\'Agenzia delle Entrate (inattività o guasto).',
    legend: LABWARE_LEGEND,
    steps: [
      {
        phase: 'Fuori servizio',
        title: 'Segnala il fuori servizio',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }, { n: '2' }, { key: true }, { n: '61', cap: 'magazzino / inattività' }] },
          { type: 'table', head: ['Codice', 'Motivo'], rows: [
            ['61', 'Magazzino (inattività di almeno 12 giorni)'],
            ['62', 'Malfunzionamento'],
            ['63', 'Altro (chiede il motivo)']
          ] },
          { type: 'seq', label: 'Avanza e conferma:', seq: [{ k: 'CONTANTI', cap: 'avanza' }, { k: 'ANNULLO SCONTRINO', cap: 'conferma' }] },
          { type: 'note', kind: 'info', text: 'La cassa resta attiva e associata all\'esercente e torna in servizio da sola con la prima trasmissione dei corrispettivi.' }
        ]
      }
    ]
  },


  // ---------- 3i ----------

  {
    id: '3i-verifica',
    name: 'Verifica periodica RT 30 / RT 40',
    brand: '3i',
    printer: ['3i RT 30', '3i RT 40'],
    op: 'Verifica periodica',
    summary: 'Chiusura, corrispettivi, connessione, scontrini di prova con annullo e registrazione intervento.',
    needs: ['C.F. del tecnico e P.IVA di S.C.'],
    steps: [
      {
        phase: 'Chiusura',
        title: 'Chiusura',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '21', cap: 'o 321' }, { k: 'TOTALE' }] }
        ]
      },
      {
        phase: 'Controlli',
        title: 'Corrispettivi non trasmessi',
        where: 'printer',
        intro: 'Verifica che non ci siano corrispettivi non trasmessi all\'AdE.',
        blocks: [
          { type: 'seq', label: 'Se serve, forza l\'invio:', seq: [{ n: '3155' }, { k: 'FUNZIONE' }] }
        ]
      },
      {
        phase: 'Controlli',
        title: 'Test connessione internet',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '5521' }, { k: 'FUNZIONE' }] }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Scontrini di prova',
        where: 'printer',
        intro: 'Emetti due scontrini:',
        blocks: [
          { type: 'table', head: ['Scontrino', 'Importo', 'Pagamento'], rows: [
            ['1', '1,39 €', 'Contanti'],
            ['2', '1,25 €', 'Elettronico (eventualmente lotteria)']
          ] }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Annulla gli scontrini',
        where: 'printer',
        intro: 'Annulla entrambi gli scontrini, uno alla volta.',
        blocks: [
          { type: 'seq', seq: [
            { n: '701' }, { k: 'FUNZIONE' }, { k: 'TOTALE', cap: 'conferma l\'avvio' },
            { t: 'dati scontrino' }, { k: 'TOTALE' }, { k: 'TOTALE', cap: 'conferma lo scontrino' }
          ] },
          { type: 'note', kind: 'info', text: 'Il registratore stampa un documento commerciale emesso per annullamento, che storna l\'operazione ai fini fiscali e telematici. Ripeti per il secondo scontrino.' }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Chiusura',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '21', cap: 'o 321' }, { k: 'TOTALE' }] }
        ]
      },
      {
        phase: 'Intervento',
        title: 'Registra l\'intervento',
        where: 'printer',
        intro: 'Dallo stato di vendita:',
        blocks: [
          { type: 'seq', seq: [
            { n: '4' }, { k: 'MENU', cap: 'o FUNZIONE, in base al firmware' },
            { k: 'CARTA DI CREDITO' }, { k: 'TOTALE' }
          ] },
          { type: 'seq', label: 'Poi:', seq: [
            { t: 'C.F. tecnico e P.IVA S.C.' }, { k: 'TOTALE' }, { k: 'SUBTOTALE' }, { k: 'TOTALE' }
          ] },
          { type: 'seq', label: 'Per tornare allo stato di vendita:', seq: [{ k: 'CREDITO/ESCI' }] }
        ]
      }
    ]
  },

  {
    id: '3i-dgfe',
    name: 'Sostituzione DGFE RT 30 / RT 40',
    brand: '3i',
    printer: ['3i RT 30', '3i RT 40'],
    op: 'Sostituzione DGFE',
    summary: 'Chiusura, sostituzione fisica della DGFE, inizializzazione e report di verifica.',
    needs: ['DGFE nuova', 'Piombo'],
    steps: [
      {
        phase: 'Chiusura',
        title: 'Chiusura',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '21' }, { k: 'TOTALE' }] }
        ]
      },
      {
        phase: 'Sostituzione',
        title: 'Sostituisci la DGFE',
        where: 'printer',
        blocks: [
          { type: 'list', items: [
            'Togli il piombo e apri la cassa.',
            'Sostituisci la DGFE.',
            'Chiudi e accendi la macchina.'
          ] }
        ]
      },
      {
        phase: 'Sostituzione',
        title: 'Inizializzazione',
        where: 'printer',
        intro: 'La macchina dovrebbe riconoscere da sola la nuova DGFE e chiedere l\'inizializzazione. Segui le indicazioni sul display confermando con TOTALE.',
        blocks: [
          { type: 'table', head: ['Sul display', 'Cosa fare'], rows: [
            ['DGFE blank', 'Premi C'],
            ['Format', 'Premi SÌ'],
            ['C.F. / P.IVA', 'Inserisci e conferma']
          ] }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Test connessione internet',
        where: 'printer',
        intro: 'Dallo stato di vendita:',
        blocks: [
          { type: 'seq', seq: [{ n: '5521' }, { k: 'FUNZIONE' }] },
          { type: 'note', kind: 'info', text: 'Deve comparire la scritta INTERNET OK.' }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Report di verifica iniziale',
        where: 'printer',
        intro: 'Dallo stato di vendita:',
        blocks: [
          { type: 'seq', seq: [
            { n: '2' }, { k: 'MENU' }, { k: 'TOTALE' },
            { k: 'SUBTOTALE', cap: 'finché compare LETTURA DGFE' }, { m: 'LETTURA DGFE' }, { k: 'TOTALE' }
          ] },
          { type: 'list', items: ['Scegli la modalità (es. globale o per data) e stampa il report.'] }
        ]
      }
    ]
  },

  // ---------- Emotiq ----------

  {
    id: 'emotiq-attivazione',
    name: 'Attivazione Nota 2',
    brand: 'Emotiq',
    printer: ['Emotiq Model M', 'Emotiq Nota', 'Emotiq Opera 2'],
    op: 'Preparazione',
    summary: 'Connessione Wi-Fi, test di rete, configurazione con Emotiq Tools, verifica IVA e QR code.',
    needs: [
      'PC con Emotiq Tools',
      'P.IVA del cliente',
      'P.IVA del laboratorio e C.F. del tecnico',
      'Nome e password del Wi-Fi del cliente'
    ],
    legend: EMOTIQ_LEGEND,
    steps: [
      {
        phase: 'Connessione',
        title: 'Collega la cassa al Wi-Fi',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [
            { n: '833' }, { k: 'SBT' }, { n: '15290', cap: 'codice' }, { k: 'SBT' },
            { m: 'WIFI 1' }, { k: 'SBT' }, { m: 'ELENCO RETI' }
          ] },
          { type: 'seq', label: 'Quando la cassa ha stampato l\'elenco delle reti:', seq: [
            { t: 'numero della rete' }, { k: 'SBT' }, { t: 'password del Wi-Fi' }, { k: 'SBT' }
          ] }
        ]
      },
      {
        phase: 'Connessione',
        title: 'Test di rete',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '685' }, { k: 'SBT' }] },
          { type: 'note', kind: 'info', text: 'Se non funziona, riprova. Quando funziona, prosegui con Emotiq Tools.' }
        ]
      },
      {
        phase: 'Emotiq Tools',
        title: 'Collegati alla stampante',
        where: 'emotiq',
        intro: 'Apri Emotiq Tools sul PC.',
        blocks: [
          { type: 'seq', seq: [
            { m: 'File' }, { m: 'Configura porta' }, { m: 'Connetti' }, { m: 'Trasferisci' },
            { m: 'Leggi informazioni da registratore' }, { m: 'Seleziona tutti' }
          ] }
        ]
      },
      {
        phase: 'Emotiq Tools',
        title: 'Fiscalizzazione',
        where: 'emotiq',
        intro: 'Inserisci, nell\'ordine:',
        blocks: [
          { type: 'list', items: [
            'P.IVA del cliente',
            'P.IVA del laboratorio',
            'C.F. del tecnico'
          ] }
        ]
      },
      {
        phase: 'Emotiq Tools',
        title: 'Attivazione',
        where: 'emotiq',
        blocks: [
          { type: 'seq', seq: [{ m: 'Trasferisci' }, { m: 'Trasmissione telematica' }, { m: 'Attivazione' }] }
        ]
      },
      {
        phase: 'Emotiq Tools',
        title: 'Intestazione',
        where: 'emotiq',
        blocks: [
          { type: 'seq', seq: [{ m: 'Modifica' }, { m: 'Configura' }, { m: 'Intestazione' }] },
          { type: 'note', kind: 'info', text: 'Logo: Modifica → Configura → Opzioni. Per cancellare il logo esistente dallo scontrino: Modifica → Configura grafica e porta il numero a 0 (dalla cassa: 638 SBT 0 SBT).' }
        ]
      },
      {
        phase: 'Emotiq Tools',
        title: 'Reparti',
        where: 'emotiq',
        blocks: [
          { type: 'seq', seq: [{ m: 'Modifica' }, { m: 'Configura' }, { m: 'Reparti' }] },
          { type: 'seq', label: 'Una volta modificati:', seq: [{ m: 'Invia selezionati' }] }
        ]
      },
      {
        phase: 'Emotiq Tools',
        title: 'Trasferisci alla stampante',
        where: 'emotiq',
        blocks: [
          { type: 'seq', seq: [{ m: 'Trasferisci' }, { m: 'Invia' }, { m: 'Reparti' }] },
          { type: 'seq', seq: [{ m: 'Trasferisci' }, { m: 'Invia' }, { m: 'Intestazione' }] }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Verifica IVA',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '1' }, { k: 'REP. 1', cap: 'poi 2, 3, 4…' }] }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Info generale RT',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '808' }, { k: 'SBT' }] },
          { type: 'note', kind: 'info', text: 'Stampa modello, versione software e scadenza della verifica.' }
        ]
      },
      {
        phase: 'Consegna',
        title: 'Tastini e QR code',
        where: 'printer',
        blocks: [
          { type: 'list', items: [
            'Stampa i tastini per i reparti.',
            'Contatta il commercialista del cliente per il QR code.'
          ] }
        ]
      }
    ]
  },

  {
    id: 'emotiq-verifica',
    name: 'Verifica periodica Nota / Model M / Opera 2',
    brand: 'Emotiq',
    printer: ['Emotiq Model M', 'Emotiq Nota', 'Emotiq Opera 2'],
    op: 'Verifica periodica',
    summary: 'QR code, chiusura, test di rete, scontrini di prova con annullo, registrazione della verifica e check-list.',
    needs: ['C.F. del tecnico e P.IVA del laboratorio', 'Check-list della verifica'],
    legend: EMOTIQ_LEGEND,
    steps: [
      {
        phase: 'Apertura',
        title: 'Lettura QR code',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Leggi il QR code della macchina.'] }
        ]
      },
      {
        phase: 'Apertura',
        title: 'Chiusura',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ k: 'CHIUSURA', cap: 'tieni premuto 3 secondi' }] },
          { type: 'note', kind: 'info', text: 'Questa chiusura la tiene il cliente: va allegata alla chiusura della sera.' }
        ]
      },
      {
        phase: 'Apertura',
        title: 'Test di rete',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '685' }, { k: 'SBT' }] }
        ]
      },
      {
        phase: 'Scontrini',
        title: 'Scontrino in contanti',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Fai uno scontrino da 1,39 € su un reparto, pagamento contante.'] }
        ]
      },
      {
        phase: 'Scontrini',
        title: 'Annulla lo scontrino',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: EMOTIQ_ANNULLO }
        ]
      },
      {
        phase: 'Scontrini',
        title: 'Scontrino lotteria',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '88' }, { k: 'SBT' }] }
        ]
      },
      {
        phase: 'Scontrini',
        title: 'Scontrino elettronico',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Fai uno scontrino da 1,25 € su un reparto, pagamento POS.'] }
        ]
      },
      {
        phase: 'Scontrini',
        title: 'Annulla lo scontrino',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: EMOTIQ_ANNULLO }
        ]
      },
      {
        phase: 'Registrazione',
        title: 'Registra la verifica',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '825' }, { k: 'SBT' }, { n: '15290', cap: 'codice' }, { k: 'SBT' }] },
          { type: 'seq', label: 'Poi:', seq: [{ t: 'C.F. tecnico' }, { t: 'P.IVA laboratorio' }, { k: 'SBT' }] },
          { type: 'seq', label: 'Scegli il tipo di intervento:', seq: [
            { k: '+ / −', cap: 'scorri le opzioni' }, { m: 'VER. PERIODICA POS.' }, { k: 'SBT' },
            { t: 'scrivi OK' }, { k: 'SBT' }
          ] }
        ]
      },
      {
        phase: 'Registrazione',
        title: 'Chiusura',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ k: 'CHIUSURA', cap: 'tieni premuto 3 secondi' }] }
        ]
      },
      {
        phase: 'Consegna',
        title: 'Scontrino per la check-list',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '808' }, { k: 'SBT' }] },
          { type: 'note', kind: 'info', text: 'Attacca lo scontrino alla check-list.' }
        ]
      },
      {
        phase: 'Consegna',
        title: 'Consegna al cliente',
        where: 'printer',
        blocks: [
          { type: 'list', items: [
            'Lascia tutte le prove al cliente da conservare.',
            'Compila la check-list.'
          ] }
        ]
      }
    ]
  },

  {
    id: 'emotiq-dgfe',
    name: 'Estensione DGFE Emotiq',
    brand: 'Emotiq',
    printer: ['Emotiq Model M', 'Emotiq Nota', 'Emotiq Opera 2'],
    op: 'Estensione DGFE',
    summary: 'Estensione della DGFE dall\'app, scaricamento con la chiusura e controllo finale.',
    needs: ['Telefono con l\'app / portale EmotiqMe', 'Matricola della macchina'],
    legend: EMOTIQ_LEGEND,
    steps: [
      {
        phase: 'Estensione',
        title: 'Estendi la DGFE',
        where: 'web',
        blocks: [
          { type: 'list', items: [
            'Apri l\'app sul telefono (portale EmotiqMe).',
            'Nella zona DGFE inserisci la matricola della macchina.',
            'Conferma l\'acquisto dell\'estensione DGFE.'
          ] }
        ]
      },
      {
        phase: 'Scaricamento',
        title: 'Chiusura',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ k: 'CHIUSURA', cap: 'tieni premuto 3 secondi' }] },
          { type: 'list', items: [
            'La cassa si collega da sola al server e scarica l\'estensione.',
            'Quando compare INVIATO CON SUCCESSO stacca il foglietto: è la chiusura che il cliente deve allegare alla chiusura della sera.'
          ] },
          { type: 'note', kind: 'warn', text: 'Se la DGFE è esaurita la cassa non permette la chiusura. In quel caso, dopo l\'estensione dall\'app, usa questa sequenza al posto della chiusura:' },
          { type: 'seq', seq: [{ n: '823' }, { k: 'SBT' }, { n: '15290', cap: 'codice' }, { k: 'SBT' }] }
        ]
      },
      {
        phase: 'Controllo',
        title: 'Controllo estensione',
        where: 'printer',
        intro: 'Quando compare ESTENSIONE DGFE:',
        blocks: [
          { type: 'seq', seq: [{ n: '808' }, { k: 'SBT' }] },
          { type: 'list', items: ['Attacca tutto lo scontrino sul foglio dell\'estensione DGFE.'] }
        ]
      },
      {
        phase: 'Controllo',
        title: 'Verifica il QR code',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Inquadra il QR code e controlla che si sia aggiornato.'] }
        ]
      }
    ]
  },

  {
    id: 'emotiq-annullo',
    name: 'Annullo scontrino Emotiq',
    brand: 'Emotiq',
    printer: ['Emotiq Model M', 'Emotiq Nota', 'Emotiq Opera 2'],
    op: 'Annullo scontrino',
    summary: 'Annullamento di uno scontrino, con ristampa se il cliente non ha lo scontrino.',
    legend: EMOTIQ_LEGEND,
    steps: [
      {
        phase: 'Dati scontrino',
        title: 'Ristampa gli scontrini del giorno',
        where: 'printer',
        intro: 'Solo se il cliente non ha lo scontrino: ristampa gli scontrini di quel giorno per trovare il numero.',
        blocks: [
          { type: 'seq', seq: [
            { n: '712' }, { k: 'SBT' }, { t: 'data di emissione' }, { k: 'SBT' },
            { t: 'ripeti la data' }, { k: 'SBT' }, { n: '0' }, { k: 'SBT' }, { k: 'SBT' }
          ] },
          { type: 'note', kind: 'tip', text: 'Se hai lo scontrino, passa direttamente allo step successivo.' }
        ]
      },
      {
        phase: 'Annullo',
        title: 'Annulla lo scontrino',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: EMOTIQ_ANNULLO },
          { type: 'note', kind: 'info', text: 'Il numero documento sono le 8 cifre, senza il trattino.' }
        ]
      }
    ]
  },

  {
    id: 'emotiq-ripristino',
    name: 'Ripristino Opera',
    brand: 'Emotiq',
    printer: 'Emotiq Opera 2',
    op: 'Ripristino Opera',
    summary: 'Reimpostazione di data, ora e dati fiscali dopo un reset della cassa.',
    needs: ['C.F. e P.IVA del cliente'],
    legend: EMOTIQ_LEGEND,
    steps: [
      {
        phase: 'Data e ora',
        title: 'Data',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ t: 'data di oggi' }, { k: 'SBT' }, { k: 'SBT' }] }
        ]
      },
      {
        phase: 'Data e ora',
        title: 'Ora',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ t: 'ora, minuti, secondi', cap: 'secondi 00' }, { k: 'SBT' }, { k: 'SBT' }] }
        ]
      },
      {
        phase: 'Dati fiscali',
        title: 'C.F. e P.IVA',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ t: 'C.F.' }, { k: 'SBT' }, { t: 'P.IVA' }, { k: 'SBT' }] }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Verifica periodica',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Fai la verifica periodica (procedura "Verifica periodica Nota / Model M / Opera 2").'] },
          { type: 'note', kind: 'warn', text: 'Dopo ogni reset della cassa va sempre fatta una verifica periodica.' }
        ]
      }
    ]
  },

  {
    id: 'emotiq-non-invia',
    name: 'Opera non invia',
    brand: 'Emotiq',
    printer: 'Emotiq Opera 2',
    op: 'Opera non invia',
    summary: 'Controllo della rete, ricollegamento e invio dei corrispettivi sospesi.',
    needs: ['Nome (SSID) e password della rete del cliente'],
    legend: EMOTIQ_LEGEND,
    steps: [
      {
        phase: 'Controllo',
        title: 'Controlla il display',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Verifica se sul display compaiono i 2 triangolini sovrapposti.'] }
        ]
      },
      {
        phase: 'Controllo',
        title: 'Test di rete',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '685' }, { k: 'SBT' }] }
        ]
      },
      {
        phase: 'Rete',
        title: 'Verifica le reti',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '826' }, { k: 'SBT' }, { n: '15290', cap: 'codice' }, { k: 'SBT' }] }
        ]
      },
      {
        phase: 'Rete',
        title: 'Collegati alla rete',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Collega la cassa a una rete usando SSID e password.'] }
        ]
      },
      {
        phase: 'Rete',
        title: 'Test di rete',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '685' }, { k: 'SBT' }] }
        ]
      },
      {
        phase: 'Invio',
        title: 'Invia i corrispettivi',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '688' }, { k: 'SBT' }] }
        ]
      }
    ]
  },

  {
    id: 'emotiq-lotteria',
    name: 'Disattivazione lotteria Emotiq',
    brand: 'Emotiq',
    printer: ['Emotiq Model M', 'Emotiq Nota', 'Emotiq Opera 2'],
    op: 'Disattivazione lotteria',
    summary: 'Controllo e disattivazione della lotteria.',
    legend: EMOTIQ_LEGEND,
    steps: [
      {
        phase: 'Lotteria',
        title: 'Apri l\'impostazione lotteria',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '650' }, { k: 'SBT' }] },
          { type: 'table', head: ['Valore', 'Lotteria'], rows: [
            ['1', 'Attiva'],
            ['0', 'Disattivata']
          ] }
        ]
      },
      {
        phase: 'Lotteria',
        title: 'Disattiva la lotteria',
        where: 'printer',
        intro: 'Se il valore è 1, imposta 0.',
        blocks: [
          { type: 'seq', seq: [{ n: '0' }, { k: 'SBT' }] },
          { type: 'note', kind: 'tip', text: 'Se è già su 0 la lotteria è disattivata: non serve cambiare niente.' }
        ]
      }
    ]
  },

  {
    id: 'emotiq-disattivazione',
    name: 'Disattivazione Emotiq',
    brand: 'Emotiq',
    printer: ['Emotiq Model M', 'Emotiq Nota', 'Emotiq Opera 2'],
    op: 'Disattivazione',
    summary: 'Chiusura e disattivazione della cassa.',
    needs: ['C.F. del tecnico e P.IVA del laboratorio'],
    legend: EMOTIQ_LEGEND,
    steps: [
      {
        phase: 'Chiusura',
        title: 'Chiusura',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ k: 'CHIUSURA', cap: 'tieni premuto 3 secondi' }] }
        ]
      },
      {
        phase: 'Disattivazione',
        title: 'Disattiva la cassa',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [
            { n: '684' }, { k: 'SBT' }, { t: 'C.F. tecnico' }, { k: 'SBT' }, { t: 'P.IVA laboratorio' }, { k: 'SBT' }
          ] }
        ]
      }
    ]
  },

  // ---------- Epson ----------

  {
    id: 'epson-annullo',
    name: 'Annullo scontrino Epson',
    brand: 'Epson',
    printer: 'Epson FP-81 II RT',
    op: 'Annullo scontrino',
    summary: 'Annullamento di uno scontrino.',
    steps: [
      {
        phase: 'Annullo',
        title: 'Avvia l\'annullo',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '2222' }, { key: true }, { n: '91' }, { t: 'matricola' }, { k: 'CONTANTE' }] }
        ]
      },
      {
        phase: 'Annullo',
        title: 'Inserisci i dati',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Inserisci la data e tutto quello che viene richiesto.'] },
          { type: 'seq', label: 'Alla fine chiede AZZERAMENTO?', seq: [{ k: 'VOID' }] }
        ]
      }
    ]
  },

  {
    id: 'epson-dgfe',
    name: 'Sostituzione DGFE Epson FP-81 II RT',
    brand: 'Epson',
    printer: 'Epson FP-81 II RT',
    op: 'Sostituzione DGFE',
    summary: 'Sostituzione della scheda SD (memoria di dettaglio), inizializzazione ed etichetta della scheda.',
    needs: [
      'Scheda SD nuova (memoria di dettaglio)',
      'Sigillo fiscale',
      'Matricola della cassa'
    ],
    steps: [
      {
        phase: 'Sostituzione',
        title: 'Spegni la cassa',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Spegni il registratore telematico e stacca il cavo di alimentazione.'] }
        ]
      },
      {
        phase: 'Sostituzione',
        title: 'Sostituisci la scheda SD',
        where: 'printer',
        blocks: [
          { type: 'list', items: [
            'Rimuovi il sigillo fiscale.',
            'Estrai la scheda SD che si trova sul retro.',
            'Inserisci la nuova scheda SD.'
          ] }
        ]
      },
      {
        phase: 'Sostituzione',
        title: 'Accendi e attendi',
        where: 'printer',
        blocks: [
          { type: 'list', items: [
            'Accendi il registratore telematico: sul display compare ATTENDERE mentre verifica la memoria.',
            'Aspetta che compaia STATO REGISTRAZIONE.'
          ] },
          { type: 'note', kind: 'warn', text: 'Mentre compare ATTENDERE non spegnere assolutamente la cassa.' }
        ]
      },
      {
        phase: 'Inizializzazione',
        title: 'Inizializza la memoria',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '2222' }, { key: true, cap: 'lettera C su tastiera PC' }] },
          { type: 'note', kind: 'info', text: 'Sul display compare Z-SCELTA FUNZIONE.' },
          { type: 'seq', seq: [{ n: '97' }, { k: 'ALZO CARTA', cap: 'lettera G su tastiera PC' }] },
          { type: 'note', kind: 'warn', text: 'Compare ATTENDERE: non spegnere la cassa. Può servire qualche minuto.' }
        ]
      },
      {
        phase: 'Inizializzazione',
        title: 'Controlla l\'esito',
        where: 'printer',
        intro: 'Alla fine la cassa stampa uno scontrino con l\'esito dell\'operazione e il numero progressivo della memoria.',
        blocks: [
          { type: 'input', var: 'progressivo', label: 'Numero progressivo della memoria', placeholder: 'dallo scontrino stampato' }
        ]
      },
      {
        phase: 'Inizializzazione',
        title: 'Torna alla vendita',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true, cap: 'lettera C su tastiera PC' }] }
        ]
      },
      {
        phase: 'Etichetta',
        title: 'Scrivi i dati sulla scheda SD',
        where: 'printer',
        intro: 'Sulla scheda SD scrivi:',
        blocks: [
          { type: 'table', head: ['Dato', 'Dove trovarlo'], rows: [
            ['Data', 'La data di inizializzazione (oggi)'],
            ['Numero progressivo', 'Sullo scontrino stampato dopo l\'inizializzazione'],
            ['Matricola', 'La matricola del registratore telematico']
          ] },
          { type: 'seq', label: 'Numero progressivo annotato:', seq: [{ v: 'progressivo', empty: 'non annotato' }] }
        ]
      }
    ]
  },

  {
    id: 'epson-lettura',
    name: 'Lettura giornaliera Epson',
    brand: 'Epson',
    printer: 'Epson FP-81 II RT',
    op: 'Lettura giornaliera',
    summary: 'Stampa della lettura giornaliera dal tastierino.',
    steps: [
      {
        phase: 'Lettura',
        title: 'Stampa la lettura giornaliera',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '1111' }, { key: true }, { n: '01' }, { k: 'CONTANTI' }] }
        ]
      },
      {
        phase: 'Lettura',
        title: 'Torna alla vendita',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }] },
          { type: 'note', kind: 'info', text: 'La cassa torna in modalità di vendita.' }
        ]
      }
    ]
  },

  {
    id: 'epson-ip-verifica',
    name: 'Verifica indirizzo IP Epson FP-81 II RT',
    brand: 'Epson',
    printer: 'Epson FP-81 II RT',
    op: 'Verifica indirizzo IP',
    summary: 'Lettura dal tastierino dell\'indirizzo IP impostato sulla stampante.',
    steps: [
      {
        phase: 'Verifica',
        title: 'Leggi l\'indirizzo IP',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '3333' }, { key: true }, { n: '19' }, { k: 'CONTANTI', x: 2 }] },
          { type: 'note', kind: 'info', text: 'Sul display compare l\'indirizzo IP della stampante.' },
          { type: 'note', kind: 'warn', text: 'Se è tutto a 0 non c\'è nessun indirizzo IP impostato: va impostato con la procedura Cambio indirizzo IP.' },
          { type: 'input', var: 'ip', label: 'Annota l\'indirizzo IP', placeholder: 'es. 192.168.0.110' }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Esci',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }] },
          { type: 'note', kind: 'info', text: 'La cassa torna in registrazione.' }
        ]
      }
    ]
  },

  {
    id: 'epson-ip',
    name: 'Cambio indirizzo IP Epson FP-81 II RT',
    brand: 'Epson',
    printer: 'Epson FP-81 II RT',
    op: 'Cambio indirizzo IP',
    summary: 'Impostazione di un IP fisso dalla funzione S19 (rete), con DHCP disattivato.',
    needs: ['Indirizzo IP, subnet mask e gateway da usare'],
    steps: [
      {
        phase: 'Programmazione',
        title: 'Entra in modalità SET',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '3333' }, { key: true }] },
          { type: 'note', kind: 'info', text: 'Sul display compare S-- SCELTA FUNZIONE.' }
        ]
      },
      {
        phase: 'Programmazione',
        title: 'Funzione di rete S19',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '19' }] },
          { type: 'seq', label: 'Se sul display compare NON CONNESSA:', seq: [
            { k: 'X', cap: 'imposta COMPUTER' }, { k: 'CONTANTI' }
          ] }
        ]
      },
      {
        phase: 'Rete',
        title: 'Disattiva il DHCP',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ k: 'CONTANTI', cap: 'scorri fino a DHCP' }, { m: 'DHCP: NO' }] },
          { type: 'note', kind: 'info', text: 'Con il DHCP su NO l\'indirizzo si imposta a mano e non cambia più.' }
        ]
      },
      {
        phase: 'Rete',
        title: 'Indirizzo IP',
        where: 'printer',
        blocks: [
          { type: 'input', var: 'ip', label: 'Nuovo indirizzo IP (12 cifre)', placeholder: 'es. 192168000110' },
          { type: 'seq', seq: [{ v: 'ip', cap: '12 cifre', empty: 'IP non annotato' }, { k: 'CONTANTI' }] },
          { type: 'note', kind: 'warn', text: 'Scrivi tutte le 12 cifre, con gli zeri di ogni blocco: 192.168.0.110 diventa 192168000110.' }
        ]
      },
      {
        phase: 'Rete',
        title: 'Subnet, gateway e DNS',
        where: 'printer',
        intro: 'Allo stesso modo, conferma ogni voce con CONTANTI.',
        blocks: [
          { type: 'table', head: ['Voce', 'Esempio'], rows: [
            ['Subnet mask', '255255255000'],
            ['Gateway', 'IP del router, es. 192168000001'],
            ['DNS', 'Spesso uguale al gateway'],
            ['Proxy', 'Lascia com\'è']
          ] }
        ]
      },
      {
        phase: 'Uscita',
        title: 'Esci e salva',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ key: true }] },
          { type: 'note', kind: 'info', text: 'La cassa esce dalla programmazione e torna in registrazione.' }
        ]
      }
    ]
  },

  // ---------- RCH ----------

  {
    id: 'rch-tasto',
    name: 'Programmazione nuovo tasto RCH Print F',
    brand: 'RCH',
    printer: 'RCH Print F',
    op: 'Programmazione nuovo tasto',
    summary: 'Assegnazione di una funzione a un tasto.',
    steps: [
      {
        phase: 'Programmazione',
        title: 'Entra in programmazione',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '5' }, { key: true }, { n: '555', cap: 'password' }] }
        ]
      },
      {
        phase: 'Programmazione',
        title: 'Programma il tasto',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '996' }, { k: 'CONTANTE', x: 2 }, { t: 'codice funzione' }] },
          { type: 'list', items: ['Premi il tasto dove vuoi mettere la nuova funzione.'] }
        ]
      },
      {
        phase: 'Programmazione',
        title: 'Esci',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Per uscire spegni e riaccendi la macchina.'] }
        ]
      }
    ]
  },

  {
    id: 'rch-firmware',
    name: 'Aggiornamento firmware RCH',
    brand: 'RCH',
    printer: 'RCH Print F',
    op: 'Aggiornamento firmware',
    summary: 'Controllo di data e ora, file di verifica da RCH x Dealer e aggiornamento in LAN.',
    needs: [
      'Credenziali RCH x Dealer',
      'Matricola della cassa',
      'PC con il programma di aggiornamento firmware RCH, in rete con la cassa'
    ],
    steps: [
      {
        phase: 'Cassa',
        title: 'Controlla data e ora',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '4' }, { key: true }] },
          { type: 'seq', label: 'Per spostarti tra i campi:', seq: [{ k: 'REPARTO' }, { k: 'PREZZO REPARTO' }] },
          { type: 'list', items: ['Vai su data e ora e correggile se serve.'] }
        ]
      },
      {
        phase: 'RCH x Dealer',
        title: 'Accedi a RCH x Dealer',
        where: 'web',
        blocks: [
          { type: 'list', items: ['Apri RCH x Dealer dal browser ed effettua il login.'] }
        ]
      },
      {
        phase: 'RCH x Dealer',
        title: 'Scarica il file di verifica',
        where: 'web',
        blocks: [
          { type: 'seq', seq: [
            { m: 'Gestione dispositivi' }, { m: 'Anagrafica' }, { t: 'cerca la matricola' }, { m: 'Scarica file di verifica' }
          ] }
        ]
      },
      {
        phase: 'Aggiornamento',
        title: 'Lancia l\'aggiornamento',
        where: 'rch',
        intro: 'Apri il programma di aggiornamento firmware RCH.',
        blocks: [
          { type: 'input', var: 'ip', label: 'Indirizzo IP della stampante', placeholder: 'es. 192.168.1.100' },
          { type: 'seq', seq: [
            { m: 'LAN' }, { v: 'ip', cap: 'IP della stampante', empty: 'IP non annotato' }, { m: 'Open' }
          ] },
          { type: 'note', kind: 'tip', text: 'Non spegnere la cassa durante l\'aggiornamento.' }
        ]
      }
    ]
  },

  {
    id: 'rch-verifica',
    name: 'Verifica periodica RCH',
    brand: 'RCH',
    printer: 'RCH Print F',
    op: 'Verifica periodica',
    summary: 'Scontrini di prova con annullo e registrazione della verifica periodica.',
    steps: [
      {
        phase: 'Scontrini',
        title: 'Scontrino in contanti',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '139', cap: '1,39 €' }, { k: 'REPARTO' }, { k: 'CONTANTI' }] }
        ]
      },
      {
        phase: 'Scontrini',
        title: 'Scontrino elettronico',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '125', cap: '1,25 €' }, { k: 'REPARTO' }, { k: 'SHIFT' }, { k: 'CARTA' }] }
        ]
      },
      {
        phase: 'Scontrini',
        title: 'Annulla gli scontrini',
        where: 'printer',
        intro: 'Annulla entrambi gli scontrini, uno alla volta.',
        blocks: [
          { type: 'seq', seq: [{ k: 'SHIFT' }, { k: 'ANNULLO' }, { m: 'SÌ', cap: 'spostati su SÌ' }, { k: 'CONTANTI' }] },
          { type: 'seq', label: 'Poi:', seq: [
            { t: 'n. azzeramento' }, { t: 'n. scontrino' }, { t: 'conferma i dati' }, { k: 'CONTANTI' }
          ] },
          { type: 'note', kind: 'info', text: 'Ripeti per il secondo scontrino.' }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Entra in verifica',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '5' }, { key: true }, { n: '555', cap: 'password' }, { k: 'CONTANTI' }] }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Intervento tecnico',
        where: 'printer',
        intro: 'Dal menu SRV:',
        blocks: [
          { type: 'seq', seq: [{ m: 'MENU FUNZIONI RT' }, { m: 'INTERVENTO TECNICO' }, { k: 'CONTANTI' }] }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Verifica periodica',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ m: 'VERIFICA PERIODICA' }, { t: 'OK' }] }
        ]
      }
    ]
  },

  {
    id: 'rch-honda-verifica',
    name: 'Verifica periodica RCH Honda',
    brand: 'RCH',
    printer: 'RCH Honda',
    op: 'Verifica periodica',
    summary: 'Chiusura, scontrini di prova con storno, chiusura e registrazione della verifica periodica.',
    needs: ['C.F. e P.IVA da inserire nella verifica'],
    steps: [
      {
        phase: 'Apertura',
        title: 'Chiusura',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [
            { n: '3' }, { key: true }, { k: '%+', cap: 'fino a CHIUSURA' }, { m: 'CHIUSURA' }, { k: 'CONTANTI', x: 2 }
          ] }
        ]
      },
      {
        phase: 'Scontrini',
        title: 'Scontrini di prova',
        where: 'printer',
        intro: 'Emetti due scontrini:',
        blocks: [
          { type: 'table', head: ['Scontrino', 'Importo', 'Pagamento'], rows: [
            ['1', '1,39 €', 'Contanti'],
            ['2', '1,25 €', 'Elettronico']
          ] }
        ]
      },
      {
        phase: 'Storno',
        title: 'Avvia lo storno',
        where: 'printer',
        intro: 'Storna il primo scontrino.',
        blocks: [
          { type: 'seq', seq: [
            { t: 'storno scontrino' }, { t: 'matricola' }, { k: 'CONTANTI' },
            { t: 'giorno, mese, anno' }, { k: 'CONTANTI' }
          ] }
        ]
      },
      {
        phase: 'Storno',
        title: 'Dati dello scontrino',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [
            { t: 'n. azzeramento' }, { k: 'CONTANTI' }, { t: 'n. scontrino' }, { k: 'CONTANTI' }
          ] }
        ]
      },
      {
        phase: 'Storno',
        title: 'Conferma lo storno',
        where: 'printer',
        intro: 'Sul riepilogo sposta la parentesi su SÌ.',
        blocks: [
          { type: 'seq', seq: [{ k: '%+', cap: 'fino a SÌ' }, { m: 'SÌ' }, { k: 'CONTANTI' }] },
          { type: 'note', kind: 'info', text: 'Ripeti lo storno (dallo step precedente) per il secondo scontrino.' }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Chiusura',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [
            { n: '3' }, { key: true }, { k: '%+', cap: 'fino a CHIUSURA' }, { m: 'CHIUSURA' }, { k: 'CONTANTI', x: 2 }
          ] }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Entra in verifica',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '5' }, { key: true }, { n: '555', cap: 'password' }, { k: 'CONTANTI' }] }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Intervento tecnico',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [
            { k: '%+', cap: 'fino a MENU FUNZIONI RT' }, { m: 'MENU FUNZIONI RT' }, { k: 'CONTANTI' },
            { m: 'INTERVENTO TECNICO' }, { k: 'CONTANTI' }
          ] }
        ]
      },
      {
        phase: 'Verifica',
        title: 'Verifica periodica',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [
            { m: 'VER. PERIODICA' }, { k: 'CONTANTI' }, { t: 'C.F.' }, { k: 'CONTANTI' }, { t: 'P.IVA' }, { k: 'CONTANTI' }
          ] }
        ]
      }
    ]
  },

  // ---------- Cassa in Cloud ----------

  {
    id: 'cic-installazione',
    name: 'Installazione iniziale Cassa in Cloud',
    brand: 'Cassa in Cloud',
    printer: 'Cassa in Cloud',
    op: 'Installazione iniziale',
    summary: 'ID Apple del negozio, TeamSystem ID e creazione del cliente nel back office Cassa in Cloud.',
    needs: [
      'Nome del negozio del cliente',
      'Partita IVA del cliente',
      'Città dell\'installazione'
    ],
    steps: [
      {
        phase: 'Account',
        title: 'Crea l\'ID Apple',
        where: 'web',
        blocks: [
          { type: 'list', items: ['Crea un ID Apple con il nome del negozio del cliente.'] },
          { type: 'input', var: 'appleid', label: 'ID Apple creato', placeholder: 'es. negozio@icloud.com' }
        ]
      },
      {
        phase: 'Account',
        title: 'Crea il TeamSystem ID',
        where: 'web',
        blocks: [
          { type: 'link', href: 'https://my.cassanova.com/login.html', label: 'Apri my.cassanova.com' },
          { type: 'seq', seq: [
            { m: 'Accedi con TeamSystem ID' }, { v: 'appleid', cap: 'mail dell\'ID Apple', empty: 'ID Apple non annotato' }, { m: 'Accedi' }
          ] },
          { type: 'list', items: ['Compila i dati richiesti.'] }
        ]
      },
      {
        phase: 'Back office',
        title: 'Accedi al back office',
        where: 'web',
        blocks: [
          { type: 'link', href: 'https://bo.cassanova.com', label: 'Apri bo.cassanova.com' },
          { type: 'list', items: ['Esegui l\'accesso.'] }
        ]
      },
      {
        phase: 'Back office',
        title: 'Crea il nuovo cliente',
        where: 'web',
        blocks: [
          { type: 'seq', seq: [{ m: 'Nuovo cliente' }] },
          { type: 'table', head: ['Campo', 'Valore'], rows: [
            ['Codice cliente', 'Nome del negozio'],
            ['Password', 'Città dell\'installazione + 2018! (es. Verona2018!)'],
            ['Partita IVA', 'P.IVA del cliente, poi premi il tasto qui sotto']
          ] },
          { type: 'image', src: 'assets/cic/tasto-compila-piva.png', alt: 'Tasto per compilare i dati dalla partita IVA', caption: 'Compila in automatico i dati dell\'esercente dalla partita IVA.' },
          { type: 'list', items: ['Completa gli altri dati richiesti.'] }
        ]
      },
      {
        phase: 'Back office',
        title: 'Abilita la gestione corrispettivi',
        where: 'web',
        blocks: [
          { type: 'seq', seq: [{ m: 'Impostazioni account' }, { m: 'Generali' }, { m: 'Gestione corrispettivi' }] },
          { type: 'list', items: ['Abilita la gestione corrispettivi e salva.'] }
        ]
      }
    ]
  },

  {
    id: 'cic-mikrotik',
    name: 'Configurazione MikroTik hAP',
    brand: 'Cassa in Cloud',
    printer: 'Cassa in Cloud',
    op: 'Configurazione MikroTik',
    summary: 'Pulizia, rete locale e DHCP, sicurezza, Wi-Fi e VPN SSTP verso il MikroTik dell\'ufficio, con WinBox.',
    needs: [
      'PC con WinBox',
      'Accesso al MikroTik centrale dell\'ufficio',
      'Password standard dell\'utente scsistemi',
      'Nome della rete Wi-Fi da creare'
    ],
    steps: [
      {
        phase: 'Pulizia',
        title: 'Rimuovi la configurazione di fabbrica',
        where: 'winbox',
        intro: 'Togli i vecchi record per evitare conflitti tra le interfacce.',
        blocks: [
          { type: 'table', head: ['Menu WinBox', 'Cosa fare'], rows: [
            ['IP > Addresses', 'Rimuovi l\'indirizzo IP preesistente (quello di fabbrica).'],
            ['IP > Pool', 'Rimuovi l\'indirizzo impostato in precedenza nel pool.'],
            ['IP > DHCP Server', 'Rimuovi il vecchio server DHCP (tutte le istanze attive).']
          ] }
        ]
      },
      {
        phase: 'Rete locale',
        title: 'Nuovo indirizzo IP',
        where: 'winbox',
        blocks: [
          { type: 'seq', seq: [{ m: 'IP' }, { m: 'Addresses' }, { m: 'New (+)' }] },
          { type: 'table', head: ['Campo', 'Valore'], rows: [
            ['Address', '192.168.10.1/24'],
            ['Interface', 'bridge']
          ] }
        ]
      },
      {
        phase: 'Rete locale',
        title: 'Server DHCP',
        where: 'winbox',
        blocks: [
          { type: 'seq', seq: [{ m: 'IP' }, { m: 'DHCP Server' }, { m: 'DHCP Setup' }] },
          { type: 'table', head: ['Schermata', 'Valore (poi Next)'], rows: [
            ['DHCP Server Interface', 'bridge'],
            ['DHCP Address Space', '192.168.10.0/24'],
            ['Gateway for DHCP Network', '192.168.10.1'],
            ['Addresses to Give Out', '192.168.10.151-192.168.10.254'],
            ['DNS Servers', '192.168.10.1'],
            ['Lease Time', '01:00:00 (60 minuti), poi concludi il setup']
          ] }
        ]
      },
      {
        phase: 'Rete locale',
        title: 'DNS del sistema',
        where: 'winbox',
        blocks: [
          { type: 'seq', seq: [{ m: 'IP' }, { m: 'DNS' }] },
          { type: 'table', head: ['DNS', 'Indirizzo'], rows: [
            ['Primario', '8.8.8.8'],
            ['Secondario', '1.1.1.1']
          ] }
        ]
      },
      {
        phase: 'Sicurezza',
        title: 'Firewall',
        where: 'winbox',
        blocks: [
          { type: 'seq', seq: [{ m: 'IP' }, { m: 'Firewall' }] },
          { type: 'list', items: ['Disabilita tutte le regole predefinite esistenti.'] }
        ]
      },
      {
        phase: 'Sicurezza',
        title: 'Crea l\'utente scsistemi',
        where: 'winbox',
        blocks: [
          { type: 'seq', seq: [{ m: 'System' }, { m: 'Users' }, { m: 'New (+)' }] },
          { type: 'table', head: ['Campo', 'Valore'], rows: [
            ['Username', 'scsistemi'],
            ['Group', 'full'],
            ['Password', 'Password standard SC']
          ] },
          { type: 'note', kind: 'info', text: 'La password standard non è scritta qui perché l\'app è un sito pubblico.' }
        ]
      },
      {
        phase: 'Sicurezza',
        title: 'Disattiva l\'utente admin',
        where: 'winbox',
        blocks: [
          { type: 'list', items: [
            'Chiudi WinBox, riaprilo ed entra con l\'utente scsistemi e la sua password.',
            'In System > Users disabilita l\'utente admin.'
          ] }
        ]
      },
      {
        phase: 'Wi-Fi',
        title: 'Profilo di sicurezza',
        where: 'winbox',
        intro: 'Apri il profilo di default o creane uno nuovo.',
        blocks: [
          { type: 'seq', seq: [{ m: 'Wireless' }, { m: 'Security Profiles' }] },
          { type: 'table', head: ['Campo', 'Valore'], rows: [
            ['Mode', 'dynamic keys'],
            ['Authentication Types', 'Spunta le due caselle a destra (WPA2 PSK) e le due in basso a sinistra (cifratura WPA2)']
          ] }
        ]
      },
      {
        phase: 'Wi-Fi',
        title: 'Interfacce wireless',
        where: 'winbox',
        intro: 'Fai queste impostazioni sulla prima scheda e poi sulla seconda.',
        blocks: [
          { type: 'seq', seq: [{ m: 'Wireless' }, { m: 'Interfaces' }] },
          { type: 'table', head: ['Campo', 'Valore'], rows: [
            ['SSID', 'Nome della rete previsto (es. service…)'],
            ['Security Profile', 'Il profilo dello step precedente']
          ] },
          { type: 'note', kind: 'info', text: 'Controlla che entrambe le schede siano abilitate (icona attiva, non grigia).' }
        ]
      },
      {
        phase: 'VPN',
        title: 'Recupera un Secret libero',
        where: 'office',
        intro: 'Sul MikroTik centrale dell\'ufficio.',
        blocks: [
          { type: 'seq', seq: [{ m: 'PPP' }, { m: 'Secrets' }] },
          { type: 'list', items: ['Trova un Secret libero e copia esattamente il nome e la password.'] },
          { type: 'input', var: 'mk', label: 'Nome del Secret', placeholder: 'es. MK00777' }
        ]
      },
      {
        phase: 'VPN',
        title: 'Crea il client SSTP',
        where: 'winbox',
        intro: 'Sul MikroTik da preparare.',
        blocks: [
          { type: 'seq', seq: [{ m: 'PPP' }, { m: 'New (+)' }, { m: 'SSTP Client' }] },
          { type: 'seq', label: 'Nel campo Comment scrivi il nome del Secret:', seq: [{ v: 'mk', empty: 'nome non annotato' }] }
        ]
      },
      {
        phase: 'VPN',
        title: 'Dial Out',
        where: 'winbox',
        intro: 'Nella scheda Dial Out del client SSTP:',
        blocks: [
          { type: 'table', head: ['Campo', 'Valore'], rows: [
            ['Connect To', 'vpn.scsistemi.net'],
            ['Port', '4433'],
            ['Username', 'Il nome del Secret'],
            ['Password', 'La password del Secret con ! in fondo']
          ] },
          { type: 'seq', label: 'Username:', seq: [{ v: 'mk', empty: 'nome non annotato' }] },
          { type: 'note', kind: 'warn', text: 'Alla password del Secret va sempre aggiunto un punto esclamativo ! alla fine.' }
        ]
      },
      {
        phase: 'VPN',
        title: 'Identità provvisoria',
        where: 'winbox',
        blocks: [
          { type: 'table', head: ['Dove', 'Scrivi esattamente'], rows: [
            ['System > Identity', 'Da compilare'],
            ['PPP: nome dell\'interfaccia appena creata', 'Da compilare']
          ] }
        ]
      },
      {
        phase: 'Ufficio',
        title: 'Aggiorna il Secret in ufficio',
        where: 'office',
        intro: 'Torna sul MikroTik centrale dell\'ufficio.',
        blocks: [
          { type: 'seq', seq: [{ m: 'PPP' }, { m: 'Secrets' }] },
          { type: 'seq', label: 'Nel record scelto all\'inizio:', seq: [{ v: 'mk', empty: 'nome non annotato' }] },
          { type: 'list', items: ['Nel campo Comment di quel Secret scrivi esattamente: Da compilare.'] }
        ]
      },
      {
        phase: 'Ufficio',
        title: 'Riavvia e controlla la connessione',
        where: 'office',
        blocks: [
          { type: 'list', items: [
            'Sul MikroTik hAP del cliente chiudi la sessione ed esegui un riavvio completo (Reboot).',
            'Dopo il riavvio, sul MikroTik dell\'ufficio apri PPP > Active Connections: il tunnel deve risultare connesso, con il nome aggiornato.'
          ] },
          { type: 'note', kind: 'info', text: '"Da compilare" su identità, interfaccia e commento in ufficio serve per attivare correttamente il monitoraggio.' }
        ]
      }
    ]
  }
];

/*
 * Cambio ragione sociale: per ogni modello si riusano gli step delle altre procedure,
 * così restano allineati quando si modificano. stepsFrom(id, primo, ultimo, fase) prende
 * gli step dal titolo "primo" al titolo "ultimo" (compresi) e li mette nella fase indicata.
 */

function stepsFrom(id, first, last, phase) {
  var p = PRINTERS.filter(function (x) { return x.id === id; })[0];
  var titles = p.steps.map(function (st) { return st.title; });
  var a = titles.indexOf(first);
  var b = titles.indexOf(last, a);
  if (a === -1 || b === -1) throw new Error('stepsFrom: step non trovati in ' + id + ': ' + first + ' → ' + last);
  return p.steps.slice(a, b + 1).map(function (st) {
    return Object.assign({}, st, { phase: phase });
  });
}

PRINTERS.push(
  {
    id: 'custom-k3-preparazione',
    name: 'Preparazione Custom K3',
    brand: 'Custom',
    printer: 'Custom K3',
    op: 'Preparazione',
    summary: 'Passaggio a LOCAL, configurazione con RX Config, poi fiscalizzazione, censimento e attivazione come sulla Custom Big.',
    needs: [
      'Stampante collegata alla rete con cavo Ethernet',
      'PC con il programma RX Config',
      'Dati del cliente per l\'intestazione dello scontrino',
      'Accesso al portale Custom4U'
    ],
    legend: PRINTERS[0].legend,
    steps: [].concat(
      [
        {
          phase: 'Tastierino',
          title: 'Passa a LOCAL',
          where: 'printer',
          blocks: [
            { type: 'seq', seq: [{ n: '222' }, { key: true }] },
            { type: 'note', kind: 'info', text: 'Dal tastierino: la cassa passa da FPU (lavora da PC) a LOCAL (lavora in manuale).' }
          ]
        },
        {
          phase: 'Tastierino',
          title: 'Configurazione',
          where: 'printer',
          blocks: [
            { type: 'seq', seq: [{ key: true }, { n: '01' }, { k: 'SUBTOT', cap: 'configurazione' }] }
          ]
        },
        {
          phase: 'RX Config',
          title: 'Collegamento alla stampante',
          where: 'pc',
          intro: 'Apri RX Config sul PC.',
          blocks: [
            { type: 'input', var: 'ip', label: 'Indirizzo IP della stampante', placeholder: 'es. 192.168.1.100' },
            { type: 'seq', seq: [
              { m: 'Comunicazione' }, { m: 'Config. porta ETH' },
              { v: 'ip', cap: 'inserisci l\'IP', empty: 'IP non annotato' }, { m: 'Carica dati da stampante' }
            ] }
          ]
        },
        {
          phase: 'RX Config',
          title: 'Intestazione scontrino',
          where: 'pc',
          blocks: [
            { type: 'seq', seq: [{ m: 'Intestazione scontrino' }] },
            { type: 'list', items: ['Inserisci i dati del cliente: ragione sociale, indirizzo, partita IVA.'] }
          ]
        },
        {
          phase: 'RX Config',
          title: 'Tastiera e IVA',
          where: 'pc',
          blocks: [
            { type: 'seq', seq: [{ m: 'Config. tastiera' }, { m: 'Config. IVA' }] },
            { type: 'table', head: ['Reparto', 'Aliquota IVA'], rows: [
              ['1', '10%'],
              ['2', '22%'],
              ['3', '4%']
            ] }
          ]
        },
        {
          phase: 'RX Config',
          title: 'Salva dati su stampante',
          where: 'pc',
          blocks: [
            { type: 'seq', seq: [{ m: 'Salva dati su stampante' }] },
            { type: 'note', kind: 'tip', text: 'Attendi che il salvataggio sia completato prima di proseguire.' }
          ]
        }
      ],
      // da qui in poi come la preparazione della Custom Big
      stepsFrom('custom-big', 'Fiscalizzazione', 'Attivazione', 'Attivazione'),
      stepsFrom('custom-big', 'Registra la macchina nel portale', 'Aggiornamento software', 'Portale'),
      stepsFrom('custom-big', 'Scontrini di prova', 'Chiusura cassa', 'Verifica')
    )
  },

  {
    id: 'labware-cambio-rs',
    name: 'Cambio ragione sociale Labware Smart RT',
    brand: 'Labware',
    printer: 'Labware Smart RT',
    op: 'Cambio ragione sociale',
    summary: 'Chiusura, disattivazione, sostituzione e inizializzazione DGFE, attivazione, nuova configurazione, aggiornamenti e verifica.',
    needs: [
      'DGFE nuova',
      'Piombo',
      'C.F. del tecnico e P.IVA di S.C.',
      'PC con la React app',
      'Dati della nuova ragione sociale'
    ],
    legend: PRINTERS.filter(function (p) { return p.id === 'smart'; })[0].legend,
    steps: [].concat(
      stepsFrom('labware-dgfe', 'Chiusura fiscale', 'Chiusura fiscale', 'Chiusura cassa'),
      stepsFrom('labware-disattivazione', 'Disattiva la cassa', 'Disattiva la cassa', 'Disattivazione'),
      stepsFrom('labware-dgfe', 'Spegni la macchina', 'Rimonta la macchina', 'DGFE'),
      stepsFrom('labware-basic', 'Attivazione', 'Attivazione', 'Attivazione cassa'),
      stepsFrom('smart', 'Nuovo modello', 'Configura la stampante', 'Nuova intestazione'),
      stepsFrom('smart', 'Aggiornamento tastiera', 'Aggiornamento software', 'Aggiornamento e verifica'),
      stepsFrom('smart', 'Scontrini di prova', 'Procedura finale', 'Aggiornamento e verifica')
    )
  },

  {
    id: 'custom-big-cambio-rs',
    name: 'Cambio ragione sociale Custom Big',
    brand: 'Custom',
    printer: 'Custom Big',
    op: 'Cambio ragione sociale',
    summary: 'Chiusura, disattivazione, sostituzione e attivazione DGFE, attivazione, nuova intestazione, aggiornamento e verifica.',
    needs: [
      'DGFE nuova',
      'PC con il programma RX Config',
      'Dati della nuova ragione sociale per l\'intestazione',
      'Accesso al portale Custom4U'
    ],
    legend: PRINTERS[0].legend,
    steps: [].concat(
      stepsFrom('custom-big', 'Chiusura cassa', 'Chiusura cassa', 'Chiusura cassa'),
      stepsFrom('custom-big-disattivazione', 'Servizi telematici', 'Conferma', 'Disattivazione'),
      [{
        phase: 'DGFE',
        title: 'Sostituisci la DGFE',
        where: 'printer',
        blocks: [
          { type: 'list', items: ['Sostituisci la DGFE con quella nuova.'] }
        ]
      }],
      stepsFrom('custom-big', 'Attivazione DGFE', 'Attivazione DGFE', 'DGFE'),
      stepsFrom('custom-big', 'Attivazione', 'Attivazione', 'Attivazione cassa'),
      stepsFrom('custom-big', 'Trova l\'indirizzo IP', 'Intestazione scontrino', 'Nuova intestazione'),
      stepsFrom('custom-big', 'Salva dati su stampante', 'Salva dati su stampante', 'Nuova intestazione'),
      stepsFrom('custom-verifica', 'Lancia l\'aggiornamento', 'Verifica QR code', 'Aggiornamento e verifica')
    )
  },

  {
    id: 'emotiq-cambio-rs',
    name: 'Cambio ragione sociale Emotiq',
    brand: 'Emotiq',
    printer: ['Emotiq Model M', 'Emotiq Nota', 'Emotiq Opera 2'],
    op: 'Cambio ragione sociale',
    summary: 'Chiusura, disattivazione, estensione DGFE, attivazione, nuova intestazione, aggiornamento e verifica.',
    needs: [
      'PC con Emotiq Tools',
      'P.IVA e intestazione della nuova ragione sociale',
      'C.F. del tecnico e P.IVA del laboratorio',
      'Telefono con l\'app / portale EmotiqMe',
      'Nome e password del Wi-Fi del cliente'
    ],
    legend: EMOTIQ_LEGEND,
    steps: [].concat(
      stepsFrom('emotiq-disattivazione', 'Chiusura', 'Chiusura', 'Chiusura cassa'),
      stepsFrom('emotiq-disattivazione', 'Disattiva la cassa', 'Disattiva la cassa', 'Disattivazione'),
      stepsFrom('emotiq-dgfe', 'Estendi la DGFE', 'Verifica il QR code', 'DGFE'),
      stepsFrom('emotiq-attivazione', 'Collega la cassa al Wi-Fi', 'Attivazione', 'Attivazione cassa'),
      stepsFrom('emotiq-attivazione', 'Intestazione', 'Intestazione', 'Nuova intestazione'),
      stepsFrom('emotiq-attivazione', 'Trasferisci alla stampante', 'Trasferisci alla stampante', 'Nuova intestazione'),
      [{
        phase: 'Aggiornamento e verifica',
        title: 'Aggiornamento software',
        where: 'printer',
        blocks: [
          { type: 'seq', seq: [{ n: '827' }, { k: 'SBT' }] },
          { type: 'note', kind: 'tip', text: 'Non spegnere la cassa durante l\'aggiornamento.' }
        ]
      }],
      stepsFrom('emotiq-verifica', 'Scontrino in contanti', 'Consegna al cliente', 'Aggiornamento e verifica')
    )
  }
);

/*
 * Pagine di consultazione (sezione "Consultazione" in home).
 * Ogni pagina ha delle sezioni, ogni sezione dei gruppi con l'elenco
 * [codice, descrizione] oppure [codice, descrizione, { seq, note }]
 * per mostrare anche la sequenza dei tasti. Il codice può essere vuoto.
 * seq di una sezione: sequenza valida per tutti i codici della sezione.
 */

// Funzioni della Custom (stampate dalla cassa: liste X00, P000 e Z00)

const CUSTOM_FUNCTIONS = [
  {
    id: 'x',
    name: 'Report X',
    note: 'Letture: non azzerano i totali.',
    groups: [
      { title: 'Visualizzazioni', items: [
        ['X05', 'NETTO FISCALE'],
        ['X06', 'TOTALE CASSETTO']
      ] },
      { title: 'Rapporti', items: [
        ['X01', 'INFORMAZIONI ECR'],
        ['X03', 'INFORMAZIONI ECR EXT'],
        ['X10', 'FINANZIARIO GENERALE'],
        ['X20', 'REPARTI GIORNO'],
        ['X21', 'REPARTI PERIODO'],
        ['X22', 'GRUPPI REP. GIORNO'],
        ['X23', 'GRUPPI REP. PERIODO'],
        ['X24', 'REPARTO SPECIFICO'],
        ['X30', 'PLU GIORNO'],
        ['X31', 'PLU PERIODO'],
        ['X41', 'ATTIVITÀ ORARIA'],
        ['X50', 'IVA GIORNO'],
        ['X51', 'IVA PERIODO'],
        ['X60', 'GENERALE CLIENTI'],
        ['X61', 'CLIENTE SPECIFICO'],
        ['X62', 'PAGAMENTI PERIODO'],
        ['X65', 'PDF ONLINE INFO'],
        ['X66', 'PDF ONLINE READ'],
        ['X68', 'VALUTE GIORNO'],
        ['X69', 'M.DETT. REC.LOTTERIA'],
        ['X70', 'LETT.M.DETT. SMART'],
        ['X73', 'LETT.M.DETT. DEMO MODE'],
        ['X74', 'M.DETT. CHIUSURE PER NUMERO'],
        ['X75', 'M.DETT. CHIUSURE PER DATA'],
        ['X76', 'M.DETT. NCHI->NSCO'],
        ['X77', 'M.DETT. ULTIMO SCONTR.'],
        ['X78', 'LETT.GLOB. M.DETT. DATA'],
        ['X79', 'M.DETT. Z IN CORSO'],
        ['X80', 'LETT.TOTALE M.DETT.'],
        ['X81', 'LETT.M.DETT. DATA'],
        ['X82', 'M.DETT. DATA->NSCO'],
        ['X83', 'LETT.INFO.M.DETT.'],
        ['X86', 'LETT.M.DETT. DATA NOF'],
        ['X87', 'M.DETT. DATA->NSCO NOF'],
        ['X88', 'LETT.M.DETT. DATA NOTAC'],
        ['X89', 'M.DETT. DATA->NSCO NOTA'],
        ['X90', 'GENERALE OPERATORI'],
        ['X91', 'OPERATORE SPECIFICO'],
        ['X92', 'OPERATORE ATTIVO'],
        ['X93', 'M.RIEP. INT.TECNICI'],
        ['X94', 'M.RIEP. VERIF. PER.'],
        ['X95', 'M.RIEP. UPGRADE FW.'],
        ['X96', 'M.RIEP. TRA NUMERI'],
        ['X97', 'M.RIEP. TRA DATE'],
        ['X98', 'M.RIEP. SOMMA TRA DATE'],
        ['X99', 'M.RIEP. SOMMA TRA NUMERI']
      ] }
    ]
  },
  {
    id: 'p',
    name: 'Programmazioni',
    seq: [{ key: true }, { k: 'PROGRAMMAZIONE' }, { n: 'codice' }, { k: 'SUBTOT' }],
    groups: [
      { title: 'Generali', items: [
        ['001', 'LISTA PROG. OPZ.GEN.'],
        ['002', 'LISTA CONFIG. TAST.'],
        ['003', 'LISTA ICONE DISPON.'],
        ['010', 'ORA'],
        ['011', 'DATA'],
        ['013', 'NUMERO CASSA'],
        ['014', 'DISPOSIZIONE TASTI'],
        ['015', 'CONFIGURA TASTIERA'],
        ['016', 'TABELLA ALIQUOTE IVA'],
        ['018', 'PARAMETRI STAMPANTE'],
        ['019', 'CONFIGURAZ.GENERALI'],
        ['020', 'CONFIGURAZ.SCONTRINO'],
        ['021', 'INTEST. SCONTRINO'],
        ['023', 'MESS. FINE SCONTRINO'],
        ['024', 'CODICE ICONA PERIODO'],
        ['028', 'CANCELLAZIONE ICONE'],
        ['040', 'PROG. CODICI ATECO'],
        ['041', 'MULTISCONTRINO'],
        ['042', 'RAPP.GEST.AUTOMATICI'],
        ['060', 'ELENCO FUNZ.MULTIPLE'],
        ['061', 'CREAZ. FUNZ.MULTIPLA'],
        ['062', 'CANC. FUNZ.MULTIPLE'],
        ['070', 'FATTURE']
      ] },
      { title: 'Reparti e PLU', items: [
        ['100', 'LISTA PROG. REPARTI'],
        ['110', 'CONFIG.GLOBALE REP.'],
        ['120', 'PROG. REPARTI'],
        ['131', 'DESC. GRUPPI REPARTI'],
        ['133', 'DESC. GRUPPI STAMPA'],
        ['200', 'LISTA PROG. PLU'],
        ['201', 'ELENCO PLU'],
        ['220', 'CREAZ. PLU'],
        ['221', 'PLU DIRETTI'],
        ['290', 'CANC. PARZ. PLU'],
        ['291', 'CANC.TOT.ARC.PLU']
      ] },
      { title: 'Operatori e clienti', items: [
        ['300', 'LISTA PROG.OPERATORI'],
        ['302', 'ELENCO CLIENTI'],
        ['310', 'ABIL. GEST.OPERATORI'],
        ['312', 'CONFIG.GEST.CLIENTI'],
        ['314', 'LOTTERIA'],
        ['320', 'COD/SIGLA ACCESSO OP'],
        ['323', 'CANCELLA OPERATORI'],
        ['340', 'DATI CLIENTE'],
        ['390', 'CANC. PARZ. CLIENTI'],
        ['391', 'CANC. TOTALE CLIENTI']
      ] },
      { title: 'Sconti, cassa e pagamenti', items: [
        ['400', 'LISTA PROG.SCO/MAGG.'],
        ['410', 'SCONTO SU SUBTOTALE'],
        ['420', 'PROGR. SCO/MAGG'],
        ['500', 'LISTA PROG.OP.CASSA'],
        ['501', 'MSG. DISPLAY CLIENTE'],
        ['510', 'ABIL.GEST.FONDOCASSA'],
        ['519', 'CONFIG.OPERAZ.CASSA'],
        ['520', 'MODAL.PAGAMENTO'],
        ['530', 'RAPPORTO CAMBIO VAL.'],
        ['550', 'DIGITA PASSWORD UTEN'],
        ['551', 'CAMBIO PASSWORD UTEN']
      ] },
      { title: 'Tecnico e fiscale', items: [
        ['601', 'SCADENZA ASS.TECNICA'],
        ['609', 'GLOBAL TEST'],
        ['612', 'TEST STAMPANTE'],
        ['623', 'CHECK DISKS'],
        ['647', 'PROFILO USBDEVICE'],
        ['668', 'ZINT TEST'],
        ['669', 'TEST MECC. STAMPA'],
        ['690', 'FISCALIZZAZIONE'],
        ['691', 'SERIALIZZAZIONE'],
        ['692', 'FORMATTAZIONE MMC'],
        ['693', 'INIZIALIZZA M.DETT.'],
        ['698', 'VERIFICA CONNESSIONI'],
        ['699', 'SERVIZI TELEMATICI']
      ] },
      { title: 'Comunicazione', items: [
        ['900', 'LISTA PROG. COMUNIC.'],
        ['902', 'PROG. SLOT SERIALI'],
        ['910', 'PARAMETRI COMUNICAZ.'],
        ['911', 'ETHERNET'],
        ['912', 'WI-FI'],
        ['913', 'BLUETOOTH'],
        ['916', 'WEBSERVER'],
        ['917', 'CUSTOM PAY']
      ] }
    ]
  },
  {
    id: 'z',
    name: 'Azzeramenti Z',
    note: 'Azzerano i totali: usali solo quando serve.',
    groups: [
      { title: 'Azzeramenti', items: [
        ['Z01', 'CHIUSURA FISCALE'],
        ['Z20', 'REPARTI PERIODO'],
        ['Z21', 'PLU PERIODO'],
        ['Z41', 'ATTIVITÀ ORARIA'],
        ['Z51', 'IVA PERIODO'],
        ['Z60', 'TOTALIZZ. CLIENTI'],
        ['Z61', 'MODALITÀ PAGAMENTO'],
        ['Z92', 'TOTALIZZ. OPERATORE']
      ] }
    ]
  }
];

// Funzioni utili delle casse Emotiq
const EMOTIQ_FUNCTIONS = [
  {
    id: 'rete',
    name: 'Rete e invio',
    groups: [
      { items: [
        ['833', 'CONNESSIONE WI-FI', { seq: [
          { n: '833' }, { k: 'SBT' }, { n: '15290' }, { k: 'SBT' }, { m: 'WIFI 1' }, { k: 'SBT' }, { m: 'ELENCO RETI' },
          { t: 'n. della rete' }, { k: 'SBT' }, { t: 'password' }, { k: 'SBT' }
        ], note: 'Aspetta che la cassa stampi l\'elenco delle reti, poi digita il numero della rete.' }],
        ['685', 'TEST DI RETE', { seq: [{ n: '685' }, { k: 'SBT' }], note: 'Se non funziona, riprova.' }],
        ['688', 'INVIO SOSPESI', { seq: [{ n: '688' }, { k: 'SBT' }], note: 'Prima controlla che la cassa sia connessa con il test di rete 685.' }],
        ['826', 'VERIFICA RETI', { seq: [{ n: '826' }, { k: 'SBT' }, { n: '15290' }, { k: 'SBT' }] }]
      ] }
    ]
  },
  {
    id: 'scontrini',
    name: 'Scontrini e chiusure',
    groups: [
      { items: [
        ['87', 'ANNULLO SCONTRINO', { seq: EMOTIQ_ANNULLO, note: 'Il numero documento sono le 8 cifre, senza il trattino.' }],
        ['88', 'SCONTRINO LOTTERIA', { seq: [{ n: '88' }, { k: 'SBT' }] }],
        ['712', 'RISTAMPA SCONTRINI DI UN GIORNO', { seq: [
          { n: '712' }, { k: 'SBT' }, { t: 'data' }, { k: 'SBT' }, { t: 'ripeti la data' }, { k: 'SBT' }, { n: '0' }, { k: 'SBT' }, { k: 'SBT' }
        ], note: 'Utile se il cliente non ha lo scontrino da annullare.' }],
        ['714', 'RISTAMPA CHIUSURE', { seq: [
          { n: '714' }, { k: 'SBT' }, { t: 'data' }, { k: 'SBT' }, { t: 'ripeti la data' }, { k: 'SBT' }, { n: '0' }, { k: 'SBT' }, { k: 'SBT' }
        ] }],
        ['', 'CHIUSURA', { seq: [{ k: 'CHIUSURA', cap: 'tieni premuto 3 secondi' }], note: 'Tasto punto con sopra la freccia.' }]
      ] }
    ]
  },
  {
    id: 'config',
    name: 'Configurazione',
    groups: [
      { items: [
        ['', 'TOGLIERE IL LIMITE PER UNA BATTUTA', { seq: [{ k: 'CHIUSURA', cap: 'premi una volta' }, { t: 'batti lo scontrino' }] }],
        ['601', 'TOGLIERE IL LIMITE PERMANENTEMENTE', { seq: [
          { n: '601' }, { k: 'SBT' }, { t: 'reparto che ti interessa' }, { k: 'SBT', cap: 'per spostarti' }, { m: 'LIMITE' }
        ] }],
        ['638', 'TOGLIERE IL LOGO DALLO SCONTRINO', { seq: [{ n: '638' }, { k: 'SBT' }, { n: '0' }, { k: 'SBT' }] }],
        ['309', 'METTERE LA VIRGOLA DECIMALE', { seq: [{ n: '309' }, { k: 'SBT' }, { n: '1' }] }],
        ['650', 'LOTTERIA (1 = ATTIVA, 0 = DISATTIVATA)', { seq: [{ n: '650' }, { k: 'SBT' }], note: 'Per disattivarla imposta 0.' }],
        ['609', 'GESTIONE OPERATORI', { seq: [{ n: '609' }, { k: 'SBT' }] }]
      ] }
    ]
  },
  {
    id: 'tecnico',
    name: 'Tecnico',
    groups: [
      { items: [
        ['808', 'MODELLO, SOFTWARE E SCADENZA VERIFICA', { seq: [{ n: '808' }, { k: 'SBT' }] }],
        ['827', 'AGGIORNAMENTO SOFTWARE', { seq: [{ n: '827' }, { k: 'SBT' }] }],
        ['825', 'REGISTRAZIONE VERIFICA PERIODICA', { seq: [
          { n: '825' }, { k: 'SBT' }, { n: '15290' }, { k: 'SBT' }, { t: 'C.F. tecnico' }, { t: 'P.IVA lab.' }, { k: 'SBT' },
          { k: '+ / −' }, { m: 'VER. PERIODICA POS.' }, { k: 'SBT' }, { t: 'OK' }, { k: 'SBT' }
        ] }],
        ['823', 'ESTENSIONE CON DGFE ESAURITA', { seq: [{ n: '823' }, { k: 'SBT' }, { n: '15290' }, { k: 'SBT' }], note: 'Dopo aver esteso la DGFE dall\'app, quando la cassa non permette la chiusura.' }],
        ['684', 'DISATTIVAZIONE', { seq: [
          { n: '684' }, { k: 'SBT' }, { t: 'C.F. tecnico' }, { k: 'SBT' }, { t: 'P.IVA laboratorio' }, { k: 'SBT' }
        ], note: 'Fai prima la chiusura.' }]
      ] }
    ]
  }
];

// Funzioni della Labware Basiq (dal manuale utente Basiq ver. 5.05)
const LABWARE_FUNCTIONS = [
  {
    id: 'reg',
    name: 'Tasti in REG',
    groups: [
      { items: [
        ['', 'RISTAMPA ULTIMI N SCONTRINI', { seq: [{ t: 'n' }, { k: 'FN' }, { k: 'X' }], note: 'Es. 3 FN X ristampa gli ultimi 3.' }],
        ['', 'SCONTRINO DI CORTESIA ULTIMA VENDITA', { seq: [{ k: 'FN' }, { k: 'CONTANTI' }] }],
        ['', 'DATA E ORA SUL DISPLAY CLIENTE', { seq: [{ k: 'FN' }, { k: 'X' }] }],
        ['', 'CODICE LOTTERIA / CODICE FISCALE / P.IVA', { seq: [{ k: 'FN' }, { k: 'C.F.', cap: 'tasto ENTRATE' }], note: '1 volta: codice lotteria; 2 volte: codice fiscale; 3 volte: P.IVA. Chiudi con FN + C.F.' }],
        ['', 'ANNULLO DI UNO SCONTRINO EMESSO', { seq: [{ k: 'ANNULLO' }, { k: ',', cap: 'matricola' }, { t: 'n. chiusura + n. doc.' }, { k: ',' }, { t: 'data' }, { k: ',' }] }],
        ['', 'RESO MERCE', { seq: [{ k: 'FN' }, { k: 'ANNULLO' }, { k: ',', cap: 'matricola' }, { t: 'n. chiusura + n. doc.' }, { k: ',' }, { t: 'data' }, { k: ',' }, { t: 'importo' }, { k: 'REPARTO' }, { k: 'CONTANTI' }] }],
        ['', 'ANNULLO SCONTRINO IN CORSO', { seq: [{ k: 'ANNULLO SCONTRINO' }] }],
        ['', 'CORREZIONE ULTIMA RIGA', { seq: [{ k: 'FN' }, { k: 'STORNO' }] }],
        ['', 'STORNO DI UNA RIGA', { seq: [{ k: 'STORNO' }, { t: 'importo' }, { k: 'REPARTO' }] }],
        ['', 'OMAGGIO', { seq: [{ k: 'FN' }, { k: '%-' }, { n: '1' }], note: 'Dopo SUB-TOTALE vale per tutto lo scontrino.' }],
        ['', 'PAGAMENTO CARTA DI CREDITO', { seq: [{ t: 'n carta' }, { k: 'CARTE' }] }],
        ['', 'PAGAMENTO BANCOMAT', { seq: [{ k: 'FN' }, { k: 'CARTE' }] }],
        ['', 'PAGAMENTO ASSEGNI', { seq: [{ k: 'FN' }, { k: 'PRELIEVI' }] }],
        ['', 'NON RISCOSSO / CREDITO', { seq: [{ k: 'FN' }, { k: 'CREDITO' }] }],
        ['', 'ENTRATE DI CASSA', { seq: [{ t: 'importo' }, { k: 'ENTRATE' }, { k: 'CONTANTI' }] }],
        ['', 'PRELIEVI DI CASSA', { seq: [{ t: 'importo' }, { k: 'PRELIEVI' }, { k: 'CONTANTI' }] }],
        ['', 'SCONTRINO DIGITALE (MODALITÀ DI STAMPA)', { seq: [{ k: 'FN' }, { k: 'CARTA' }], note: 'Prima di chiudere lo scontrino, 1 o 2 volte.' }],
        ['309', 'LOGO SULLO SCONTRINO (1 = ABILITATO, 0 = DISABILITATO)', { seq: [{ n: '309' }, { k: 'SUB-TOTALE' }] }]
      ] }
    ]
  },
  {
    id: 'x',
    name: 'Letture X',
    seq: [{ key: true }, { n: '1' }, { key: true }, { n: 'codice' }, { k: 'CONTANTI' }],
    note: 'Stampe non fiscali. Per cambiare codice premi , seguito dal nuovo codice.',
    groups: [
      { items: [
        ['01', 'FINANZIARIO GIORNALIERO'],
        ['03', 'REPARTI GIORNALIERO'],
        ['07', 'FINANZIARIO PERIODICO'],
        ['13', 'TOTALE CONTANTI GIORNALIERO (SOLO VISUALIZZAZIONE)']
      ] }
    ]
  },
  {
    id: 'z',
    name: 'Azzeramenti Z',
    seq: [{ key: true }, { n: '2' }, { key: true }, { n: 'codice' }, { k: 'CONTANTI' }],
    note: 'Dal 50 al 63: inserisci i dati richiesti avanzando con CONTANTI e conferma con ANNULLO SCONTRINO.',
    groups: [
      { title: 'Chiusure e memoria di riepilogo', items: [
        ['01', 'RAPPORTO FISCALE GIORNALIERO (CHIUSURA)'],
        ['02', 'RAPPORTO FINANZIARIO GIORNALIERO'],
        ['07', 'FINANZIARIO PERIODICO'],
        ['11', 'STAMPA INTERVENTI TECNICI PER DATA'],
        ['12', 'STAMPA TOTALI FISCALI GIORNO X NUMERO'],
        ['13', 'STAMPA TOTALI FISCALI GIORNO X DATA'],
        ['14', 'STAMPA SOMMA TOTALI FISCALI X DATA'],
        ['15', 'STAMPA CONTENUTO MEMORIA DI RIEPILOGO'],
        ['16', 'PROGRAM. DATI IDENTIFICATIVI (RAGIONE SOCIALE)', { note: 'Solo dopo una chiusura. 10 righe da 48 caratteri.' }],
        ['17', 'VISUALIZ. NUMERO MATRICOLA']
      ] },
      { title: 'DGFE', items: [
        ['18', 'INIZIALIZZAZIONE DGFE', { note: 'Attiva una DGFE nuova e stampa numero DGFE, data e matricola.' }],
        ['21', 'LETTURA DGFE DA DATA A DATA'],
        ['22', 'LETTURA DGFE DA DATA X SCONTRINO'],
        ['23', 'LETTURA DGFE INTEGRALE'],
        ['24', 'INVIO LETTURA DGFE COMPUTER'],
        ['25', 'LETTURA DOC. ANNULLO/RESO DGFE X DATA'],
        ['26', 'LETTURA DGFE RICERCA DOCUMENTO COMMERCIALE'],
        ['28', 'LETTURA DGFE RAPPORTI FINANZIARI PER DATA'],
        ['30', 'DGFE -> PC: XML DA DATA A DATA'],
        ['31', 'DGFE -> PC: XML ESITI DA DATA A DATA'],
        ['32', 'DGFE -> PC: XML CORRISPETTIVI E LOTTERIA PENDENTI'],
        ['33', 'DGFE -> PC: XML CORRISPETTIVO N.'],
        ['34', 'DGFE -> PC: XML M.RIEPILOGO INTEGRALE'],
        ['35', 'DGFE -> PC: XML M.DETTAGLIO INTEGRALE'],
        ['36', 'DGFE -> BROWSER: XML CORRISPETTIVO E LOTTERIA PER N. E SCONTRINI DIGITALI']
      ] },
      { title: 'Invii all\'AdE', items: [
        ['40', 'INVIA CORRISPETTIVI E LOTTERIA PENDENTI'],
        ['41', 'INVIO MANUALE CORRISPETTIVO N.'],
        ['42', 'STAMPA ELENCO CORRISPETTIVI E LOTTERIA PENDENTI'],
        ['43', 'STAMPA ESITO INVIO CORRISP. NEL DGFE'],
        ['44', 'STAMPA ESITO INVIO CORRISP. DATA <-> DATA'],
        ['45', 'STAMPA ESITO INVIO LOTTERIA NEL DGFE'],
        ['46', 'STAMPA ESITO INVIO LOTTERIA DATA <-> DATA'],
        ['47', 'INVIO MANUALE FORNITURA LOTTERIA N.']
      ] },
      { title: 'Stato del dispositivo', items: [
        ['50', 'CENSIMENTO DISPOSITIVO', { note: 'Chiede C.F. tecnico e P.IVA centro assistenza.' }],
        ['51', 'ATTIVA E COMUNICA DATA MESSA IN SERVIZIO', { note: 'Chiede P.IVA esercente, C.F. tecnico e P.IVA centro assistenza.' }],
        ['52', 'ATTIVA E SALVA DATA (SOLO TEST DI LABORATORIO, NON USARE)'],
        ['53', 'ATTIVA E METTI SUBITO IN SERVIZIO', { note: 'Chiede P.IVA esercente, C.F. tecnico e P.IVA centro assistenza.' }],
        ['54', 'ESERCITA REVOCA (NON PIÙ DISPONIBILE)'],
        ['55', 'DISATTIVAZIONE - CESSIONE', { note: 'Chiede C.F. tecnico e P.IVA centro assistenza.' }],
        ['56', 'DISATTIVAZIONE - ALTRO', { note: 'Chiede C.F. tecnico, P.IVA centro assistenza e il motivo.' }],
        ['57', 'DISMISSIONE - SMALTIMENTO', { note: 'Definitiva: dopo la cassa permette solo le letture.' }],
        ['58', 'DISMISSIONE - MEMORIA FISCALE ESAURITA', { note: 'Definitiva: dopo la cassa permette solo le letture.' }],
        ['59', 'RIMETTI IN SERVIZIO DOPO REVOCA'],
        ['60', 'METTI IN SERVIZIO PRIMA DELLA DATA (SOLO TEST DI LABORATORIO)'],
        ['61', 'FUORI SERVIZIO - MAGAZZINO', { note: 'Per inattività di almeno 12 giorni. Torna in servizio con il primo invio.' }],
        ['62', 'FUORI SERVIZIO - MALFUNZIONAMENTO'],
        ['63', 'FUORI SERVIZIO - ALTRO']
      ] },
      { title: 'Firmware', items: [
        ['80', 'RICHIESTA AGGIORNAMENTO FIRMWARE', { seq: [{ key: true }, { n: '2' }, { key: true }, { n: '80' }, { k: 'ANNULLO SCONTRINO' }, { key: true, cap: 'conferma (CL annulla)' }], note: 'Non spegnere: il led lampeggia blu fino alla fine.' }]
      ] }
    ]
  },
  {
    id: 'set',
    name: 'Programmazione SET',
    seq: [{ key: true }, { n: '3' }, { key: true }, { n: 'codice' }],
    note: 'Per passare a un\'altra programmazione premi , seguito dal codice. SUB-TOTALE stampa la programmazione aperta.',
    groups: [
      { items: [
        ['01', 'DATA E ORA'],
        ['02', 'REPARTI'],
        ['04', 'SCONTI E MAGGIORAZIONI'],
        ['05', 'ALIQUOTE IVA'],
        ['06', 'CODICE ATTIVITÀ (ATECO)', { note: 'Fino a 3 codici, 6 cifre senza punti.' }],
        ['07', 'CARTE DI CREDITO'],
        ['10', 'TICKET (BUONI PASTO)'],
        ['14', 'OPZIONI (FLAG)'],
        ['15', 'PARAMETRI CASSA'],
        ['16', 'TIPO CARATTERE INTESTAZIONE'],
        ['22', 'INDIRIZZO IP'],
        ['23', 'PASSWORD ACCESSO BROWSER'],
        ['27', 'MESSAGGI DI CORTESIA'],
        ['28', 'TIPO CARATTERE MESSAGGI DI CORTESIA'],
        ['29', 'DESCRIZIONI FUNZIONI'],
        ['30', 'CODICI DI ACCESSO CHIAVI'],
        ['31', 'SCONTI E MAGGIORAZIONI AGGIUNTIVI']
      ] }
    ]
  },
  {
    id: 'flag',
    name: 'Opzioni SET 14',
    seq: [{ key: true }, { n: '3' }, { key: true }, { n: '14' }],
    note: 'FN + , cambia il valore, CONTANTI passa al flag successivo, SUB-TOTALE stampa i flag. Tra parentesi il valore di default.',
    groups: [
      { items: [
        ['2', 'BUZZER TASTIERA (SÌ)'],
        ['3', 'STAMPA APERTURA CASSETTO (NO)'],
        ['4', 'TASTIERA 10 REPARTI (NO)'],
        ['5', 'BARCODE SCANNER (NO)'],
        ['8', 'STAMPA NUMERO PEZZI (NO)'],
        ['13', 'OBBLIGO SUB-TOTALE (NO)'],
        ['15', 'DISPLAY GRAFICO SMART (SÌ)'],
        ['19', 'TASTO STORNO PROTETTO (SÌ)', { note: 'SÌ = usabile solo da stato X.' }],
        ['20', 'TASTO CORREZIONE PROTETTO (SÌ)'],
        ['21', 'TASTO ANNULLO SCONTRINO PROTETTO (SÌ)'],
        ['22', 'TASTO SCONTO % PROTETTO (SÌ)'],
        ['23', 'TASTO SCONTO PROTETTO (SÌ)'],
        ['24', 'TASTO NON RISCOSSO DCRaSSN (SÌ)'],
        ['25', 'TASTO NON RISCOSSO FATTURA (SÌ)'],
        ['26', 'TASTO OMAGGIO (SÌ)'],
        ['28', 'STAMPA NUMERO CASSA (NO)'],
        ['29', 'STAMPA A FINE TRANSAZIONE (SÌ)'],
        ['30', 'OBBLIGO INSERIMENTO PAGAMENTO (NO)'],
        ['31', 'STAMPA INTERLINEA TOTALE (NO)'],
        ['33', 'TASTIERA ALFANUMERICA PER DESCRIZIONI (NO)'],
        ['34', 'RETROILLUMINAZIONE (SÌ)'],
        ['35', 'CREDITO NON RISCOSSO (SÌ)', { note: 'Va su SÌ anche per il pagamento con BONIFICO.' }],
        ['36', 'STAMPA RESTI FINANZIARI (SÌ)'],
        ['37', 'VIRGOLA IMPLICITA (SÌ)', { note: 'SÌ: 125 = 1,25 €. NO: 1,25 si scrive 1 , 25.' }],
        ['38', 'STAMPA NUMERI DEL LOTTO (NO)'],
        ['39', 'OBBLIGO CHIUSURA Z A ORARIO (NO)', { note: 'L\'ora si imposta in SET 15, parametro 15.' }],
        ['40', 'DATA/ORA AUTOMATICA SUL DISPLAY (NO)'],
        ['41', 'VENTILAZIONE IVA (NO)'],
        ['42', 'STAMPA DETTAGLIO PAGAMENTI (SÌ)'],
        ['43', 'ON/OFF GESTITO DA PC (NO)'],
        ['44', 'STAMPA COMPATTA (NO)'],
        ['45', 'STAMPA INFO LOTTERIA (SÌ)'],
        ['46', 'STAMPA PREZZO UNITARIO (NO)'],
        ['47', 'APERTURA CASSETTO SOLO MANUALE (NO)'],
        ['49', 'CHIUSURA AUTOMATICA DOPO INATTIVITÀ (NO)'],
        ['50', 'INFO STATO AL CLOUD (NO)'],
        ['51', 'ARROTONDAMENTO DL.50/2017 (SÌ)'],
        ['52', 'INVIO A SISTEMA TESSERA SANITARIA (NO)'],
        ['55', 'CHIUSURA AUTOMATICA ALL\'ORA HH (NO)']
      ] }
    ]
  },
  {
    id: 'param',
    name: 'Parametri cassa SET 15',
    seq: [{ key: true }, { n: '3' }, { key: true }, { n: '15' }],
    note: 'Tra parentesi il valore di default.',
    groups: [
      { items: [
        ['5', 'NUMERO RITRASMISSIONI (3)'],
        ['6', 'TEMPO TRA LE RITRASMISSIONI (2 S)'],
        ['7', 'INTENSITÀ STAMPANTE 0-9 (5)'],
        ['8', 'INTENSITÀ LCD 0-15 (8)'],
        ['9', 'NUMERO CASSA (0)'],
        ['10', 'INDIRIZZO RETE (40)'],
        ['11', 'LOGO A INIZIO SCONTRINO 1-10 (0)'],
        ['12', 'LOGO A FINE SCONTRINO 1-10 (0)'],
        ['15', 'ORA CHIUSURA FISCALE (0)'],
        ['16', 'SECONDI VISUALIZZAZIONE DATA/ORA (10)'],
        ['17', 'TAGLIERINA 0 NO / 1 PARZIALE / 2 TOTALE (0)'],
        ['18', 'MODO TASTO CREDITO (0)'],
        ['19', 'MODO TASTO BANCOMAT (0)'],
        ['20', 'TIPO PROTOCOLLO PC (0)'],
        ['22', 'RITARDO INVIO PENDENZE IN MINUTI (0)'],
        ['23', 'SCONTRINO DIGITALE 0 OFF / 1 SU RICHIESTA / 2 SEMPRE / 3 STAMPA + DIGITALE (0)'],
        ['24', 'TRASMISSIONE DOC. DIGITALE (0)'],
        ['25', 'ERRORE UPLOAD DOC. DIGITALE 0 STAMPA COPIA / 1 SILENTE (0)'],
        ['27', 'SECONDI VISUALIZZAZIONE QR (2)'],
        ['28', 'IMPORTO MINIMO LOTTERIA (100 = 1 €)'],
        ['29', 'PAGAMENTO PER LOTTERIA (ELETTRONICO)'],
        ['33', 'ASSISTENZA CLOUD 0 OFF / 1 MANUALE / 2 AUTOMATICA (1)'],
        ['34', 'STAMPA AZZERAMENTO 0 CARTA / 1 PDF / 2 ENTRAMBI (0)'],
        ['35', 'STAMPA AZZERAMENTO AUTOMATICO 0 CARTA / 1 PDF / 2 ENTRAMBI (0)']
      ] }
    ]
  }
];

// Centri assistenza online: ricerca degli articoli con l'API pubblica di Zendesk.
// Compaiono nel menu del modello indicato in printer, come operazione "Cerca negli articoli".
const HELP_CENTERS = [
  {
    id: 'cic',
    printer: 'Cassa in Cloud',
    name: 'Articoli Cassa in Cloud',
    intro: 'Cerca nelle guide ufficiali del centro assistenza Cassa in Cloud.',
    url: 'https://cassaincloud.zendesk.com/hc/it',
    api: 'https://cassaincloud.zendesk.com/api/v2/help_center/articles/search.json',
    locale: 'it',
    example: 'es. stampante, fattura, corrispettivi'
  }
];

// Funzioni della Epson FP-81 II RT
const EPSON_FUNCTIONS = [
  {
    id: 'mf',
    name: 'Memoria fiscale',
    groups: [
      { items: [
        ['12', 'LETTURA MEMORIA FISCALE (CHIUSURE) DA CHIUSURA A CHIUSURA', { seq: [{ n: '2222' }, { key: true }, { n: '12' }], note: 'Poi inserisci il numero della prima e dell\'ultima chiusura.' }],
        ['13', 'LETTURA MEMORIA FISCALE (CHIUSURE) DA DATA A DATA', { seq: [{ n: '2222' }, { key: true }, { n: '13' }], note: 'Poi inserisci la data di inizio e di fine.' }]
      ] }
    ]
  },
  {
    id: 'dgfe',
    name: 'DGFE',
    groups: [
      { items: [
        ['98', 'LETTURA DGFE DA DATA E SCONTRINO', { seq: [{ n: '2222' }, { key: true }, { n: '98' }], note: 'Poi inserisci la data e i numeri degli scontrini.' }],
        ['99', 'LETTURA DGFE DA DATA A DATA', { seq: [{ n: '2222' }, { key: true }, { n: '99' }], note: 'Poi inserisci la data di inizio e di fine.' }],
        ['97', 'INIZIALIZZAZIONE NUOVA MEMORIA DI DETTAGLIO (SD)', { seq: [{ n: '2222' }, { key: true }, { n: '97' }, { k: 'ALZO CARTA' }], note: 'Solo dopo aver inserito la nuova scheda SD: vedi Sostituzione DGFE.' }]
      ] }
    ]
  },
  {
    id: 'altro',
    name: 'Altre funzioni',
    groups: [
      { items: [
        ['01', 'LETTURA GIORNALIERA', { seq: [{ n: '1111' }, { key: true }, { n: '01' }, { k: 'CONTANTI' }], note: 'Poi Chiave per tornare alla vendita.' }],
        ['91', 'ANNULLO SCONTRINO', { seq: [{ n: '2222' }, { key: true }, { n: '91' }, { t: 'matricola' }, { k: 'CONTANTE' }] }],
        ['19', 'IMPOSTAZIONI DI RETE (INDIRIZZO IP)', { seq: [{ n: '3333' }, { key: true }, { n: '19' }], note: 'CONTANTI ×2 per leggere l\'IP.' }]
      ] }
    ]
  }
];

const FUNCTION_PAGES = [
  {
    id: 'custom',
    printer: 'Custom Big',
    name: 'Funzioni Custom',
    meta: 'Codici report X, programmazioni e azzeramenti Z',
    intro: 'Elenco dei codici disponibili sulla cassa Custom.',
    sections: CUSTOM_FUNCTIONS
  },
  {
    id: 'emotiq',
    printer: ['Emotiq Model M', 'Emotiq Nota', 'Emotiq Opera 2'],
    name: 'Funzioni Emotiq',
    meta: 'Funzioni utili con la sequenza dei tasti',
    intro: 'Funzioni utili delle casse Emotiq. SBT = subtotale.',
    sections: EMOTIQ_FUNCTIONS
  },
  {
    id: 'labware',
    printer: 'Labware Basiq',
    name: 'Funzioni Labware Basiq',
    meta: 'Codici X, Z, SET, opzioni e tasti in REG',
    intro: 'Codici della Labware Basiq dal manuale utente (ver. 5.05). Chiave 1 = X, Chiave 2 = Z, Chiave 3 = SET.',
    sections: LABWARE_FUNCTIONS
  },
  {
    id: 'epson',
    printer: 'Epson FP-81 II RT',
    name: 'Funzioni Epson FP-81 II RT',
    meta: 'Letture di memoria fiscale e DGFE e altri codici',
    intro: 'Codici della Epson FP-81 II RT. Il tasto chiave è la lettera C sulla tastiera PC.',
    sections: EPSON_FUNCTIONS
  }
];
