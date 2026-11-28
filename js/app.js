/* ===== LinkCode — moteur du jeu ===== */
(() => {
'use strict';

const COURS = window.NATX_COURS || [];
const PALETTE = ['#7c4dff', '#14b8a6', '#ec4899', '#f97316', '#3b82f6', '#a855f7', '#22c55e'];
const DECALAGES = [0, -48, -72, -48, 0, 48, 72, 48];
const MAX_VIES = 5;
const REGEN_MS = 30 * 60 * 1000;
const PRIX = { vies: 60, gel: 80, boost: 50 };
const { LIGUES, TENUES, SUCCES, MORCEAUX } = window.NATX;
const ROBOTS = ['Octet', 'Pixel', 'Kernel', 'Ping', 'Sudo', 'Cache', 'Debug', 'Lambda', 'Proxy', 'Cookie',
  'Script', 'Wifi', 'Turbo', 'Glitch', 'Byte', 'Nano', 'Vortex', 'Zip', 'Boucle', 'Tableau', 'Clavier', 'Souris'];

const morceauDebloque = m => fait(m.c, m.k);
// « Ma page » : 1 cours choisi = une page faite pour ce cours ; 2 ou 3 cours = UNE seule page qui mélange leurs morceaux.
// Chaque cours apporte 100 morceaux (40 parties + 60 autocollants), un par leçon.
const morceauxDuCours = cid => MORCEAUX.filter(m => m.c === cid);
const morceauDeLecon = (cid, cle) => MORCEAUX.find(m => m.c === cid && m.k === cle);
const COULEURS_PAGE = { python: '#3b82f6', javascript: '#ca8a04', html: '#ea580c' };
// les cours suivis : ceux qui ont au moins une leçon faite, plus le cours affiché
const coursSuivis = () => COURS.filter(c => c.id === S.coursActif || Object.keys(S.progres[c.id] || {}).length);
// les cours qui composent la page : ceux choisis par le joueur (S.page.cours), sinon les cours suivis
function coursDeLaPage() {
  const choisis = (Array.isArray(S.page.cours) ? S.page.cours : []).filter(id => coursParId(id));
  const ids = choisis.length ? choisis : coursSuivis().map(c => c.id);
  const ordre = COURS.map(c => c.id).filter(id => ids.includes(id));
  return ordre.length ? ordre : [COURS[0].id];
}
const morceauxDeLaPage = (ids = coursDeLaPage()) => MORCEAUX.filter(m => ids.includes(m.c));
const morceauxDebloques = (ids = coursDeLaPage()) => morceauxDeLaPage(ids).filter(morceauDebloque);
function titreLecon(m) { const [u, l] = m.k.split('-').map(Number); const c = coursParId(m.c); return c && c.unites[u] && c.unites[u].lecons[l] ? c.unites[u].lecons[l].titre : '?'; }

/* ===== Petits outils ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const melange = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const hasard = a => a[Math.floor(Math.random() * a.length)];
const pad = n => String(n).padStart(2, '0');
const jour = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const versDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const ecartJours = (a, b) => Math.round((versDate(b) - versDate(a)) / 864e5);
const decaleJour = (s, n) => { const d = versDate(s); d.setDate(d.getDate() + n); return jour(d); };
const lundiDe = (d = new Date()) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return jour(x); };
const JOURS_COURTS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
function graine(str) { let h = 1779033703 ^ str.length; for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
const duree = ms => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${pad(s % 60)}`; };

/* ===== Sauvegarde ===== */
const CLE = window.NATX.CLE;
const defaut = () => window.NATX.defaut();
const charger = () => window.NATX.charger();
let S = charger();
function sauver() { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) { /* tant pis */ } compteApresSauver(); }

/* ===== Cours ===== */
const coursParId = id => COURS.find(c => c.id === id);
const C = () => coursParId(S.coursActif) || COURS[0];
function leconsPlates(c) { const out = []; c.unites.forEach((u, ui) => u.lecons.forEach((l, li) => out.push({ ui, li, l, cle: ui + '-' + li }))); return out; }
const fait = (cid, cle, s = S) => !!(s.progres[cid] && s.progres[cid][cle]);
function etatLecon(c, k, plates) {
  if (fait(c.id, plates[k].cle)) return 'fait';
  if (k === 0 || fait(c.id, plates[k - 1].cle)) return 'actuel';
  return 'verrou';
}
function pourcentCours(c, s = S) { const p = leconsPlates(c); return Math.round(100 * p.filter(x => fait(c.id, x.cle, s)).length / p.length); }
const couleurUnite = ui => PALETTE[ui % PALETTE.length];

/* ===== Vies, série, XP, ligue ===== */
function majVies() {
  if (S.vies >= MAX_VIES) { S.vies = MAX_VIES; S.viesMaj = null; return; }
  if (!S.viesMaj) S.viesMaj = Date.now();
  const gagnees = Math.floor((Date.now() - S.viesMaj) / REGEN_MS);
  if (gagnees > 0) {
    S.vies = Math.min(MAX_VIES, S.vies + gagnees);
    S.viesMaj = S.vies >= MAX_VIES ? null : S.viesMaj + gagnees * REGEN_MS;
  }
}
function prochaineVie() { return S.viesMaj ? Math.max(0, S.viesMaj + REGEN_MS - Date.now()) : 0; }
function perdreVie() {
  majVies();
  if (S.vies >= MAX_VIES) S.viesMaj = Date.now();
  S.vies = Math.max(0, S.vies - 1);
}
function gagnerVie(n = 1) { majVies(); S.vies = Math.min(MAX_VIES, S.vies + n); if (S.vies >= MAX_VIES) S.viesMaj = null; }

function verifierSerie() {
  if (!S.dernierJour || S.serie === 0) return;
  const ecart = ecartJours(S.dernierJour, jour());
  if (ecart <= 1) return;
  const manques = ecart - 1;
  if (S.gels >= manques) {
    S.gels -= manques;
    S.dernierJour = decaleJour(jour(), -1);
    setTimeout(() => toast('🧊', 'Série sauvée !', `${manques} gel${manques > 1 ? 's' : ''} de série utilisé${manques > 1 ? 's' : ''}.`), 600);
  } else {
    S.serie = 0;
  }
}
const serieAujourdhui = () => S.dernierJour === jour();
function avancerSerie() {
  const auj = jour();
  if (S.dernierJour === auj) return false;
  S.serie = (S.dernierJour === decaleJour(auj, -1) && S.serie > 0) ? S.serie + 1 : 1;
  S.dernierJour = auj;
  S.serieMax = Math.max(S.serieMax, S.serie);
  return true;
}
const xpDuJour = () => S.xpJours[jour()] || 0;
const boostActif = () => S.boostFin > Date.now();
function gagnerXP(n) {
  if (boostActif()) n *= 2;
  S.xp += n;
  S.xpJours[jour()] = xpDuJour() + n;
  S.ligue.xp += n;
  // on ne garde que 60 jours d'historique
  const cles = Object.keys(S.xpJours).sort();
  while (cles.length > 60) delete S.xpJours[cles.shift()];
  return n;
}

function robotsDeLaSemaine(semaine, niveau) {
  const r = graine(semaine + '#' + niveau);
  const noms = [...ROBOTS];
  for (let i = noms.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [noms[i], noms[j]] = [noms[j], noms[i]]; }
  const mini = 12 + niveau * 10, maxi = 70 + niveau * 28;
  return noms.slice(0, 9).map((nom, i) => ({
    nom, vitesse: mini + r() * (maxi - mini) * (i % 4 === 0 ? 0.35 : 1), depart: r() * 2.2, teinte: Math.floor(r() * 360)
  }));
}
function classement(semaine = S.ligue.semaine, niveau = S.ligue.niveau, xpMoi = S.ligue.xp, fin = false) {
  const ecoule = fin ? 7 : Math.min(7, (Date.now() - versDate(semaine).getTime()) / 864e5);
  const liste = robotsDeLaSemaine(semaine, niveau).map(b => ({ nom: b.nom, robot: true, teinte: b.teinte, xp: Math.floor(b.vitesse * Math.max(0, ecoule - b.depart)) }));
  liste.push({ nom: S.nom || 'Toi', moi: true, xp: xpMoi });
  liste.sort((a, b) => b.xp - a.xp || (a.moi ? -1 : 1));
  return liste;
}
function verifierLigue() {
  const semaine = lundiDe();
  if (S.ligue.semaine === semaine) return;
  if (S.ligue.semaine) {
    const liste = classement(S.ligue.semaine, S.ligue.niveau, S.ligue.xp, true);
    const rang = liste.findIndex(x => x.moi) + 1;
    let niveau = S.ligue.niveau;
    if (S.ligue.xp > 0 && rang <= 3 && niveau < LIGUES.length - 1) niveau++;
    else if (S.ligue.xp > 0 && rang >= 9 && niveau > 0) niveau--;
    S.ligue = { semaine, xp: 0, niveau, resultat: S.ligue.xp > 0 ? { rang, avant: S.ligue.niveau, apres: niveau } : null };
  } else {
    S.ligue = { semaine, xp: 0, niveau: 0, resultat: null };
  }
}

/* ===== Succès ===== */
function verifierSucces() {
  const avant = (S.cosm || []).length;
  debloquerCosm();
  const nouveaux = SUCCES.filter(x => !S.succes[x.id] && x.test(S));
  nouveaux.forEach((x, i) => {
    S.succes[x.id] = jour();
    S.gemmes += 20;
    setTimeout(() => { toast(x.e, 'Succès débloqué : ' + x.nom, x.desc + ' · +20 💎'); son('succes'); }, 400 + i * 900);
  });
  if (nouveaux.length || (S.cosm || []).length !== avant) {
    sauver();
    const h = $('.barre-haut'); if (h) h.innerHTML = barreHaut();
  }
}

/* ===== Sons (fabriqués, pas de fichiers) ===== */
let audio = null;
function son(type) {
  if (!S.son) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
    const notes = {
      ok: [[660, 0, .09], [990, .09, .16]],
      ko: [[196, 0, .16, 'sawtooth'], [147, .12, .22, 'sawtooth']],
      clic: [[700, 0, .035, 'triangle']],
      paire: [[880, 0, .07]],
      fin: [[523, 0, .12], [659, .12, .12], [784, .24, .12], [1047, .36, .3]],
      coffre: [[392, 0, .1], [523, .1, .1], [659, .2, .1], [784, .3, .1], [1047, .4, .35]],
      succes: [[784, 0, .1], [1175, .1, .25]],
      vie: [[440, 0, .1], [554, .1, .1], [659, .2, .2]]
    }[type] || [];
    const t0 = audio.currentTime;
    notes.forEach(([f, d, len, forme]) => {
      const o = audio.createOscillator(), g = audio.createGain();
      o.type = forme || 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t0 + d);
      g.gain.exponentialRampToValueAtTime(forme === 'sawtooth' ? 0.06 : 0.18, t0 + d + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + len);
      o.connect(g).connect(audio.destination);
      o.start(t0 + d); o.stop(t0 + d + len + 0.05);
    });
  } catch (e) { /* pas de son, pas grave */ }
}

/* ===== Bip le robot ===== */
// tenue : rien = le Bip du joueur (couleur + cosmétiques portés) ; 'id' = cette couleur + les cosmétiques portés ;
// { couleur, tete, visage, cou, dos, main, effet, ecran } = un look précis (aperçus de la boutique)
function bip(humeur = 'content', cls = '', tenue = null) {
  const look = tenue && typeof tenue === 'object' ? tenue : { ...(S.equipe || {}), couleur: tenue };
  const t = look.couleur ? TENUES.find(x => x.id === look.couleur) : null;
  const k = window.LINKCODE_COSM ? LINKCODE_COSM.couches(look) : { derriere: '', devant: '', motifEcran: '', antenne: true, ecran: null };
  const vars = (t ? `--bip-corps:${t.corps};--bip-fonce:${t.fonce};--bip-yeux:${t.yeux};` : '') + (k.ecran ? `--bip-ecran:${k.ecran};` : '');
  const style = vars ? ` style="${vars}"` : '';
  const yeux = {
    content: '<rect x="40" y="45" width="11" height="18" rx="5.5" class="by"/><rect x="69" y="45" width="11" height="18" rx="5.5" class="by"/>',
    heureux: '<path d="M38 59 q7.5 -12 15 0" class="byl"/><path d="M67 59 q7.5 -12 15 0" class="byl"/>',
    triste: '<path d="M38 49 l13 5" class="byl"/><path d="M82 49 l-13 5" class="byl"/><rect x="41" y="56" width="9" height="9" rx="4.5" class="by"/><rect x="70" y="56" width="9" height="9" rx="4.5" class="by"/>',
    wow: '<circle cx="45.5" cy="54" r="8" class="by"/><circle cx="74.5" cy="54" r="8" class="by"/><circle cx="47" cy="52" r="2.6" fill="var(--bip-ecran)"/><circle cx="76" cy="52" r="2.6" fill="var(--bip-ecran)"/>',
    clin: '<rect x="40" y="45" width="11" height="18" rx="5.5" class="by"/><path d="M67 56 h15" class="byl"/>'
  }[humeur] || '';
  const bouche = {
    content: '<path d="M51 70 q9 7 18 0" class="byl"/>',
    heureux: '<path d="M48 67 q12 14 24 0 z" class="by"/>',
    triste: '<path d="M51 75 q9 -7 18 0" class="byl"/>',
    wow: '<ellipse cx="60" cy="72" rx="5" ry="5.5" class="by"/>',
    clin: '<path d="M50 69 q10 9 20 0" class="byl"/>'
  }[humeur] || '';
  return `<svg class="bip ${cls}" viewBox="0 0 120 130" aria-hidden="true"${style}>${k.derriere}
    ${k.antenne ? '<line x1="60" y1="12" x2="60" y2="27" stroke="var(--bip-fonce)" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="10" r="7" class="bip-led"/>' : ''}
    <rect x="7" y="47" width="13" height="28" rx="6" fill="var(--bip-fonce)"/>
    <rect x="100" y="47" width="13" height="28" rx="6" fill="var(--bip-fonce)"/>
    <rect x="42" y="98" width="36" height="24" rx="10" fill="var(--bip-fonce)"/>
    <circle cx="60" cy="110" r="4.5" fill="var(--bip-yeux)"/>
    <rect x="15" y="25" width="90" height="76" rx="27" fill="var(--bip-corps)"/>
    <ellipse cx="36" cy="35" rx="10" ry="4" fill="#fff" opacity=".28" transform="rotate(-18 36 35)"/>
    <rect x="26" y="36" width="68" height="50" rx="17" fill="var(--bip-ecran)"/>${k.motifEcran}
    ${yeux}${bouche}${k.devant}
  </svg>`;
}
const PHRASES_BIP = [
  'Un peu chaque jour, c\'est le secret !', 'Les bugs, ça fait partie du jeu.', 'Tu sais ce qu\'un robot préfère ? Les octets-chocolat.',
  'Lis bien les guillemets, ils changent tout !', 'Une erreur ? Parfait : on apprend plus vite comme ça.', 'En code, une majuscule change tout.',
  'Je crois en toi, humain !', 'Astuce : relis ton code à voix haute.', 'Chaque pro a commencé par print("Bonjour").'
];

/* ===== Coloration du code ===== */
const MOTS = {
  python: new Set('False None True and as break class continue def elif else for from if import in is not or pass return while with lambda'.split(' ')),
  js: new Set('const let var function return if else for while of in new true false null undefined break continue class this typeof do switch case'.split(' '))
};
const FONCTIONS = {
  python: new Set('print input int str float len range append'.split(' ')),
  js: new Set('console log length push forEach toUpperCase'.split(' '))
};
function colorerCode(code, lang) {
  if (lang === 'html') return colorerHTML(code);
  const regles = {
    python: [[/#[^\n]*/y, 'c'], [/f?(?:"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')/y, 's'], [/\d+(?:\.\d+)?/y, 'n'], [/[A-Za-z_À-ÿ][\wÀ-ÿ]*/y, 'mot']],
    js: [[/\/\/[^\n]*/y, 'c'], [/\/\*[\s\S]*?\*\//y, 'c'], [/`(?:[^`\\]|\\.)*`/y, 's'], [/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/y, 's'], [/\d+(?:\.\d+)?/y, 'n'], [/[A-Za-z_$À-ÿ][\w$À-ÿ]*/y, 'mot']],
    css: [[/\/\*[\s\S]*?\*\//y, 'c'], [/[.#]?[a-zA-Z][\w-]*(?=\s*\{)/y, 't'], [/[a-z-]+(?=\s*:)/y, 'p'], [/#[0-9a-fA-F]{3,8}\b/y, 'n'], [/-?\d+(?:\.\d+)?(?:px|em|rem|%|s|vh|vw)?/y, 'n'], [/"[^"\n]*"|'[^'\n]*'/y, 's']]
  }[lang] || [];
  let out = '', i = 0;
  while (i < code.length) {
    let ok = false;
    for (const [re, cls] of regles) {
      re.lastIndex = i;
      const m = re.exec(code);
      if (m && m[0].length) {
        const t = m[0];
        let c = cls;
        if (cls === 'mot') {
          if (MOTS[lang] && MOTS[lang].has(t)) c = 'k';
          else if (code[i + t.length] === '(' || (FONCTIONS[lang] && FONCTIONS[lang].has(t))) c = 'f';
          else c = '';
        }
        out += c ? `<span class="${c}">${esc(t)}</span>` : esc(t);
        i += t.length; ok = true; break;
      }
    }
    if (!ok) { out += esc(code[i]); i++; }
  }
  return out;
}
function colorerHTML(code) {
  // les blocs <style> sont colorés comme du CSS
  return code.split(/(<style>[\s\S]*?<\/style>)/).map(bloc => {
    const m = /^<style>([\s\S]*?)<\/style>$/.exec(bloc);
    if (m) return colorerBalises('<style>') + colorerCode(m[1], 'css') + colorerBalises('</style>');
    return colorerBalises(bloc);
  }).join('');
}
function colorerBalises(code) {
  const regles = [[/<!--[\s\S]*?-->/y, 'c'], [/<!?\/?[a-zA-Z][\w-]*/y, 't'], [/\/?>/y, 't'], [/"[^"\n]*"/y, 's'], [/[a-zA-Z-]+(?==)/y, 'a']];
  let out = '', i = 0;
  while (i < code.length) {
    let ok = false;
    for (const [re, c] of regles) {
      re.lastIndex = i;
      const m = re.exec(code);
      if (m && m[0].length) { out += `<span class="${c}">${esc(m[0])}</span>`; i += m[0].length; ok = true; break; }
    }
    if (!ok) { out += esc(code[i]); i++; }
  }
  return out;
}
const blocCode = (code, lang) => `<pre class="code">${colorerCode(code, lang)}</pre>`;

/* ===== Comparaison des réponses ===== */
function normCode(s) {
  const toks = []; let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === '"' || c === "'" || c === '`') {
      let j = i + 1;
      while (j < s.length && s[j] !== c) { if (s[j] === '\\') j++; j++; }
      toks.push({ t: 's', v: '"' + s.slice(i + 1, j) + '"' }); i = j + 1; continue;
    }
    const m = /^(?:[A-Za-z_À-ÿ$][\wÀ-ÿ$]*|\d+(?:\.\d+)?)/.exec(s.slice(i));
    if (m) { toks.push({ t: 'w', v: m[0] }); i += m[0].length; continue; }
    toks.push({ t: 'p', v: c }); i++;
  }
  let out = '';
  toks.forEach((t, k) => { if (k && t.t === 'w' && toks[k - 1].t === 'w') out += ' '; out += t.v; });
  return out.replace(/;+$/, '');
}
const lignesSortie = s => {
  const l = String(s).replace(/\r/g, '').split('\n').map(x => x.trim().replace(/\s+/g, ' '));
  while (l.length && !l[l.length - 1]) l.pop();
  while (l.length && !l[0]) l.shift();
  return l.join('\n');
};
const souple = s => String(s).toLowerCase().replace(/\s+/g, '');
function joliCode(tokens) {
  return tokens.join(' ')
    .replace(/\s+([(),:;.\]])/g, '$1')
    .replace(/([(\[.])\s+/g, '$1')
    .replace(/,(?=\S)/g, ', ');
}

/* ===== Exécution du JavaScript (dans un worker, coupé si trop long) ===== */
const CODE_WORKER = `
self.onmessage = function (e) {
  var out = [];
  function fmt(v, profond) {
    if (typeof v === 'string') return profond ? JSON.stringify(v) : v;
    if (Array.isArray(v)) return '[' + v.map(function (x) { return fmt(x, true); }).join(', ') + ']';
    if (v && typeof v === 'object') { try { return JSON.stringify(v); } catch (er) { return String(v); } }
    return String(v);
  }
  function log() { if (out.length < 300) out.push(Array.prototype.map.call(arguments, function (x) { return fmt(x, false); }).join(' ')); }
  var c = { log: log, info: log, warn: log, error: log };
  try { (new Function('console', e.data))(c); self.postMessage({ ok: true, out: out }); }
  catch (err) { self.postMessage({ ok: false, out: out, err: (err && err.name ? err.name + ': ' + err.message : String(err)) }); }
};`;
let urlWorker = null;
function executerJS(code) {
  return new Promise(resoudre => {
    let w;
    try {
      urlWorker = urlWorker || URL.createObjectURL(new Blob([CODE_WORKER], { type: 'text/javascript' }));
      w = new Worker(urlWorker);
    } catch (e) {
      // secours : exécution directe (sans protection contre les boucles infinies)
      const out = [];
      const log = (...a) => out.push(a.map(v => typeof v === 'string' ? v : Array.isArray(v) ? '[' + v.map(x => typeof x === 'string' ? JSON.stringify(x) : String(x)).join(', ') + ']' : String(v)).join(' '));
      try { new Function('console', code)({ log, info: log, warn: log, error: log }); resoudre({ ok: true, out }); }
      catch (err) { resoudre({ ok: false, out, err: err.name + ': ' + err.message }); }
      return;
    }
    const minuteur = setTimeout(() => { w.terminate(); resoudre({ ok: false, out: [], err: 'TEMPS' }); }, 2000);
    w.onmessage = e => { clearTimeout(minuteur); w.terminate(); resoudre(e.data); };
    w.onerror = e => { clearTimeout(minuteur); w.terminate(); resoudre({ ok: false, out: [], err: 'SyntaxError: ' + (e.message || '') }); e.preventDefault(); };
    w.postMessage(code);
  });
}
function traduireErreur(m) {
  let r;
  if (m === 'TEMPS') return 'Ton code tourne trop longtemps… Boucle infinie ? Vérifie que ta condition finit par devenir fausse.';
  if ((r = /ReferenceError: ([\w$]+) is not defined/.exec(m))) return `« ${r[1]} » n'existe pas. Faute de frappe, majuscule oubliée, ou variable pas encore créée ?`;
  if (/Assignment to constant/.test(m)) return 'On ne peut pas modifier une variable const. Utilise let à la place.';
  if ((r = /TypeError: (.+) is not a function/.exec(m))) return `${r[1]} n'est pas une fonction. Vérifie l'orthographe (et les majuscules !).`;
  if (/SyntaxError/.test(m)) return 'Erreur de syntaxe : vérifie tes parenthèses ( ), accolades { }, guillemets et virgules.\n(' + m + ')';
  return m;
}

/* ===== Toasts, modales, confettis ===== */
function toast(e, titre, texte = '') {
  const z = $('#toasts');
  const d = document.createElement('div');
  d.className = 'toast';
  d.innerHTML = `<span class="e">${e}</span><div><b>${esc(titre)}</b>${texte ? `<small>${esc(texte)}</small>` : ''}</div>`;
  z.appendChild(d);
  setTimeout(() => d.remove(), 4100);
}
function modale(html, { large = false, fermable = true } = {}) {
  fermerModale();
  const v = document.createElement('div');
  v.className = 'voile';
  v.innerHTML = `<div class="modale${large ? ' large' : ''}" role="dialog" aria-modal="true">${html}</div>`;
  if (fermable) v.addEventListener('click', e => { if (e.target === v) fermerModale(); });
  v.dataset.fermable = fermable ? '1' : '';
  $('#modale-zone').appendChild(v);
  const b = v.querySelector('.btn, button, input');
  if (b) setTimeout(() => b.focus(), 30);
  return v;
}
function fermerModale() { $('#modale-zone').innerHTML = ''; }
function confettis(n = 70) {
  const couleurs = ['#7c4dff', '#22c55e', '#ffb020', '#f43f5e', '#1fa2ff', '#ec4899', '#14b8a6'];
  for (let i = 0; i < n; i++) {
    const d = document.createElement('div');
    d.className = 'confetti';
    d.style.left = Math.random() * 100 + 'vw';
    d.style.background = hasard(couleurs);
    d.style.setProperty('--dx', (Math.random() * 200 - 100) + 'px');
    d.style.setProperty('--r', (Math.random() * 1080 - 540) + 'deg');
    d.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
    d.style.animationDelay = (Math.random() * .4) + 's';
    if (Math.random() < .4) d.style.borderRadius = '50%';
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 3800);
  }
}

/* ===== Thème & tenue ===== */
function appliquerTheme() {
  const r = document.documentElement;
  if (S.theme === 'auto') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', S.theme);
}
function appliquerTenue() {
  const t = TENUES.find(x => x.id === S.tenue) || TENUES[0];
  const r = document.documentElement.style;
  r.setProperty('--bip-corps', t.corps); r.setProperty('--bip-fonce', t.fonce); r.setProperty('--bip-yeux', t.yeux);
}

/* ======================================================================
   ÉCRANS PRINCIPAUX
   ====================================================================== */
let vue = 'apprendre';
let noeudOuvert = null;
let accueil = { etape: 0, cours: [], objectif: 20 };
let doitDefiler = true;

function rendre() {
  majVies(); verifierLigue(); appliquerTheme(); appliquerTenue();
  const app = $('#app');
  if (!S.coursActif || !coursParId(S.coursActif)) { app.innerHTML = vueAccueil(); return; }
  app.innerHTML = `
  <div class="coque">
    <nav class="menu" aria-label="Menu principal">
      <div class="logo">${bip('content', '', {})}<span class="lbl">link<b>code</b></span></div>
      ${[['apprendre', '🏠', 'Apprendre'], ['page', '🧩', 'Ma page'], ['entrainement', '💪', 'Entraînement'], ['ligue', '🏆', 'Ligue'], ['boutique', '🛒', 'Boutique'], ['profil', '👤', 'Profil']]
        .map(([id, e, n]) => `<button class="nav-item${vue === id ? ' actif' : ''}" data-action="vue" data-vue="${id}"><span class="ico">${e}</span><span class="lbl">${n}</span></button>`).join('')}
    </nav>
    <main class="centre">
      <header class="barre-haut">${barreHaut()}</header>
      <div id="vue">${contenuVue()}</div>
    </main>
    <aside class="cote">${panneauCote()}</aside>
  </div>`;
  if (vue === 'apprendre' && doitDefiler) {
    doitDefiler = false;
    const n = $('.noeud.actuel') || $('.noeud.coffre.pret');
    if (n) setTimeout(() => { if (n.getBoundingClientRect().top > window.innerHeight * 0.75) n.scrollIntoView({ block: 'center', behavior: 'instant' }); }, 0);
  }
  if (S.ligue.resultat) setTimeout(montrerResultatLigue, 300);
  const cadre = $('#page-apercu');
  if (cadre) cadre.srcdoc = genererPage(true);
}
function contenuVue() {
  return { apprendre: vueApprendre, page: vuePage, entrainement: vueEntrainement, ligue: vueLigue, boutique: vueBoutique, profil: vueProfil }[vue]();
}
function prochaineLecon(c) {
  const p = leconsPlates(c);
  const k = p.findIndex(x => !fait(c.id, x.cle));
  return k === -1 ? null : k;
}
function barreHaut() {
  const c = C();
  return `
    <button class="drapeau" data-action="choisir-cours" aria-label="Changer de cours"><span class="e">${c.emoji}</span><span class="nom-cours">${esc(c.nom)}</span></button>
    <button class="stat-btn feu${serieAujourdhui() ? '' : ' eteint'}" data-action="info-serie" title="Série"><span class="e">🔥</span>${S.serie}</button>
    <button class="stat-btn gemmes" data-action="vue" data-vue="boutique" title="Gemmes"><span class="e">💎</span>${S.gemmes}</button>
    <button class="stat-btn vies" data-action="info-vies" title="Vies"><span class="e">❤️</span>${S.vies}</button>`;
}
function carteObjectif() {
  const x = xpDuJour(), o = S.objectif, p = Math.min(100, Math.round(100 * x / o));
  return `<div class="carte"><h3>🎯 Objectif du jour</h3>
    <div class="objectif-mini"><div class="barre"><div style="width:${p}%"></div></div><small>${x}/${o} XP</small></div>
    <p style="margin:6px 0 0">${x >= o ? 'Objectif atteint, bravo ! 🎉' : `Encore ${o - x} XP pour l'atteindre.`}${boostActif() ? ` <b style="color:var(--or-f)">⚡ XP ×2 actif (${duree(S.boostFin - Date.now())})</b>` : ''}</p></div>`;
}
function panneauCote() {
  const liste = classement();
  const rang = liste.findIndex(x => x.moi) + 1;
  const lg = LIGUES[S.ligue.niveau];
  const debloques = SUCCES.filter(x => S.succes[x.id]).length;
  const idsPage = coursDeLaPage(), coursPage = idsPage.map(coursParId);
  const nm = morceauxDebloques(idsPage).length, tm = morceauxDeLaPage(idsPage).length || 1;
  return `
    <div class="carte"><h3>📚 Mes cours</h3>
      ${COURS.map(c => {
        const k = prochaineLecon(c);
        return `<div class="mes-cours"><span class="e">${c.emoji}</span><div class="txt"><b>${esc(c.nom)}</b>
          <div class="barre violet"><div style="width:${pourcentCours(c)}%"></div></div></div>
          ${k === null ? '<span title="Terminé">🏆</span>' : `<button class="btn btn-petit${c.id === S.coursActif ? '' : ' btn-blanc'}" data-action="continuer-cours" data-id="${c.id}" title="Reprendre ${esc(c.nom)}">▶</button>`}</div>`;
      }).join('')}
    </div>
    <div class="carte"><h3>🧩 Ma page ${coursPage.map(c => c.emoji).join('')}</h3><p>${nm}/${tm} morceaux débloqués. Chaque leçon de ${esc(coursPage.map(c => c.nom).join(' ou '))} en ajoute un !</p>
      <div class="barre violet" style="margin-bottom:12px"><div style="width:${Math.round(100 * nm / tm)}%"></div></div>
      <button class="btn btn-blanc btn-petit btn-large" data-action="vue" data-vue="page">Voir ma page</button></div>
    <div class="carte"><h3>${lg.e} Ligue ${lg.nom}</h3><p>Tu es <b>${rang}${rang === 1 ? 'er' : 'e'}</b> avec ${S.ligue.xp} XP cette semaine.</p>
      <button class="btn btn-blanc btn-petit btn-large" data-action="vue" data-vue="ligue">Voir le classement</button></div>
    ${carteObjectif()}
    <div class="carte"><h3>🏅 Succès</h3><p>${debloques} / ${SUCCES.length} débloqués</p>
      <div class="barre violet"><div style="width:${Math.round(100 * debloques / SUCCES.length)}%"></div></div></div>
    <div class="carte" style="display:flex;gap:12px;align-items:center">${bip('clin', 'flotte').replace('class="bip', 'style="width:70px;flex-shrink:0" class="bip')}<p style="margin:0">${esc(hasard(PHRASES_BIP))}</p></div>`;
}

/* ----- Accueil (première visite) ----- */
function vueAccueil() {
  const pts = `<div class="etapes-points">${[0, 1, 2, 3].map(i => `<i class="${i <= accueil.etape ? 'on' : ''}"></i>`).join('')}</div>`;
  if (accueil.etape === 0) return `<div class="accueil">${bip('heureux', 'flotte')}
    <h1>Apprends à <span>coder</span>,<br>5 minutes par jour.</h1>
    <p>Salut, moi c'est <b>Bip</b> 🤖 ! Je vais t'apprendre Python, JavaScript et HTML/CSS avec des petits défis.<br>Et chaque leçon te rapporte <b>un morceau de ta propre page web</b> 🧩</p>
    <button class="btn btn-large" style="max-width:360px" data-action="acc-suivant">C'est parti !</button>${pts}</div>`;
  if (accueil.etape === 1) return `<div class="accueil">${bip('content').replace('class="bip', 'style="width:110px" class="bip')}
    <h1>Que veux-tu apprendre ?</h1><p>Choisis-en un, deux… ou les trois : tu peux les apprendre en même temps !</p>
    <div class="grille-choix">${COURS.map(c => { const on = accueil.cours.includes(c.id); return `<button class="carte-choix${on ? ' selection' : ''}" data-action="acc-cours" data-id="${c.id}" aria-pressed="${on}">
      <span class="e">${c.emoji}</span><span><b>${esc(c.nom)}</b><small>${esc(c.desc)}</small></span><span class="coche">${on ? '✔' : ''}</span></button>`; }).join('')}</div>
    <button class="btn btn-large" style="max-width:360px" data-action="acc-suivant" ${accueil.cours.length ? '' : 'disabled'}>Continuer${accueil.cours.length > 1 ? ` avec ${accueil.cours.length} cours` : ''}</button>${pts}</div>`;
  if (accueil.etape === 2) return `<div class="accueil">${bip('wow').replace('class="bip', 'style="width:110px" class="bip')}
    <h1>Ton objectif par jour ?</h1><p>Tu pourras le changer quand tu veux.</p>
    <div class="grille-choix">${[[10, 'Tranquille', '≈ 1 leçon'], [20, 'Normal', '≈ 2 leçons'], [30, 'Sérieux', '≈ 3 leçons'], [50, 'Intense', '≈ 5 leçons']]
      .map(([v, n, d]) => `<button class="carte-choix${accueil.objectif === v ? ' selection' : ''}" data-action="acc-objectif" data-v="${v}"><span><b>${n}</b><small>${d}</small></span><span class="droite">${v} XP / jour</span></button>`).join('')}</div>
    <button class="btn btn-large" style="max-width:360px" data-action="acc-suivant">Continuer</button>${pts}</div>`;
  return `<div class="accueil">${bip('clin').replace('class="bip', 'style="width:110px" class="bip')}
    <h1>Comment je t'appelle ?</h1><p>Un pseudo, pas ton vrai nom ! (tu peux laisser vide)</p>
    <input class="saisie" id="acc-nom" maxlength="20" placeholder="Ton pseudo" style="max-width:360px;font-family:inherit;text-align:center" autocomplete="off">
    <button class="btn btn-vert btn-large" style="max-width:360px" data-action="acc-fin">Commencer à coder</button>${pts}</div>`;
}

/* ----- Chemin des leçons ----- */
const ICONES = {
  etoile: '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.2l-5.9 3.3 1.3-6.6L2.5 9.3l6.6-.8z" fill="currentColor"/></svg>',
  coche: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7" stroke="currentColor" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cadenas: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="2.6" fill="none"/></svg>'
};
function vueApprendre() {
  const c = C(), plates = leconsPlates(c);
  let k = 0;
  let html = `<div class="onglets-cours" role="tablist" aria-label="Tes cours">${COURS.map(x => `<button class="onglet${x.id === c.id ? ' actif' : ''}" role="tab" aria-selected="${x.id === c.id}" data-action="set-cours" data-id="${x.id}">
      <span class="e">${x.emoji}</span><span class="nm">${esc(x.nom)}</span><small>${pourcentCours(x)} %</small></button>`).join('')}</div>
    <div class="seulement-petit">${carteObjectif()}</div>`;
  c.unites.forEach((u, ui) => {
    const col = couleurUnite(ui);
    const sens = ui % 2 ? -1 : 1;
    const nbFaits = u.lecons.filter((_, li) => fait(c.id, ui + '-' + li)).length;
    html += `<section class="unite" style="--c:${col}">
      <div class="unite-banniere"><div><div class="unite-num">Unité ${ui + 1} · ${nbFaits}/${u.lecons.length}</div><h2>${esc(u.titre)}</h2><p>${esc(u.desc)}</p></div>
      <button class="btn-guide" data-action="guide" data-u="${ui}">📖 Guide</button></div>
      <div class="chemin">`;
    u.lecons.forEach((l, li) => {
      const etat = etatLecon(c, k, plates);
      const x = DECALAGES[li % 8] * sens;
      html += `<div class="noeud-place" style="--x:${x}px">
        ${etat === 'actuel' && noeudOuvert !== k ? '<div class="bulle-commencer">Commencer</div>' : ''}
        <button class="noeud ${etat}" data-action="noeud" data-k="${k}" aria-label="${esc(l.titre)}">${etat === 'fait' ? ICONES.coche : etat === 'verrou' ? ICONES.cadenas : ICONES.etoile}</button>
        ${noeudOuvert === k ? popLecon(c, k, plates, etat) : ''}
      </div>`;
      k++;
    });
    const toutFait = nbFaits === u.lecons.length;
    const ouvert = !!(S.coffres[c.id] && S.coffres[c.id][ui]);
    const xc = DECALAGES[u.lecons.length % 8] * sens;
    html += `<div class="noeud-place" style="--x:${xc}px"><button class="noeud coffre ${ouvert ? 'ouvert' : toutFait ? 'pret' : 'verrou'}" data-action="coffre" data-u="${ui}" aria-label="Coffre de l'unité">${ouvert ? '✨' : '🎁'}</button></div>`;
    html += `<div class="deco ${sens > 0 ? 'droite' : 'gauche'}">${bip(['content', 'clin', 'heureux', 'wow'][ui % 4], 'flotte')}</div>`;
    html += '</div></section>';
  });
  if (pourcentCours(c) === 100) {
    html += `<div class="noeud-place" style="--x:0px;--c:var(--or);height:120px"><button class="noeud trophee" data-action="trophee">🏆</button></div>`;
  }
  return html;
}
function popLecon(c, k, plates, etat) {
  const p = plates[k];
  const u = c.unites[p.ui];
  if (etat === 'verrou') return `<div class="pop verrou"><h3>${esc(p.l.titre)}</h3><p>Termine les leçons d'avant pour débloquer celle-ci.</p><button class="btn" disabled>🔒 Verrouillée</button></div>`;
  const deja = fait(c.id, p.cle);
  const m = morceauDeLecon(c.id, p.cle);
  return `<div class="pop"><h3>${esc(p.l.titre)}</h3><p>Leçon ${p.li + 1} sur ${u.lecons.length} · ${p.l.exos.length} exercices</p>
    ${m ? `<p class="pop-morceau">${deja ? '✔ Morceau gagné' : '🧩 Récompense'} : ${m.e} ${esc(m.nom)}</p>` : ''}
    <button class="btn" data-action="lancer" data-k="${k}">${deja ? 'Rejouer +5 XP' : 'Commencer +10 XP'}</button></div>`;
}

/* ----- Entraînement ----- */
function exosFaitsDuCours(c, filtre = null) {
  const out = [];
  leconsPlates(c).forEach(p => {
    if (!fait(c.id, p.cle)) return;
    p.l.exos.forEach((e, i) => { if (!filtre || filtre.includes(e.t)) out.push({ e, lang: c.lang, ref: { c: c.id, u: p.ui, l: p.li, i } }); });
  });
  return out;
}
// l'entraînement mélange tous les cours commencés
const exosFaitsTous = (filtre = null) => COURS.flatMap(c => exosFaitsDuCours(c, filtre));
function vueEntrainement() {
  const nbErr = S.erreurs.filter(r => coursParId(r.c)).length;
  const dispo = exosFaitsTous().length;
  const commences = COURS.filter(c => Object.keys(S.progres[c.id] || {}).length);
  if (!dispo) return `<div class="vue-titre"><span class="gros">💪</span><div><h1>Entraînement</h1><p>Révise sans perdre de vies.</p></div></div>
    <div class="vide-msg">${bip('content')}<p>Termine d'abord une leçon pour débloquer l'entraînement !</p>
    <button class="btn" data-action="vue" data-vue="apprendre">Aller aux leçons</button></div>`;
  return `<div class="vue-titre"><span class="gros">💪</span><div><h1>Entraînement</h1><p>Ici, pas de vies perdues… et chaque séance te rend 1 ❤️.<br>Les exercices mélangent tous tes cours : ${commences.map(c => c.emoji + ' ' + esc(c.nom)).join(', ')}.</p></div></div>
    <div class="grille-cartes">
      <div class="carte carte-action"><span class="e">🐛</span><div class="txt"><h3>Corrige tes erreurs</h3><p>${nbErr ? `${nbErr} exercice${nbErr > 1 ? 's' : ''} raté${nbErr > 1 ? 's' : ''} à revoir.` : 'Aucune erreur à corriger. Impressionnant !'}</p></div>
        <button class="btn btn-rouge" data-action="entr-erreurs" ${nbErr ? '' : 'disabled'}>Réviser</button></div>
      <div class="carte carte-action"><span class="e">⚡</span><div class="txt"><h3>Entraînement express</h3><p>8 exercices au hasard parmi toutes tes leçons terminées.</p></div>
        <button class="btn" data-action="entr-express">Go</button></div>
      <div class="carte carte-action"><span class="e">⏱️</span><div class="txt"><h3>Défi chrono</h3><p>60 secondes pour enchaîner un max de bonnes réponses. Record : <b>${S.stats.chronoMax}</b></p></div>
        <button class="btn btn-bleu" data-action="entr-chrono">Lancer</button></div>
    </div>`;
}

/* ----- Ligue ----- */
function vueLigue() {
  const liste = classement();
  const lg = LIGUES[S.ligue.niveau];
  const finSemaine = versDate(S.ligue.semaine).getTime() + 7 * 864e5 - Date.now();
  const j = Math.floor(finSemaine / 864e5), h = Math.floor(finSemaine % 864e5 / 36e5);
  let rangs = '';
  liste.forEach((x, i) => {
    const pos = i + 1;
    if (pos === 4 && S.ligue.niveau < LIGUES.length - 1) rangs += '<div class="zone-lbl monte">▲ Zone de promotion ▲</div>';
    if (pos === 9 && S.ligue.niveau > 0) rangs += '<div class="zone-lbl descend">▼ Zone de relégation ▼</div>';
    const av = x.moi ? bip('heureux') : `<span style="filter:hue-rotate(${x.teinte}deg)">🤖</span>`;
    rangs += `<div class="rang${x.moi ? ' moi' : ''}"><span class="pos ${pos <= 3 ? 'top' : pos >= 9 ? 'bas' : ''}">${pos}</span><span class="av">${av}</span>
      <span class="nm">${esc(x.nom)}${x.moi ? ' (toi)' : ''}</span><span class="xp">${x.xp} XP</span></div>`;
  });
  return `<div class="ligue-entete"><div class="ligue-badges">${LIGUES.map((l, i) => `<span class="${i === S.ligue.niveau ? 'on' : ''}" title="${l.nom}">${l.e}</span>`).join('')}</div>
    <h1>Ligue ${lg.nom}</h1><p>Les 3 premiers montent de ligue. Fin dans ${j} j ${h} h.</p>
    <p style="font-size:14px">Tes adversaires sont des robots d'entraînement 🤖 : bats-les en gagnant de l'XP !</p></div>${rangs}`;
}
function montrerResultatLigue() {
  const r = S.ligue.resultat;
  if (!r || $('.voile')) return;
  S.ligue.resultat = null; sauver();
  const monte = r.apres > r.avant, descend = r.apres < r.avant;
  modale(`<div class="gros-emoji">${LIGUES[r.apres].e}</div>
    <h2>${monte ? 'Promotion !' : descend ? 'Oups, relégation…' : 'Nouvelle semaine !'}</h2>
    <p>Tu as fini <b>${r.rang}${r.rang === 1 ? 'er' : 'e'}</b> la semaine dernière. ${monte ? `Bienvenue en ligue ${LIGUES[r.apres].nom} !` : descend ? `Tu redescends en ligue ${LIGUES[r.apres].nom}. Tu vas remonter !` : `Tu restes en ligue ${LIGUES[r.apres].nom}.`}</p>
    <div class="modale-boutons"><button class="btn" data-action="fermer">Super</button></div>`);
  if (monte) confettis();
}

/* ----- Boutique ----- */
function vueBoutique() {
  majVies();
  const items = [
    { id: 'vies', e: '❤️', nom: 'Recharge de vies', desc: S.vies >= MAX_VIES ? 'Tes vies sont déjà au maximum.' : `Remplis tes ${MAX_VIES} vies d'un coup.`, prix: PRIX.vies, off: S.vies >= MAX_VIES },
    { id: 'gel', e: '🧊', nom: 'Gel de série', desc: `Protège ta série si tu rates un jour. Tu en as ${S.gels}/2.`, prix: PRIX.gel, off: S.gels >= 2 },
    { id: 'boost', e: '⚡', nom: 'Potion XP ×2', desc: boostActif() ? `Active encore ${duree(S.boostFin - Date.now())}.` : 'Double l\'XP gagnée pendant 15 minutes.', prix: PRIX.boost, off: boostActif() }
  ];
  return `<div class="vue-titre"><span class="gros">🛒</span><div><h1>Boutique</h1><p>Tu as <b style="color:var(--bleu)">${S.gemmes} 💎</b>. Gagne des gemmes avec les leçons, les coffres et les succès.</p></div></div>
    <div class="carte">${items.map(it => `<div class="boutique-item"><span class="e">${it.e}</span><div class="txt"><h3>${it.nom}</h3><p>${it.desc}</p></div>
      <button class="btn btn-blanc prix" data-action="acheter" data-item="${it.id}" ${it.off || S.gemmes < it.prix ? 'disabled' : ''}>💎 ${it.prix}</button></div>`).join('')}</div>
    ${vueGardeRobe()}`;
}

/* ----- Garde-robe de Bip (cosmétiques : js/cosmetiques.js) ----- */
let ongletCosm = 'couleur';
function vueGardeRobe() {
  const C = window.LINKCODE_COSM;
  if (!C) return '';
  const tousC = C.tous(), nb = tousC.filter(o => C.possede(S, o.id)).length;
  const speciaux = tousC.filter(o => o.r === 'special'), speciauxRestants = speciaux.filter(o => !C.possede(S, o.id)).length;
  const liste = (ongletCosm === 'speciaux' ? speciaux.slice().sort((a, b) => C.possede(S, a.id) - C.possede(S, b.id)) : tousC.filter(o => o.slot === ongletCosm))
    .sort((a, b) => C.ORDRE_RARETE.indexOf(a.r) - C.ORDRE_RARETE.indexOf(b.r));
  const equipe = S.equipe || {};
  const porteQuelqueChose = Object.keys(equipe).some(k => equipe[k]);
  const restePourSurprise = tousC.some(o => o.r !== 'special' && !C.possede(S, o.id));
  const carte = o => {
    const a = C.possede(S, o.id);
    const porte = o.slot === 'couleur' ? S.tenue === o.id : equipe[o.slot] === o.id;
    const look = o.slot === 'couleur' ? { ...equipe, couleur: o.id } : { ...equipe, couleur: S.tenue, [o.slot]: o.id };
    let bouton;
    if (o.slot === 'couleur') bouton = porte ? '<small>Portée ✔</small>' : a ? `<button class="btn btn-petit btn-blanc" data-action="tenue" data-id="${o.id}">Porter</button>`
      : `<button class="btn btn-petit" data-action="tenue" data-id="${o.id}" ${S.gemmes < o.prix ? 'disabled' : ''}>💎 ${o.prix}</button>`;
    else if (porte) bouton = `<button class="btn btn-petit btn-fantome" data-action="cosm-enlever" data-slot="${o.slot}">Enlever</button>`;
    else if (a) bouton = `<button class="btn btn-petit btn-blanc" data-action="cosm-porter" data-id="${o.id}">Porter</button>`;
    else if (o.r === 'special') bouton = `<small class="cosm-quoi">🔒 ${esc(o.quoi || 'Spécial')}</small>`;
    else bouton = `<button class="btn btn-petit" data-action="cosm-acheter" data-id="${o.id}" ${S.gemmes < o.prix ? 'disabled' : ''}>💎 ${o.prix}</button>`;
    return `<div class="tenue cosm r-${o.r}${porte ? ' porte' : ''}${!a && o.r === 'special' ? ' verrou' : ''}">${bip('content', '', look)}
      <b>${esc(o.nom)}</b><span class="cosm-rarete">${C.RARETES[o.r].nom}</span>${bouton}</div>`;
  };
  return `<h2 class="section-titre">Garde-robe de Bip</h2>
    <div class="garde-robe">
      <div class="carte gr-moi">${bip('heureux', 'flotte')}
        <p>Collection : <b>${nb} / ${tousC.length}</b></p>
        <div class="gr-barre"><i style="width:${Math.round(100 * nb / tousC.length)}%"></i></div>
        <button class="btn btn-or btn-large" data-action="cosm-surprise" ${!restePourSurprise || S.gemmes < C.PRIX_SURPRISE ? 'disabled' : ''}>🎁 Surprise · 💎 ${C.PRIX_SURPRISE}</button>
        <small>${restePourSurprise ? 'Un cosmétique au hasard que tu n\'as pas encore.' : speciauxRestants ? 'Tu as tout ce qui s\'achète ! 🤯' : 'Tu as vraiment TOUT ! 🏆'}</small>
        ${speciauxRestants ? `<div class="gr-reste">🔒 Il te reste <b>${speciauxRestants} cosmétique${speciauxRestants > 1 ? 's' : ''} spécia${speciauxRestants > 1 ? 'ux' : 'l'}</b> : ils ne s'achètent pas et ne sortent pas de la boîte surprise, ils se gagnent en jouant.
          ${ongletCosm === 'speciaux' ? '' : '<button class="lien" data-action="cosm-onglet" data-id="speciaux">Voir comment les gagner</button>'}</div>` : ''}
        ${porteQuelqueChose ? '<button class="lien" data-action="cosm-tout-enlever">Tout enlever</button>' : ''}
      </div>
      <div class="gr-liste">
        <div class="gr-onglets" role="tablist">${C.EMPLACEMENTS.map(e => {
          const des = tousC.filter(o => o.slot === e.id);
          return `<button class="gr-onglet${ongletCosm === e.id ? ' actif' : ''}" role="tab" aria-selected="${ongletCosm === e.id}" data-action="cosm-onglet" data-id="${e.id}">${e.e} ${e.nom} <small>${des.filter(o => C.possede(S, o.id)).length}/${des.length}</small></button>`;
        }).join('')}<button class="gr-onglet gr-onglet-special${ongletCosm === 'speciaux' ? ' actif' : ''}" role="tab" aria-selected="${ongletCosm === 'speciaux'}" data-action="cosm-onglet" data-id="speciaux">🔒 Spéciaux <small>${speciaux.length - speciauxRestants}/${speciaux.length}</small></button></div>
        <div class="tenues">${liste.map(carte).join('')}</div>
      </div>
    </div>`;
}
// les cosmétiques spéciaux se débloquent tout seuls (cours finis, séries, ligues…)
function debloquerCosm() {
  const C = window.LINKCODE_COSM;
  if (!C) return;
  S.cosm = S.cosm || [];
  C.aDebloquer(S).forEach((o, i) => {
    S.cosm.push(o.id);
    setTimeout(() => { toast('🎁', 'Nouveau cosmétique : ' + o.nom, (o.quoi || '') + ' · va le porter dans la Boutique !'); son('succes'); }, 600 + i * 900);
  });
}

/* ----- Profil ----- */
function vueProfil() {
  const tot = S.stats.justes + Math.max(0, S.stats.exos - S.stats.justes);
  const precision = tot ? Math.round(100 * S.stats.justes / tot) : 0;
  const jours = [];
  for (let i = 6; i >= 0; i--) { const d = decaleJour(jour(), -i); jours.push({ d, xp: S.xpJours[d] || 0 }); }
  const max = Math.max(S.objectif, ...jours.map(x => x.xp));
  const nomJour = d => ['D', 'L', 'M', 'M', 'J', 'V', 'S'][versDate(d).getDay()];
  return `<div class="profil-tete">${bip('heureux', 'flotte')}<div><h1>${esc(S.nom || 'Codeur mystère')}</h1><p>Inscrit le ${versDate(S.debut).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
    <p>${COURS.map(c => `${c.emoji} ${pourcentCours(c)} %`).join(' · ')}</p></div></div>
    <div class="stats-grille">
      <div class="stat-carte"><span class="e">🔥</span><div><b>${S.serie}</b><small>série (record ${S.serieMax})</small></div></div>
      <div class="stat-carte"><span class="e">⚡</span><div><b>${S.xp}</b><small>XP au total</small></div></div>
      <div class="stat-carte"><span class="e">📚</span><div><b>${S.stats.lecons}</b><small>leçons terminées</small></div></div>
      <div class="stat-carte"><span class="e">🎯</span><div><b>${precision} %</b><small>de bonnes réponses</small></div></div>
      <div class="stat-carte"><span class="e">${LIGUES[S.ligue.niveau].e}</span><div><b>${LIGUES[S.ligue.niveau].nom}</b><small>ligue actuelle</small></div></div>
      <div class="stat-carte"><span class="e">💯</span><div><b>${S.stats.parfaites}</b><small>leçons sans faute</small></div></div>
    </div>
    <h2 class="section-titre">Tes 7 derniers jours</h2>
    <div class="carte"><div class="graphe">${jours.map((x, i) => `<div class="col${i === 6 ? ' auj' : ''}"><span class="v">${x.xp}</span><div class="bar" style="height:${Math.round(100 * x.xp / max)}%"></div><span class="j">${nomJour(x.d)}</span></div>`).join('')}</div></div>
    <h2 class="section-titre">Succès (${SUCCES.filter(x => S.succes[x.id]).length}/${SUCCES.length})</h2>
    <div class="succes-grille">${SUCCES.map(x => `<div class="succes${S.succes[x.id] ? '' : ' bloque'}"><div class="e">${x.e}</div><b>${x.nom}</b><small>${x.desc}</small></div>`).join('')}</div>
    ${carteCompte()}
    <h2 class="section-titre">Réglages</h2>
    <div class="carte">
      <div class="reglage"><span>Pseudo</span><input type="text" id="reg-nom" maxlength="20" value="${esc(S.nom)}" placeholder="Ton pseudo"></div>
      <div class="reglage"><span>Objectif quotidien</span><select id="reg-objectif">${[10, 20, 30, 50].map(v => `<option value="${v}" ${S.objectif === v ? 'selected' : ''}>${v} XP</option>`).join('')}</select></div>
      <div class="reglage"><span>Thème</span><select id="reg-theme">${[['auto', 'Automatique'], ['light', 'Clair'], ['dark', 'Sombre']].map(([v, n]) => `<option value="${v}" ${S.theme === v ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
      <div class="reglage"><span>Sons</span><button class="interrupteur${S.son ? ' on' : ''}" data-action="son" aria-label="Activer les sons" aria-pressed="${S.son}"></button></div>
      <div class="reglage" style="border:0"><span>Recommencer de zéro</span><button class="btn btn-petit btn-fantome" data-action="reset">Effacer</button></div>
    </div>`;
}

/* ===== Modales d'info ===== */
function infoVies() {
  majVies();
  const plein = S.vies >= MAX_VIES;
  modale(`<div class="gros-emoji">${'❤️'.repeat(S.vies)}${'🤍'.repeat(MAX_VIES - S.vies)}</div>
    <h2>${plein ? 'Vies au maximum !' : `${S.vies} vie${S.vies > 1 ? 's' : ''} sur ${MAX_VIES}`}</h2>
    <p>${plein ? 'Tu perds une vie à chaque erreur pendant les leçons.' : `Prochaine vie dans <b>${duree(prochaineVie())}</b>. Tu en récupères aussi une à chaque entraînement.`}</p>
    <div class="modale-boutons">
      ${plein ? '' : `<button class="btn btn-bleu" data-action="acheter" data-item="vies" ${S.gemmes < PRIX.vies ? 'disabled' : ''}>Tout recharger · 💎 ${PRIX.vies}</button>
      <button class="btn btn-blanc" data-action="vue" data-vue="entrainement">S'entraîner (+1 ❤️)</button>`}
      <button class="lien" data-action="fermer">Fermer</button></div>`);
}
function infoSerie() {
  const lundi = lundiDe();
  const semaine = JOURS_COURTS.map((n, i) => { const d = decaleJour(lundi, i); return { n, oui: (S.xpJours[d] || 0) > 0, auj: d === jour() }; });
  modale(`<div class="gros-feu">🔥</div><div class="gros-chiffre">${S.serie}</div>
    <h2>jour${S.serie > 1 ? 's' : ''} de suite</h2>
    <p>${serieAujourdhui() ? 'Tu as déjà codé aujourd\'hui. Reviens demain !' : 'Fais une leçon aujourd\'hui pour garder ta série !'}</p>
    <div class="semaine">${semaine.map(x => `<div class="j"><div class="pt${x.oui ? ' oui' : ''}${x.auj ? ' auj' : ''}">${x.oui ? '✔' : ''}</div>${x.n}</div>`).join('')}</div>
    <p style="margin-top:10px">🧊 Gels de série : <b>${S.gels}</b>/2 · Record : <b>${S.serieMax}</b></p>
    <div class="modale-boutons"><button class="btn" data-action="fermer">OK</button></div>`);
}
function choisirCours() {
  modale(`<h2>Changer de cours</h2><p>Ta progression est gardée pour chaque cours.</p>
    <div class="grille-choix">${COURS.map(c => `<button class="carte-choix${c.id === S.coursActif ? ' selection' : ''}" data-action="set-cours" data-id="${c.id}">
      <span class="e">${c.emoji}</span><span><b>${esc(c.nom)}</b><small>${pourcentCours(c)} % terminé</small></span></button>`).join('')}</div>
    <div class="modale-boutons"><button class="lien" data-action="fermer">Fermer</button></div>`, { large: false });
}
function guide(ui) {
  const c = C(), u = c.unites[ui];
  modale(`<div class="exo-type">📖 Guide · Unité ${ui + 1}</div><h2>${esc(u.titre)}</h2><p>Tout ce qu'il faut retenir de cette unité.</p>
    ${u.lecons.map(l => `<div class="guide-lecon"><h3>${esc(l.titre)}</h3><p class="cours-texte" style="font-size:16px;color:var(--texte)">${l.cours.texte}</p>
      ${l.cours.code ? blocCode(l.cours.code, l.cours.lang || c.lang) : ''}${l.cours.sortie ? `<div class="sortie-titre">Résultat</div><div class="sortie-bloc">${esc(l.cours.sortie)}</div>` : ''}</div>`).join('')}
    <div class="modale-boutons"><button class="btn" data-action="fermer">Compris !</button></div>`, { large: true });
}
function ouvrirCoffre(ui) {
  const c = C(), u = c.unites[ui];
  const ouvert = !!(S.coffres[c.id] && S.coffres[c.id][ui]);
  const toutFait = u.lecons.every((_, li) => fait(c.id, ui + '-' + li));
  if (ouvert) { toast('✨', 'Coffre déjà ouvert', 'Continue vers l\'unité suivante !'); return; }
  if (!toutFait) { modale(`<div class="gros-emoji">🎁</div><h2>Coffre verrouillé</h2><p>Termine toutes les leçons de l'unité « ${esc(u.titre)} » pour l'ouvrir.</p><div class="modale-boutons"><button class="btn" data-action="fermer">OK</button></div>`); return; }
  S.coffres[c.id] = S.coffres[c.id] || {};
  S.coffres[c.id][ui] = true;
  const gain = 30 + Math.floor(Math.random() * 21);
  S.gemmes += gain;
  sauver(); son('coffre'); confettis(50);
  modale(`<div class="gros-emoji" style="animation:pop .5s">🎁✨</div><h2>Coffre ouvert !</h2><p>Bravo, tu as fini l'unité « ${esc(u.titre)} ».</p>
    <div style="font-size:40px;font-weight:700;color:var(--bleu)">+${gain} 💎</div>
    <div class="modale-boutons"><button class="btn" data-action="fermer-rendre">Génial</button></div>`);
  verifierSucces();
}
function acheter(id) {
  majVies();
  const prix = PRIX[id];
  if (S.gemmes < prix) { toast('💎', 'Pas assez de gemmes', 'Fais des leçons pour en gagner !'); return; }
  if (id === 'vies') { if (S.vies >= MAX_VIES) return; S.vies = MAX_VIES; S.viesMaj = null; son('vie'); toast('❤️', 'Vies rechargées !'); }
  if (id === 'gel') { if (S.gels >= 2) return; S.gels++; toast('🧊', 'Gel de série acheté', 'Il protégera ta série si tu rates un jour.'); }
  if (id === 'boost') { if (boostActif()) return; S.boostFin = Date.now() + 15 * 60 * 1000; toast('⚡', 'Potion XP ×2 activée', 'Pendant 15 minutes !'); }
  S.gemmes -= prix;
  sauver();
}

/* ===== Gestion des clics ===== */
const ACTIONS = {
  'vue': b => { vue = b.dataset.vue; noeudOuvert = null; fermerModale(); doitDefiler = vue === 'apprendre'; rendre(); window.scrollTo(0, 0); },
  'fermer': () => fermerModale(),
  'fermer-rendre': () => { fermerModale(); rendre(); },
  'acc-suivant': () => { accueil.etape++; rendre(); },
  'acc-cours': b => { const id = b.dataset.id; accueil.cours = accueil.cours.includes(id) ? accueil.cours.filter(x => x !== id) : [...accueil.cours, id]; son('clic'); rendre(); },
  'acc-objectif': b => { accueil.objectif = +b.dataset.v; son('clic'); rendre(); },
  'acc-fin': () => {
    S.nom = ($('#acc-nom').value || '').trim().slice(0, 20);
    S.coursActif = accueil.cours[0]; S.objectif = accueil.objectif; S.debut = jour();
    S.page.cours = accueil.cours.slice(); // la page perso mélange les cours choisis au départ
    sauver(); doitDefiler = true; rendre();
  },
  'choisir-cours': () => choisirCours(),
  'continuer-cours': b => {
    const c = coursParId(b.dataset.id); const k = prochaineLecon(c);
    S.coursActif = c.id; sauver(); vue = 'apprendre'; noeudOuvert = null; doitDefiler = true; rendre();
    if (k !== null) lancerLecon(k);
  },
  // choisir les cours qui composent la page (au moins un) : 1 cours = page de ce cours, 2 ou 3 = page mélangée
  'page-cours': b => {
    const id = b.dataset.id, ids = coursDeLaPage();
    const nouveaux = ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id];
    if (!nouveaux.length) { toast('🧩', 'Garde au moins un cours dans ta page'); return; }
    S.page.cours = COURS.map(c => c.id).filter(x => nouveaux.includes(x));
    sauver(); son('clic'); rendre();
  },
  'debloquer': b => {
    const m = morceauDeLecon(b.dataset.c, b.dataset.k);
    S.coursActif = m.c; sauver(); vue = 'apprendre'; doitDefiler = true;
    const k = leconsPlates(coursParId(m.c)).findIndex(p => p.cle === m.k);
    noeudOuvert = k; rendre();
    const n = $(`.noeud[data-k="${k}"]`); if (n) n.scrollIntoView({ block: 'center' });
  },
  'page-perso': () => personnaliserPage(),
  'page-couleur': b => { $$('.pastille').forEach(x => x.classList.toggle('on', x === b)); },
  'page-perso-ok': () => {
    S.page.devise = $('#pp-devise').value.trim().slice(0, 80);
    S.page.passions = $$('.pp-passion').map(i => i.value.trim().slice(0, 40)).filter(Boolean);
    const p = $('.pastille.on');
    if (p) { S.page.couleurs = { ...(S.page.couleurs || {}), [coursDeLaPage().join('+')]: p.dataset.c }; }
    sauver(); fermerModale(); rendre(); toast('🧩', 'Ta page est à jour !');
  },
  'page-telecharger': () => telechargerPage(),
  'set-cours': b => { S.coursActif = b.dataset.id; noeudOuvert = null; sauver(); fermerModale(); vue = 'apprendre'; doitDefiler = true; rendre(); },
  'info-vies': () => infoVies(),
  'info-serie': () => infoSerie(),
  'noeud': b => { const k = +b.dataset.k; noeudOuvert = noeudOuvert === k ? null : k; son('clic'); $('#vue').innerHTML = vueApprendre(); },
  'lancer': b => { noeudOuvert = null; lancerLecon(+b.dataset.k); },
  'coffre': b => ouvrirCoffre(+b.dataset.u),
  'trophee': () => { confettis(); modale(`<div class="gros-emoji">🏆</div><h2>Cours terminé !</h2><p>Tu as fini tout le cours ${esc(C().nom)}. Tu es un vrai codeur ! Essaie un autre langage ?</p><div class="modale-boutons"><button class="btn" data-action="choisir-cours">Choisir un cours</button></div>`); },
  'guide': b => guide(+b.dataset.u),
  'entr-erreurs': () => lancerEntrainement('revision'),
  'entr-express': () => lancerEntrainement('express'),
  'entr-chrono': () => lancerEntrainement('chrono'),
  'acheter': b => { acheter(b.dataset.item); if ($('.voile')) fermerModale(); rendre(); },
  'tenue': b => {
    const t = TENUES.find(x => x.id === b.dataset.id);
    if (!S.tenues.includes(t.id)) {
      if (S.gemmes < t.prix) return;
      S.gemmes -= t.prix; S.tenues.push(t.id); son('coffre'); toast('🕶️', `Tenue ${t.nom} achetée !`);
    }
    S.tenue = t.id; if ($('.voile')) fermerModale(); sauver(); rendre(); verifierSucces();
  },
  'cosm-onglet': b => { ongletCosm = b.dataset.id; rendre(); },
  'cosm-acheter': b => {
    const o = LINKCODE_COSM.PAR_ID[b.dataset.id];
    if (!o || o.r === 'special' || LINKCODE_COSM.possede(S, o.id) || S.gemmes < o.prix) return;
    S.gemmes -= o.prix; S.cosm = S.cosm || []; S.cosm.push(o.id);
    S.equipe = { ...(S.equipe || {}), [o.slot]: o.id };
    son('coffre'); toast('🛍️', `${o.nom} acheté !`, 'Bip le porte déjà.');
    sauver(); rendre(); verifierSucces();
  },
  'cosm-porter': b => {
    const o = LINKCODE_COSM.PAR_ID[b.dataset.id];
    if (!o || !LINKCODE_COSM.possede(S, o.id)) return;
    S.equipe = { ...(S.equipe || {}), [o.slot]: o.id };
    if ($('.voile')) fermerModale();
    son('clic'); sauver(); rendre();
  },
  'cosm-enlever': b => { const e = { ...(S.equipe || {}) }; delete e[b.dataset.slot]; S.equipe = e; son('clic'); sauver(); rendre(); },
  'cosm-tout-enlever': () => { S.equipe = {}; son('clic'); sauver(); rendre(); },
  'cosm-surprise': () => {
    const C = LINKCODE_COSM, o = C.tirage(S);
    if (!o || S.gemmes < C.PRIX_SURPRISE) return;
    S.gemmes -= C.PRIX_SURPRISE;
    if (o.slot === 'couleur') S.tenues.push(o.id); else { S.cosm = S.cosm || []; S.cosm.push(o.id); }
    sauver(); son('coffre'); confettis(o.r === 'legendaire' ? 90 : o.r === 'epique' ? 60 : 35);
    const look = o.slot === 'couleur' ? { ...(S.equipe || {}), couleur: o.id } : { ...(S.equipe || {}), couleur: S.tenue, [o.slot]: o.id };
    modale(`<div class="surprise r-${o.r}">${bip('wow', 'saute', look)}</div><h2>${esc(o.nom)}</h2>
      <p><span class="cosm-rarete r-${o.r}">${C.RARETES[o.r].nom}</span> · ${esc((C.EMPLACEMENTS.find(e => e.id === o.slot) || {}).nom || '')}</p>
      <div class="modale-boutons">${o.slot === 'couleur' ? `<button class="btn" data-action="tenue" data-id="${o.id}">Porter maintenant</button>` : `<button class="btn" data-action="cosm-porter" data-id="${o.id}">Porter maintenant</button>`}
      <button class="btn btn-blanc" data-action="fermer">Plus tard</button></div>`);
    rendre(); verifierSucces();
  },
  'son': () => { S.son = !S.son; sauver(); rendre(); son('clic'); },
  'reset': () => modale(`${bip('triste')}<h2>Tout effacer ?</h2><p>Ta progression, tes XP, tes gemmes et tes succès seront supprimés de ce navigateur. Impossible d'annuler.</p>
    <div class="modale-boutons"><button class="btn btn-rouge" data-action="reset-ok">Oui, tout effacer</button><button class="btn btn-blanc" data-action="fermer">Non, garder</button></div>`),
  'reset-ok': () => { try { localStorage.removeItem(CLE); } catch (e) { /* rien */ } S = defaut(); accueil = { etape: 0, cours: [], objectif: 20 }; vue = 'apprendre'; fermerModale(); rendre(); },
  'quitter-lecon': () => demanderQuitter(),
  'quitter-ok': () => { fermerModale(); fermerLecon(); },
  'recharger-lecon': () => {
    if (S.gemmes < PRIX.vies) return;
    S.gemmes -= PRIX.vies; S.vies = MAX_VIES; S.viesMaj = null; sauver(); son('vie'); fermerModale();
    majHautLecon();
    if (L && L.apresRecharge) { const f = L.apresRecharge; L.apresRecharge = null; f(); }
  },
  'sans-vies-entrainement': () => { fermerModale(); fermerLecon(); vue = 'entrainement'; rendre(); },
  'sans-vies-quitter': () => { fermerModale(); fermerLecon(); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-action]');
  if (b && !b.disabled && ACTIONS[b.dataset.action]) { ACTIONS[b.dataset.action](b, e); return; }
  // clic ailleurs : refermer la bulle d'une leçon
  if (noeudOuvert !== null && vue === 'apprendre' && !e.target.closest('.pop') && !e.target.closest('#lecon-zone, #modale-zone')) {
    noeudOuvert = null; const v = $('#vue'); if (v) v.innerHTML = vueApprendre();
  }
});
document.addEventListener('change', e => {
  if (e.target.id === 'reg-nom') { S.nom = e.target.value.trim().slice(0, 20); sauver(); }
  if (e.target.id === 'reg-objectif') { S.objectif = +e.target.value; sauver(); rendre(); }
  if (e.target.id === 'reg-theme') { S.theme = e.target.value; sauver(); rendre(); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('.voile') && $('.voile').dataset.fermable) { fermerModale(); return; }
  if (e.key === 'Enter' && e.target.id === 'acc-nom') { ACTIONS['acc-fin'](); return; }
  if (!L || $('.voile')) return;
  const dansChamp = e.target.matches('textarea, input');
  if (e.key === 'Enter' && !dansChamp) { e.preventDefault(); $('#btn-principal') && $('#btn-principal').click(); return; }
  if (e.key === 'Enter' && e.target.matches('input.saisie')) { e.preventDefault(); $('#btn-principal').click(); return; }
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); $('#btn-principal').click(); return; }
  if (!dansChamp && /^[1-9]$/.test(e.key) && L.etape === 'repondre') {
    const b = $$('#exo .choix')[+e.key - 1];
    if (b) b.click();
  }
});

/* ======================================================================
   LEÇONS
   ====================================================================== */
let L = null;
let minuteurChrono = null;

function lancerLecon(k) {
  const c = C(), p = leconsPlates(c)[k];
  if (!p || etatLecon(c, k, leconsPlates(c)) === 'verrou') return;
  majVies();
  const exos = p.l.exos.map((e, i) => ({ e, ref: { c: c.id, u: p.ui, l: p.li, i } }));
  demarrer({ mode: 'normal', cid: c.id, lang: c.lang, cle: p.cle, titre: p.l.titre, cours: p.l.cours, rejoue: fait(c.id, p.cle), exos });
}
function lancerEntrainement(type) {
  const c = C();
  let exos = [];
  if (type === 'revision') {
    exos = S.erreurs.map(r => {
      const co = coursParId(r.c);
      const l = co && co.unites[r.u] && co.unites[r.u].lecons[r.l];
      return l && l.exos[r.i] ? { e: l.exos[r.i], lang: co.lang, ref: r } : null;
    }).filter(Boolean);
    exos = melange(exos).slice(0, 8);
  } else if (type === 'express') {
    exos = melange(exosFaitsTous()).slice(0, 8);
  } else {
    exos = melange(exosFaitsTous(['qcm', 'sortie', 'trou']));
    while (exos.length && exos.length < 40) exos = exos.concat(melange(exos)).slice(0, 40);
  }
  if (!exos.length) { toast('🤔', 'Rien à réviser pour l\'instant'); return; }
  demarrer({ mode: type, cid: c.id, lang: c.lang, titre: type === 'chrono' ? 'Défi chrono' : 'Entraînement', exos });
}

function demarrer(opts) {
  if (opts.mode === 'normal' && S.vies <= 0) {
    modaleSansVies(() => demarrer(opts), true);
    return;
  }
  L = {
    ...opts, file: opts.exos.map((x, id) => ({ ...x, id, essais: 0 })), total: opts.exos.length,
    faits: 0, fautes: 0, justes: 0, combo: 0, comboMax: 0, debut: Date.now(), etape: null, r: null,
    chronoFin: opts.mode === 'chrono' ? Date.now() + 60000 : 0
  };
  const z = $('#lecon-zone');
  const enChrono = L.mode === 'chrono';
  z.innerHTML = `<div class="lecon" id="lecon">
    <div class="lecon-haut">
      <button class="lecon-fermer" data-action="quitter-lecon" aria-label="Quitter la leçon">✕</button>
      <div class="progress${enChrono ? ' chrono' : ''}"><div class="progress-rempl" id="prog" style="width:${enChrono ? 100 : 0}%"></div></div>
      <div class="lecon-vies${L.mode !== 'normal' ? ' bleu' : ''}" id="lecon-vies"></div>
    </div>
    <div class="lecon-corps" id="lecon-corps"><div class="exo" id="exo"></div></div>
    <div class="lecon-bas" id="lecon-bas"><div class="bas-interne">
      <div class="retour" id="retour"></div>
      <div class="bas-boutons"><button class="btn btn-fantome" id="btn-passer">Passer</button><button class="btn btn-vert" id="btn-principal" disabled>Vérifier</button></div>
    </div></div>
  </div>`;
  document.body.classList.add('bloque');
  $('#btn-principal').onclick = boutonPrincipal;
  $('#btn-passer').onclick = passer;
  majHautLecon();
  if (enChrono) {
    clearInterval(minuteurChrono);
    minuteurChrono = setInterval(() => {
      if (!L) return clearInterval(minuteurChrono);
      const reste = L.chronoFin - Date.now();
      $('#prog').style.width = Math.max(0, 100 * reste / 60000) + '%';
      majHautLecon();
      if (reste <= 0) { clearInterval(minuteurChrono); if (L.etape !== 'fin') finLecon(); }
    }, 250);
  }
  if (L.cours) afficherCours(); else suivant();
}
function majHautLecon() {
  const v = $('#lecon-vies');
  if (!v || !L) return;
  if (L.mode === 'chrono') v.innerHTML = `⏱️ ${Math.max(0, Math.ceil((L.chronoFin - Date.now()) / 1000))}`;
  else if (L.mode === 'normal') v.innerHTML = `❤️ ${S.vies}`;
  else v.innerHTML = L.mode === 'test' ? '🧪 Test' : '💪 ∞';
}
function majProgression() {
  if (!L || L.mode === 'chrono') return;
  $('#prog').style.width = Math.round(100 * L.faits / L.total) + '%';
}
function fermerLecon() {
  clearInterval(minuteurChrono);
  L = null;
  $('#lecon-zone').innerHTML = '';
  document.body.classList.remove('bloque');
  rendre();
}
function demanderQuitter() {
  if (!L) return;
  if (L.etape === 'fin' || (L.faits === 0 && L.fautes === 0)) { fermerLecon(); return; }
  modale(`${bip('triste')}<h2>Tu pars déjà ?</h2><p>Si tu quittes maintenant, tu perdras ta progression dans cette leçon.</p>
    <div class="modale-boutons"><button class="btn" data-action="fermer">Continuer à apprendre</button><button class="btn btn-fantome" data-action="quitter-ok">Quitter</button></div>`);
}
function modaleSansVies(reprendre, avantDebut = false) {
  if (L) L.apresRecharge = reprendre;
  else window.__reprise = reprendre;
  modale(`${bip('triste')}<h2>Plus de vies !</h2><p>Recharge tes vies pour continuer, ou entraîne-toi : l'entraînement ne coûte pas de vie et t'en rend une. Prochaine vie dans ${duree(prochaineVie())}.</p>
    <div class="modale-boutons">
      <button class="btn btn-bleu" data-action="${avantDebut ? 'recharger-debut' : 'recharger-lecon'}" ${S.gemmes < PRIX.vies ? 'disabled' : ''}>Recharger · 💎 ${PRIX.vies}</button>
      <button class="btn btn-blanc" data-action="sans-vies-entrainement">S'entraîner</button>
      <button class="lien" data-action="${avantDebut ? 'fermer' : 'sans-vies-quitter'}">${avantDebut ? 'Plus tard' : 'Quitter la leçon'}</button></div>`, { fermable: avantDebut });
}
ACTIONS['recharger-debut'] = () => {
  if (S.gemmes < PRIX.vies) return;
  S.gemmes -= PRIX.vies; S.vies = MAX_VIES; S.viesMaj = null; sauver(); son('vie'); fermerModale(); rendre();
  const f = window.__reprise; window.__reprise = null; if (f) f();
};

/* ----- Pied de leçon ----- */
function pied(etat, html = '') {
  const bas = $('#lecon-bas');
  bas.className = 'lecon-bas' + (etat ? ' ' + etat : '');
  $('#retour').innerHTML = html;
}
function boutonPrincipal() {
  if (!L) return;
  if (L.etape === 'cours') { L.cours = null; suivant(); }
  else if (L.etape === 'repondre') verifier();
  else if (L.etape === 'corrige') continuer();
  else if (L.etape === 'fin') L.apresFin();
}
function majBouton() {
  if (!L || L.etape !== 'repondre') return;
  $('#btn-principal').disabled = !L.r.pret();
}

/* ----- Carte de cours (nouvelle notion) ----- */
function afficherCours() {
  L.etape = 'cours';
  const c = L.cours;
  $('#exo').innerHTML = `<div class="cours-carte">
    <div class="exo-type">✨ Nouvelle notion</div>
    <div class="cours-tete">${bip('heureux', 'flotte')}<div class="bulle">${esc(L.titre)} : regarde bien, c'est la clé de cette leçon !</div></div>
    <div class="cours-texte">${c.texte}</div>
    ${c.code ? blocCode(c.code, c.lang || L.lang) : ''}
    ${c.sortie ? `<div><div class="sortie-titre">Ce que ça affiche</div><div class="sortie-bloc">${esc(c.sortie)}</div></div>` : ''}
  </div>`;
  pied('');
  $('#btn-passer').style.visibility = 'hidden';
  const b = $('#btn-principal'); b.disabled = false; b.textContent = 'Compris !'; b.className = 'btn';
}

/* ----- Enchaînement des exercices ----- */
function suivant() {
  if (!L) return;
  if (L.mode === 'chrono' && Date.now() >= L.chronoFin) return finLecon();
  if (!L.file.length) return finLecon();
  L.item = L.file[0];
  L.etape = 'repondre';
  const e = L.item.e;
  const lang = e.lang || L.item.lang || L.lang;
  const zone = $('#exo');
  zone.innerHTML = '';
  zone.style.animation = 'none'; void zone.offsetWidth; zone.style.animation = '';
  L.r = RENDUS[e.t](e, zone, lang);
  pied('');
  const passer = $('#btn-passer');
  passer.style.visibility = (e.t === 'paires') ? 'hidden' : 'visible';
  const b = $('#btn-principal'); b.textContent = 'Vérifier'; b.className = 'btn btn-vert';
  majBouton(); majProgression(); majHautLecon();
  $('#lecon-corps').scrollTop = 0;
  const champ = zone.querySelector('input.saisie, textarea');
  if (champ && window.matchMedia('(min-width: 720px)').matches) setTimeout(() => champ.focus(), 50);
}
async function verifier() {
  if (!L || L.etape !== 'repondre' || !L.r.pret()) return;
  L.etape = 'attente';
  $('#btn-principal').disabled = true;
  let res;
  try { res = await L.r.corriger(); } catch (err) { res = { ok: false, msg: 'Oups, erreur de vérification.', solution: '' }; }
  if (!L || L.etape !== 'attente') return;
  appliquerResultat(res);
}
function passer() {
  if (!L || L.etape !== 'repondre') return;
  appliquerResultat({ ok: false, passe: true, solution: L.r.solution() });
}
function appliquerResultat(res) {
  const item = L.file.shift();
  const e = item.e;
  const compte = L.mode !== 'test'; // le mode test (panel admin) ne touche pas aux stats
  if (compte) S.stats.exos++;
  if (res.ok) {
    L.faits++; L.justes++; L.combo++;
    L.comboMax = Math.max(L.comboMax, L.combo);
    if (compte) {
      S.stats.justes++;
      S.stats.comboMax = Math.max(S.stats.comboMax, L.combo);
    }
    if (L.mode === 'revision') { retirerErreur(item.ref); S.stats.corrigees++; }
    son('ok');
    const combos = { 3: '3 d\'affilée !', 5: '5 d\'affilée ! 🔥', 10: '10 d\'affilée ! Incroyable 🤯', 15: '15 d\'affilée ! Machine 🤖', 20: '20 d\'affilée ! Légende 👑' };
    const titre = combos[L.combo] || hasard(['Excellent !', 'Bien joué !', 'Parfait !', 'Génial !', 'Bravo !', 'Super !', 'Trop fort !']);
    pied('ok', `<div class="rond">✅</div><div><h3>${titre}</h3>${res.msg ? `<p class="expl">${esc(res.msg)}</p>` : ''}${e.expl ? `<p class="expl">${esc(e.expl)}</p>` : ''}</div>`);
  } else {
    L.fautes++; L.combo = 0;
    if (L.mode === 'normal') { perdreVie(); ajouterErreur(item.ref); const v = $('#lecon-vies'); v.classList.remove('anim'); void v.offsetWidth; v.classList.add('anim'); }
    item.essais++;
    if (L.mode === 'chrono') { /* on passe à la suite */ }
    else if (L.mode === 'normal' || item.essais < 2) L.file.push(item);
    else L.faits++; // en entraînement, on n'insiste pas plus de 2 fois
    son('ko');
    pied('ko', `<div class="rond">❌</div><div><h3>${res.passe ? 'On regarde la réponse' : 'Pas tout à fait…'}</h3>
      ${res.msg ? `<p class="expl">${esc(res.msg)}</p>` : ''}
      ${res.solution ? `<p class="expl" style="margin-top:6px"><b>Bonne réponse :</b></p><div class="sol">${esc(res.solution)}</div>` : ''}
      ${e.expl ? `<p class="expl">${esc(e.expl)}</p>` : ''}</div>`);
  }
  sauver();
  majHautLecon(); majProgression();
  L.etape = 'corrige';
  $('#btn-passer').style.visibility = 'hidden';
  const b = $('#btn-principal');
  b.disabled = false; b.textContent = 'Continuer'; b.className = 'btn ' + (res.ok ? 'btn-vert' : 'btn-rouge');
  b.focus();
  $$('#exo button, #exo textarea, #exo input').forEach(x => { if (!x.closest('.editeur-barre')) x.disabled = true; });
}
function continuer() {
  if (L.mode === 'normal' && S.vies <= 0 && L.file.length) {
    modaleSansVies(() => suivant());
    return;
  }
  suivant();
}
const cleRef = r => `${r.c}|${r.u}|${r.l}|${r.i}`;
function ajouterErreur(ref) {
  if (!ref) return;
  const k = cleRef(ref);
  S.erreurs = S.erreurs.filter(r => cleRef(r) !== k);
  S.erreurs.push(ref);
  if (S.erreurs.length > 60) S.erreurs.shift();
}
function retirerErreur(ref) { if (!ref) return; const k = cleRef(ref); S.erreurs = S.erreurs.filter(r => cleRef(r) !== k); }

/* ----- Fin de leçon ----- */
function finLecon() {
  if (!L || L.etape === 'fin') return;
  clearInterval(minuteurChrono);
  L.etape = 'fin';
  const tempsMs = Date.now() - L.debut;
  const essais = L.justes + L.fautes;
  const precision = essais ? Math.round(100 * L.justes / essais) : 100;
  const parfait = L.fautes === 0 && L.justes > 0;
  if (L.mode === 'test') {
    // leçon lancée depuis le panel admin : aucune récompense, aucune progression
    son('fin'); pied(''); $('#btn-passer').style.visibility = 'hidden';
    $('#exo').innerHTML = `<div class="fin">${bip('clin', 'saute')}<h1>Test terminé</h1><p>${esc(L.titre)} · mode test : rien n'a été enregistré.</p>
      <div class="fin-stats"><div class="fin-stat" style="--k:var(--vert)"><div class="tt">Précision</div><div class="vv">🎯 ${precision}%</div></div>
      <div class="fin-stat" style="--k:var(--rouge)"><div class="tt">Erreurs</div><div class="vv">❌ ${L.fautes}</div></div>
      <div class="fin-stat" style="--k:var(--bleu)"><div class="tt">Temps</div><div class="vv">⏱️ ${duree(tempsMs)}</div></div></div></div>`;
    $('#prog').style.width = '100%';
    const bt = $('#btn-principal'); bt.disabled = false; bt.textContent = 'Fermer'; bt.className = 'btn'; bt.focus();
    L.apresFin = () => { fermerLecon(); };
    return;
  }
  let xp = 0, gemmes = 0, vie = false;
  if (L.mode === 'normal') {
    xp = (L.rejoue ? 5 : 10) + (parfait ? 5 : 0);
    gemmes = (L.rejoue ? 2 : 5) + (parfait ? 5 : 0);
    S.progres[L.cid] = S.progres[L.cid] || {};
    const ancien = S.progres[L.cid][L.cle];
    S.progres[L.cid][L.cle] = { fois: (ancien ? ancien.fois : 0) + 1, meilleur: Math.max(ancien ? ancien.meilleur : 0, precision), date: jour() };
    S.stats.lecons++;
    if (parfait) S.stats.parfaites++;
  } else if (L.mode === 'chrono') {
    xp = Math.max(1, L.justes * 2);
    gemmes = Math.floor(L.justes / 3);
    S.stats.chronoMax = Math.max(S.stats.chronoMax, L.justes);
  } else {
    xp = 5 + L.justes;
    gemmes = 3;
  }
  if (L.mode !== 'normal' && S.vies < MAX_VIES) { gagnerVie(1); vie = true; }
  if (new Date().getHours() >= 21) S.stats.nuit = true;
  const objectifAvant = xpDuJour() >= S.objectif;
  const xpGagne = gagnerXP(xp);
  S.gemmes += gemmes;
  const serieMontee = avancerSerie();
  const objectifAtteint = !objectifAvant && xpDuJour() >= S.objectif;
  sauver();

  son('fin'); confettis(parfait ? 90 : 55);
  pied('');
  $('#btn-passer').style.visibility = 'hidden';
  const titre = L.mode === 'chrono' ? 'Temps écoulé !' : parfait ? 'Leçon parfaite !' : L.mode === 'normal' ? 'Leçon terminée !' : 'Entraînement terminé !';
  const boites = L.mode === 'chrono'
    ? [['--k:var(--or)', 'XP', `⚡ ${xpGagne}`], ['--k:var(--vert)', 'Bonnes rép.', `🎯 ${L.justes}`], ['--k:var(--bleu)', 'Record', `🏅 ${S.stats.chronoMax}`]]
    : [['--k:var(--or)', 'XP gagnée', `⚡ ${xpGagne}`], ['--k:var(--vert)', parfait ? 'Parfait' : 'Précision', `🎯 ${precision}%`], ['--k:var(--bleu)', 'Temps', `⏱️ ${duree(tempsMs)}`]];
  $('#exo').innerHTML = `<div class="fin">${bip(parfait || L.mode === 'chrono' ? 'heureux' : 'clin', 'saute')}
    <h1>${titre}</h1>
    <p>${gemmes ? `+${gemmes} 💎` : ''}${vie ? ' · +1 ❤️' : ''}${boostActif() ? ' · XP doublée ⚡' : ''}</p>
    <div class="fin-stats">${boites.map(([k, t, v]) => `<div class="fin-stat" style="${k}"><div class="tt">${t}</div><div class="vv">${v}</div></div>`).join('')}</div>
  </div>`;
  $('#prog').style.width = '100%';
  const b = $('#btn-principal'); b.disabled = false; b.textContent = 'Continuer'; b.className = 'btn';
  b.focus();
  const nouveauMorceau = L.mode === 'normal' && !L.rejoue ? morceauDeLecon(L.cid, L.cle) : null;
  const suite = () => {
    if (serieMontee || objectifAtteint) ecranSerie(objectifAtteint);
    else terminer();
  };
  L.apresFin = () => nouveauMorceau ? ecranMorceau(nouveauMorceau, suite) : suite();
}
function ecranMorceau(m, suite) {
  // le morceau va dans la page (mélangée ou non) si son cours en fait partie, sinon dans la page de son cours
  const ids = coursDeLaPage().includes(m.c) ? coursDeLaPage() : [m.c];
  const nomPage = ids.map(id => coursParId(id).nom).join(' + ');
  const n = morceauxDebloques(ids).length, total = morceauxDeLaPage(ids).length;
  const complete = n === total;
  const autocollant = m.type === 'autocollant';
  son(complete ? 'coffre' : 'succes');
  confettis(complete ? 140 : 35);
  $('#exo').innerHTML = `<div class="fin">
    <div class="gros-emoji" style="animation:pop .5s">${complete ? '🏆' : autocollant ? '📒' : '🧩'}</div>
    <h1 style="color:var(--primaire-t)">${complete ? 'Ta page est complète !' : autocollant ? 'Nouvel autocollant pour ta page !' : 'Nouveau morceau pour ta page !'}</h1>
    <div class="morceau-gagne"><span class="e">${m.e}</span><div><b>${esc(m.nom)}</b><small>${esc(m.desc)} · ${coursParId(m.c).emoji} ${esc(coursParId(m.c).nom)}</small></div></div>
    <div class="objectif-mini" style="width:100%"><div class="barre violet"><div style="width:${Math.round(100 * n / total)}%"></div></div><small>${n}/${total}</small></div>
    <p>${complete ? `Tu as terminé toutes les leçons de ta page ${esc(nomPage)} : elle est entière ! Va la voir et télécharge-la 🎉` : `Plus que ${total - n} morceau${total - n > 1 ? 'x' : ''} pour finir ta page ${esc(nomPage)}.`}</p>
  </div>`;
  const bp = $('#btn-passer');
  bp.style.visibility = 'visible'; bp.textContent = 'Voir ma page';
  bp.onclick = () => { vue = 'page'; terminer(); };
  L.apresFin = () => { bp.style.visibility = 'hidden'; bp.textContent = 'Passer'; bp.onclick = passer; suite(); };
}
function ecranSerie(objectifAtteint) {
  const lundi = lundiDe();
  const semaine = JOURS_COURTS.map((n, i) => { const d = decaleJour(lundi, i); return { n, oui: (S.xpJours[d] || 0) > 0, auj: d === jour() }; });
  const x = xpDuJour();
  $('#exo').innerHTML = `<div class="fin">
    <div class="gros-feu">🔥</div><div class="gros-chiffre">${S.serie}</div>
    <h1 style="color:var(--orange)">jour${S.serie > 1 ? 's' : ''} de suite !</h1>
    <div class="semaine">${semaine.map(j => `<div class="j"><div class="pt${j.oui ? ' oui' : ''}${j.auj ? ' auj' : ''}">${j.oui ? '✔' : ''}</div>${j.n}</div>`).join('')}</div>
    <p>${objectifAtteint ? `🎯 Objectif du jour atteint : ${x}/${S.objectif} XP !` : `Objectif du jour : ${Math.min(x, S.objectif)}/${S.objectif} XP`}</p>
    <p>${S.serie === 1 ? 'Reviens demain pour faire grandir ta série !' : 'Continue comme ça, ne casse pas la chaîne !'}</p>
  </div>`;
  if (objectifAtteint) confettis(40);
  L.apresFin = terminer;
}
function terminer() {
  doitDefiler = true;
  fermerLecon();
  verifierSucces();
}

/* ======================================================================
   TYPES D'EXERCICES
   Chaque type renvoie { pret(), corriger() → {ok, msg, solution}, solution() }
   ====================================================================== */
const ENTETES = {
  qcm: '🎯 Choisis la bonne réponse', ordre: '🧩 Remets dans l\'ordre', trou: '🕳️ Complète le code', paires: '🔗 Associe les paires',
  ecrire: '⌨️ Écris le code', sortie: '🖥️ Devine le résultat', code: '🚀 À toi de coder !', html: '🎨 Crée ta page'
};
const entete = (e, defaut) => `<div class="exo-type">${ENTETES[e.t]}</div><h2>${esc(e.q || defaut)}</h2>`;

const RENDUS = {
  qcm(e, z, lang) {
    const ordre = melange(e.choix.map((txt, i) => ({ txt, i })));
    z.innerHTML = entete(e, 'Choisis la bonne réponse') + (e.code ? blocCode(e.code, lang) : '') +
      `<div class="choix-liste">${ordre.map((o, n) => `<button class="choix${e.mono ? ' mono' : ''}" data-i="${o.i}"><span class="num">${n + 1}</span><span class="txt">${esc(o.txt)}</span></button>`).join('')}</div>`;
    let choisi = null;
    $$('.choix', z).forEach(b => b.onclick = () => {
      if (L.etape !== 'repondre') return;
      $$('.choix', z).forEach(x => x.classList.remove('selection'));
      b.classList.add('selection'); choisi = +b.dataset.i; son('clic'); majBouton();
    });
    return {
      pret: () => choisi !== null,
      solution: () => e.choix[e.r],
      corriger() {
        const ok = choisi === e.r;
        $$('.choix', z).forEach(b => { if (+b.dataset.i === e.r) b.classList.add('bon'); else if (+b.dataset.i === choisi) b.classList.add('mauvais'); b.classList.remove('selection'); });
        return { ok, solution: e.choix[e.r] };
      }
    };
  },

  ordre(e, z) {
    const lignes = !!e.lignes;
    const banque = melange([...e.rep, ...(e.pieges || [])].map((txt, id) => ({ txt, id })));
    const choisis = [];
    z.innerHTML = entete(e, 'Remets dans l\'ordre') +
      `<div class="zone-rep${lignes ? ' lignes' : ''}" id="zr"></div><div class="banque${lignes ? ' lignes' : ''}" id="bq"></div>`;
    const zr = $('#zr', z), bq = $('#bq', z);
    const dessiner = () => {
      zr.innerHTML = choisis.map(id => `<button class="puce" data-id="${id}">${esc(banque.find(x => x.id === id).txt)}</button>`).join('');
      bq.innerHTML = banque.map(x => `<button class="puce${choisis.includes(x.id) ? ' vide' : ''}" data-id="${x.id}">${esc(x.txt)}</button>`).join('');
      $$('.puce', zr).forEach(b => b.onclick = () => { if (L.etape !== 'repondre') return; choisis.splice(choisis.indexOf(+b.dataset.id), 1); son('clic'); dessiner(); majBouton(); });
      $$('.puce', bq).forEach(b => b.onclick = () => { if (L.etape !== 'repondre') return; choisis.push(+b.dataset.id); son('clic'); dessiner(); majBouton(); });
    };
    dessiner();
    const sol = () => e.sol || (lignes ? e.rep.join('\n') : joliCode(e.rep));
    return {
      pret: () => choisis.length > 0,
      solution: sol,
      corriger() {
        const rep = choisis.map(id => banque.find(x => x.id === id).txt);
        const bonnes = [e.rep, ...(e.alt || [])];
        const ok = bonnes.some(b => b.length === rep.length && b.every((t, i) => t === rep[i]));
        return { ok, solution: sol() };
      }
    };
  },

  trou(e, z, lang) {
    const morceaux = e.code.split('___');
    const nb = morceaux.length - 1;
    const banque = melange(e.choix.map((txt, id) => ({ txt, id })));
    const remplis = new Array(nb).fill(null);
    let html = '';
    morceaux.forEach((m, i) => { html += colorerCode(m, lang); if (i < nb) html += `<span class="trou vide" data-t="${i}"></span>`; });
    z.innerHTML = entete(e, 'Complète le code') + `<pre class="code">${html}</pre><div class="banque" id="bq"></div>`;
    const bq = $('#bq', z);
    const dessiner = () => {
      $$('.trou', z).forEach(t => {
        const id = remplis[+t.dataset.t];
        t.className = 'trou ' + (id === null ? 'vide' : 'rempli');
        t.textContent = id === null ? '' : banque.find(x => x.id === id).txt;
        t.onclick = () => { if (L.etape !== 'repondre' || id === null) return; remplis[+t.dataset.t] = null; son('clic'); dessiner(); majBouton(); };
      });
      bq.innerHTML = banque.map(x => `<button class="puce${remplis.includes(x.id) ? ' vide' : ''}" data-id="${x.id}">${esc(x.txt)}</button>`).join('');
      $$('.puce', bq).forEach(b => b.onclick = () => {
        if (L.etape !== 'repondre') return;
        const libre = remplis.indexOf(null);
        if (libre === -1) return;
        remplis[libre] = +b.dataset.id; son('clic'); dessiner(); majBouton();
      });
    };
    dessiner();
    const sol = () => { let s = ''; morceaux.forEach((m, i) => { s += m; if (i < nb) s += e.rep[i]; }); return s; };
    return {
      pret: () => remplis.every(x => x !== null),
      solution: sol,
      corriger() {
        const ok = remplis.every((id, i) => banque.find(x => x.id === id).txt === e.rep[i]);
        return { ok, solution: sol() };
      }
    };
  },

  paires(e, z) {
    const gauche = melange(e.paires.map((p, i) => ({ txt: p[0], i })));
    const droite = melange(e.paires.map((p, i) => ({ txt: p[1], i })));
    z.innerHTML = entete(e, 'Associe les paires') + `<div class="paires">
      <div class="col">${gauche.map(x => `<button class="paire mono" data-c="g" data-i="${x.i}">${esc(x.txt)}</button>`).join('')}</div>
      <div class="col">${droite.map(x => `<button class="paire" data-c="d" data-i="${x.i}">${esc(x.txt)}</button>`).join('')}</div></div>`;
    let sel = { g: null, d: null }, trouves = 0, erreurs = 0;
    $$('.paire', z).forEach(b => b.onclick = () => {
      if (L.etape !== 'repondre') return;
      const cote = b.dataset.c;
      $$(`.paire[data-c="${cote}"]`, z).forEach(x => x.classList.remove('selection'));
      sel[cote] = b; b.classList.add('selection'); son('clic');
      if (sel.g && sel.d) {
        const a = sel.g, d = sel.d;
        sel = { g: null, d: null };
        a.classList.remove('selection'); d.classList.remove('selection');
        if (a.dataset.i === d.dataset.i) {
          a.classList.add('bon'); d.classList.add('bon'); son('paire');
          setTimeout(() => { a.classList.add('fini'); d.classList.add('fini'); }, 350);
          trouves++;
          if (trouves === e.paires.length) setTimeout(() => { if (L && L.etape === 'repondre') { L.r.fini = true; verifier(); } }, 450);
        } else {
          erreurs++;
          a.classList.add('faux'); d.classList.add('faux'); son('ko');
          setTimeout(() => { a.classList.remove('faux'); d.classList.remove('faux'); }, 500);
        }
      }
    });
    const obj = {
      fini: false,
      pret: () => obj.fini,
      solution: () => e.paires.map(p => `${p[0]} → ${p[1]}`).join('\n'),
      corriger: () => ({ ok: true, msg: erreurs ? `Trouvé avec ${erreurs} erreur${erreurs > 1 ? 's' : ''} en route.` : '' })
    };
    return obj;
  },

  ecrire(e, z, lang) {
    const multi = e.rep.some(r => r.includes('\n'));
    z.innerHTML = entete(e, 'Écris le code') +
      (multi ? `<textarea class="saisie editeur" id="champ" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="Écris ton code ici…"></textarea>`
        : `<input class="saisie" id="champ" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="Écris ton code ici…">`) +
      (e.indice ? `<div class="indice"><details><summary>💡 Un indice ?</summary>${esc(e.indice)}</details></div>` : '');
    const champ = $('#champ', z);
    if (multi) editeur(champ, lang);
    champ.oninput = majBouton;
    return {
      pret: () => champ.value.trim().length > 0,
      solution: () => e.rep[0],
      corriger() {
        const v = champ.value;
        const n = normCode(v);
        if (e.rep.some(r => normCode(r) === n)) return { ok: true };
        if (e.rep.some(r => normCode(r).toLowerCase() === n.toLowerCase())) return { ok: false, msg: 'Presque ! En code, les majuscules et minuscules comptent.', solution: e.rep[0] };
        if (/[«»“”]/.test(v)) return { ok: false, msg: 'Attention : utilise les guillemets droits " " (touche 3), pas « » ni “ ”.', solution: e.rep[0] };
        return { ok: false, solution: e.rep[0] };
      }
    };
  },

  sortie(e, z, lang) {
    const multi = e.rep.some(r => r.includes('\n'));
    z.innerHTML = entete(e, 'Qu\'affiche ce code ?') + blocCode(e.code, lang) +
      (multi ? `<textarea class="saisie" id="champ" spellcheck="false" autocapitalize="off" placeholder="Une ligne par valeur affichée…"></textarea>`
        : `<input class="saisie" id="champ" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="Ce qui s'affiche à l'écran…">`);
    const champ = $('#champ', z);
    champ.oninput = majBouton;
    return {
      pret: () => champ.value.trim().length > 0,
      solution: () => e.rep[0],
      corriger() {
        const v = champ.value;
        if (e.rep.some(r => lignesSortie(r) === lignesSortie(v))) return { ok: true };
        if (e.rep.some(r => souple(r) === souple(v))) return { ok: true, msg: `Presque parfait ! La réponse exacte : ${e.rep[0].replace(/\n/g, ' ⏎ ')}` };
        if (multi && !v.includes('\n')) return { ok: false, msg: 'Chaque print / console.log affiche sur une nouvelle ligne : mets une valeur par ligne.', solution: e.rep[0] };
        if (/^["'].*["']$/.test(v.trim())) return { ok: false, msg: 'Les guillemets ne s\'affichent pas à l\'écran : ils servent juste à dire « c\'est du texte ».', solution: e.rep[0] };
        return { ok: false, solution: e.rep[0] };
      }
    };
  },

  code(e, z) {
    z.innerHTML = entete(e, 'À toi de coder !') +
      `<textarea class="saisie editeur" id="champ" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="// Écris ton code ici…"></textarea>
      <div class="editeur-barre"><button class="btn btn-petit btn-blanc" id="btn-exec">▶ Exécuter</button></div>
      <div class="console" id="console"><div class="console-titre">Console</div><span class="vide">Clique sur « Exécuter » pour tester ton code.</span></div>
      <div class="attendu">Résultat attendu : <code>${esc(e.attendu)}</code></div>`;
    const champ = $('#champ', z), cons = $('#console', z);
    champ.value = e.depart || '';
    editeur(champ, 'js');
    champ.oninput = majBouton;
    const afficher = res => {
      let h = '<div class="console-titre">Console</div>';
      if (res.out.length) h += res.out.map(l => esc(l)).join('\n');
      else if (res.ok) h += '<span class="vide">(rien n\'a été affiché : as-tu utilisé console.log ?)</span>';
      if (!res.ok) h += (res.out.length ? '\n' : '') + `<span class="err">⚠️ ${esc(traduireErreur(res.err))}</span>`;
      cons.innerHTML = h;
    };
    $('#btn-exec', z).onclick = async () => { son('clic'); afficher(await executerJS(champ.value)); };
    return {
      pret: () => champ.value.trim().length > 0 && champ.value.trim() !== (e.depart || '').trim(),
      solution: () => e.solution,
      async corriger() {
        const res = await executerJS(champ.value);
        afficher(res);
        if (!res.ok) return { ok: false, msg: traduireErreur(res.err), solution: e.solution };
        const sortie = lignesSortie(res.out.join('\n'));
        if (sortie !== lignesSortie(e.attendu)) {
          return { ok: false, msg: sortie ? `Ton code affiche « ${res.out.join(' ⏎ ')} » au lieu de « ${e.attendu.replace(/\n/g, ' ⏎ ')} ».` : 'Ton code n\'affiche rien. Utilise console.log(…) !', solution: e.solution };
        }
        const sansCommentaires = champ.value.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, '');
        for (const d of (e.doit || [])) if (!new RegExp(d.re).test(sansCommentaires)) return { ok: false, msg: 'Le résultat est bon, mais… ' + d.msg, solution: e.solution };
        return { ok: true };
      }
    };
  },

  html(e, z) {
    z.innerHTML = entete(e, 'Crée ta page') +
      `<div class="html-grille">
        <textarea class="saisie editeur" id="champ" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="<!-- Écris ton HTML ici -->"></textarea>
        <div class="apercu-cadre"><div class="sortie-titre">Aperçu en direct</div><iframe class="apercu" id="apercu" sandbox="allow-same-origin" title="Aperçu de ta page"></iframe></div>
      </div>`;
    const champ = $('#champ', z), cadre = $('#apercu', z);
    champ.value = e.depart || '';
    editeur(champ, 'html');
    const BASE = '<style>body{font-family:system-ui,sans-serif;margin:12px;color:#222}</style>';
    let tempo = null;
    const charger = () => new Promise(res => {
      const fini = setTimeout(res, 1500);
      cadre.addEventListener('load', () => { clearTimeout(fini); res(); }, { once: true });
      cadre.srcdoc = BASE + champ.value;
    });
    charger();
    champ.oninput = () => { majBouton(); clearTimeout(tempo); tempo = setTimeout(charger, 250); };
    return {
      pret: () => champ.value.trim().length > 0 && champ.value.trim() !== (e.depart || '').trim(),
      solution: () => e.solution,
      async corriger() {
        clearTimeout(tempo);
        await charger();
        const doc = cadre.contentDocument;
        const o = {
          css: el => cadre.contentWindow.getComputedStyle(el),
          rgb: s => (String(s).match(/\d+(\.\d+)?/g) || []).map(Number)
        };
        let r;
        try { r = e.verif(doc, o); } catch (err) { r = 'Il y a un souci dans ta page, vérifie tes balises.'; }
        return r === true ? { ok: true } : { ok: false, msg: r, solution: e.solution };
      }
    };
  }
};

/* Petit éditeur : Tab = espaces, Entrée garde le décalage (et l'augmente après « : » ou « { ») */
function editeur(ta, lang) {
  const tab = lang === 'python' ? '    ' : '  ';
  const inserer = txt => {
    ta.focus();
    if (!document.execCommand || !document.execCommand('insertText', false, txt)) {
      ta.setRangeText(txt, ta.selectionStart, ta.selectionEnd, 'end');
      ta.dispatchEvent(new Event('input'));
    }
  };
  ta.addEventListener('keydown', ev => {
    if (ev.key === 'Tab' && !ev.shiftKey) { ev.preventDefault(); inserer(tab); }
    else if (ev.key === 'Enter' && !ev.ctrlKey && !ev.metaKey && !ev.shiftKey) {
      ev.preventDefault();
      const v = ta.value, s = ta.selectionStart;
      const ligne = v.slice(v.lastIndexOf('\n', s - 1) + 1, s);
      let ind = (ligne.match(/^[ \t]*/) || [''])[0];
      if (/[:{]\s*$/.test(ligne)) ind += tab;
      inserer('\n' + ind);
    }
  });
}

/* ======================================================================
   MA PAGE — la page perso qui se construit leçon après leçon
   ====================================================================== */
const CITATIONS = [
  'Chaque expert a d\'abord été débutant.', 'Un bug trouvé, c\'est un bug à moitié réparé.',
  'Le meilleur code est celui qu\'on comprend en le relisant.', 'Coder, c\'est apprendre à parler aux machines.',
  'Une erreur, c\'est juste une leçon déguisée.', 'Les ordinateurs font ce qu\'on leur dit, pas ce qu\'on veut dire.',
  'Petit programme deviendra grand.', 'Ctrl + S : le meilleur ami du codeur.'
];
const HUMEURS = [
  ['😴', 'Dimanche : Bip fait la grasse matinée.'], ['💪', 'Lundi : Bip est motivé à fond !'], ['🤓', 'Mardi : Bip apprend un nouveau langage.'],
  ['🤔', 'Mercredi : Bip réfléchit à un algorithme.'], ['🐛', 'Jeudi : Bip chasse les bugs.'], ['😎', 'Vendredi : Bip se sent stylé.'], ['🥳', 'Samedi : Bip fait la fête !']
];
// Ces fonctions sont recopiées telles quelles dans la page (D = données, M = mémoire du navigateur).
const SCRIPTS_PAGE = {
  console: (D) => { console.log('%c🤖 Salut le curieux ! Cette page a été codée par ' + D.pseudo + ' avec LinkCode.', 'font-size:15px;font-weight:bold;color:' + D.couleur); },
  jours: (D) => { const n = Math.floor((Date.now() - new Date(D.debut + 'T00:00:00').getTime()) / 864e5) + 1; document.getElementById('nb-jours').textContent = n; document.getElementById('nb-heures').textContent = n * 24; },
  visites: (D, M) => { const v = (+M.getItem('mapage-visites') || 0) + 1; M.setItem('mapage-visites', v); document.getElementById('nb-visites').textContent = v; },
  like: (D, M) => {
    const b = document.getElementById('btn-like'), s = document.getElementById('nb-like');
    let n = +M.getItem('mapage-likes') || 0; s.textContent = n;
    b.onclick = () => { n++; M.setItem('mapage-likes', n); s.textContent = n; if (b.animate) b.animate([{ transform: 'scale(1.3)' }, { transform: 'scale(1)' }], 250); };
  },
  sombre: () => { const b = document.getElementById('btn-sombre'); b.onclick = () => { document.body.classList.toggle('nuit'); b.textContent = document.body.classList.contains('nuit') ? '☀️ Mode clair' : '🌙 Mode sombre'; }; },
  salut: () => { const h = new Date().getHours(); document.getElementById('salut').textContent = (h < 12 ? 'Bonjour' : h < 18 ? 'Bon après-midi' : 'Bonsoir') + ', visiteur ! 👋'; },
  etoiles: () => {
    for (let i = 0; i < 40; i++) {
      const s = document.createElement('span'); s.className = 'etoile'; s.textContent = '✦';
      s.style.left = Math.random() * 100 + 'vw'; s.style.top = Math.random() * 100 + 'vh';
      s.style.fontSize = (8 + Math.random() * 14) + 'px'; s.style.animationDelay = (Math.random() * 2) + 's';
      document.body.appendChild(s);
    }
  },
  fusee: () => {
    const o = document.createElement('div'); o.className = 'fusee'; document.body.appendChild(o);
    let n = 3;
    const tic = () => { if (n > 0) { o.textContent = n; n--; setTimeout(tic, 550); } else { o.textContent = '🚀'; setTimeout(() => o.classList.add('part'), 250); setTimeout(() => o.remove(), 900); } };
    tic();
  },
  citations: (D) => { const p = document.getElementById('citation'); const go = () => { p.textContent = '« ' + D.citations[Math.floor(Math.random() * D.citations.length)] + ' »'; }; go(); document.getElementById('btn-citation').onclick = go; },
  confettis: () => {
    document.getElementById('btn-confettis').onclick = () => {
      for (let i = 0; i < 80; i++) {
        const c = document.createElement('div'); c.className = 'confetti';
        c.style.left = Math.random() * 100 + 'vw'; c.style.background = ['#7c4dff', '#22c55e', '#ffb020', '#f43f5e', '#1fa2ff', '#ec4899'][i % 6];
        c.style.setProperty('--dx', (Math.random() * 200 - 100) + 'px'); c.style.animationDuration = (1.5 + Math.random() * 1.5) + 's';
        document.body.appendChild(c); setTimeout(() => c.remove(), 3200);
      }
    };
  },
  jeu: (D, M) => {
    const z = document.getElementById('jeu-zone'), c = document.getElementById('jeu-cible'), info = document.getElementById('jeu-info');
    let score = 0, fin = 0, t = null, tours = 0, record = +M.getItem('mapage-record') || 0;
    const bouger = () => { c.style.left = Math.random() * Math.max(0, z.clientWidth - 60) + 'px'; c.style.top = Math.random() * Math.max(0, z.clientHeight - 66) + 'px'; };
    const maj = () => { info.textContent = 'Score : ' + score + ' · ' + Math.max(0, Math.ceil((fin - Date.now()) / 1000)) + ' s · Record : ' + record; };
    info.textContent = 'Record : ' + record;
    c.onclick = () => { if (Date.now() > fin) return; score++; bouger(); maj(); };
    document.getElementById('btn-jeu').onclick = () => {
      score = 0; fin = Date.now() + 15000; c.style.display = 'block'; bouger(); maj(); clearInterval(t);
      t = setInterval(() => {
        maj(); if (++tours % 5 === 0) bouger();
        if (Date.now() > fin) {
          clearInterval(t); c.style.display = 'none';
          if (score > record) { record = score; M.setItem('mapage-record', record); }
          info.textContent = 'Terminé ! Score : ' + score + ' · Record : ' + record;
        }
      }, 200);
    };
  },
  humeur: (D) => { const h = D.humeurs[new Date().getDay()]; document.getElementById('humeur-e').textContent = h[0]; document.getElementById('humeur-t').textContent = h[1]; },
  horloge: () => { const h = document.getElementById('horloge'); const t = () => { h.textContent = new Date().toLocaleTimeString('fr-FR'); }; t(); setInterval(t, 1000); },
  de: () => {
    const f = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'], d = document.getElementById('de');
    document.getElementById('btn-de').onclick = () => {
      let k = 0;
      const r = setInterval(() => {
        d.textContent = f[Math.floor(Math.random() * 6)];
        if (++k > 8) { clearInterval(r); const v = Math.floor(Math.random() * 6); d.textContent = f[v]; document.getElementById('de-txt').textContent = 'Tu as fait ' + (v + 1) + ' !'; }
      }, 70);
    };
  },
  binaire: () => { const i = document.getElementById('bin-in'), o = document.getElementById('bin-out'); const go = () => { const n = parseInt(i.value, 10); o.textContent = isNaN(n) || n < 0 ? '…' : n.toString(2); }; i.oninput = go; go(); },
  quiz: (D) => { document.querySelectorAll('.quiz-btn').forEach(b => { b.onclick = () => { document.getElementById('quiz-rep').textContent = b.dataset.id === D.prefere ? '✅ Bravo, c\'est bien ça !' : '❌ Raté ! Essaie encore.'; }; }); },
  cadenas: (D) => {
    const i = document.getElementById('code-in');
    const ouvrir = () => { const ok = i.value.trim().toLowerCase() === 'bip'; document.getElementById('code-rep').textContent = ok ? '🔓 ' + D.secret : '🔒 Mauvais code…'; };
    document.getElementById('btn-code').onclick = ouvrir;
    i.onkeydown = e => { if (e.key === 'Enter') ouvrir(); };
  },
  livre: (D, M) => {
    const l = document.getElementById('livre-liste');
    let msgs = []; try { msgs = JSON.parse(M.getItem('mapage-livre') || '[]'); } catch (e) { msgs = []; }
    const dessiner = () => {
      l.innerHTML = '';
      if (!msgs.length) l.textContent = 'Aucune signature pour l\'instant.';
      msgs.slice(-20).reverse().forEach(m => {
        const d = document.createElement('div'); d.className = 'livre-msg';
        const b = document.createElement('b'); b.textContent = m.n + ' : ';
        d.appendChild(b); d.appendChild(document.createTextNode(m.t)); l.appendChild(d);
      });
    };
    dessiner();
    document.getElementById('btn-livre').onclick = () => {
      const n = document.getElementById('livre-nom').value.trim() || 'Anonyme', t = document.getElementById('livre-msg').value.trim();
      if (!t) return;
      msgs.push({ n: n.slice(0, 30), t: t.slice(0, 200) }); M.setItem('mapage-livre', JSON.stringify(msgs));
      document.getElementById('livre-msg').value = ''; dessiner();
    };
  }
};
const MEMO_PAGE = "(function(){try{localStorage.setItem('_t','1');localStorage.removeItem('_t');return localStorage;}catch(e){var m={};return{getItem:function(k){return k in m?m[k]:null},setItem:function(k,v){m[k]=String(v)}};}})()";

function genererPage(apercu, ids = coursDeLaPage()) {
  // 1 cours = la page de ce cours ; plusieurs cours = UNE page qui mélange leurs morceaux
  // (une partie est là dès qu'un des cours l'a débloquée ; les autocollants de tous les cours vont dans l'album)
  const CS = ids.map(coursParId).filter(Boolean);
  const C0 = CS.length === 1 ? CS[0] : { id: ids.join('+'), nom: CS.map(c => c.nom).join(' + '), emoji: CS.map(c => c.emoji).join('') };
  const MC = morceauxDeLaPage(ids);
  const D = id => MC.some(x => x.id === id && morceauDebloque(x));
  const pseudo = S.nom || 'Codeur mystère';
  const P = esc(pseudo);
  const choisie = (S.page.couleurs || {})[ids.join('+')];
  const coul = /^#[0-9a-f]{6}$/i.test(choisie || '') ? choisie : (CS.length === 1 ? COULEURS_PAGE[CS[0].id] : '#7c4dff') || '#7c4dff';
  const leconsCours = CS.flatMap(c => leconsPlates(c).map(p => ({ c, p })));
  const faitesCours = leconsCours.filter(x => fait(x.c.id, x.p.cle)).length;
  const pourcentPage = leconsCours.length ? Math.round(100 * faitesCours / leconsCours.length) : 0;
  const devise = S.page.devise || 'Un jour, je coderai mon propre jeu vidéo.';
  const passions = (S.page.passions || []).filter(Boolean);
  const listePassions = passions.length ? passions : ['Le code', 'Les jeux vidéo', 'Les robots'];
  const n = morceauxDebloques(ids).length;
  const commences = COURS.filter(c => Object.keys(S.progres[c.id] || {}).length);
  const prefere = [...COURS].sort((a, b) => pourcentCours(b) - pourcentCours(a))[0];
  const niveau = Math.floor(S.xp / 100) + 1;
  const precision = S.stats.exos ? Math.round(100 * S.stats.justes / S.stats.exos) : 0;
  const succes = SUCCES.filter(x => S.succes[x.id]);
  const lg = LIGUES[S.ligue.niveau];
  const tenue = (TENUES.find(t => t.id === S.tenue) || TENUES[0]).nom;
  const langues = commences.length ? commences.map(c => c.nom) : ['le code'];
  const listeLangues = langues.length > 1 ? langues.slice(0, -1).join(', ') + ' et ' + langues[langues.length - 1] : langues[0];
  const ferme = id => {
    if (!apercu) return '';
    const candidats = MC.filter(x => x.id === id);
    if (!candidats.length) return '';
    const m = candidats[0];
    return `<div class="verrou">🔒 ${m.e} <b>${esc(m.nom)}</b><br><small>${candidats.map(x => `${coursParId(x.c).emoji} « ${esc(titreLecon(x))} »`).join(' ou ')}</small></div>`;
  };
  const sec = (id, titre, corps, o = {}) => D(id)
    ? `<section class="bloc${o.large ? ' large' : ''}"${o.ancre ? ` id="${o.ancre}"` : ''}><h2>${titre}</h2>${corps}</section>`
    : ferme(id);
  const bloc = (id, html) => D(id) ? html : ferme(id);
  const totalMorceaux = MC.length;
  // l'album : un autocollant par leçon ajoutée après les 40 premières
  const autocollants = MC.filter(m => m.type === 'autocollant');
  const colles = autocollants.filter(morceauDebloque);
  const album = (colles.length || apercu) ? `<section class="bloc large" id="album"><h2>📒 Mon album d'autocollants ${C0.emoji}</h2>
<p>${colles.length} autocollant${colles.length > 1 ? 's' : ''} sur ${autocollants.length}${colles.length ? '' : ' : chaque leçon ajoutée en colle un nouveau ici !'}</p>
<div class="album">${autocollants.map((m, i) => morceauDebloque(m)
    ? `<div class="autocollant" style="--r:${(i * 37) % 13 - 6}deg"><span>${m.e}</span><small>${esc(m.nom)}</small></div>`
    : (apercu ? `<div class="autocollant vide"><span>🔒</span><small>${esc(titreLecon(m))}</small></div>` : '')).join('')}</div></section>` : '';

  /* --- le style --- */
  let css = `body{margin:0;padding:24px 18px 40px;line-height:1.5}
.sous-titre{margin:0 0 8px;font-weight:bold;opacity:.8}
.album{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:12px}
.autocollant{text-align:center;padding:10px 6px;border-radius:16px;background:#fff;color:#222;box-shadow:0 3px 8px rgba(0,0,0,.15);border:3px solid #fff;transform:rotate(var(--r,0deg));font-family:system-ui,sans-serif}
.autocollant span{font-size:40px;display:block;line-height:1.2}
.autocollant small{font-size:12px;line-height:1.2;display:block}
.autocollant.vide{opacity:.5;box-shadow:none;border:2px dashed #b9b3cc;background:transparent;color:#8a84a0;transform:none}`;
  css += `
header{text-align:center;margin-bottom:18px}main{max-width:1000px;margin:0 auto}
.avatar{width:130px;margin:0 auto}
.bip .by{fill:var(--bip-yeux)}.bip .byl{fill:none;stroke:var(--bip-yeux);stroke-width:5;stroke-linecap:round;stroke-linejoin:round}.bip-led{fill:var(--bip-yeux)}
.verrou{border:2px dashed #b9b3cc;border-radius:12px;padding:12px;margin:12px auto;text-align:center;color:#8a84a0;font:14px/1.4 system-ui,sans-serif;background:rgba(255,255,255,.6);max-width:1000px}
header .verrou{max-width:420px}
.banniere{overflow:hidden;white-space:nowrap;padding:8px 0;margin:-24px -18px 18px;background:#eee}
.banniere span{display:inline-block;padding-left:100%;animation:defile 16s linear infinite}
@keyframes defile{to{transform:translateX(-100%)}}
.terminal{background:#111;color:#7CFC8A;font-family:Consolas,monospace;padding:12px 14px;border-radius:8px;white-space:pre-wrap}
.curseur{animation:clignote 1s steps(1) infinite}@keyframes clignote{50%{opacity:0}}
.barre{height:16px;background:#ddd;border-radius:99px;overflow:hidden}.barre>div{height:100%;background:${coul}}
.badge{display:inline-block;padding:4px 12px;border-radius:99px;color:#fff;margin:3px;font:bold 14px system-ui,sans-serif}
.badge.python{background:#3b82f6}.badge.javascript{background:#ca8a04}.badge.html{background:#f97316}
.gros{font-size:44px;font-weight:bold;line-height:1.1;margin:4px 0}
.jeu{position:relative;height:230px;border:2px dashed #999;border-radius:12px;overflow:hidden;background:rgba(127,127,127,.08);margin:8px 0}
.jeu .cible{position:absolute;width:58px;border:0;background:none;cursor:pointer;padding:0;display:none}
.de{font-size:70px;line-height:1;margin:4px 0}
.etoile{position:fixed;pointer-events:none;color:gold;animation:brille 2.2s ease-in-out infinite;z-index:0}
@keyframes brille{0%,100%{opacity:.15;transform:scale(.7)}50%{opacity:1;transform:scale(1.1)}}
header,main,footer,.banniere{position:relative;z-index:1}
.fusee{position:fixed;inset:0;background:#0b0820;color:#fff;display:grid;place-items:center;font:bold 110px system-ui,sans-serif;z-index:99;transition:opacity .6s,transform .6s}
.fusee.part{opacity:0;transform:translateY(-80px)}
.confetti{position:fixed;top:-12px;width:9px;height:13px;z-index:98;pointer-events:none;animation:tombe linear forwards}
@keyframes tombe{to{transform:translate(var(--dx),110vh) rotate(720deg)}}
.livre-msg{border-left:4px solid ${coul};padding:4px 10px;margin:6px 0}
.ligne-bip{display:flex;gap:12px;align-items:center}.ligne-bip .bip{width:72px;flex-shrink:0}
.bulle{background:#fff;color:#222;border:2px solid #ddd;border-radius:14px;padding:10px 14px}
table{border-collapse:collapse;width:100%}td{padding:5px 6px;vertical-align:middle}
.succes-e{font-size:30px;margin:2px;display:inline-block}
input{font:inherit;padding:6px 10px;border:2px solid #ccc;border-radius:8px;max-width:100%;box-sizing:border-box}
button{font:inherit;cursor:pointer}
footer{text-align:center;margin-top:30px;font-size:14px;opacity:.75}
body.nuit{background:#121022!important;color:#eee}body.nuit .bloc{background:#1f1b33!important;color:#eee}body.nuit .bulle{background:#2a2540;color:#eee;border-color:#3a3452}
.btn-sombre{margin-top:8px}`;
  if (D('couleurs')) css += `
body{background:linear-gradient(160deg,color-mix(in srgb,${coul} 28%,#fff) 0%,#fff 55%,color-mix(in srgb,${coul} 16%,#fff) 100%) fixed;color:#222}
h1,h2{color:${coul}}a{color:${coul};font-weight:bold}
button{background:${coul};color:#fff;border:0;border-radius:10px;padding:8px 16px;font-weight:bold}
.jeu .cible{background:none}.banniere{background:${coul};color:#fff}`;
  if (D('police')) css += `
body{font-family:'Fredoka',system-ui,sans-serif}h1{font-size:50px;margin:6px 0 2px;line-height:1.1}h2{font-size:22px}`;
  if (D('cartes')) css += `
.bloc{background:rgba(255,255,255,.9);border-radius:20px;padding:16px 20px;margin:16px 0;box-shadow:0 8px 24px rgba(0,0,0,.08)}.bloc h2{margin:0 0 10px}`;
  if (D('colonnes')) css += `
main{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:18px;align-items:start}
main>.bloc,main>.verrou{margin:0}.large{grid-column:1/-1}nav{display:flex;justify-content:center;gap:12px;flex-wrap:wrap}`;

  /* --- le contenu --- */
  const titrePage = D('onglet') ? `${P} · ma page ${esc(C0.nom)}` : 'Sans titre';
  const icone = D('onglet') ? `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${CS[0].emoji}</text></svg>`)}">` : '';
  // le bloc de code est écrit dans le(s) langage(s) de la page
  const codes = {
    python: `&gt;&gt;&gt; print("Salut, moi c'est ${P} !")\nSalut, moi c'est ${P} !`,
    javascript: `&gt; console.log("Salut, moi c'est ${P} !");\nSalut, moi c'est ${P} !`,
    html: `&lt;h1&gt;Salut, moi c'est ${P} !&lt;/h1&gt;\n&lt;p&gt;Ma page est faite en HTML &amp; CSS.&lt;/p&gt;`
  };
  const codePage = CS.map(c => codes[c.id] || '').filter(Boolean).join('\n\n') + ' <span class="curseur">▌</span>';
  const titreCode = CS.length > 1 ? '🖥️ Mon code' : ({ python: '🖥️ Terminal Python', javascript: '🖥️ Console JavaScript', html: '🖥️ Mon code HTML' }[CS[0].id] || '🖥️ Code');
  const police = D('police') ? '<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">' : '';
  const cache = D('cache') ? `<!-- 👋 Bravo, tu lis le code source ! Cette page a été construite morceau par morceau par ${P.replace(/--/g, '- -')} en apprenant à coder avec LinkCode. -->\n` : '';
  const corps = `${cache}${bloc('banniere', `<div class="banniere"><span>★ Bienvenue sur la page ${esc(C0.nom)} de ${P} ★ ${n} morceaux débloqués sur ${totalMorceaux} ★ Fabriquée en apprenant à coder ★</span></div>`)}
<header>
${bloc('avatar', `<div class="avatar">${bip('heureux', '', S.tenue)}</div>`)}
${bloc('titre', `<h1>${P}</h1><p class="sous-titre">${C0.emoji} Ma page ${esc(C0.nom)}</p>`)}
${bloc('devise', `<p class="devise"><strong>Ma devise :</strong> <em>${esc(devise)}</em></p>`)}
${bloc('salut', '<p id="salut"></p>')}
${bloc('menu', '<nav><a href="#moi">👤 Moi</a> <a href="#cours">📚 Mes cours</a> <a href="#jeux">🎮 Jeux</a> <a href="#livre">✍️ Livre d\'or</a></nav>')}
${bloc('sombre', '<button id="btn-sombre" class="btn-sombre">🌙 Mode sombre</button>')}
</header>
<main>
${sec('presentation', '💬 Qui suis-je ?', `<p>Salut ! Moi, c'est <b>${P}</b>. J'apprends <b>${esc(CS.map(c => c.nom).join(' et '))}</b> sur LinkCode : j'ai déjà terminé <b>${faitesCours}</b> leçon${faitesCours > 1 ? 's' : ''} sur ${leconsCours.length} (${pourcentPage} %). Ma page compte <b>${n}</b> morceaux sur ${totalMorceaux} !</p>`, { ancre: 'moi', large: true })}
${sec('fiche', '🪪 Fiche de perso', `<table><tr><td>Pseudo</td><td><b>${P}</b></td></tr><tr><td>Niveau</td><td><b>${niveau}</b></td></tr><tr><td>Ligue</td><td><b>${lg.e} ${lg.nom}</b></td></tr><tr><td>Cours</td><td><b>${CS.map(c => `${c.emoji} ${esc(c.nom)} · ${pourcentCours(c)} %`).join('<br>')}</b></td></tr><tr><td>Tenue de Bip</td><td><b>${esc(tenue)}</b></td></tr></table>`)}
${sec('niveau', '📈 Niveau', `<p class="gros">Niv. ${niveau}</p><div class="barre"><div style="width:${S.xp % 100}%"></div></div><p>Encore ${100 - S.xp % 100} XP avant le niveau ${niveau + 1}</p>`)}
${sec('stats', '📊 Statistiques', `<p>⚡ <b>${S.xp}</b> XP<br>📚 <b>${faitesCours}</b> leçons de ${esc(C0.nom)} terminées<br>🎯 <b>${precision} %</b> de bonnes réponses<br>💯 <b>${S.stats.parfaites}</b> leçons sans faute</p>`)}
${sec('serie', '🔥 Série', `<p class="gros">🔥 ${S.serie}</p><p>jour${S.serie > 1 ? 's' : ''} de code d'affilée · record : ${S.serieMax}</p>`)}
${sec('jours', '📅 Âge de codeur', `<p>${P} code depuis <b id="nb-jours">?</b> jour(s), soit <b id="nb-heures">?</b> heures !</p>`)}
${sec('badges', '🎖️ Mes badges', commences.length ? commences.map(c => `<span class="badge ${c.id}">${c.emoji} ${esc(c.nom)}</span>`).join('') : '<p>Pas encore de badge.</p>')}
${sec('jaime', '📝 J\'aime', `<ul>${listePassions.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`)}
${sec('scores', '🏆 Mes cours', `<table>${COURS.map(c => `<tr><td>${c.emoji} ${esc(c.nom)}</td><td style="width:45%"><div class="barre"><div style="width:${pourcentCours(c)}%"></div></div></td><td>${pourcentCours(c)} %</td></tr>`).join('')}</table>`, { ancre: 'cours' })}
${sec('succes', '🏅 Vitrine de succès', succes.length ? succes.map(x => `<span class="succes-e" title="${esc(x.nom)}">${x.e}</span>`).join('') + `<p>${succes.length} succès sur ${SUCCES.length}</p>` : '<p>Aucun succès pour l\'instant.</p>')}
${sec('terminal', titreCode, `<div class="terminal">${codePage}</div>`)}
${sec('motbip', '🤖 Le mot de Bip', `<div class="ligne-bip">${bip('clin', '', S.tenue)}<div class="bulle">Bienvenue ! ${P} a construit cette page morceau par morceau, en apprenant à coder avec moi. Bonne visite !</div></div>`)}
${sec('humeur', '🌤️ Humeur de Bip', '<p class="gros" id="humeur-e">🙂</p><p id="humeur-t">…</p>')}
${sec('horloge', '⏰ Horloge', '<p class="gros" id="horloge">--:--:--</p>')}
${sec('citations', '💡 Citation', '<p id="citation"></p><button id="btn-citation">Une autre !</button>')}
${sec('de', '🎲 Dé magique', '<p class="de" id="de">⚀</p><button id="btn-de">Lancer le dé</button> <span id="de-txt"></span>')}
${sec('binaire', '0️⃣ Traducteur binaire', '<p>Tape un nombre : <input id="bin-in" type="number" min="0" value="42" style="width:110px"></p><p>En binaire : <b id="bin-out" style="font-family:Consolas,monospace;font-size:22px"></b></p>')}
${sec('quiz', '❓ Le quiz', `<p>D'après toi, quel est le langage préféré de ${P} ?</p><p>${COURS.map(c => `<button class="quiz-btn" data-id="${c.id}">${c.emoji} ${esc(c.nom)}</button>`).join(' ')}</p><p id="quiz-rep"></p>`)}
${sec('cadenas', '🔐 Coffre secret', '<p>Entre le code secret pour ouvrir le coffre.<br><small>Indice : le nom du robot, en minuscules.</small></p><p><input id="code-in" placeholder="Code secret" autocomplete="off"> <button id="btn-code">Ouvrir</button></p><p id="code-rep"></p>')}
${sec('like', '❤️ Tu aimes ma page ?', '<button id="btn-like" style="font-size:22px">❤️ J\'aime</button> <b id="nb-like" style="font-size:22px">0</b>')}
${sec('visites', '👀 Visites', '<p>Cette page a été ouverte <b id="nb-visites">1</b> fois dans ce navigateur.</p>')}
${sec('confettis', '🎉 Fête !', '<button id="btn-confettis" style="font-size:20px">🎉 Lancer des confettis</button>')}
${sec('jeu', '🎮 Attrape Bip !', `<p>Clique sur Bip le plus de fois possible en 15 secondes.</p><button id="btn-jeu">▶ Jouer</button> <b id="jeu-info"></b><div class="jeu" id="jeu-zone"><button class="cible" id="jeu-cible" aria-label="Bip">${bip('heureux', '', S.tenue)}</button></div>`, { ancre: 'jeux', large: true })}
${sec('livre', '✍️ Livre d\'or', '<p><input id="livre-nom" placeholder="Ton pseudo" maxlength="30"> <input id="livre-msg" placeholder="Ton message" maxlength="200" style="width:min(340px,100%)"> <button id="btn-livre">Signer</button></p><div id="livre-liste"></div>', { ancre: 'livre', large: true })}
${album}
</main>
<footer>Page ${esc(C0.nom)} créée par ${P} avec LinkCode · ${n}/${totalMorceaux} morceaux</footer>`;

  /* --- ce qui bouge --- */
  const actifs = Object.keys(SCRIPTS_PAGE).filter(D);
  const donnees = { pseudo, couleur: coul, debut: S.debut, citations: CITATIONS, humeurs: HUMEURS, prefere: prefere.id, secret: `${pseudo} apprend ${C0.nom} avec LinkCode et a déjà débloqué ${n} morceaux de cette page !` };
  const js = actifs.length
    ? `<script>(function(){var D=${JSON.stringify(donnees).replace(/</g, '\\u003c')};var M=${MEMO_PAGE};\n${actifs.map(id => `try{(${SCRIPTS_PAGE[id].toString()})(D,M);}catch(e){console.warn(e);}`).join('\n')}\n})();</script>`
    : '';
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titrePage}</title>
${icone}${police}
<style>${css}</style>
</head>
<body>
${corps}
${js}
</body>
</html>`;
}

function vuePage() {
  const ids = coursDeLaPage(), CS = ids.map(coursParId);
  const nomPage = CS.map(c => c.nom).join(' + ');
  const ms = morceauxDeLaPage(ids);
  const n = ms.filter(morceauDebloque).length, total = ms.length || 1;
  // choix des cours de la page : 1 cours = page de ce cours, 2 ou 3 = une seule page qui les mélange
  const choix = `<div class="onglets-cours" role="group" aria-label="Cours de ma page">${COURS.map(x => { const on = ids.includes(x.id); return `<button class="onglet${on ? ' actif' : ''}" data-action="page-cours" data-id="${x.id}" aria-pressed="${on}">
      <span class="e">${x.emoji}</span><span class="nm">${esc(x.nom)}</span><small>${on ? '✔' : '+'}</small></button>`; }).join('')}</div>`;
  const liste = (titre, morceaux) => morceaux.length ? `<div class="carte"><h3>${titre} <small style="color:var(--texte2)">· ${morceaux.filter(morceauDebloque).length}/${morceaux.length}</small></h3>
      ${morceaux.map(m => { const ok = morceauDebloque(m); const co = coursParId(m.c); return `<div class="morceau${ok ? '' : ' bloque'}"><span class="e">${ok ? m.e : '🔒'}</span>
        <div><b>${esc(m.nom)}</b><small>${CS.length > 1 ? co.emoji + ' ' : ''}${ok ? esc(m.desc) : `Leçon « ${esc(titreLecon(m))} »`}</small></div>
        ${ok ? '' : `<button class="btn btn-petit btn-blanc" data-action="debloquer" data-c="${m.c}" data-k="${m.k}">Débloquer</button>`}</div>`; }).join('')}</div>` : '';
  const groupes = liste('🧩 Les parties de la page', ms.filter(m => m.type !== 'autocollant')) + liste('📒 Les autocollants de l\'album', ms.filter(m => m.type === 'autocollant'));
  return `<div class="vue-titre"><span class="gros">🧩</span><div><h1>Ma page ${CS.map(c => c.emoji).join('')}</h1><p>Choisis les cours de ta page : avec un seul cours, elle est faite pour lui ; avec plusieurs, elle mélange leurs morceaux. Chaque leçon de ces cours ajoute un morceau : les parties de la page d'abord, puis des autocollants pour ton album 📒.</p></div></div>
    ${choix}
    <div class="objectif-mini"><div class="barre violet"><div style="width:${Math.round(100 * n / total)}%"></div></div><small>${n}/${total} morceaux · ${esc(nomPage)}</small></div>
    <div class="page-cadre"><div class="page-barre"><span class="pts"><i></i><i></i><i></i></span><span class="url">ma-page-${ids.join('-')}.html</span></div>
      <iframe id="page-apercu" class="page-apercu" sandbox="allow-scripts" title="Aperçu de ta page"></iframe></div>
    <div class="page-actions">
      <button class="btn" data-action="page-perso">✏️ Personnaliser</button>
      <button class="btn btn-blanc" data-action="page-telecharger" ${n ? '' : 'disabled'}>⬇️ Télécharger ma page</button>
    </div>
    <p style="color:var(--texte2);font-size:15px">Les cadres en pointillés 🔒 montrent les morceaux qui restent à gagner. Ils n'apparaissent pas dans la page téléchargée.</p>
    <h2 class="section-titre">Les ${total} morceaux de ta page ${esc(nomPage)}</h2>
    <div class="grille-cartes">${groupes}</div>`;
}
function personnaliserPage() {
  const P = S.page, ids = coursDeLaPage(), cle = ids.join('+');
  const defaut = ids.length === 1 ? COULEURS_PAGE[ids[0]] : '#7c4dff';
  const pas = [...(P.passions || [])]; while (pas.length < 3) pas.push('');
  const actuelle = (P.couleurs || {})[cle] || defaut;
  const couleurs = [...new Set([defaut, '#7c4dff', '#3b82f6', '#14b8a6', '#22c55e', '#f97316', '#ef4444', '#ec4899', '#0f172a'].filter(Boolean))];
  modale(`<h2>✏️ Personnaliser ma page</h2><p>Ta devise, tes passions et la couleur de ta page. Pas de vrai nom ni d'infos perso !</p>
    <label class="pp-lbl">✒️ Ta devise<input class="saisie" id="pp-devise" maxlength="80" value="${esc(P.devise)}" placeholder="Un jour, je coderai mon propre jeu vidéo."></label>
    <div class="pp-lbl">📝 Ce que tu aimes${pas.slice(0, 3).map(v => `<input class="saisie pp-passion" maxlength="40" value="${esc(v)}" placeholder="Ex. : le foot, les jeux vidéo…">`).join('')}</div>
    <div class="pp-lbl">🎨 Couleur principale<div class="pastilles">${couleurs.map(c => `<button class="pastille${c === actuelle ? ' on' : ''}" data-action="page-couleur" data-c="${c}" style="background:${c}" aria-label="Couleur ${c}"></button>`).join('')}</div></div>
    <div class="modale-boutons"><button class="btn" data-action="page-perso-ok">Enregistrer</button><button class="lien" data-action="fermer">Annuler</button></div>`, { large: true });
}
function telechargerPage(ids = coursDeLaPage()) {
  const blob = new Blob([genererPage(false, ids)], { type: 'text/html' });
  const cid = ids.join('-');
  const nom = (S.nom || 'perso').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'perso';
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = `ma-page-${cid}-${nom}.html`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  toast('⬇️', 'Ta page est téléchargée !', 'Ouvre le fichier pour la voir dans ton navigateur.');
}

/* ======================================================================
   COMPTE EN LIGNE (facultatif) — sauvegarde sur le serveur LinkCode, cadeaux et annonce de l'admin
   Sans compte, rien ne change : la partie reste dans le navigateur.
   ====================================================================== */
const API_COMPTES = (() => {
  // pour les tests en local : localStorage.setItem('natxcode-api', 'http://127.0.0.1:8832/natxcode')
  try { const x = localStorage.getItem('natxcode-api'); if (x && /^https?:\/\/[\w.:-]+(\/[\w-]+)*\/?$/.test(x)) return x.replace(/\/$/, ''); } catch (e) { /* rien */ }
  return 'https://chrysalide.alwaysdata.net/natxcode';
})();
const CLE_COMPTE = 'natxcode-compte';
const CLE_ANNONCE = 'natxcode-annonce-vue';
let etatSynchro = 'ok';          // ok · attente · envoi · horsligne · conflit
let minuteurSynchro = null;
let synchroEnCours = false;
let conflitEnAttente = null;     // { etat, infos } montré dès qu'aucune leçon ni fenêtre n'est ouverte
let annonceAMontrer = null;
const cadeauxAMontrer = [];

function lireCompte() { try { const c = JSON.parse(localStorage.getItem(CLE_COMPTE) || 'null'); return c && c.jeton ? c : null; } catch (e) { return null; } }
function ecrireCompte(c) { try { if (c) localStorage.setItem(CLE_COMPTE, JSON.stringify(c)); else localStorage.removeItem(CLE_COMPTE); } catch (e) { /* rien */ } }
function empreinte(txt) { let h = 2166136261; for (let i = 0; i < txt.length; i++) { h ^= txt.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36) + ':' + txt.length; }
const resumePartie = s => ({ xp: +s.xp || 0, lecons: Object.values((s && s.progres) || {}).reduce((n, p) => n + Object.keys(p || {}).length, 0) });
const partieVide = s => { const r = resumePartie(s); return !r.xp && !r.lecons; };
const heureCourte = t => new Date(t).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

async function apiCompte(chemin, { methode = 'GET', corps, jeton, keepalive = false } = {}) {
  const h = {};
  if (corps !== undefined) h['Content-Type'] = 'application/json';
  if (jeton) h['X-Compte'] = jeton;
  let r;
  try {
    r = await fetch(API_COMPTES + chemin, { method: methode, headers: h, body: corps !== undefined ? JSON.stringify(corps) : undefined, keepalive, cache: 'no-store' });
  } catch (e) {
    const err = new Error('Serveur injoignable : vérifie ta connexion Internet.'); err.code = 0; throw err;
  }
  let d = {};
  try { d = await r.json(); } catch (e) { /* réponse vide */ }
  if (!r.ok) { const err = new Error(d.erreur || `Erreur ${r.status}`); err.code = r.status; err.donnees = d; throw err; }
  return d;
}

// appelé par sauver() : la partie a changé → envoi au serveur 4 s plus tard (une seule fois pour plusieurs changements)
function compteApresSauver() {
  const c = lireCompte();
  if (!c) return;
  let e;
  try { e = empreinte(JSON.stringify(S)); } catch (err) { return; }
  if (e === c.empreinte && !c.modifie) return;
  if (!c.modifie) { c.modifie = true; ecrireCompte(c); }
  etatSynchro = 'attente';
  clearTimeout(minuteurSynchro);
  minuteurSynchro = setTimeout(() => envoyerPartie(), 4000);
}

async function envoyerPartie(forcer = false, keepalive = false) {
  const c = lireCompte();
  if (!c || (synchroEnCours && !keepalive)) return;
  if (!c.modifie && !forcer) { etatSynchro = 'ok'; majCarteCompte(); return; }
  clearTimeout(minuteurSynchro);
  synchroEnCours = true; etatSynchro = 'envoi'; majCarteCompte();
  const texte = JSON.stringify(S);
  try {
    const d = await apiCompte('/api/partie', { methode: 'POST', corps: { etat: S, version: c.version, forcer }, jeton: c.jeton, keepalive });
    const c2 = lireCompte() || c;
    Object.assign(c2, { version: d.version, majLe: d.maj_le, synchroLe: Date.now(), empreinte: empreinte(texte) });
    c2.modifie = empreinte(JSON.stringify(S)) !== c2.empreinte; // la partie a encore changé pendant l'envoi
    ecrireCompte(c2);
    etatSynchro = c2.modifie ? 'attente' : 'ok';
    if (c2.modifie) minuteurSynchro = setTimeout(() => envoyerPartie(), 4000);
  } catch (e) {
    gererErreurCompte(e);
  } finally {
    synchroEnCours = false; majCarteCompte();
  }
}

function gererErreurCompte(e) {
  if (e.code === 401 || e.code === 403) {
    ecrireCompte(null); etatSynchro = 'ok';
    modale(`<div class="gros-emoji">🔒</div><h2>${e.code === 403 ? 'Compte bloqué' : 'Reconnecte-toi'}</h2><p>${esc(e.code === 403 ? e.message : 'Ta connexion au compte a expiré (mot de passe changé, ou déconnexion de tous les appareils). Ta partie reste sur cet appareil.')}</p>
      <div class="modale-boutons">${e.code === 403 ? '' : '<button class="btn" data-action="compte-connexion">Se reconnecter</button>'}<button class="lien" data-action="fermer">Plus tard</button></div>`);
    if (vue === 'profil' && !L) $('#vue').innerHTML = vueProfil();
  } else if (e.code === 409) {
    etatSynchro = 'conflit';
    synchroniser();
  } else {
    etatSynchro = 'horsligne';
    clearTimeout(minuteurSynchro);
    minuteurSynchro = setTimeout(() => envoyerPartie(), 60000);
  }
}

function appliquerPartieServeur(etat, infos) {
  S = window.NATX.fusion(etat);
  try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) { /* rien */ }
  const c = lireCompte();
  if (c) {
    Object.assign(c, { version: infos.version, majLe: infos.maj_le, modifie: false, empreinte: empreinte(JSON.stringify(S)), synchroLe: Date.now() });
    ecrireCompte(c);
  }
  etatSynchro = 'ok';
  verifierSerie(); verifierLigue(); majVies();
  if (!L) { fermerModale(); rendre(); }
}

// lit la partie du compte et décide : rien à faire, envoyer celle d'ici, prendre celle du compte, ou demander
async function synchroniser({ apresConnexion = false } = {}) {
  const c = lireCompte();
  if (!c) return;
  try {
    const d = await apiCompte('/api/partie', { jeton: c.jeton });
    const c2 = lireCompte();
    if (!c2) return;
    c2.pseudo = d.compte.pseudo; c2.mdpProvisoire = d.compte.mdp_provisoire;
    ecrireCompte(c2);
    const ici = c2.modifie || empreinte(JSON.stringify(S)) !== c2.empreinte;
    if (!d.etat) {
      await envoyerPartie(true);
    } else if (d.compte.version === c2.version) {
      if (ici) { c2.modifie = true; ecrireCompte(c2); await envoyerPartie(); } else etatSynchro = 'ok';
    } else {
      const rs = resumePartie(d.etat), rl = resumePartie(S);
      if (!ici || partieVide(S) || (rs.xp === rl.xp && rs.lecons === rl.lecons)) {
        appliquerPartieServeur(d.etat, d.compte);
        if (apresConnexion && !partieVide(d.etat)) toast('☁️', 'Partie récupérée', `${rs.xp} XP · ${rs.lecons} leçons`);
      } else {
        conflitEnAttente = { etat: d.etat, infos: d.compte };
        montrerEnAttente();
      }
    }
  } catch (e) {
    gererErreurCompte(e);
  }
  await recevoirCadeaux();
  majCarteCompte();
}

function montrerConflit() {
  const { etat, infos } = conflitEnAttente;
  conflitEnAttente = null;
  etatSynchro = 'conflit';
  const rs = resumePartie(etat), rl = resumePartie(S);
  const quand = infos.maj_le ? ' · sauvegardée le ' + new Date(infos.maj_le * 1000).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';
  ACTIONS['conflit-compte'] = () => { appliquerPartieServeur(etat, infos); toast('☁️', 'Partie du compte chargée'); };
  ACTIONS['conflit-appareil'] = () => { fermerModale(); envoyerPartie(true).then(() => toast('☁️', 'Partie de cet appareil enregistrée sur le compte')); };
  modale(`<div class="gros-emoji">☁️</div><h2>Deux parties différentes</h2>
    <p>Ton compte et cet appareil n'ont pas la même progression. Laquelle veux-tu garder ? L'autre sera remplacée.</p>
    <div class="grille-choix">
      <button class="carte-choix" data-action="conflit-compte"><span class="e">☁️</span><span><b>Celle du compte</b><small>${rs.xp} XP · ${rs.lecons} leçons${quand}</small></span></button>
      <button class="carte-choix" data-action="conflit-appareil"><span class="e">💻</span><span><b>Celle de cet appareil</b><small>${rl.xp} XP · ${rl.lecons} leçons</small></span></button>
    </div>`, { fermable: false });
}

async function recevoirCadeaux() {
  const c = lireCompte();
  if (!c) return;
  try {
    const d = await apiCompte('/api/cadeaux', { methode: 'POST', jeton: c.jeton });
    if (!d.cadeaux || !d.cadeaux.length) return;
    let gemmes = 0, vies = 0;
    const messages = [];
    d.cadeaux.forEach(x => { gemmes += x.gemmes; vies += x.vies; if (x.message) messages.push(x.message); });
    S.gemmes += gemmes;
    if (vies) gagnerVie(vies);
    sauver();
    cadeauxAMontrer.push({ gemmes, vies, messages });
    montrerEnAttente();
  } catch (e) {
    if (e.code === 401 || e.code === 403) gererErreurCompte(e);
  }
}

function montrerCadeau() {
  const g = cadeauxAMontrer.shift();
  son('coffre'); confettis(60);
  modale(`<div class="gros-emoji" style="animation:pop .5s">🎁</div><h2>Tu as reçu un cadeau !</h2>
    <div style="font-size:30px;font-weight:700;margin:6px 0 10px">${g.gemmes ? `<span style="color:var(--bleu)">+${g.gemmes} 💎</span>` : ''} ${g.vies ? `<span style="color:var(--rouge)">+${g.vies} ❤️</span>` : ''}</div>
    ${g.messages.map(m => `<p class="bulle" style="text-align:left;white-space:pre-wrap">« ${esc(m)} »</p>`).join('')}
    <p style="font-size:14px">De la part de l'équipe LinkCode</p>
    <div class="modale-boutons"><button class="btn" data-action="fermer-rendre">Merci !</button></div>`);
}

async function verifierAnnonce() {
  try {
    const d = await apiCompte('/api/sante');
    const a = d.annonce;
    let vue_ = '';
    try { vue_ = localStorage.getItem(CLE_ANNONCE) || ''; } catch (e) { /* rien */ }
    if (a && String(a.id) !== vue_) { annonceAMontrer = a; montrerEnAttente(); }
  } catch (e) { /* serveur injoignable : pas d'annonce */ }
}
function montrerAnnonce() {
  const a = annonceAMontrer;
  annonceAMontrer = null;
  try { localStorage.setItem(CLE_ANNONCE, String(a.id)); } catch (e) { /* rien */ }
  modale(`<div class="gros-emoji">${({ info: '📢', fete: '🎉', alerte: '⚠️' })[a.style] || '📢'}</div><h2>Annonce</h2>
    <p style="white-space:pre-wrap;color:var(--texte)">${esc(a.texte)}</p>
    <div class="modale-boutons"><button class="btn" data-action="fermer">OK</button></div>`);
}

// une seule fenêtre à la fois, jamais pendant une leçon ni pendant l'accueil
function montrerEnAttente() {
  if (L || $('.voile') || !S.coursActif) return;
  if (conflitEnAttente) montrerConflit();
  else if (cadeauxAMontrer.length) montrerCadeau();
  else if (annonceAMontrer) montrerAnnonce();
}

function carteCompte() {
  const c = lireCompte();
  if (!c) {
    return `<h2 class="section-titre">☁️ Compte en ligne</h2>
    <div class="carte"><p style="margin:0 0 12px">Crée un compte pour <b>sauvegarder ta progression sur Internet</b> et la retrouver sur un autre appareil (PC, téléphone…).
      Il suffit d'un pseudo et d'un mot de passe : <b>pas d'e-mail, pas de vrai nom</b>. Sans compte, tu peux continuer à jouer comme avant.</p>
      <div class="compte-actions"><button class="btn" data-action="compte-inscription">Créer un compte</button><button class="btn btn-blanc" data-action="compte-connexion">Se connecter</button></div></div>`;
  }
  return `<h2 class="section-titre">☁️ Compte en ligne</h2>
    <div class="carte" id="carte-compte">
      ${c.mdpProvisoire ? '<div class="adm-alerte">🔑 Ton mot de passe est provisoire : change-le maintenant (bouton « Mot de passe »).</div>' : ''}
      <div class="reglage"><span>Connecté en tant que</span><b>${esc(c.pseudo)}</b></div>
      <div class="reglage" style="border:0"><span>Sauvegarde en ligne</span><span id="compte-etat">${texteSynchro(c)}</span></div>
      <div class="compte-actions">
        <button class="btn btn-petit" data-action="compte-synchro">🔄 Synchroniser</button>
        <button class="btn btn-petit btn-blanc" data-action="compte-mdp">🔑 Mot de passe</button>
        <button class="btn btn-petit btn-blanc" data-action="compte-deconnexion">Se déconnecter</button>
        <button class="btn btn-petit btn-fantome" data-action="compte-supprimer">Supprimer le compte</button>
      </div></div>`;
}
function texteSynchro(c) {
  const [e, t] = ({ ok: ['✅', 'À jour'], attente: ['⏳', 'Envoi dans un instant…'], envoi: ['🔄', 'Envoi…'],
    horsligne: ['📴', 'Hors ligne : envoi dès que possible'], conflit: ['⚠️', 'Partie modifiée ailleurs'] })[etatSynchro] || ['✅', 'À jour'];
  return `${e} ${t}${c && c.synchroLe && etatSynchro === 'ok' ? ' · ' + heureCourte(c.synchroLe) : ''}`;
}
function majCarteCompte() {
  const z = $('#compte-etat');
  if (z) z.textContent = texteSynchro(lireCompte());
}

function formulaireCompte(mode) {
  const champs = {
    inscription: `<input class="saisie" id="fc-pseudo" maxlength="20" placeholder="Pseudo (pas ton vrai nom)" autocomplete="username" value="${esc(S.nom || '')}" required>
      <input class="saisie" type="password" id="fc-mdp" placeholder="Mot de passe (6 caractères ou plus)" autocomplete="new-password" required>
      <input class="saisie" type="password" id="fc-mdp2" placeholder="Répète le mot de passe" autocomplete="new-password" required>`,
    connexion: `<input class="saisie" id="fc-pseudo" maxlength="20" placeholder="Pseudo" autocomplete="username" required>
      <input class="saisie" type="password" id="fc-mdp" placeholder="Mot de passe" autocomplete="current-password" required>`,
    mdp: `<input class="saisie" type="password" id="fc-ancien" placeholder="Mot de passe actuel" autocomplete="current-password" required>
      <input class="saisie" type="password" id="fc-mdp" placeholder="Nouveau mot de passe (6 caractères ou plus)" autocomplete="new-password" required>
      <input class="saisie" type="password" id="fc-mdp2" placeholder="Répète le nouveau mot de passe" autocomplete="new-password" required>`,
    supprimer: `<input class="saisie" type="password" id="fc-mdp" placeholder="Ton mot de passe" autocomplete="current-password" required>`
  }[mode];
  const titres = {
    inscription: ['☁️', 'Créer un compte', 'Choisis un pseudo (3 à 20 caractères, sans espace) et un mot de passe dont tu te souviendras. Ta progression actuelle sera gardée dans le compte.', 'Créer mon compte'],
    connexion: ['🔑', 'Se connecter', 'Ta progression sera récupérée sur cet appareil.', 'Se connecter'],
    mdp: ['🔑', 'Changer le mot de passe', 'Tes autres appareils devront se reconnecter avec le nouveau.', 'Changer'],
    supprimer: ['🗑️', 'Supprimer le compte', 'Le compte et la partie en ligne seront effacés pour toujours. La partie de cet appareil reste.', 'Supprimer pour toujours']
  }[mode];
  modale(`<div class="gros-emoji">${titres[0]}</div><h2>${titres[1]}</h2><p>${titres[2]}</p>
    <form id="form-compte" data-mode="${mode}" class="form-compte" autocomplete="on">${champs}
      <p class="erreur-code" id="fc-erreur"></p>
      <button class="btn btn-large${mode === 'supprimer' ? ' btn-rouge' : ''}" type="submit">${titres[3]}</button>
    </form>
    ${mode === 'connexion' ? '<p style="font-size:14px;margin-top:12px">Mot de passe oublié ? Demande à l\'admin un mot de passe provisoire.</p>' : ''}
    <div class="modale-boutons"><button class="lien" data-action="fermer">Annuler</button></div>`);
}

async function envoyerFormulaireCompte(form) {
  const mode = form.dataset.mode;
  const err = m => { $('#fc-erreur').textContent = m; };
  const v = id => ($('#' + id) ? $('#' + id).value : '');
  const bouton = form.querySelector('button[type=submit]');
  if ((mode === 'inscription' || mode === 'mdp') && v('fc-mdp') !== v('fc-mdp2')) return err('Les deux mots de passe ne sont pas pareils.');
  bouton.disabled = true;
  try {
    if (mode === 'inscription') {
      const pseudo = v('fc-pseudo').trim();
      if (!S.nom) { S.nom = pseudo.slice(0, 20); sauver(); }
      const d = await apiCompte('/api/inscription', { methode: 'POST', corps: { pseudo, mot_de_passe: v('fc-mdp'), etat: S } });
      ecrireCompte({ jeton: d.jeton, pseudo: d.compte.pseudo, version: d.compte.version, majLe: d.compte.maj_le, modifie: false,
        empreinte: empreinte(JSON.stringify(S)), synchroLe: Date.now(), mdpProvisoire: false });
      etatSynchro = 'ok';
      fermerModale(); son('succes'); toast('☁️', 'Compte créé !', 'Ta progression est sauvegardée en ligne.');
      rendre();
    } else if (mode === 'connexion') {
      const d = await apiCompte('/api/connexion', { methode: 'POST', corps: { pseudo: v('fc-pseudo').trim(), mot_de_passe: v('fc-mdp') } });
      ecrireCompte({ jeton: d.jeton, pseudo: d.compte.pseudo, version: -1, modifie: false, empreinte: null, mdpProvisoire: d.compte.mdp_provisoire });
      fermerModale(); toast('🔑', 'Connecté', d.compte.pseudo);
      await synchroniser({ apresConnexion: true });
      if (!L) rendre();
    } else if (mode === 'mdp') {
      const c = lireCompte();
      const d = await apiCompte('/api/mot-de-passe', { methode: 'POST', corps: { ancien: v('fc-ancien'), nouveau: v('fc-mdp') }, jeton: c.jeton });
      Object.assign(c, { jeton: d.jeton, mdpProvisoire: false });
      ecrireCompte(c);
      fermerModale(); toast('🔑', 'Mot de passe changé'); rendre();
    } else if (mode === 'supprimer') {
      const c = lireCompte();
      await apiCompte('/api/supprimer-compte', { methode: 'POST', corps: { mot_de_passe: v('fc-mdp') }, jeton: c.jeton });
      ecrireCompte(null);
      fermerModale(); toast('🗑️', 'Compte supprimé', 'Ta partie reste sur cet appareil.'); rendre();
    }
  } catch (e) {
    if (mode !== 'connexion' && mode !== 'inscription' && (e.code === 401)) { fermerModale(); gererErreurCompte(e); return; }
    err(e.message);
  } finally {
    bouton.disabled = false;
  }
}

ACTIONS['compte-inscription'] = () => formulaireCompte('inscription');
ACTIONS['compte-connexion'] = () => formulaireCompte('connexion');
ACTIONS['compte-mdp'] = () => formulaireCompte('mdp');
ACTIONS['compte-supprimer'] = () => formulaireCompte('supprimer');
ACTIONS['compte-synchro'] = async () => {
  const c = lireCompte();
  if (!c) return;
  etatSynchro = 'envoi'; majCarteCompte();
  await synchroniser();
  if (etatSynchro === 'ok') toast('☁️', 'Synchronisé');
};
ACTIONS['compte-deconnexion'] = () => modale(`<div class="gros-emoji">👋</div><h2>Se déconnecter ?</h2>
  <p>Ta partie reste sur cet appareil, mais elle ne sera plus sauvegardée en ligne.</p>
  <div class="modale-boutons"><button class="btn" data-action="compte-deconnexion-ok">Se déconnecter</button>
  <button class="btn btn-blanc" data-action="compte-deconnexion-partout">Déconnecter tous mes appareils</button>
  <button class="lien" data-action="fermer">Annuler</button></div>`);
ACTIONS['compte-deconnexion-ok'] = async () => {
  if (lireCompte() && lireCompte().modifie) await envoyerPartie();
  ecrireCompte(null); fermerModale(); toast('👋', 'Déconnecté'); rendre();
};
ACTIONS['compte-deconnexion-partout'] = async () => {
  const c = lireCompte();
  try { if (c && c.modifie) await envoyerPartie(); await apiCompte('/api/deconnexion-partout', { methode: 'POST', jeton: c.jeton }); }
  catch (e) { toast('⚠️', 'Pas pu joindre le serveur', e.message); return; }
  ecrireCompte(null); fermerModale(); toast('👋', 'Tous tes appareils sont déconnectés'); rendre();
};
document.addEventListener('submit', e => {
  if (e.target.id !== 'form-compte') return;
  e.preventDefault();
  envoyerFormulaireCompte(e.target);
});
// la partie a été changée dans un autre onglet (ex. panel admin) : on l'envoie aussi
window.addEventListener('storage', ev => { if (ev.key === CLE) compteApresSauver(); });
// quand on quitte la page : dernier envoi s'il reste quelque chose
document.addEventListener('visibilitychange', () => {
  const c = lireCompte();
  if (document.visibilityState === 'hidden' && c && c.modifie) envoyerPartie(false, true);
});
setInterval(montrerEnAttente, 2500);
setInterval(() => { if (lireCompte() && document.visibilityState === 'visible') recevoirCadeaux(); }, 5 * 60 * 1000);
function compteDemarrer() {
  verifierAnnonce();
  if (lireCompte()) synchroniser();
}

/* ===== Démarrage ===== */
if (!COURS.length) { $('#app').innerHTML = '<p style="padding:24px">Les cours n\'ont pas pu être chargés.</p>'; return; }
verifierSerie(); verifierLigue(); majVies(); sauver();
rendre();
compteDemarrer();
// succès et cosmétiques spéciaux déjà mérités (ex. : cours fini avant l'arrivée des cosmétiques)
if (S.coursActif) setTimeout(verifierSucces, 1200);

// Le panel admin modifie la sauvegarde : on recharge la partie dans les onglets du jeu déjà ouverts.
window.addEventListener('storage', ev => {
  if (ev.key !== CLE) return;
  S = charger();
  if (L) majHautLecon(); else { fermerModale(); rendre(); }
});

// Lien « Tester » du panel admin : index.html#test=python/0-1 (aucune récompense, aucune progression)
function testDepuisLien() {
  const m = /^#test=([\w-]+)\/(\d+)-(\d+)$/.exec(location.hash);
  if (!m) return;
  history.replaceState(null, '', location.pathname + location.search);
  const c = coursParId(m[1]);
  const ui = +m[2], li = +m[3];
  const l = c && c.unites[ui] && c.unites[ui].lecons[li];
  if (!l) { toast('🤔', 'Leçon introuvable'); return; }
  const exos = l.exos.map((e, i) => ({ e, ref: { c: c.id, u: ui, l: li, i } }));
  demarrer({ mode: 'test', cid: c.id, lang: c.lang, cle: ui + '-' + li, titre: l.titre, cours: l.cours, exos });
}
testDepuisLien();
window.addEventListener('hashchange', testDepuisLien);
setInterval(() => {
  // les vies se rechargent toutes seules : on met à jour la barre du haut
  const avant = S.vies; majVies();
  if (S.vies !== avant) { sauver(); if (!L) { const h = $('.barre-haut'); if (h) h.innerHTML = barreHaut(); } }
}, 30000);

// petit accès pour les tests
window.natxCode = { etat: () => S, cours: COURS, normCode, lignesSortie, lecon: () => L, compte: () => ({ ...lireCompte(), etatSynchro, api: API_COMPTES }) };
})();
