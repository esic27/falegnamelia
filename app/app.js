/* Falegnamelia · il codice del quaderno. Non serve toccarlo per usare il quaderno.
   Il quaderno lo riempie Elia: banco, materiali e giunzioni partono con i posti disegnati (gli schizzi),
   lui li segna quando li ha, ci mette le foto e risponde alle domande della scheda.
   Gli esercizi pronti sono l'unica parte scritta da qui, e ogni passo ha la sua fonte; i suoi esercizi li aggiunge lui. */
'use strict';
(() => {
const D = window.FALEGNAMELIA || {};
const ESE = (D.esercizi && D.esercizi.voci) || [];
const ORDINE = (D.esercizi && D.esercizi.ordine) || ESE.map(v => [v.id]);
const DIS_ES = (D.esercizi && D.esercizi.disegni) || {};
const TUT = (D.tutorial && D.tutorial.voci) || {};          // come si fa ogni giunzione del catalogo, passo per passo
const DIS_G = (D.tutorial && D.tutorial.disegni) || {};
const ICO_G = (D.tutorial && D.tutorial.icone) || {};
const SCH = D.schizzi || { catalogo: {}, disegni: {} };
const ARCH = D.archivio && D.archivio.repo ? D.archivio : null;   // l'archivio online: un repository privato su GitHub
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const titolo2 = t => { const [a, ...b] = String(t).split(' '); return b.length ? `${esc(a)} <span class="sottile">${esc(b.join(' '))}</span>` : esc(a); };
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const dataIt = d => new Date(d).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
const piano = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pips = (n, max = 5, label = '') => `<span class="pips" role="img" aria-label="${esc(label || `${n} su ${max}`)}">${Array.from({ length: max }, (_, i) => `<i class="${i < n ? 'p' : ''}"></i>`).join('')}</span>`;

const chiedi = (titolo, testo, si = 'Conferma', no = 'Annulla') => new Promise(ok => {
  const d = $('#dialogo');
  $('#dialogo-t').textContent = titolo; $('#dialogo-p').textContent = testo; $('#dialogo-si').textContent = si; $('#dialogo-no').textContent = no;
  const fine = v => { d.close(); ok(v); };
  $('#dialogo-si').onclick = () => fine(true); $('#dialogo-no').onclick = () => fine(false);
  d.oncancel = e => { e.preventDefault(); fine(false); };
  d.showModal(); $('#dialogo-no').focus();
});
let timerAvviso;
const avvisa = t => { const a = $('#avvisino'); a.textContent = t; a.hidden = false; clearTimeout(timerAvviso); timerAvviso = setTimeout(() => { a.hidden = true; }, 3800); };

/* ---------- archivio: IndexedDB ---------- */
const DB = {
  db: null,
  apri() {
    return new Promise(ok => {
      // se il browser non risponde (un'altra scheda la tiene bloccata) la pagina si apre lo stesso, senza salvare
      let tardi = false; const t = setTimeout(() => { tardi = true; ok(false); }, 6000);
      try {
        const rq = indexedDB.open('falegnamelia', 1);
        rq.onupgradeneeded = () => { rq.result.createObjectStore('kv'); rq.result.createObjectStore('foto'); };
        rq.onsuccess = () => { clearTimeout(t); if (tardi) { rq.result.close(); return; } this.db = rq.result; ok(true); };
        rq.onerror = () => { clearTimeout(t); ok(false); };
      } catch (e) { clearTimeout(t); ok(false); }
    });
  },
  op(store, modo, fn) {
    if (!this.db) return Promise.resolve(undefined);
    return new Promise((ok, ko) => {
      const tx = this.db.transaction(store, modo); const rq = fn(tx.objectStore(store));
      tx.oncomplete = () => ok(rq && rq.result); tx.onerror = () => ko(tx.error);
    });
  },
  get(s, k) { return this.op(s, 'readonly', o => o.get(k)); },
  put(s, k, v) { return this.op(s, 'readwrite', o => o.put(v, k)); },
  del(s, k) { return this.op(s, 'readwrite', o => o.delete(k)); }
};

/* ---------- le tre raccolte ---------- */
const RACC = {
  banco: { cat: 'attrezzi', rotta: '#/', nome: 'Banco', uno: 'attrezzo', si: 'Ce l’ho', aggiungi: 'Metti sul banco', tutti: 'Tutto', fil: ['Ce l’ho', 'Da prendere'], fatto: n => `«${n}» è sul banco.` },
  materiali: { cat: 'materiali', rotta: '#/materiali', nome: 'Materiali', uno: 'materiale', si: 'Ce l’ho', aggiungi: 'Aggiungi ai materiali', tutti: 'Tutto', fil: ['Ce l’ho', 'Da provare'], fatto: n => `«${n}» è tra i tuoi materiali.` },
  giunzioni: { cat: 'giunzioni', rotta: '#/giunzioni', nome: 'Giunzioni', uno: 'giunzione', si: 'L’ho fatta', aggiungi: 'Segna come fatta', tutti: 'Tutte', fil: ['Fatte', 'Da provare'], fatto: n => `«${n}»: fatta.` }
};
const PROV = { mio: 'mio', nonno: 'di Piero' };
const STATO = { funziona: 'funziona', sistemare: 'da sistemare', capire: 'da capire' };
const VOTO = { rifare: 'da rifare', bene: 'va bene', bella: 'bella' };
/* le domande delle schede: le risposte le scrive Elia */
const DOVE = ['dove', 'Dove e a quanto', 'negozio, falegnameria, un avanzo; il prezzo e quando'];
const USI = ['usi', 'Usato per', 'gli oggetti e i pezzi in cui è finito'];
const NOTE = ['note', 'Note', 'tutto il resto'];
const DOMANDE = {
  banco: [['modello', 'Marca e modello', 'com’è scritto sopra, o sulla scatola'], ['serve', 'A cosa ti serve', 'i lavori per cui lo prendi in mano'],
    ['uso', 'Come si usa bene', 'quello che hai imparato usandolo, anche dagli sbagli'], ['cura', 'Cura e ricambi', 'batterie, lame, affilatura, cosa controllare'], NOTE],
  giunzioni: [['dove', 'Dove l’hai usata', 'in che oggetto, in che punto'], ['come', 'Come l’hai fatta', 'i passi in ordine, come li ricordi'], ['storto', 'Cosa rifaresti', 'cosa è andato storto e come lo eviteresti']]
};
/* i materiali: prima la descrizione (com'è, quando usarlo e quando no, come si lavora), poi gli appunti. Le scrive Elia, non noi */
const QUANDO = ['quando', 'Quando usarlo', 'i lavori in cui va bene'], QUANDO_NO = ['quandono', 'Quando no', 'dove non va: fuori casa, all’umido, a contatto col cibo…'];
const DESCR = {
  legni: [['com', 'Com’è', 'colore, venatura, odore, quanto pesa in mano'], QUANDO, QUANDO_NO, ['lavora', 'Come si lavora', 'taglio, pialla, foratura, colla: cosa è facile e cosa no']],
  pannelli: [['com', 'Com’è', 'di cosa è fatto, la superficie, il bordo'], QUANDO, QUANDO_NO, ['lavora', 'Come si lavora', 'taglio, bordi, quanto tengono le viti']],
  colle: [['com', 'Com’è', 'che colla è, come si presenta'], QUANDO, QUANDO_NO, ['uso', 'Come si usa', 'quanta, quanto si aspetta, come si pulisce']],
  finiture: [['com', 'Com’è', 'che effetto dà, che odore ha'], QUANDO, QUANDO_NO, ['uso', 'Come si stende', 'quante mani, quanto si aspetta, con cosa']],
  ferramenta: [['com', 'Com’è', 'a cosa serve, com’è fatta'], QUANDO, QUANDO_NO, ['uso', 'Come si usa', 'il foro, la punta, l’attrezzo']],
  abrasivi: [['com', 'Com’è', 'grana, supporto, forma'], QUANDO, QUANDO_NO, ['uso', 'Come si usa', 'a mano, col tampone, con la levigatrice']]
};
const APPUNTI = {
  legni: [DOVE, ['misure', 'Misure del pezzo', 'lunghezza × larghezza × spessore'], ['finitura', 'Come prende la finitura', 'olio, cera, vernice: cosa hai provato'], USI],
  pannelli: [DOVE, ['misure', 'Spessore e misure del foglio', ''], USI, NOTE],
  colle: [['prodotto', 'Marca e prodotto', ''], DOVE, ['esito', 'Com’è andata', 'su cosa l’hai usata, se ha tenuto']],
  finiture: [['prodotto', 'Marca e prodotto', ''], DOVE, ['esito', 'Com’è venuta', 'su che legno, e che effetto fa']],
  ferramenta: [['prodotto', 'Tipo e misure', 'per esempio: 4 × 40'], DOVE, USI, NOTE],
  abrasivi: [['prodotto', 'Grana e marca', ''], DOVE, ['usi', 'Su cosa l’hai usata', 'i pezzi che hai carteggiato'], NOTE]
};
const gruppiDi = (r, it) => r === 'materiali'
  ? [['La descrizione', DESCR[it.scaffale] || [['com', 'Com’è', ''], QUANDO, QUANDO_NO, ['lavora', 'Come si lavora', '']]], ['Gli appunti', APPUNTI[it.scaffale] || [DOVE, USI, NOTE]]]
  : [[null, DOMANDE[r]]];
const domandeDi = (r, it) => gruppiDi(r, it).flatMap(g => g[1]);
const scaffali = r => SCH.catalogo[RACC[r].cat] || [];
const voceCat = (r, slot) => { for (const s of scaffali(r)) { const v = s.voci.find(x => x[0] === slot); if (v) return { scaffale: s.id, nome: v[1] }; } return null; };
const schizzo = (r, slot) => (SCH.disegni[RACC[r].cat] || {})[slot] || '';
const mie = r => Q[r] || [];
const diSlot = (r, slot) => mie(r).find(x => x.slot === slot);
const completezza = (r, it) => {
  const d = domandeDi(r, it); let n = d.filter(([k]) => (it.risposte[k] || '').trim()).length, tot = d.length;
  if (r === 'giunzioni') { tot += 3; n += (it.attrezzi.length > 0) + (it.legni.length > 0) + !!it.voto; }
  return [n, tot];
};

let Q = { app: 'Falegnamelia', versione: 2, aggiornato: null, banco: [], materiali: [], giunzioni: [], esercizi: {}, propri: [], tolti: {} };
/* il banco del primo giorno: i suoi tre attrezzi sono già segnati, con quello che si sa per certo (le foto le fa lui) */
const BANCO_INIZIALE = [
  { slot: 'trapano', risposte: { modello: 'Bosch Professional GSB 18V-25, trapano-avvitatore con percussione a batteria. Nella valigetta L-BOXX: due batterie 18 V 2,0 Ah e il caricabatterie.' } },
  { slot: 'brugole', risposte: { modello: 'Bosch Professional, set di 9 chiavi a brugola (codice 1 600 A01 TH5), acciaio S2, estremità sferica.' } },
  { slot: 'inserti', risposte: { modello: 'Bosch, set di inserti in valigetta con impugnatura di precisione, più un cacciavite portainserti.' } }
];
const VECCHI = { 'a-trapano': 'trapano', 'a-brugole': 'brugole', 'a-inserti': 'inserti' };
const cercaSlot = (r, nome) => { for (const s of scaffali(r)) { const v = s.voci.find(x => norm(x[1]) === norm(nome)); if (v) return v[0]; } return null; };
/* porta un quaderno vecchio (o una copia) alla forma di adesso, senza perdere niente */
const normalizza = q => {
  q.versione = 2;
  for (const r of Object.keys(RACC)) {
    q[r] = Array.isArray(q[r]) ? q[r] : [];
    for (const a of q[r]) {
      if (a.slot === undefined) { const s = VECCHI[a.id] || cercaSlot(r, a.nome); a.slot = s && !q[r].some(b => b !== a && b.slot === s) ? s : null; }
      a.risposte = a.risposte || {};
      if (a.nota) { if (!a.risposte.note) a.risposte.note = a.nota; delete a.nota; }
      a.foto = a.foto || [];
      if (!a.scaffale) { const v = a.slot && voceCat(r, a.slot); a.scaffale = v ? v.scaffale : ((scaffali(r)[0] || {}).id || ''); }
      if (r === 'banco') { a.provenienza = a.provenienza === 'nonno' ? 'nonno' : 'mio'; a.stato = STATO[a.stato] ? a.stato : 'funziona'; }
      if (r === 'giunzioni') { a.attrezzi = a.attrezzi || []; a.legni = a.legni || []; }
    }
  }
  q.esercizi = q.esercizi || {};
  q.propri = Array.isArray(q.propri) ? q.propri : [];
  q.propri.forEach(p => { p.foto = p.foto || []; p.passi = p.passi || []; p.risposte = p.risposte || {}; });
  q.tolti = q.tolti && typeof q.tolti === 'object' ? q.tolti : {};
  return q;
};

const fotoUrl = new Map();
const urlFoto = async id => {
  if (fotoUrl.has(id)) return fotoUrl.get(id);
  const b = await DB.get('foto', id); if (!b) return null;
  const u = URL.createObjectURL(b); fotoUrl.set(id, u); return u;
};
const nuovoId = p => p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const fotoDi = q => [...Object.keys(RACC).flatMap(r => (q[r] || []).flatMap(a => a.foto || [])), ...(q.propri || []).flatMap(p => p.foto || []),
  ...Object.values(q.esercizi || {}).flatMap(e => (e.tentativi || []).flatMap(t => t.foto || []))];

const Cartella = {
  ok: typeof window.showDirectoryPicker === 'function' && location.protocol !== 'https:',
  h: null, stato: 'no',
  async init() {
    if (!this.ok) return;
    try {
      const h = await DB.get('kv', 'cartella'); if (!h) return;
      this.h = h;
      this.stato = (await h.queryPermission({ mode: 'readwrite' })) === 'granted' ? 'collegata' : 'da-riaprire';
      if (this.stato === 'collegata') await this.leggi();
    } catch (e) { this.stato = 'no'; }
  },
  async scegli() {
    let h;
    try { h = await window.showDirectoryPicker({ mode: 'readwrite', id: 'falegnamelia' }); } catch (e) { return; }
    let giusta = true;
    try { await h.getFileHandle('Apri qui.html'); } catch (e) { giusta = false; }
    if (!giusta && !(await chiedi('Questa è la cartella giusta?', 'Qui dentro non c’è «Apri qui.html». Di solito si collega la cartella Falegnamelia, quella che contiene il quaderno.', 'Collegala lo stesso', 'Scegli un’altra'))) return;
    this.h = h; this.stato = 'collegata';
    await DB.put('kv', 'cartella', h);
    await this.leggi(); await this.scrivi();
    avvisa('Cartella collegata: da ora salvo anche lì.'); aggiornaStato(); mostra();
  },
  async riapri() {
    try {
      if ((await this.h.requestPermission({ mode: 'readwrite' })) === 'granted') {
        this.stato = 'collegata'; await this.leggi(); await this.scrivi(); avvisa('Cartella riaperta.'); aggiornaStato(); mostra();
      }
    } catch (e) { avvisa('Non sono riuscito a riaprire la cartella.'); }
  },
  async leggi() {
    try {
      const d = await this.h.getDirectoryHandle('dati');
      const f = await (await d.getFileHandle('quaderno.json')).getFile();
      const q = JSON.parse(await f.text());
      if (!q || q.app !== 'Falegnamelia') return;
      if (Q.aggiornato && q.aggiornato && q.aggiornato <= Q.aggiornato) return;
      const fd = await this.h.getDirectoryHandle('foto', { create: true });
      for (const id of fotoDi(q)) {
        if (await DB.get('foto', id)) continue;
        try { await DB.put('foto', id, await (await fd.getFileHandle(id + '.jpg')).getFile()); } catch (e) { /* foto mancante */ }
      }
      Q = normalizza(q); fotografa(); await DB.put('kv', 'quaderno', Q);
    } catch (e) { /* nessun quaderno ancora nella cartella */ }
  },
  async scrivi() {
    if (this.stato !== 'collegata') return;
    const d = await this.h.getDirectoryHandle('dati', { create: true });
    const w = await (await d.getFileHandle('quaderno.json', { create: true })).createWritable();
    await w.write(JSON.stringify(Q, null, 1)); await w.close();
    const fd = await this.h.getDirectoryHandle('foto', { create: true });
    for (const id of fotoDi(Q)) {
      let c = true; try { await fd.getFileHandle(id + '.jpg'); } catch (e) { c = false; }
      if (c) continue;
      const b = await DB.get('foto', id); if (!b) continue;
      const w2 = await (await fd.getFileHandle(id + '.jpg', { create: true })).createWritable(); await w2.write(b); await w2.close();
    }
  },
  async togli(id) { if (this.stato !== 'collegata') return; try { await (await this.h.getDirectoryHandle('foto')).removeEntry(id + '.jpg'); } catch (e) { /* già tolta */ } }
};

/* ogni cosa del quaderno ha una chiave; quando cambia prende la data, quando sparisce finisce tra i «tolti» */
const elementi = q => [
  ...Object.keys(RACC).flatMap(r => (q[r] || []).map(a => [r + ':' + a.id, a])),
  ...(q.propri || []).map(p => ['propri:' + p.id, p]),
  ...Object.entries(q.esercizi || {}).flatMap(([e, st]) => (st.tentativi || []).map(t => [`t:${e}:${t.id}`, t]))
];
const firma = o => JSON.stringify({ ...o, modificato: undefined });
const firme = new Map();
const fotografa = () => { firme.clear(); for (const [k, o] of elementi(Q)) firme.set(k, firma(o)); };
const segnaCambi = () => {
  const ora = new Date().toISOString(), visti = new Set();
  for (const [k, o] of elementi(Q)) {
    visti.add(k); const f = firma(o);
    if (firme.get(k) !== f) { o.modificato = ora; firme.set(k, f); }
  }
  for (const k of [...firme.keys()]) if (!visti.has(k)) { Q.tolti[k] = ora; firme.delete(k); }
};

let ultimoSalvataggio = null;
const salva = async (daOnline = false) => {
  segnaCambi();
  Q.aggiornato = new Date().toISOString();
  try { await DB.put('kv', 'quaderno', Q); } catch (e) { avvisa('Il browser non lascia salvare: scarica una copia (icona della cartella, in alto).'); }
  try { await Cartella.scrivi(); } catch (e) { Cartella.stato = 'da-riaprire'; avvisa('Non riesco a scrivere nella cartella: riaprila dall’icona in alto.'); }
  ultimoSalvataggio = new Date(); aggiornaStato();
  if (!daOnline) Online.prossimo();
};
const testoStato = () => {
  if (!DB.db) return 'Questo browser non lascia salvare: le modifiche si perdono alla chiusura. Scarica una copia.';
  const ora = ultimoSalvataggio ? ` · ultimo salvataggio alle <b>${ultimoSalvataggio.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}</b>` : '';
  if (Online.ok && Online.chiave) {
    const ol = Online.ultimo ? ` · online alle <b>${Online.ultimo.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}</b>` : '';
    if (Online.stato === 'errore') return `Salvato in questo browser. Online no: ${esc(Online.errore)}`;
    if (Online.stato === 'offline') return `Salvato in questo browser. Va online appena torna internet${ora}`;
    if (Online.stato === 'in-corso') return `Salvato in questo browser · sto aggiornando l’archivio online${ol}`;
    return `Salvato in questo browser e nell’archivio online${ol || ora}`;
  }
  if (Cartella.stato === 'collegata') return `Salvato in questo browser e nella cartella del quaderno${ora}`;
  if (Cartella.stato === 'da-riaprire') return `Salvato in questo browser. La cartella va riaperta per salvarci dentro${ora}`;
  return `Salvato in questo browser${ora}`;
};
const aggiornaStato = () => {
  $$('[data-stato]').forEach(el => { el.innerHTML = testoStato(); });
  const b = $('#salva-b'); if (!b) return;
  b.classList.toggle('att', !DB.db || Cartella.stato === 'da-riaprire' || (Online.ok && (!Online.chiave || Online.stato === 'errore')));
  b.title = testoStato().replace(/<[^>]+>/g, '');
};

/* ---------- inquadra: ogni foto diventa quadrata, e l'inquadratura la sceglie Elia ---------- */
/* niente ritagli automatici: una sega o una livella tagliate al centro perdono le punte. Si sposta, si avvicina,
   e se serve la foto sta tutta dentro, con un passe-partout chiaro intorno */
const LATO = 1400, PASSEPARTOUT = '#EFEDEA';
const apriImmagine = file => new Promise((ok, ko) => {
  const u = URL.createObjectURL(file), i = new Image();
  i.onload = () => ok([i, u]); i.onerror = () => { URL.revokeObjectURL(u); ko(new Error('immagine')); }; i.src = u;
});
const inquadra = (img, n, tot) => new Promise(fine => {
  let d = $('#inquadra');
  if (!d) { d = document.createElement('dialog'); d.id = 'inquadra'; d.className = 'dialogo inquadra-d'; d.setAttribute('aria-labelledby', 'inq-t'); document.body.append(d); }
  d.innerHTML = `<h2 id="inq-t">Inquadra <span class="sottile">la foto</span>${tot > 1 ? ` <span class="inq-n">foto ${n} di ${tot}</span>` : ''}</h2>
    <p class="tenue" id="inq-aiuto">Spostala col dito, avvicinala o allontanala: resta quello che c’è nel quadrato.</p>
    <div class="inq-vista" tabindex="0" role="img" aria-label="Inquadratura della foto: le frecce la spostano, più e meno la avvicinano" aria-describedby="inq-aiuto"><img alt="" draggable="false"></div>
    <label class="inq-zoom"><span aria-hidden="true">−</span><input type="range" min="0" max="1000" value="0" aria-label="Quanto è vicina"><span aria-hidden="true">+</span></label>
    <div class="az"><button class="btn sec" type="button" data-no>Non usarla</button><button class="btn" type="button" data-si>Usa la foto</button></div>`;
  const vista = $('.inq-vista', d), im = $('img', vista), range = $('input', d);
  const W = img.naturalWidth, H = img.naturalHeight;
  im.src = img.src;
  let V = 0, s = 1, x = 0, y = 0, sMin = 1, sMax = 4;   // x, y: angolo in alto a sinistra della foto, in pixel del quadrato
  const limita = () => {
    const w = W * s, h = H * s;
    x = w >= V ? Math.min(0, Math.max(V - w, x)) : Math.max(0, Math.min(V - w, x));
    y = h >= V ? Math.min(0, Math.max(V - h, y)) : Math.max(0, Math.min(V - h, y));
  };
  const disegna = () => { limita(); im.style.width = W * s + 'px'; im.style.height = H * s + 'px'; im.style.transform = `translate(${x}px,${y}px)`; };
  const aRange = sc => Math.round(1000 * Math.log(sc / sMin) / Math.log(sMax / sMin));
  const zoom = (nuova, cx = V / 2, cy = V / 2) => {
    nuova = Math.min(sMax, Math.max(sMin, nuova));
    x = cx - (cx - x) * nuova / s; y = cy - (cy - y) * nuova / s; s = nuova;
    range.value = aRange(s); disegna();
  };
  range.addEventListener('input', () => zoom(sMin * Math.pow(sMax / sMin, +range.value / 1000)));
  // un dito sposta, due dita avvicinano; sul computer anche la rotella
  const punti = new Map(); let pizzico = null;
  const distanza = () => { const [a, b] = [...punti.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  vista.addEventListener('pointerdown', e => {
    vista.setPointerCapture(e.pointerId); punti.set(e.pointerId, [e.clientX, e.clientY]); vista.classList.add('presa');
    if (punti.size === 2) pizzico = { d: distanza(), s };
  });
  vista.addEventListener('pointermove', e => {
    if (!punti.has(e.pointerId)) return;
    const [px, py] = punti.get(e.pointerId); punti.set(e.pointerId, [e.clientX, e.clientY]);
    if (punti.size === 1) { x += e.clientX - px; y += e.clientY - py; disegna(); }
    else if (pizzico) {
      const [a, b] = [...punti.values()], r = vista.getBoundingClientRect();
      zoom(pizzico.s * distanza() / pizzico.d, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top);
    }
  });
  const lascia = e => { punti.delete(e.pointerId); if (punti.size < 2) pizzico = null; if (!punti.size) vista.classList.remove('presa'); };
  vista.addEventListener('pointerup', lascia); vista.addEventListener('pointercancel', lascia);
  vista.addEventListener('wheel', e => { e.preventDefault(); const r = vista.getBoundingClientRect(); zoom(s * Math.exp(-e.deltaY / 500), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  vista.addEventListener('keydown', e => {
    const p = 12, m = { ArrowLeft: [-p, 0], ArrowRight: [p, 0], ArrowUp: [0, -p], ArrowDown: [0, p] }[e.key];
    if (m) { x += m[0]; y += m[1]; disegna(); e.preventDefault(); }
    else if (e.key === '+' || e.key === '=') { zoom(s * 1.1); e.preventDefault(); }
    else if (e.key === '-') { zoom(s / 1.1); e.preventDefault(); }
  });
  // se il telefono gira, il quadrato cambia misura: la foto lo segue
  const oss = new ResizeObserver(() => { const v2 = vista.clientWidth; if (!V || !v2 || v2 === V) return; const k = v2 / V; V = v2; s *= k; sMin *= k; sMax *= k; x *= k; y *= k; disegna(); });
  const chiudi = b => { oss.disconnect(); d.close(); fine(b); };
  $('[data-no]', d).addEventListener('click', () => chiudi(null));
  $('[data-si]', d).addEventListener('click', () => {
    const c = document.createElement('canvas'); c.width = c.height = LATO;
    const g = c.getContext('2d'), k = LATO / V;
    g.fillStyle = PASSEPARTOUT; g.fillRect(0, 0, LATO, LATO);
    g.imageSmoothingQuality = 'high'; g.drawImage(img, x * k, y * k, W * s * k, H * s * k);
    c.toBlob(b => chiudi(b), 'image/jpeg', 0.86);
  });
  d.oncancel = e => { e.preventDefault(); chiudi(null); };
  d.showModal();
  requestAnimationFrame(() => {
    V = vista.clientWidth;
    sMin = V / Math.max(W, H);                 // tutta dentro
    sMax = V / Math.min(W, H) * 4;
    // una foto normale parte riempiendo il quadrato; una molto allungata (una sega, una livella) parte intera
    s = Math.max(W, H) / Math.min(W, H) > 1.5 ? sMin : V / Math.min(W, H);
    x = (V - W * s) / 2; y = (V - H * s) / 2;
    range.value = aRange(s); disegna(); oss.observe(vista);
    $('[data-si]', d).focus();
  });
});
const blobUrl = b => new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); });
const prendiFoto = async files => {
  const imm = [...files].filter(f => /^image\//.test(f.type)), out = [];
  for (let i = 0; i < imm.length; i++) {
    let img, url;
    try { [img, url] = await apriImmagine(imm[i]); } catch (e) { avvisa(`«${imm[i].name}»: formato non letto. Prova con JPG o PNG.`); continue; }
    try { const b = await inquadra(img, i + 1, imm.length); if (b) out.push(b); } finally { URL.revokeObjectURL(url); }
  }
  return out;
};
const salvaFoto = async blobs => { const ids = []; for (const b of blobs) { const id = nuovoId('f'); await DB.put('foto', id, b); ids.push(id); } return ids; };
const togliFoto = async ids => { for (const id of ids) { await DB.del('foto', id); await Cartella.togli(id); fotoUrl.delete(id); Online.togli(id); } };
const trascina = (zona, fn) => {
  ['dragenter', 'dragover'].forEach(t => zona.addEventListener(t, e => { e.preventDefault(); zona.classList.add('sopra'); }));
  ['dragleave', 'drop'].forEach(t => zona.addEventListener(t, () => zona.classList.remove('sopra')));
  zona.addEventListener('drop', e => { e.preventDefault(); fn([...e.dataTransfer.files]); });
};

const scaricaCopia = async () => {
  const foto = {};
  for (const id of fotoDi(Q)) { const b = await DB.get('foto', id); if (b) foto[id] = await blobUrl(b); }
  const blob = new Blob([JSON.stringify({ app: 'Falegnamelia', tipo: 'copia', creata: new Date().toISOString(), quaderno: Q, foto })], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = `falegnamelia-copia-${new Date().toISOString().slice(0, 10)}.json`; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  avvisa('Copia scaricata: tienila insieme alla cartella.');
};
const caricaCopia = async file => {
  try {
    const c = JSON.parse(await file.text());
    if (c.app !== 'Falegnamelia' || !c.quaderno) throw new Error('non è una copia');
    const quando = c.creata ? ` del ${dataIt(c.creata)}` : '';
    if (!(await chiedi('Sostituire il quaderno?', `Il quaderno di adesso viene sostituito da quello della copia${quando}, foto comprese.`, 'Sostituisci', 'Lascia com’è'))) return;
    for (const [id, du] of Object.entries(c.foto || {})) await DB.put('foto', id, await (await fetch(du)).blob());
    fotoUrl.clear(); Q = normalizza({ ...c.quaderno, tolti: { ...(c.quaderno.tolti || {}), ...Q.tolti } }); await salva(); avvisa('Copia caricata.'); mostra();
  } catch (e) { avvisa('Questo file non è una copia di Falegnamelia.'); }
};

/* ---------- archivio online: quaderno e foto in un repository privato su GitHub, uguali su ogni telefono e computer ---------- */
const aB64 = async b => { const u = await blobUrl(b); return u.slice(u.indexOf(',') + 1); };
const daB64 = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, '')), c => c.charCodeAt(0)));
/* per confrontare due quaderni senza badare all'ordine delle chiavi né all'ora dell'ultimo salvataggio */
const canonico = q => JSON.stringify({ ...q, aggiornato: null }, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)) : v);
const quando = o => o.modificato || o.creato || o.data || '';
/* unisce nel quaderno di qui quello online: per ogni cosa vince la versione cambiata per ultima; le cose tolte restano tolte */
const unisci = R => {
  const tolti = { ...(R.tolti || {}) };
  for (const [k, v] of Object.entries(Q.tolti || {})) if (!tolti[k] || v > tolti[k]) tolti[k] = v;
  Q.tolti = tolti;
  const vivo = (k, o) => !(tolti[k] && tolti[k] >= quando(o));
  const fondi = (mie, sue, pre) => {
    const m = new Map(sue.map(o => [o.id, o]));
    for (const o of mie) {
      const s = m.get(o.id);
      // stesso oggetto di prima, contenuto di quello online: le schede aperte continuano a scrivere nel posto giusto
      if (s && quando(s) > quando(o)) { for (const k of Object.keys(o)) delete o[k]; Object.assign(o, s); }
      m.set(o.id, o);
    }
    return [...m.values()].filter(o => vivo(pre + o.id, o));
  };
  for (const r of Object.keys(RACC)) Q[r] = fondi(Q[r] || [], R[r] || [], r + ':');
  Q.propri = fondi(Q.propri || [], R.propri || [], 'propri:');
  for (const e of new Set([...Object.keys(Q.esercizi || {}), ...Object.keys(R.esercizi || {})])) {
    const st = Q.esercizi[e] = Q.esercizi[e] || { tentativi: [] };
    st.tentativi = fondi(st.tentativi || [], ((R.esercizi || {})[e] || {}).tentativi || [], `t:${e}:`);
  }
  if ((R.aggiornato || '') > (Q.aggiornato || '')) Q.aggiornato = R.aggiornato;
};
const Online = {
  ok: !!ARCH, chiave: null, stato: 'spento', errore: '', ultimo: null,
  attesa: null, giro: Promise.resolve(), daTogliere: new Set(), daRidisegnare: false,
  api(p, op = {}) {
    const { accept, ...resto } = op;
    return fetch(`${ARCH.api || 'https://api.github.com'}/repos/${ARCH.repo}${p ? '/' + p : ''}`, {
      ...resto, cache: 'no-store',
      headers: { Authorization: `Bearer ${this.chiave}`, Accept: accept || 'application/vnd.github+json', ...(resto.body ? { 'Content-Type': 'application/json' } : {}) }
    });
  },
  perche(r) {
    if (!r || !r.status) return 'internet non risponde';
    if (r.status === 401) return 'la chiave non è giusta, o è scaduta';
    if (r.status === 403) return 'la chiave non ha il permesso di scrivere nell’archivio';
    if (r.status === 404) return 'l’archivio non si trova: la chiave è per un altro archivio?';
    return `GitHub ha risposto ${r.status}`;
  },
  async init() {
    if (!this.ok) return;
    try { this.chiave = (await DB.get('kv', 'chiave-online')) || null; this.daTogliere = new Set((await DB.get('kv', 'foto-da-togliere')) || []); } catch (e) { /* niente */ }
    if (this.chiave) this.stato = 'pronto';
  },
  async collega(chiave) {
    const vecchia = this.chiave; this.chiave = chiave.trim();
    let r = null; try { r = await this.api(''); } catch (e) { /* offline */ }
    if (!r || !r.ok) { const m = this.perche(r); this.chiave = vecchia; return m; }
    try { await DB.put('kv', 'chiave-online', this.chiave); } catch (e) { /* resta solo per questa volta */ }
    this.stato = 'pronto'; this.errore = '';
    await this.sincronizza();
    return this.stato === 'errore' ? this.errore : '';
  },
  async scollega() { this.chiave = null; this.stato = 'spento'; this.ultimo = null; try { await DB.del('kv', 'chiave-online'); } catch (e) { /* niente */ } aggiornaStato(); },
  togli(id) { if (!this.ok) return; this.daTogliere.add(id); DB.put('kv', 'foto-da-togliere', [...this.daTogliere]).catch(() => {}); },
  prossimo() { clearTimeout(this.attesa); if (this.chiave) this.attesa = setTimeout(() => this.sincronizza(), 4000); },
  sincronizza() {
    if (!this.ok || !this.chiave) return Promise.resolve();
    clearTimeout(this.attesa);
    this.giro = this.giro.then(() => this.unGiro()).catch(() => {});
    return this.giro;
  },
  ridisegna() {
    const f = document.activeElement;
    if (document.querySelector('dialog[open]') || (f && f.closest('#vista') && /^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName))) { this.daRidisegnare = true; return; }
    this.daRidisegnare = false; mostra();
  },
  async unGiro() {
    if (navigator.onLine === false) { this.stato = 'offline'; aggiornaStato(); return; }
    const prima = this.stato; this.stato = 'in-corso'; aggiornaStato();
    try {
      // 1 · le foto che ci sono online
      const online = new Map();
      const fl = await this.api('contents/foto');
      if (fl.ok) { for (const f of await fl.json()) if (f.type === 'file' && f.name.endsWith('.jpg')) online.set(f.name.slice(0, -4), f.sha); }
      else if (fl.status !== 404) throw fl;
      // 2 · quelle tolte qui spariscono anche online (una per volta: GitHub vuole così)
      for (const id of [...this.daTogliere]) {
        if (online.has(id)) {
          const r = await this.api(`contents/foto/${id}.jpg`, { method: 'DELETE', body: JSON.stringify({ message: 'foto tolta', sha: online.get(id) }) });
          if (!r.ok && r.status !== 404) throw r;
          online.delete(id);
        }
        this.daTogliere.delete(id);
      }
      await DB.put('kv', 'foto-da-togliere', [...this.daTogliere]);
      // 3 · le foto nuove di qui vanno su prima del quaderno che le nomina
      for (const id of fotoDi(Q)) {
        if (online.has(id) || this.daTogliere.has(id)) continue;
        const b = await DB.get('foto', id); if (!b) continue;
        const r = await this.api(`contents/foto/${id}.jpg`, { method: 'PUT', body: JSON.stringify({ message: 'foto', content: await aB64(b) }) });
        if (!r.ok && r.status !== 422) throw r;
        online.set(id, '');
      }
      // 4 · il quaderno: leggi quello online, unisci, scrivi se qualcosa è cambiato
      let cambiato = false;
      for (let prova = 0; ; prova++) {
        const r = await this.api('contents/quaderno.json');
        let R = null, sha;
        if (r.ok) {
          const j = await r.json(); sha = j.sha;
          const testo = j.encoding === 'base64' && j.content ? daB64(j.content) : await (await this.api('contents/quaderno.json', { accept: 'application/vnd.github.raw+json' })).text();
          R = JSON.parse(testo);
          if (!R || R.app !== 'Falegnamelia') throw new Error('non è un quaderno');
          R = normalizza(R);
        } else if (r.status !== 404) throw r;
        segnaCambi();
        const qui = canonico(Q);
        if (R) { unisci(R); fotografa(); }
        if (canonico(Q) !== qui) cambiato = true;
        if (R && canonico(Q) === canonico(R)) break;
        const w = await this.api('contents/quaderno.json', { method: 'PUT', body: JSON.stringify({ message: 'quaderno', content: await aB64(new Blob([JSON.stringify(Q, null, 1)])), ...(sha ? { sha } : {}) }) });
        if (w.ok) break;
        if ((w.status === 409 || w.status === 422) && prova < 3) continue;   // qualcun altro ha scritto nel frattempo: si rilegge
        throw w;
      }
      if (cambiato) await salva(true);
      // 5 · le foto arrivate da un altro dispositivo
      let nuove = 0;
      for (const id of fotoDi(Q)) {
        if (!online.has(id) || (await DB.get('foto', id))) continue;
        const r = await this.api(`contents/foto/${id}.jpg`, { accept: 'application/vnd.github.raw+json' });
        if (!r.ok) continue;
        await DB.put('foto', id, new Blob([await r.arrayBuffer()], { type: 'image/jpeg' })); nuove++;
      }
      this.stato = 'fatto'; this.errore = ''; this.ultimo = new Date();
      if (cambiato || nuove) this.ridisegna();
    } catch (e) {
      this.errore = e instanceof Response ? this.perche(e) : (e && e.name === 'TypeError' ? 'internet non risponde' : 'qualcosa non è andato');
      this.stato = this.errore === 'internet non risponde' ? 'offline' : 'errore';
      if (this.stato === 'errore' && prima !== 'errore') avvisa(`Archivio online: ${this.errore}.`);
    }
    aggiornaStato();
  }
};
addEventListener('online', () => Online.sincronizza());
document.addEventListener('visibilitychange', () => {
  if (!Online.chiave) return;
  if (document.visibilityState === 'hidden') { if (Online.attesa) Online.sincronizza(); }
  else if (!Online.ultimo || Date.now() - Online.ultimo > 20000) Online.sincronizza();
});
document.addEventListener('focusout', () => setTimeout(() => { if (Online.daRidisegnare) Online.ridisegna(); }, 300));

/* ---------- pezzi comuni delle schede ---------- */
/* salvataggio da solo, poco dopo che smetti di scrivere */
const autosalva = (cosa) => {
  let t;
  return () => { clearTimeout(t); const s = $('#s-salvato'); if (s) s.textContent = ''; t = setTimeout(async () => { cosa.modificato = new Date().toISOString(); await salva(); const s2 = $('#s-salvato'); if (s2) s2.textContent = 'Salvato'; }, 600); };
};
const cresci = t => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; };
/* le foto di una scheda: una grande, le altre in fila, + per aggiungerne */
const galleria = (it, alt, segnaposto) => {
  let sel = 0;
  const giro = async () => {
    const g = $('#galleria'); if (!g) return;
    const urls = await Promise.all(it.foto.map(urlFoto));
    if (sel >= it.foto.length) sel = Math.max(0, it.foto.length - 1);
    g.innerHTML = `<figure class="g-grande" id="g-zona">${it.foto.length ? `<img src="${urls[sel] || ''}" alt="${esc(alt())}, foto ${sel + 1} di ${it.foto.length}">` : `<div class="g-vuota">${segnaposto}</div>`}</figure>
      <div class="g-strip">${it.foto.map((f, i) => `<span class="g-mini${i === sel ? ' on' : ''}"><button type="button" class="g-vai" data-i="${i}" aria-label="Mostra la foto ${i + 1}"${i === sel ? ' aria-current="true"' : ''}><img src="${urls[i] || ''}" alt=""></button><button type="button" class="g-x" data-x="${i}" aria-label="Togli la foto ${i + 1}">×</button></span>`).join('')}
        <input class="vh" id="g-in" type="file" accept="image/*" multiple><label class="g-piu${it.foto.length ? '' : ' prima'}" for="g-in"><span class="piu" aria-hidden="true">+</span><span>${it.foto.length ? 'Foto' : 'Aggiungi la prima foto'}</span></label>
        ${sel > 0 ? '<button class="btn sec pic g-prima" type="button" id="g-prima">Mettila per prima</button>' : ''}</div>`;
    $$('.g-vai', g).forEach(b => b.addEventListener('click', () => { sel = +b.dataset.i; giro(); }));
    $$('.g-x', g).forEach(b => b.addEventListener('click', async () => {
      if (!(await chiedi('Togliere questa foto?', 'La foto si cancella dal quaderno. Non si torna indietro, a meno di ricaricare una copia.', 'Togli', 'Tienila'))) return;
      const [fid] = it.foto.splice(+b.dataset.x, 1); await togliFoto([fid]); await salva(); giro(); avvisa('Foto tolta.');
    }));
    $('#g-prima')?.addEventListener('click', async () => { it.foto.unshift(it.foto.splice(sel, 1)[0]); sel = 0; await salva(); giro(); avvisa('Ora è la foto della copertina.'); });
    const aggiungi = async files => { const ids = await salvaFoto(await prendiFoto(files)); if (!ids.length) return; it.foto.push(...ids); sel = it.foto.length - 1; await salva(); giro(); };
    $('#g-in', g).addEventListener('change', e => { const ff = [...e.target.files]; e.target.value = ''; aggiungi(ff); });
    trascina($('#g-zona', g), aggiungi);
  };
  giro();
};

/* ---------- viste ---------- */
const V = {};
const nastro = p => `<span class="nastro${p === 'nonno' ? ' piero' : ''}">${esc(PROV[p] || 'mio')}</span>`;
const vediDa = () => new URLSearchParams((location.hash.split('?')[1] || '').split('#')[0]).get('vedi') || '';

/* un posto sullo scaffale: vuoto (lo schizzo) o pieno (la foto, o lo schizzo ripassato finché la foto non c'è) */
const carta = (r, s, v, img) => {
  const R = RACC[r], it = v.it, id = 'p-' + (v.k || it.id);
  const dis = v.k ? schizzo(r, v.k) : '<span class="piu" aria-hidden="true">+</span>';
  if (!it && r === 'giunzioni' && v.k && TUT[v.k]) return `<li class="posto vuoto" id="${id}"><a class="posto-a" href="#/giunzioni/come/${v.k}">
    <span class="posto-img">${dis}</span><span class="posto-n">${esc(v.n)}</span><span class="posto-ce" aria-hidden="true">Come si fa</span></a></li>`;
  if (!it) return `<li class="posto vuoto" id="${id}"><button class="posto-a" type="button" data-ce="${v.k}" data-s="${s.id}" aria-label="${esc(v.n)}: ${esc(R.si.toLowerCase())}">
    <span class="posto-img">${dis}</span><span class="posto-n">${esc(v.n)}</span><span class="posto-ce" aria-hidden="true">+ ${esc(R.si)}</span></button></li>`;
  const [n, tot] = completezza(r, it);
  const prima = domandeDi(r, it).map(([k]) => (it.risposte[k] || '').trim()).find(Boolean);
  const meta = r === 'banco' ? `${PROV[it.provenienza]} · ${STATO[it.stato]}` : r === 'giunzioni' && it.voto ? VOTO[it.voto] : '';
  return `<li class="posto ce${img ? ' foto' : ''}" id="${id}"><a class="posto-a" href="#/${r}/${it.id}">
    <span class="posto-img">${img ? `<img src="${img}" alt="" loading="lazy">` : dis}${img ? '' : '<span class="posto-foto" aria-hidden="true">+ foto</span>'}</span>
    <span class="posto-n">${esc(it.nome)}</span>${r === 'materiali' && (it.risposte.com || '').trim() ? `<span class="posto-ce posto-com">${esc(it.risposte.com.trim().split('\n')[0])}</span>` : ''}
    <span class="posto-info" aria-hidden="true">${meta ? `<b>${esc(meta)}</b>` : ''}<span>${prima ? esc(prima.length > 96 ? prima.slice(0, 94) + '…' : prima) : 'La scheda è ancora da riempire.'}</span><span class="posto-prog">${n} di ${tot} risposte</span></span>
  </a>${r === 'banco' ? nastro(it.provenienza) : ''}</li>`;
};
const altro = (r, s) => `<li class="posto altro"><button class="posto-a" type="button" data-altro="${s.id}" aria-label="Aggiungi ${r === 'giunzioni' ? 'un’altra giunzione' : `un altro ${RACC[r].uno}`} in ${esc(s.nome)}">
  <span class="posto-img"><span class="piu" aria-hidden="true">+</span></span><span class="posto-n">Altro</span><span class="posto-ce" aria-hidden="true">quello che qui non c’è</span></button></li>`;

const disegnaScaffali = async (r, vedi) => {
  const box = $('#scaffali'); if (!box) return;
  const it = mie(r);
  const conta = { ce: it.length, no: 0, piero: it.filter(a => a.provenienza === 'nonno').length };
  const parti = await Promise.all(scaffali(r).map(async s => {
    const voci = [...s.voci.map(([k, n]) => ({ k, n, it: diSlot(r, k) })), ...it.filter(a => a.scaffale === s.id && !a.slot).map(a => ({ k: null, n: a.nome, it: a }))];
    const ha = voci.filter(v => v.it).length;
    conta.no += voci.length - ha;
    const vis = voci.filter(v => !vedi || (vedi === 'ce' ? v.it : vedi === 'no' ? !v.it : v.it && v.it.provenienza === 'nonno'));
    if (vedi && !vis.length) return '';
    const imgs = await Promise.all(vis.map(v => v.it && v.it.foto[0] ? urlFoto(v.it.foto[0]) : null));
    return `<section class="scaffale" id="s-${s.id}" aria-labelledby="h-${s.id}">
      <header class="scaffale-testa"><h2 id="h-${s.id}">${titolo2(s.nome)}</h2><span class="conta">${ha} su ${voci.length}</span><span class="riga" aria-hidden="true"><i style="width:${voci.length ? ha / voci.length * 100 : 0}%"></i></span></header>
      <ul class="posti">${vis.map((v, i) => carta(r, s, v, imgs[i])).join('')}${vedi === 'ce' || vedi === 'piero' ? '' : altro(r, s)}</ul></section>`;
  }));
  conta[''] = conta.ce + conta.no;
  box.innerHTML = parti.join('') || `<p class="tenue vuoto-tutto">${vedi === 'piero' ? 'Ancora niente di Piero. Quando segni un attrezzo, scegli «di Piero».' : 'Qui non c’è ancora niente.'}</p>`;
  $$('.vedi [data-n]').forEach(el => { el.textContent = conta[el.dataset.n] ?? ''; });
  $$('[data-ce]', box).forEach(b => b.addEventListener('click', () => nuovo(r, b.dataset.s, b.dataset.ce)));
  $$('[data-altro]', box).forEach(b => b.addEventListener('click', () => nuovo(r, b.dataset.altro, null)));
  const anc = location.hash.split('#')[2];
  if (anc) { const el = document.getElementById(anc); if (el) { el.scrollIntoView({ block: 'center', behavior: piano ? 'auto' : 'smooth' }); el.classList.add('cercato'); } }
  if (r === 'banco') riassunto();
};
let fuocoSu = null;
const nuovo = async (r, scaffale, slot) => {
  const it = await apriNuovo(r, scaffale, slot); if (!it) return;
  if (r === 'materiali') { fuocoSu = 'com'; avvisa(`«${it.nome}» è tra i tuoi materiali. Scrivi com’è e quando usarlo.`); location.hash = `#/materiali/${it.id}`; return; }
  await disegnaScaffali(r, vediDa());
  avvisa(RACC[r].fatto(it.nome));
  $(`#p-${it.slot || it.id} .posto-a`)?.focus({ preventScroll: true });
};

/* il foglietto per segnare un posto: la foto (anche dopo) e, per il banco, da dove viene */
const apriNuovo = (r, scaffale, slot) => new Promise(fine => {
  const R = RACC[r], d = $('#nuovo'), v = slot && voceCat(r, slot), sc = scaffali(r).find(s => s.id === scaffale);
  let blobs = [];
  d.innerHTML = `<form class="nuovo" id="nuovo-f" novalidate>
    <div class="nuovo-testa">
      <span class="nuovo-dis">${slot ? schizzo(r, slot) : '<span class="piu" aria-hidden="true">+</span>'}</span>
      <div><p class="kicker">${esc(sc ? sc.nome : R.nome)}</p>
      ${slot ? `<h2 id="nuovo-t">${esc(v.nome)}</h2>` : `<h2 id="nuovo-t">${r === 'giunzioni' ? 'Un’altra giunzione' : `Un altro ${R.uno}`}</h2><label class="nuovo-nome"><span class="vh">Nome</span><input class="campo" name="nome" required autocomplete="off" placeholder="Come si chiama?"></label>`}</div>
    </div>
    <div class="zona-foto" id="nuovo-zona">
      <input class="vh" id="nuovo-in" type="file" accept="image/*" multiple>
      <label for="nuovo-in" class="zona-l"><span class="btn sec pic">Aggiungi la foto</span><span class="tenue">o trascinala qui. Puoi farla anche dopo.</span></label>
      <div class="miniature" id="nuovo-mini"></div>
    </div>
    ${r === 'banco' ? `<fieldset class="scelta"><legend>Da dove viene</legend><label class="radio"><input type="radio" name="prov" value="mio" checked><span>mio</span></label><label class="radio"><input type="radio" name="prov" value="nonno"><span>di Piero</span></label></fieldset>` : ''}
    <div class="az"><button class="btn sec" type="button" id="nuovo-no">Annulla</button><button class="btn" type="submit">${esc(R.aggiungi)}</button></div>
  </form>`;
  d.setAttribute('aria-labelledby', 'nuovo-t');
  const f = $('#nuovo-f', d);
  const mini = () => {
    $('#nuovo-mini', d).innerHTML = blobs.map((b, i) => `<figure class="mini"><img src="${URL.createObjectURL(b)}" alt="Foto ${i + 1}"><button type="button" data-i="${i}" aria-label="Togli la foto ${i + 1}">×</button></figure>`).join('');
    $$('#nuovo-mini [data-i]', d).forEach(x => x.addEventListener('click', () => { blobs.splice(+x.dataset.i, 1); mini(); }));
  };
  const add = async files => { blobs.push(...await prendiFoto(files)); mini(); };
  $('#nuovo-in', d).addEventListener('change', e => { const ff = [...e.target.files]; e.target.value = ''; add(ff); });
  trascina($('#nuovo-zona', d), add);
  const chiudi = x => { d.close(); fine(x); };
  $('#nuovo-no', d).addEventListener('click', () => chiudi(null));
  d.oncancel = e => { e.preventDefault(); chiudi(null); };
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const nome = slot ? v.nome : f.nome.value.trim();
    if (!nome) { f.nome.focus(); avvisa('Serve il nome.'); return; }
    const it = { id: nuovoId(r.slice(0, 1)), slot: slot || null, nome, scaffale, foto: await salvaFoto(blobs), risposte: {}, creato: new Date().toISOString() };
    if (r === 'banco') { it.provenienza = f.prov.value; it.stato = 'funziona'; }
    if (r === 'giunzioni') { it.attrezzi = []; it.legni = []; }
    Q[r].push(it); await salva();
    chiudi(it);
  });
  d.showModal();
  (slot ? $('#nuovo-in', d) : f.nome).focus();
});

const prossimo = () => {
  const v = ORDINE.map(o => ESE.find(e => e.id === o[0])).filter(Boolean).find(e => !esStato(e.id).tentativi.some(t => t.riuscito)) || ESE[0]; if (!v) return '';
  const t = esStato(v.id).tentativi.length;
  return `<a class="prossimo" href="#/esercizi/${v.id}"><span class="pr-dis">${esIcona(v.id)}</span><span class="pr-t"><span class="kicker">${t ? 'L’esercizio in corso' : 'Il prossimo esercizio'}</span><b>${esc(v.titolo)}</b><span>${esc(v.sottotitolo)} · ${v.passi.length} passi</span></span></a>`;
};
const riassunto = () => {
  const el = $('#riassunto'); if (!el) return;
  const tot = r => scaffali(r).reduce((n, s) => n + s.voci.length, 0);
  const n = r => mie(r).length;
  el.innerHTML = `<a href="#/?vedi=ce"><b>${n('banco')}</b> ${n('banco') === 1 ? 'attrezzo' : 'attrezzi'} <span>su ${tot('banco')}</span></a>
    <a href="#/materiali?vedi=ce"><b>${n('materiali')}</b> ${n('materiali') === 1 ? 'materiale' : 'materiali'} <span>su ${tot('materiali')}</span></a>
    <a href="#/giunzioni?vedi=ce"><b>${n('giunzioni')}</b> ${n('giunzioni') === 1 ? 'giunzione' : 'giunzioni'} <span>su ${tot('giunzioni')}</span></a>`;
};

V.raccolta = (r, q) => {
  const R = RACC[r], vedi = q.get('vedi') || '';
  const testa = {
    banco: `<section class="saluto"><div>
        <h1>Ciao Elia,<br><span class="sottile">cosa c’è sul <span class="evid">banco?</span></span></h1>
        <p class="lead">Ogni attrezzo ha già il suo posto, disegnato. Quando ne prendi uno, toccalo e mettici la tua foto: al posto dello schizzo arriva l’attrezzo vero.</p>
        <p class="riassunto" id="riassunto"></p></div>${prossimo()}</section>`,
    materiali: `<p class="kicker">Materiali</p><h1>I miei <span class="sottile">materiali</span></h1>
      <p class="lead">Legni, pannelli, colle, finiture. Quando ne compri uno o lo trovi in bottega, toccalo e fotografalo. Com’è, come si lavora, quanto costa: la scheda la scrivi tu.</p>`,
    giunzioni: `<p class="kicker">Giunzioni</p><h1>Le mie <span class="sottile">giunzioni</span></h1>
      <p class="lead">Ogni giunzione ha il suo tutorial, passo per passo. Quando ne provi una, anche su un avanzo, segnala: una foto, gli attrezzi che hai usato, il legno e cosa rifaresti.</p>`
  }[r];
  const filtri = [['', R.tutti], ['ce', R.fil[0]], ['no', R.fil[1]], ...(r === 'banco' ? [['piero', 'Di Piero']] : [])];
  return {
    t: r === 'banco' ? 'Falegnamelia' : R.nome + ' · Falegnamelia', sez: r,
    h: `${testa}<nav class="vedi" aria-label="Mostra">${filtri.map(([k, t]) => `<a href="${R.rotta}${k ? '?vedi=' + k : ''}" data-fuoco="vedi-${k}"${vedi === k ? ' class="on" aria-current="true"' : ''}>${t} <span class="n" data-n="${k}"></span></a>`).join('')}</nav>
    <div id="scaffali" class="scaffali"><p class="tenue">Apro gli scaffali…</p></div>`,
    init: async () => { await pronto; await disegnaScaffali(r, vedi); }
  };
};

/* la scheda: la compila Elia, si salva da sola mentre scrive */
V.scheda = (r, id) => {
  const R = RACC[r], it = mie(r).find(x => x.id === id);
  if (!it) return V.nonTrovato();
  const sc = scaffali(r).find(s => s.id === it.scaffale);
  const scelta = (nome, chiave, opz) => `<div class="s-scelta" role="group" aria-label="${nome}"><span class="lab">${nome}</span>${Object.entries(opz).map(([k, t]) => `<button type="button" class="chip" data-campo="${chiave}" data-v="${k}" aria-pressed="${it[chiave] === k}">${esc(t)}</button>`).join('')}</div>`;
  return {
    t: `${it.nome} · ${R.nome} · Falegnamelia`, sez: r,
    h: `<p class="briciole"><a href="${R.rotta}">${esc(R.nome)}</a>${sc ? ` › <a href="${R.rotta}#s-${sc.id}">${esc(sc.nome)}</a>` : ''}</p>
    <div class="s-griglia">
      <div class="galleria" id="galleria"></div>
      <div class="s-corpo">
        <label class="vh" for="s-nome">Nome</label>
        <input class="s-titolo" id="s-nome" value="${esc(it.nome)}" autocomplete="off">
        ${r === 'banco' ? scelta('Da dove viene', 'provenienza', PROV) + scelta('Come sta', 'stato', STATO) : ''}
        ${r === 'giunzioni' && it.slot && TUT[it.slot] ? `<p class="g-rivedi"><a href="#/giunzioni/come/${it.slot}">Rivedi come si fa, passo per passo</a></p>` : ''}
        ${r === 'giunzioni' ? scelta('Com’è venuta', 'voto', VOTO) : ''}
        <div class="s-prog"><span class="riga" aria-hidden="true"><i id="s-riga"></i></span><span class="conta" id="s-prog"></span><span class="salvato" id="s-salvato" role="status"></span></div>
        ${gruppiDi(r, it).map(([tit, dd]) => `${tit ? `<h2 class="d-gruppo">${esc(tit)}</h2>` : ''}<div class="domande">${dd.map(([k, l, ph]) => `<label class="domanda"><span class="d-l">${esc(l)}</span><textarea class="d-c" data-k="${k}" rows="1" placeholder="${esc(ph || 'scrivi qui')}">${esc(it.risposte[k] || '')}</textarea></label>`).join('')}</div>`).join('')}
        ${r === 'giunzioni' ? '<div class="s-scegli" id="s-attrezzi"></div><div class="s-scegli" id="s-legni"></div>' : ''}
        <div id="s-usato"></div>
        <p class="s-fondo"><button class="btn sec pic" type="button" id="s-togli">${it.slot ? (r === 'giunzioni' ? 'Non l’ho ancora fatta' : 'Non ce l’ho più') : 'Togli dal quaderno'}</button></p>
      </div>
    </div>`,
    init: async () => {
      await pronto;
      const segna = autosalva(it);
      const prog = () => { const [n, tot] = completezza(r, it); $('#s-prog').textContent = n === tot ? 'Scheda completa' : `${n} di ${tot} risposte`; $('#s-riga').style.width = (n / tot * 100) + '%'; };
      $$('.d-c').forEach(t => { cresci(t); t.addEventListener('input', () => { it.risposte[t.dataset.k] = t.value.trim() ? t.value : ''; cresci(t); prog(); segna(); }); });
      const nome = $('#s-nome');
      nome.addEventListener('input', () => { const v = nome.value.trim(); if (v) { it.nome = v; document.title = `${v} · ${R.nome} · Falegnamelia`; segna(); } });
      nome.addEventListener('blur', () => { if (!nome.value.trim()) nome.value = it.nome; });
      nome.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('.d-c')?.focus(); } });
      $$('[data-campo]').forEach(b => b.addEventListener('click', () => {
        const c = b.dataset.campo, v = b.dataset.v;
        it[c] = c === 'voto' && it[c] === v ? '' : v;
        $$(`[data-campo="${c}"]`).forEach(x => x.setAttribute('aria-pressed', String(it[c] === x.dataset.v)));
        prog(); segna();
      }));
      if (r === 'giunzioni') {
        const sceglitore = (box, titolo, rr, campo, vuoto) => {
          const tutti = mie(rr);
          box.innerHTML = `<h2 class="d-l">${titolo}</h2>${tutti.length ? `<div class="s-chips">${tutti.map(a => `<button type="button" class="chip" data-sc="${a.id}" aria-pressed="${it[campo].includes(a.id)}">${esc(a.nome)}</button>`).join('')}</div>` : `<p class="tenue">${vuoto}</p>`}`;
          $$('[data-sc]', box).forEach(b => b.addEventListener('click', () => {
            const i = it[campo].indexOf(b.dataset.sc);
            if (i < 0) it[campo].push(b.dataset.sc); else it[campo].splice(i, 1);
            b.setAttribute('aria-pressed', String(i < 0)); prog(); segna();
          }));
        };
        sceglitore($('#s-attrezzi'), 'Con che attrezzi', 'banco', 'attrezzi', 'Qui compaiono gli attrezzi del tuo banco.');
        sceglitore($('#s-legni'), 'In che materiale', 'materiali', 'legni', 'Qui compaiono i tuoi materiali: <a href="#/materiali">segnane qualcuno</a> e torna.');
      } else {
        const giu = mie('giunzioni').filter(g => (r === 'banco' ? g.attrezzi : g.legni).includes(it.id));
        const es = ESE.filter(e => it.slot && (e.attrezzi.some(a => (a[r] || []).includes(it.slot)) || e.materiali.some(m => (m.link || []).includes(it.slot))));
        if (giu.length || es.length) $('#s-usato').innerHTML = `<section class="s-usato"><h2 class="d-l">Dove lo ritrovi</h2><div class="s-chips">${giu.map(g => `<a class="chip" href="#/giunzioni/${g.id}">${esc(g.nome)}</a>`).join('')}${es.map(e => `<a class="chip" href="#/esercizi/${e.id}">Esercizio ${numeroDi(e.id)} · ${esc(e.titolo)}</a>`).join('')}</div></section>`;
      }
      prog();
      galleria(it, () => it.nome, it.slot ? schizzo(r, it.slot) : '<span class="piu" aria-hidden="true">+</span>');
      if (fuocoSu) { const k = fuocoSu; fuocoSu = null; setTimeout(() => { const t = $(`.d-c[data-k="${k}"]`); if (t) { t.focus({ preventScroll: true }); t.scrollIntoView({ block: 'center', behavior: piano ? 'auto' : 'smooth' }); } }, 300); }
      $('#s-togli').addEventListener('click', async () => {
        const vuoto = it.slot ? 'Il posto torna vuoto, con il suo schizzo. ' : '';
        if (!(await chiedi(`Togliere «${it.nome}»?`, `${vuoto}Le foto e la scheda si cancellano. Non si torna indietro, a meno di ricaricare una copia.`, 'Togli', 'Tienilo'))) return;
        await togliFoto(it.foto);
        Q[r] = Q[r].filter(x => x !== it);
        if (r !== 'giunzioni') Q.giunzioni.forEach(g => { g.attrezzi = g.attrezzi.filter(x => x !== it.id); g.legni = g.legni.filter(x => x !== it.id); });
        await salva(); avvisa(`«${it.nome}» tolto.`);
        location.hash = R.rotta + (it.slot ? '#p-' + it.slot : '');
      });
    }
  };
};

/* ---------- esercizi ---------- */
const esStato = id => (Q.esercizi && Q.esercizi[id]) || { tentativi: [] };
const ICO_ES = (D.esercizi && D.esercizi.icone) || {};
const esIcona = (id, i) => { const d = DIS_ES[id]; if (!d || !d.length) return ''; return (i == null && ICO_ES[id] || d[i ?? d.length - 1]).replace('role="img"', 'aria-hidden="true" focusable="false"').replace(/ aria-label="[^"]*"/, ''); };
const numeroDi = id => ORDINE.findIndex(o => o[0] === id) + 1 || 1;
const elencoIt = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1];
V.esercizi = () => ({
  t: 'Esercizi · Falegnamelia', sez: 'esercizi',
  h: `<p class="kicker">Esercizi</p>
  <h1>Esercizi <span class="sottile">di bottega</span></h1>
  <p class="lead">Piccoli oggetti veri, dal più facile. Un disegno per ogni passo, una frase sola. Quando ne finisci uno, fotografalo.</p>
  <div class="es-griglia">${ORDINE.map((o, i) => {
    const v = ESE.find(e => e.id === o[0]);
    if (v) return `<a class="es-carta" href="#/esercizi/${v.id}"><span class="es-dis">${esIcona(v.id)}</span><span class="es-n">Esercizio ${i + 1}</span><h2>${titolo2(v.titolo)}</h2><p>${esc(v.impari)}</p><span class="dati">${pips(v.difficolta, 5, `difficoltà ${v.difficolta} su 5`)}<span>${v.passi.length} passi</span><span class="es-stato" data-id="${v.id}"></span></span></a>`;
    return `<div class="es-carta vuota"><span class="es-n">Esercizio ${i + 1} · in arrivo</span><h2>${titolo2(o[1])}</h2><p>${esc(o[2])}</p></div>`;
  }).join('')}</div>
  <section class="sezione" id="i-tuoi" aria-labelledby="h-tuoi"><h2 id="h-tuoi">I tuoi <span class="sottile">esercizi</span></h2>
    <p>Quello che inventi tu, o che vedi in giro e vuoi provare: le foto, i passi, cosa rifaresti.</p>
    <div class="es-griglia" id="tuoi"></div></section>`,
  init: async () => {
    await pronto;
    $$('.es-stato').forEach(el => { const t = esStato(el.dataset.id).tentativi; if (t.length) el.innerHTML = t.some(x => x.riuscito) ? '<span class="fatto">riuscito</span>' : `${t.length} ${t.length === 1 ? 'tentativo' : 'tentativi'}`; });
    const imgs = await Promise.all(Q.propri.map(p => p.foto[0] ? urlFoto(p.foto[0]) : null));
    $('#tuoi').innerHTML = Q.propri.map((p, i) => `<a class="es-carta tuo" href="#/esercizi/tuo/${p.id}"><span class="es-dis">${imgs[i] ? `<img src="${imgs[i]}" alt="" loading="lazy">` : '<span class="piu" aria-hidden="true">+</span>'}</span><span class="es-n">Tuo</span><h2>${esc(p.nome)}</h2><span class="dati"><span>${p.passi.filter(x => x.testo.trim()).length} passi</span>${p.riuscito ? '<span class="fatto">riuscito</span>' : ''}</span></a>`).join('')
      + '<button class="es-carta nuovo-es" type="button" id="es-piu"><span class="piu" aria-hidden="true">+</span><b>Un esercizio tuo</b><span class="tenue">gli dai un nome e lo scrivi come vuoi</span></button>';
    $('#es-piu').addEventListener('click', async () => {
      const p = { id: nuovoId('e'), nome: 'Nuovo esercizio', foto: [], passi: [{ testo: '' }], risposte: {}, riuscito: false, creato: new Date().toISOString() };
      Q.propri.push(p); await salva();
      location.hash = `#/esercizi/tuo/${p.id}`;
      setTimeout(() => { const n = $('#s-nome'); if (n) { n.focus(); n.select(); } }, 60);
    });
  }
});

/* un esercizio di Elia: nome, foto, cosa serve, i passi, cosa rifaresti */
V.proprio = id => {
  const p = Q.propri.find(x => x.id === id); if (!p) return V.nonTrovato();
  return {
    t: `${p.nome} · Esercizi · Falegnamelia`, sez: 'esercizi',
    h: `<p class="briciole"><a href="#/esercizi">Esercizi</a> › <a href="#/esercizi#i-tuoi">I tuoi</a></p>
    <div class="s-griglia">
      <div class="galleria" id="galleria"></div>
      <div class="s-corpo">
        <label class="vh" for="s-nome">Nome dell’esercizio</label>
        <input class="s-titolo" id="s-nome" value="${esc(p.nome)}" autocomplete="off">
        <div class="s-scelta" role="group" aria-label="Com’è andata"><span class="lab">Com’è andata</span><button type="button" class="chip" data-r="0" aria-pressed="${!p.riuscito}">in corso</button><button type="button" class="chip" data-r="1" aria-pressed="${!!p.riuscito}">riuscito</button><span class="salvato" id="s-salvato" role="status"></span></div>
        <div class="domande">
          <label class="domanda"><span class="d-l">Cosa impari</span><textarea class="d-c" data-k="impari" rows="1" placeholder="la cosa nuova che ti insegna">${esc(p.risposte.impari || '')}</textarea></label>
          <label class="domanda"><span class="d-l">Cosa ti serve</span><textarea class="d-c" data-k="serve" rows="1" placeholder="attrezzi, legno, misure">${esc(p.risposte.serve || '')}</textarea></label>
        </div>
        <h2 class="d-l passi-t">Passo per passo</h2>
        <ol class="passi-tuoi" id="passi"></ol>
        <p><button class="btn sec pic" type="button" id="passo-piu">+ Un passo</button></p>
        <div class="domande"><label class="domanda"><span class="d-l">Cosa rifaresti</span><textarea class="d-c" data-k="rifaresti" rows="1" placeholder="cosa è andato storto e come lo eviteresti">${esc(p.risposte.rifaresti || '')}</textarea></label></div>
        <p class="s-fondo"><button class="btn sec pic" type="button" id="s-togli">Togli l’esercizio</button></p>
      </div>
    </div>`,
    init: async () => {
      await pronto;
      const segna = autosalva(p);
      $$('.d-c').forEach(t => { cresci(t); t.addEventListener('input', () => { p.risposte[t.dataset.k] = t.value; cresci(t); segna(); }); });
      const nome = $('#s-nome');
      nome.addEventListener('input', () => { const v = nome.value.trim(); if (v) { p.nome = v; document.title = `${v} · Esercizi · Falegnamelia`; segna(); } });
      nome.addEventListener('blur', () => { if (!nome.value.trim()) nome.value = p.nome; });
      $$('[data-r]').forEach(b => b.addEventListener('click', () => { p.riuscito = b.dataset.r === '1'; $$('[data-r]').forEach(x => x.setAttribute('aria-pressed', String((x.dataset.r === '1') === p.riuscito))); segna(); }));
      const passi = () => {
        $('#passi').innerHTML = p.passi.map((x, i) => `<li><span class="num" aria-hidden="true">${i + 1}</span><label class="vh" for="pt-${i}">Passo ${i + 1}</label><textarea class="d-c" id="pt-${i}" data-p="${i}" rows="1" placeholder="${i ? 'e poi…' : 'cosa fai per primo'}">${esc(x.testo)}</textarea><button type="button" class="g-x" data-px="${i}" aria-label="Togli il passo ${i + 1}">×</button></li>`).join('');
        $$('[data-p]').forEach(t => { cresci(t); t.addEventListener('input', () => { p.passi[+t.dataset.p].testo = t.value; cresci(t); segna(); }); });
        $$('[data-px]').forEach(b => b.addEventListener('click', () => { p.passi.splice(+b.dataset.px, 1); if (!p.passi.length) p.passi.push({ testo: '' }); passi(); segna(); }));
      };
      passi();
      $('#passo-piu').addEventListener('click', () => { p.passi.push({ testo: '' }); passi(); $(`#pt-${p.passi.length - 1}`).focus(); segna(); });
      galleria(p, () => p.nome, '<span class="piu" aria-hidden="true">+</span>');
      $('#s-togli').addEventListener('click', async () => {
        if (!(await chiedi(`Togliere «${p.nome}»?`, 'L’esercizio e le sue foto si cancellano. Non si torna indietro, a meno di ricaricare una copia.', 'Togli', 'Tienilo'))) return;
        await togliFoto(p.foto); Q.propri = Q.propri.filter(x => x !== p); await salva(); avvisa(`«${p.nome}» tolto.`); location.hash = '#/esercizi#i-tuoi';
      });
    }
  };
};

/* cosa ti serve: i pezzi di legno disegnati in scala tra loro, con le misure in parole; poi attrezzi e materiali con il loro schizzo e se ce l'hai */
const MISURA = x => { const n = String(x).split('–').map(Number); return n[0] >= 100 ? `${n.map(y => String(y / 10).replace('.', ',')).join('–')} cm` : `${n.join('–')} mm`; };
const numMax = x => Math.max(...String(x).split('–').map(Number));
const dimPezzo = m => m.d != null ? [m.d, m.d, m.lu] : m.mm.map(numMax);   // spessore, larghezza, lunghezza
const C30 = Math.cos(Math.PI / 6);
const scalaPezzi = pp => Math.min(...pp.map(m => { const [t, w, l] = dimPezzo(m); return Math.min(250 / ((l + w) * C30), 250 / ((l + w) / 2 + t)); }));
const pezzoSvg = (m, s) => {
  const [T, W, L] = dimPezzo(m), P = (x, y, z) => [(x - y) * C30 * s, (x + y) * s / 2 - z * s];
  const f = pts => pts.map(q => q.map(n => n.toFixed(1)).join(',')).join(' ');
  let parti, tutti;
  if (m.d != null) {   // tondino: un cilindro lungo l'asse della lunghezza
    const r = T / 2, cerchio = x => Array.from({ length: 36 }, (_, i) => { const a = i / 36 * Math.PI * 2; return P(x, r + r * Math.cos(a), r + r * Math.sin(a)); });
    const A = cerchio(0), B = cerchio(L), n = [-.5, C30], pr = q => q[0] * n[0] + q[1] * n[1];
    const iMax = A.reduce((b, q, i) => pr(q) > pr(A[b]) ? i : b, 0), iMin = A.reduce((b, q, i) => pr(q) < pr(A[b]) ? i : b, 0);
    parti = [['f2', A], ['f2', [A[iMax], B[iMax], B[iMin], A[iMin]]], ['f3', B]]; tutti = [...A, ...B];
  } else {
    const top = [P(0, 0, T), P(L, 0, T), P(L, W, T), P(0, W, T)], fianco = [P(0, W, T), P(L, W, T), P(L, W, 0), P(0, W, 0)], testa = [P(L, 0, T), P(L, W, T), P(L, W, 0), P(L, 0, 0)];
    parti = [['f1', top], ['f2', fianco], ['f3', testa]]; tutti = [...top, ...fianco, ...testa];
  }
  const xs = tutti.map(q => q[0]), ys = tutti.map(q => q[1]), x0 = Math.min(...xs) - 2, y0 = Math.min(...ys) - 2, w = Math.max(...xs) - x0 + 2, h = Math.max(...ys) - y0 + 2;
  return `<svg class="pz-svg" viewBox="${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" style="width:${(w / 2.5).toFixed(1)}%" aria-hidden="true" focusable="false">${parti.map(([c, q]) => `<polygon class="${c}" points="${f(q)}"/>`).join('')}</svg>`;
};
const serve = v => {
  const legno = v.materiali.filter(m => m.pezzo), s = scalaPezzi(legno);
  const cose = [...v.attrezzi.map(a => ({ nome: a.nome, nota: a.nota, posti: [...(a.banco || []).map(k => ['banco', k]), ...(a.materiali || []).map(k => ['materiali', k])] })),
    ...v.materiali.filter(m => m.altro).map(m => ({ nome: m.nome, nota: m.nota, posti: (m.link || []).map(k => ['materiali', k]) }))];
  const conPosto = cose.filter(c => c.posti.length), senza = cose.filter(c => !c.posti.length);
  return `<div class="serve">${legno.length ? `
    <div class="serve-legno"><h3>Il legno <span class="conta">${(n => n === 1 ? 'un pezzo' : `${n} pezzi`)(legno.reduce((t, m) => t + (m.volte || 1), 0))}</span></h3>
      <ol class="pezzi">${legno.map(m => `<li class="pezzo">
        <span class="pz-dis">${pezzoSvg(m, s)}</span>
        <span class="pz-t"><b class="pz-n">${esc(m.pezzo)}${m.volte ? ` × ${m.volte}` : ''}</b>
          <span class="pz-mis">${m.d != null ? `<span>Ø <b>${MISURA(m.d)}</b></span><span>lungo <b>${MISURA(m.lu)}</b></span>` : `<span>lungo <b>${MISURA(m.mm[2])}</b></span><span>largo <b>${MISURA(m.mm[1])}</b></span><span>spesso <b>${MISURA(m.mm[0])}</b></span>`}</span>
          ${m.diventa ? `<span class="pz-div">Diventa <b>${esc(m.diventa)}</b></span>` : ''}
          ${m.nota ? `<span class="pz-nota">${rich(m.nota)}</span>` : ''}
          ${(m.link || []).filter(k => voceCat('materiali', k)).length ? `<span class="pz-legni" data-legni="${esc(m.link.join('|'))}"></span>` : ''}</span>
      </li>`).join('')}</ol>
      ${legno.some(m => m.stesso) ? '<p class="tenue pz-piede">La base e il piano vengono dallo stesso pannello.</p>' : ''}
    </div>` : ''}
    <div class="serve-cose"><h3>Attrezzi e materiali <span class="conta" id="serve-conta"></span></h3>
      <ul class="cose">${conPosto.map((c, i) => { const [r, k] = c.posti[0]; return `<li class="cosa no" data-i="${i}"><a class="cosa-a" href="${RACC[r].rotta}#p-${k}">
        <span class="cosa-img">${schizzo(r, k)}</span><span class="cosa-n">${esc(c.nome)}</span>${c.nota ? `<span class="cosa-nota">${rich(c.nota)}</span>` : ''}<span class="cosa-stato">da prendere</span></a></li>`; }).join('')}</ul>
      ${senza.length ? `<h3 class="serve-poi">E poi</h3><ul class="poi">${senza.map(c => `<li><b>${esc(c.nome)}</b>${c.nota ? ` <span class="tenue">· ${rich(c.nota)}</span>` : ''}</li>`).join('')}</ul>` : ''}
    </div>
  </div>`;
};
const serveInit = async v => {
  const cose = [...v.attrezzi.map(a => [...(a.banco || []).map(k => ['banco', k]), ...(a.materiali || []).map(k => ['materiali', k])]), ...v.materiali.filter(m => m.altro).map(m => (m.link || []).map(k => ['materiali', k]))].filter(p => p.length);
  let ho = 0;
  await Promise.all($$('.cosa').map(async li => {
    const posti = cose[+li.dataset.i], trovato = posti.map(([r, k]) => [r, diSlot(r, k)]).find(x => x[1]);
    if (!trovato) return;
    ho++;
    const [r, it] = trovato, a = $('.cosa-a', li);
    li.classList.replace('no', 'ce'); a.href = `#/${r}/${it.id}`;
    $('.cosa-stato', li).textContent = 'ce l’hai';
    const u = it.foto[0] && await urlFoto(it.foto[0]);
    if (u) { $('.cosa-img', li).innerHTML = `<img src="${u}" alt="" loading="lazy">`; li.classList.add('foto'); }
  }));
  const c = $('#serve-conta'); if (c) c.textContent = `ne hai ${ho} su ${cose.length}`;
  $$('[data-legni]').forEach(el => {
    el.innerHTML = 'Va bene ' + el.dataset.legni.split('|').map(k => { const it = diSlot('materiali', k), c = voceCat('materiali', k); return c ? `<a class="chip${it ? ' ce' : ''}" href="${it ? `#/materiali/${it.id}` : `#/materiali#p-${k}`}">${esc(c.nome)}${it ? ' · ce l’hai' : ''}</a>` : ''; }).join('');
  });
};

V.esercizio = id => {
  const v = ESE.find(x => x.id === id); if (!v) return V.nonTrovato();
  const dis = DIS_ES[id] || [];
  const refs = v.riferimenti || [];
  // per ogni fonte, dove è servita: i passi, la lista degli attrezzi, la sicurezza, gli errori
  const dove = refs.map(rf => {
    const passi = v.passi.map((p, i) => (p.fonte || []).includes(rf.id) ? i + 1 : 0).filter(Boolean);
    const altri = [v.attrezzi.some(a => (a.fonte || []).includes(rf.id)) && 'cosa ti serve', v.sicurezza.some(a => (a.fonte || []).includes(rf.id)) && 'prima di cominciare', v.errori.some(a => (a.fonte || []).includes(rf.id)) && 'se va storto'].filter(Boolean);
    return [passi.length ? `${passi.length === 1 ? 'passo' : 'passi'} ${elencoIt(passi.map(String))}` : '', ...altri].filter(Boolean).join(' · ');
  });
  return {
    t: v.titolo + ' · Esercizi · Falegnamelia', sez: 'esercizi',
    h: `<p class="briciole"><a href="#/esercizi">Esercizi</a> › ${esc(v.titolo)}</p>
    <header class="es-testa">
      <div>
        <p class="kicker">Esercizio ${numeroDi(id)} · ${esc(v.sottotitolo)}</p>
        <h1>${titolo2(v.titolo)}</h1>
        <p class="lead"><b>Impari</b> ${rich(v.impari.charAt(0).toLowerCase() + v.impari.slice(1))}</p>
        <p class="es-meta">${pips(v.difficolta, 5, `difficoltà ${v.difficolta} su 5`)}<span>difficoltà ${v.difficolta} su 5</span><span>${v.passi.length} passi</span></p>
      </div>
      <div class="tavola es-finito">${esIcona(id)}</div>
    </header>
    <section class="parte" aria-labelledby="h-serve"><h2 id="h-serve">Cosa <span class="sottile">ti serve</span></h2>${serve(v)}</section>
    <aside class="es-sicurezza" aria-labelledby="h-sic"><h2 id="h-sic">Prima di cominciare</h2><ul>${v.sicurezza.map(x => `<li>${rich(x.testo)}</li>`).join('')}</ul></aside>
    <section class="parte" aria-labelledby="h-passi"><h2 id="h-passi">Passo <span class="sottile">per passo</span></h2>
      <ol class="es-passi">${v.passi.map((p, i) => `<li class="es-passo"><div class="tavola">${dis[i] || ''}</div><p><span class="num" aria-hidden="true">${i + 1}</span><span>${rich(p.testo)}</span></p></li>`).join('')}</ol>
    </section>
    <section class="parte es-due">
      <div><h2>È riuscito <span class="sottile">se…</span></h2><ul class="es-riuscito">${v.riuscito.map(x => `<li>${rich(x)}</li>`).join('')}</ul></div>
      <div><h2>Se va <span class="sottile">storto</span></h2><div class="es-errori">${v.errori.map(e => `<div class="box"><h3>${esc(e.se)}</h3><p>${rich(e.rimedio)}</p></div>`).join('')}</div></div>
    </section>
    <section class="parte" aria-labelledby="h-tent"><h2 id="h-tent">I tuoi <span class="sottile">tentativi</span></h2>
      <p>Quando hai finito, fotografa il pezzo e scrivi due righe: cosa è venuto bene, cosa rifaresti.</p>
      <div id="tentativi"><p class="tenue">Carico…</p></div>
      <form class="modulo" id="modulo-tent" novalidate>
        <label>Com’è andata<textarea class="campo" name="nota" placeholder="per esempio: il terzo foro è venuto storto, la prossima volta squadra più vicina"></textarea></label>
        <div class="zona-foto" id="t-zona"><input class="vh" id="t-foto-in" name="foto" type="file" accept="image/*" multiple><label class="btn sec pic" for="t-foto-in">Aggiungi le foto</label><span class="tenue" id="t-foto">o trascinale qui.</span></div>
        <label class="es-check"><input type="checkbox" name="riuscito"> È riuscito</label>
        <div><button class="btn" type="submit">Salva il tentativo</button></div>
      </form>
    </section>
    ${fonti(refs, dove)}`,
    init: async () => {
      await pronto;
      await serveInit(v);
      let nuove = [];
      const form = $('#modulo-tent');
      const disegna = async () => {
        const el = $('#tentativi'); if (!el) return;
        const tt = esStato(id).tentativi;
        if (!tt.length) { el.innerHTML = '<p class="tenue">Ancora nessun tentativo.</p>'; return; }
        const righe = await Promise.all(tt.slice().reverse().map(async t => {
          const u = (await Promise.all((t.foto || []).map(urlFoto))).filter(Boolean);
          return `<article class="tentativo">${u.length ? `<div class="t-foto">${u.map(x => `<img src="${x}" alt="Tentativo del ${dataIt(t.data)}">`).join('')}</div>` : ''}<div class="t-testo"><p class="kicker">${dataIt(t.data)}</p>${t.riuscito ? '<span class="fatto">riuscito</span>' : ''}${t.nota ? `<p>${esc(t.nota)}</p>` : ''}<button class="btn pic sec" type="button" data-tdel="${t.id}">Togli</button></div></article>`;
        }));
        el.innerHTML = righe.join('');
        $$('[data-tdel]').forEach(b => b.addEventListener('click', async () => {
          const st = esStato(id), t = st.tentativi.find(x => x.id === b.dataset.tdel); if (!t) return;
          if (!(await chiedi('Togliere questo tentativo?', 'Lo togli insieme alle sue foto. Non si torna indietro, a meno di ricaricare una copia.', 'Togli', 'Tienilo'))) return;
          await togliFoto(t.foto || []);
          st.tentativi = st.tentativi.filter(x => x !== t); await salva(); disegna(); avvisa('Tentativo tolto.');
        }));
      };
      const pronte = () => { $('#t-foto').textContent = nuove.length ? `${nuove.length} ${nuove.length === 1 ? 'foto pronta' : 'foto pronte'}` : 'o trascinale qui.'; };
      const aggiungi = async ff => { nuove.push(...await prendiFoto(ff)); pronte(); };
      form.foto.addEventListener('change', () => { const ff = [...form.foto.files]; form.foto.value = ''; aggiungi(ff); });
      trascina($('#t-zona'), aggiungi);
      form.addEventListener('submit', async e => {
        e.preventDefault();
        const nota = form.nota.value.trim();
        if (!nota && !nuove.length) { form.nota.focus(); avvisa('Aggiungi una foto o due righe.'); return; }
        const ids = await salvaFoto(nuove);
        const st = Q.esercizi[id] = Q.esercizi[id] || { tentativi: [] };
        st.tentativi.push({ id: nuovoId('t'), data: new Date().toISOString(), nota, riuscito: form.riuscito.checked, foto: ids });
        nuove = []; form.reset(); pronte();
        await salva(); avvisa('Tentativo salvato.'); disegna();
      });
      disegna();
    }
  };
};

/* ---------- giunzioni: come si fa ---------- */
const tutIcona = k => (ICO_G[k] || '').replace('role="img"', 'aria-hidden="true" focusable="false"').replace(/ aria-label="[^"]*"/, '');
const fonti = (refs, dove) => refs.length ? `<details class="es-fonti"><summary>Da dove vengono queste istruzioni</summary><ol class="rif">${refs.map((r, i) => `<li>${r.autore ? esc(r.autore) + ', ' : ''}${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.titolo)}</a>` : esc(r.titolo)}${r.editore ? ` <span class="e">· ${esc(r.editore)}</span>` : ''}${r.consultato ? ` <span class="e">· letto il ${esc(r.consultato.split('-').reverse().join('/'))}</span>` : ''}${dove[i] ? `<span class="src">Per: ${esc(dove[i])}</span>` : ''}</li>`).join('')}</ol><p class="src">I link si aprono solo con internet.</p></details>` : '';
V.giunzione = k => {
  const v = TUT[k], c = voceCat('giunzioni', k); if (!v || !c) return V.nonTrovato();
  const sc = scaffali('giunzioni').find(s => s.id === c.scaffale), dis = DIS_G[k] || [], refs = v.riferimenti || [];
  const usa = (xx, id) => (xx || []).some(x => (x.fonte || []).includes(id));
  const dove = refs.map(rf => {
    const passi = v.passi.map((p, i) => (p.fonte || []).includes(rf.id) ? i + 1 : 0).filter(Boolean);
    const altri = [usa(v.attrezzi, rf.id) && 'cosa ti serve', usa(v.misure, rf.id) && 'le misure', v.anche && (v.anche.fonte || []).includes(rf.id) && 'un’altra strada', usa(v.riuscito, rf.id) && 'è riuscita se', usa(v.errori, rf.id) && 'se va storto'].filter(Boolean);
    return [passi.length ? `${passi.length === 1 ? 'passo' : 'passi'} ${elencoIt(passi.map(String))}` : '', ...altri].filter(Boolean).join(' · ');
  });
  const fatta = diSlot('giunzioni', k);
  const riu = v.riuscito || [], err = v.errori || [];
  return {
    t: `${c.nome} · Giunzioni · Falegnamelia`, sez: 'giunzioni',
    h: `<p class="briciole"><a href="#/giunzioni">Giunzioni</a>${sc ? ` › <a href="#/giunzioni#s-${sc.id}">${esc(sc.nome)}</a>` : ''} › ${esc(c.nome)}</p>
    <header class="es-testa">
      <div>
        <p class="kicker">Giunzioni${sc ? ` · ${esc(sc.nome)}` : ''}${v.fabbrica ? ' · si fa in fabbrica' : ''}</p>
        <h1>${titolo2(c.nome)}</h1>
        <p class="lead">${rich(v.breve)}</p>
        <p class="es-meta"><span>${v.passi.length} passi</span>${fatta ? '<span class="fatto">l’hai fatta</span>' : ''}</p>
      </div>
      <div class="tavola es-finito">${tutIcona(k)}</div>
    </header>
    ${v.attrezzi && v.attrezzi.length ? `<section class="parte" aria-labelledby="h-serve"><h2 id="h-serve">Cosa <span class="sottile">ti serve</span></h2>${serve({ attrezzi: v.attrezzi, materiali: [] })}</section>` : ''}
    <section class="parte" aria-labelledby="h-passi"><h2 id="h-passi">${v.fabbrica ? 'Come <span class="sottile">nasce</span>' : 'Passo <span class="sottile">per passo</span>'}</h2>
      <ol class="es-passi">${v.passi.map((p, i) => `<li class="es-passo"><div class="tavola">${dis[i] || ''}</div><p><span class="num" aria-hidden="true">${i + 1}</span><span>${rich(p.testo)}</span></p></li>`).join('')}</ol>
    </section>
    ${(v.misure || []).length || v.anche ? `<section class="parte g-box${v.misure && v.misure.length && v.anche ? ' g-due' : ''}">
      ${(v.misure || []).length ? `<aside class="g-misure" aria-labelledby="h-mis"><h2 id="h-mis">Le misure <span class="sottile">giuste</span></h2><ul>${v.misure.map(x => `<li>${rich(x.testo)}</li>`).join('')}</ul></aside>` : ''}
      ${v.anche ? `<aside class="g-anche" aria-labelledby="h-anche"><h2 id="h-anche">Un’altra <span class="sottile">strada</span></h2><p>${rich(v.anche.testo)}</p></aside>` : ''}
    </section>` : ''}
    ${riu.length || err.length ? `<section class="parte${riu.length && err.length ? ' es-due' : ''}">
      ${riu.length ? `<div><h2>È riuscita <span class="sottile">se…</span></h2><ul class="es-riuscito">${riu.map(x => `<li>${rich(x.testo)}</li>`).join('')}</ul></div>` : ''}
      ${err.length ? `<div><h2>Se va <span class="sottile">storto</span></h2><div class="es-errori">${err.map(e => `<div class="box"><h3>${esc(e.se)}</h3><p>${rich(e.rimedio)}</p></div>`).join('')}</div></div>` : ''}
    </section>` : ''}
    <section class="parte g-cta" aria-labelledby="h-cta">${fatta
      ? `<h2 id="h-cta">L’hai <span class="sottile">fatta</span></h2><p>Foto, attrezzi, legno e cosa rifaresti stanno nella tua scheda.</p><p><a class="btn" href="#/giunzioni/${fatta.id}">Apri la tua scheda</a></p>`
      : `<h2 id="h-cta">Quando <span class="sottile">l’hai ${v.fabbrica ? 'usata' : 'fatta'}</span></h2><p>Segnala: si apre la sua scheda, per la foto e due righe su ${v.fabbrica ? 'dove l’hai usata' : 'com’è venuta'}.</p><p><button class="btn" type="button" id="g-fatta">${v.fabbrica ? 'L’ho usata' : esc(RACC.giunzioni.si)}</button></p>`}</section>
    ${fonti(refs, dove)}`,
    init: async () => {
      await pronto;
      if (v.attrezzi && v.attrezzi.length) await serveInit({ attrezzi: v.attrezzi, materiali: [] });
      const b = $('#g-fatta');
      if (b) b.addEventListener('click', async () => {
        const it = await apriNuovo('giunzioni', c.scaffale, k); if (!it) return;
        avvisa(`«${it.nome}»: fatta. Com’è venuta?`);
        location.hash = `#/giunzioni/${it.id}`;
      });
    }
  };
};

/* ---------- cerca ---------- */
const indice = () => [
  ...Object.keys(RACC).flatMap(r => [
    ...mie(r).map(it => ({ t: it.nome, h: `#/${r}/${it.id}`, sez: `${RACC[r].nome} · ${r === 'giunzioni' ? 'fatta' : 'ce l’hai'}`, forte: [it.nome], testo: Object.values(it.risposte || {}) })),
    ...scaffali(r).flatMap(s => s.voci.filter(([k]) => !diSlot(r, k) && !(r === 'giunzioni' && TUT[k])).map(([k, n]) => ({ t: n, h: `${RACC[r].rotta}#p-${k}`, sez: `${RACC[r].nome} · ${RACC[r].fil[1].toLowerCase()}`, forte: [n], testo: [s.nome] })))
  ]),
  ...Object.entries(TUT).filter(([k]) => voceCat('giunzioni', k)).map(([k, v]) => ({ t: voceCat('giunzioni', k).nome, h: `#/giunzioni/come/${k}`, sez: diSlot('giunzioni', k) ? 'Giunzione · fatta · come si fa' : 'Giunzione · come si fa', forte: [voceCat('giunzioni', k).nome], testo: [v.breve, ...v.passi.map(p => p.testo), ...(v.attrezzi || []).map(a => a.nome)] })),
  ...ESE.map(v => ({ t: v.titolo, h: `#/esercizi/${v.id}`, sez: 'Esercizio', forte: [v.titolo, v.sottotitolo], testo: [v.impari, ...v.passi.map(p => p.testo), ...v.attrezzi.map(a => a.nome)] })),
  ...(Q.propri || []).map(p => ({ t: p.nome, h: `#/esercizi/tuo/${p.id}`, sez: 'Esercizio tuo', forte: [p.nome], testo: [...Object.values(p.risposte), ...p.passi.map(x => x.testo)] }))
];
V.cerca = (_, q) => {
  const s = (q.get('q') || '').trim();
  const termini = norm(s).split(/\s+/).filter(x => x.length > 1);
  const ris = termini.length ? indice().map(x => {
    let p = 0; const F = norm(x.forte.join(' ')), T = norm(x.testo.join(' '));
    for (const k of termini) { if (F.includes(k)) p += norm(x.t).startsWith(k) ? 12 : 8; else if (T.includes(k)) p += 2; else return null; }
    return [p, x];
  }).filter(Boolean).sort((a, b) => b[0] - a[0]).map(r => r[1]) : [];
  const evid = t => { let h = esc(t); termini.forEach(k => { h = h.replace(new RegExp('(' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); }); return h; };
  return {
    t: 'Cerca · Falegnamelia', sez: 'cerca',
    h: `<p class="kicker">Cerca</p><h1>${s ? `Cerca <span class="sottile">“${esc(s)}”</span>` : 'Cerca <span class="sottile">nel quaderno</span>'}</h1>
    <p class="conta" style="margin-top:12px">${s ? `${ris.length} ${ris.length === 1 ? 'risultato' : 'risultati'}` : 'Scrivi nella casella in alto: attrezzi, materiali, giunzioni, esercizi, e quello che hai scritto nelle schede.'}</p>
    <ul class="risultati">${ris.map(x => `<li><a href="${x.h}"><b>${evid(x.t)}</b><span class="e">${esc(x.sez)}</span></a></li>`).join('')}</ul>`
  };
};

V.nonTrovato = () => ({ t: 'Pagina non trovata · Falegnamelia', sez: '', h: `<h1>Questa pagina <span class="sottile">non c’è</span></h1><p style="margin-top:12px">Forse la scheda è stata tolta. <a href="#/">Torna al banco</a>.</p>` });

/* ---------- navigazione ---------- */
const ROTTE = [
  [/^(banco)?$/, (m, q) => V.raccolta('banco', q)], [/^(materiali|giunzioni)$/, (m, q) => V.raccolta(m[1], q)],
  [/^giunzioni\/come\/([\w-]+)$/, m => V.giunzione(m[1])],
  [/^(banco|materiali|giunzioni)\/([\w-]+)$/, m => V.scheda(m[1], m[2])],
  [/^esercizi$/, () => V.esercizi()], [/^esercizi\/tuo\/([\w-]+)$/, m => V.proprio(m[1])], [/^esercizi\/([\w-]+)$/, m => V.esercizio(m[1])], [/^cerca$/, (m, q) => V.cerca(m, q)]
];
let ultimaRotta = '';
function mostra() {
  const fuoco = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.fuoco : null;
  const h = location.hash.replace(/^#\/?/, '').split('#')[0];
  const [path, qs] = h.split('?');
  const q = new URLSearchParams(qs || '');
  let v = null;
  for (const [re, fn] of ROTTE) { const m = path.match(re); if (m) { v = fn(m, q); break; } }
  v = v || V.nonTrovato();
  const main = $('#vista');
  main.innerHTML = v.h;
  document.title = v.t;
  $$('.menu a').forEach(a => { if (a.dataset.sez === v.sez) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  if (v.sez !== 'cerca') $('#cerca').value = '';
  if (v.init) v.init();
  const cambio = path !== ultimaRotta; ultimaRotta = path;
  if (cambio) {
    main.classList.remove('entra'); void main.offsetWidth; main.classList.add('entra');
    $('.menu a[aria-current]')?.scrollIntoView({ inline: 'nearest', block: 'nearest' }); ombraMenu();
    const anc = location.hash.split('#')[2];
    if (!anc) { window.scrollTo(0, 0); if (v.sez !== 'cerca') main.focus({ preventScroll: true }); }
    else setTimeout(() => document.getElementById(anc)?.scrollIntoView({ block: 'start' }), 80);
  } else if (fuoco) $(`[data-fuoco="${fuoco}"]`)?.focus({ preventScroll: true });
}

const menu = $('.menu');
const ombraMenu = () => { menu.classList.toggle('taglia-fine', menu.scrollLeft + menu.clientWidth < menu.scrollWidth - 4); menu.classList.toggle('taglia-inizio', menu.scrollLeft > 4); };
menu.addEventListener('scroll', ombraMenu, { passive: true }); window.addEventListener('load', ombraMenu);
let tRes; window.addEventListener('resize', () => { clearTimeout(tRes); tRes = setTimeout(ombraMenu, 120); });
window.addEventListener('hashchange', () => { Online.daRidisegnare = false; mostra(); });

/* cerca dalla testata */
let tCerca;
$('#cerca').addEventListener('input', e => { clearTimeout(tCerca); tCerca = setTimeout(() => { const s = e.target.value.trim(); const dest = '#/cerca' + (s ? '?q=' + encodeURIComponent(s) : ''); if (location.hash.startsWith('#/cerca')) history.replaceState(null, '', dest); else history.pushState(null, '', dest); mostra(); }, 180); });
$('#cerca').addEventListener('keydown', e => { if (e.key === 'Escape') { e.target.value = ''; e.target.blur(); if (location.hash.startsWith('#/cerca')) history.back(); } });
$('#cerca-form').addEventListener('submit', e => { e.preventDefault(); const a = $('.risultati a'); if (a) location.hash = a.getAttribute('href'); });
document.addEventListener('keydown', e => { if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName) && !document.querySelector('dialog[open]')) { e.preventDefault(); $('#cerca').focus(); } });

/* tema: un'icona, chiaro o scuro; finché non la tocchi segue il sistema */
const sistemaScuro = matchMedia('(prefers-color-scheme: dark)');
const scuro = () => document.documentElement.dataset.tema ? document.documentElement.dataset.tema === 'scuro' : sistemaScuro.matches;
const scriviTema = () => { const s = scuro(); document.documentElement.classList.toggle('e-scuro', s); const b = $('#tema'); b.setAttribute('aria-label', s ? 'Passa al tema chiaro' : 'Passa al tema scuro'); b.title = s ? 'Tema chiaro' : 'Tema scuro'; };
$('#tema').addEventListener('click', () => {
  const n = scuro() ? 'chiaro' : 'scuro';
  document.documentElement.dataset.tema = n;
  try { localStorage.setItem('falegnamelia-tema', n); } catch (e) { /* niente */ }
  scriviTema();
});
sistemaScuro.addEventListener('change', scriviTema);
scriviTema();

/* salvataggio: un'icona in alto, il foglietto con le copie */
const apriSalva = () => {
  const d = $('#salva-d');
  d.innerHTML = `<button class="chiudi" type="button" id="salva-x" aria-label="Chiudi">×</button>
    <h2 id="salva-t">Dove si salva <span class="sottile">il quaderno</span></h2>
    <p class="stato-salva" data-stato></p>
    <ul class="salva-voci">
      <li><b>Nel browser.</b> Sempre, da solo, anche senza internet. Con un altro browser o un altro computer il quaderno riparte vuoto.</li>
      ${Cartella.ok ? '<li><b>Nella cartella.</b> Colleghi una volta la cartella Falegnamelia: il quaderno va anche in <span class="num">dati/quaderno.json</span> e le foto in <span class="num">foto/</span>, così viaggiano con la cartella.</li>' : ''}
      ${Online.ok ? '<li><b>Online.</b> Il quaderno e le foto vanno in un archivio privato: così sono uguali sul telefono e sul computer, chiunque li aggiorni. Su ogni telefono e computer si incolla la chiave una volta sola.</li>' : ''}
      <li><b>Una copia.</b> Un file solo, con dentro tutto, foto comprese. Fanne una ogni tanto e tienila accanto alla cartella: si ricarica da qui, su qualsiasi browser.</li>
    </ul>
    ${!Online.ok ? '' : Online.chiave ? `<div class="online"><p><b>Archivio online collegato.</b> Si aggiorna da solo dopo ogni modifica.</p>
      <div class="az"><button class="btn sec" type="button" id="m-ora">Aggiorna adesso</button><button class="btn sec" type="button" id="m-scollega">Scollega questo dispositivo</button></div></div>`
    : `<form class="online" id="m-online"><label for="m-chiave"><b>Chiave dell’archivio online</b></label>
      <p class="tenue" id="m-aiuto">Comincia con «github_pat_». Si incolla una volta sola su ogni telefono e computer, e resta lì.</p>
      <div class="incolla"><input class="campo" id="m-chiave" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="m-aiuto m-esito" required>
      <button class="btn" type="submit">Collega</button></div><p class="esito" id="m-esito" role="status"></p></form>`}
    <div class="az">${Cartella.ok ? `<button class="btn" type="button" id="m-collega">${Cartella.stato === 'collegata' ? 'Cartella collegata: cambiala' : Cartella.stato === 'da-riaprire' ? 'Riapri la cartella' : 'Collega la cartella'}</button>` : ''}
      <button class="btn sec" type="button" id="m-scarica">Scarica una copia</button>
      <label class="btn sec" style="cursor:pointer">Carica una copia<input class="vh" type="file" id="m-carica" accept="application/json,.json"></label></div>`;
  aggiornaStato();
  $('#salva-x').addEventListener('click', () => d.close());
  $('#m-collega')?.addEventListener('click', () => { d.close(); Cartella.stato === 'da-riaprire' ? Cartella.riapri() : Cartella.scegli(); });
  $('#m-scarica').addEventListener('click', scaricaCopia);
  $('#m-online')?.addEventListener('submit', async e => {
    e.preventDefault(); const es = $('#m-esito'), b = e.target.querySelector('button'); b.disabled = true; es.textContent = 'Provo la chiave…';
    const no = await Online.collega($('#m-chiave').value);
    b.disabled = false;
    if (no) { es.textContent = `Non va: ${no}.`; return; }
    avvisa('Archivio online collegato.'); apriSalva();
  });
  $('#m-ora')?.addEventListener('click', async () => { await Online.sincronizza(); avvisa(Online.stato === 'fatto' ? 'Archivio online aggiornato.' : `Archivio online: ${Online.errore}.`); });
  $('#m-scollega')?.addEventListener('click', async () => { if (await chiedi('Scollegare questo dispositivo?', 'Il quaderno resta qui e online, ma da qui non si aggiorna più finché non incolli di nuovo la chiave.', 'Scollega', 'Lascia collegato')) { await Online.scollega(); apriSalva(); } });
  $('#m-carica').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) { d.close(); caricaCopia(f); } });
  d.onclick = e => { if (e.target === d) d.close(); };
  d.onclose = () => { if (Online.daRidisegnare) Online.ridisegna(); };
  if (!d.open) d.showModal();
  $('#salva-x').focus();
};
$('#salva-b').addEventListener('click', apriSalva);

/* avvio */
const pronto = (async () => {
  let salvato = false;
  if (await DB.apri()) { const q = await DB.get('kv', 'quaderno'); if (q && q.app === 'Falegnamelia') { Q = q; salvato = true; } }
  await Cartella.init();
  Q = normalizza(Q);
  // primo avvio, niente di salvato né nel browser né nella cartella: i suoi tre attrezzi sono già segnati
  if (!salvato && !Q.aggiornato && !Q.banco.length) {
    // data fissa: su un dispositivo nuovo questi tre non vincono sulle schede già scritte altrove
    Q.banco = BANCO_INIZIALE.map(a => { const v = voceCat('banco', a.slot); return { id: 'a-' + a.slot, slot: a.slot, nome: v.nome, scaffale: v.scaffale, provenienza: 'mio', stato: 'funziona', foto: [], risposte: { ...a.risposte }, creato: '2026-01-01T00:00:00.000Z' }; });
  }
  fotografa();
  await Online.init();
})();
pronto.then(() => { mostra(); aggiornaStato(); Online.sincronizza(); });
})();
