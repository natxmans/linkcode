// Espace administrateur de LINKCODE (même fonctionnement que celui de NATX ROYALE).
// Aucun secret ici : la session est un cookie HttpOnly posé par le serveur ; chaque modification envoie le jeton
// anti-CSRF reçu à la connexion et un identifiant d'action (X-Action) contre les doubles clics.
// Le menu ne montre que ce que le rôle permet, mais c'est le SERVEUR qui vérifie la permission à chaque requête.
// Tout le texte venant du serveur passe par textContent (jamais innerHTML).
const $ = s => document.querySelector(s);
const VRAIE_ADRESSE = 'https://chrysalide.alwaysdata.net/natxcode/admin/';
const BASE_API = new URL('../api/admin', location.href).pathname;
const JEU = 'https://natxmans.github.io/natx-code/';
const COURS = window.NATX_COURS || [];
let CSRF = null, MOI = null;
const PERM = p => !!MOI && MOI.permissions.includes(p);

// ================================================================ outils
function el(tag, attrs = {}, ...enfants) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'value') e.value = v;
    else if (k === 'checked') e.checked = !!v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of enfants.flat()) if (c !== null && c !== undefined && c !== false) e.append(c instanceof Node ? c : document.createTextNode(String(c)));
  return e;
}
const svg = (tag, attrs = {}) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); return e; };
const date = s => s ? new Date(s * 1000).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' }) : '—';
const duree = s => s < 60 ? s + ' s' : s < 3600 ? Math.round(s / 60) + ' min' : s < 86400 ? (s / 3600).toFixed(1) + ' h' : (s / 86400).toFixed(1) + ' j';
const ilYa = s => s ? 'il y a ' + duree(Math.max(0, Math.round(Date.now() / 1000 - s))) : 'jamais';
const taille = o => o < 1024 ? o + ' o' : o < 1048576 ? (o / 1024).toFixed(1) + ' Ko' : (o / 1048576).toFixed(2) + ' Mo';
const nombre = n => (n ?? 0).toLocaleString('fr-FR');
const idAction = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2));
const totalLecons = c => c.unites.reduce((n, u) => n + u.lecons.length, 0);
let toastT = null;
function toast(texte, erreur = false) {
  const t = $('#toast');
  t.textContent = texte; t.classList.toggle('erreur-toast', erreur); t.classList.remove('cache');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.add('cache'), erreur ? 4200 : 2600);
}

async function api(methode, chemin, corps) {
  const r = await fetch(BASE_API + chemin, {
    method: methode, credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', ...(CSRF && methode !== 'GET' ? { 'X-CSRF': CSRF, 'X-Action': idAction() } : {}) },
    body: corps ? JSON.stringify(corps) : undefined,
  });
  let d = {};
  try { d = await r.json(); } catch (e) { d = { erreur: `Ce n'est pas le serveur LINKCODE (erreur ${r.status}). Ouvre ${VRAIE_ADRESSE}` }; }
  if (r.status === 401 && chemin !== '/connexion') { montrerConnexion(d.erreur); throw new Error(d.erreur || 'Connexion nécessaire.'); }
  if (!r.ok) { const e = new Error(d.erreur || 'Erreur ' + r.status); e.code = r.status; throw e; }
  return d;
}
// bouton occupé pendant l'action (pas de double clic) + message de réussite ou d'erreur
async function action(bouton, f, ok) {
  if (bouton) bouton.disabled = true;
  try { const r = await f(); if (ok) toast(ok); return r; } catch (e) { toast(e.message, true); return null; } finally { if (bouton) bouton.disabled = false; }
}

// Fenêtre de confirmation des actions sensibles : renvoie { confirmation, mot_de_passe } ou null
function demander({ titre, texte, mot = null, mdp = false, bouton = 'Confirmer', danger = true }) {
  return new Promise(resolve => {
    $('#modaleTitre').textContent = titre;
    $('#modaleTexte').textContent = texte || '';
    $('#modaleBlocMot').classList.toggle('cache', !mot);
    $('#modaleConsigne').textContent = mot ? `Tape « ${mot} » pour confirmer` : '';
    $('#modaleMot').value = ''; $('#modaleMdp').value = '';
    $('#modaleBlocMdp').classList.toggle('cache', !mdp);
    $('#modaleOk').textContent = bouton;
    $('#modaleOk').className = 'bouton ' + (danger ? 'danger' : 'principal');
    $('#modale').classList.remove('cache');
    (mot ? $('#modaleMot') : mdp ? $('#modaleMdp') : $('#modaleOk')).focus();
    const fin = v => { $('#modale').classList.add('cache'); $('#modaleForm').onsubmit = null; $('#modaleAnnuler').onclick = null; resolve(v); };
    $('#modaleForm').onsubmit = e => {
      e.preventDefault();
      if (mot && $('#modaleMot').value.trim() !== mot) { $('#modaleMot').focus(); toast(`Tape exactement « ${mot} ».`, true); return; }
      if (mdp && !$('#modaleMdp').value) { $('#modaleMdp').focus(); return; }
      fin({ confirmation: mot || undefined, mot_de_passe: mdp ? $('#modaleMdp').value : undefined });
    };
    $('#modaleAnnuler').onclick = () => fin(null);
  });
}

// petits composants
const carteStat = (titre, valeur, couleur = '', sous = '') => el('div', { class: 'stat ' + couleur }, el('b', {}, valeur), el('span', {}, titre), sous ? el('small', {}, sous) : null);
const panneau = (titre, ...contenu) => el('section', { class: 'panneau' }, titre ? el('h2', {}, titre) : null, ...contenu);
const tableau = (entetes, lignes, vide = 'Rien pour l\'instant.') => el('div', { class: 'table-cadre' },
  el('table', { class: 'table' }, el('thead', {}, el('tr', {}, entetes.map(h => el('th', {}, h)))), el('tbody', {}, lignes)),
  lignes.length ? null : el('p', { class: 'vide' }, vide));
const pastille = (texte, type = '') => el('span', { class: 'badge ' + type }, texte);
const champ = (libelle, input) => el('label', {}, libelle, input);
const choix = (options, valeur, attrs = {}) => el('select', attrs, Object.entries(options).map(([k, v]) => el('option', { value: k, selected: k === String(valeur) ? true : null }, v)));
const entete = (titre, ...droite) => el('header', { class: 'titre' }, el('h1', {}, titre), ...droite);
const motDePasseAffiche = (qui, mdp, consigne) => el('div', { class: 'bloc' }, el('p', { class: 'resultat' }, `Mot de passe provisoire de ${qui} :`),
  el('code', { class: 'mdp-provisoire' }, mdp), el('p', { class: 'aide' }, consigne + ' Il ne sera plus affiché ensuite.'));
const barreProg = pct => { const i = el('i'); i.style.width = Math.min(100, Math.max(0, pct)) + '%'; return el('div', { class: 'barre-prog' }, i); };
function pages(total, page, parPage, aller) {
  const n = Math.max(1, Math.ceil(total / parPage));
  return el('div', { class: 'pages' },
    el('button', { class: 'bouton discret', disabled: page <= 0, onclick: () => aller(page - 1) }, '← Précédents'),
    el('span', {}, `Page ${page + 1} / ${n} · ${nombre(total)} au total`),
    el('button', { class: 'bouton discret', disabled: page + 1 >= n, onclick: () => aller(page + 1) }, 'Suivants →'));
}
function barres(series, couleurs) {
  // histogramme (14 jours) en SVG : series = [{ nom, valeurs:[{x, y}] }]
  const w = 640, h = 180, marge = 22;
  const n = series[0].valeurs.length;
  const max = Math.max(4, ...series.flatMap(s => s.valeurs.map(v => v.y)));
  const g = svg('svg', { viewBox: `0 0 ${w} ${h + 30}`, class: 'graphe', role: 'img', 'aria-label': series.map(s => s.nom).join(', ') });
  const larg = (w - marge) / n, lb = Math.max(2, (larg - 6) / series.length);
  for (let k = 0; k <= 4; k++) {
    const y = h - (h - 10) * k / 4;
    g.append(svg('line', { x1: marge, x2: w, y1: y, y2: y, class: 'grille' }));
    const t = svg('text', { x: 0, y: y + 4, class: 'axe' }); t.textContent = Math.round(max * k / 4); g.append(t);
  }
  series.forEach((s, i) => s.valeurs.forEach((v, j) => {
    const hb = (h - 10) * v.y / max;
    const r = svg('rect', { x: marge + j * larg + 3 + i * lb, y: h - hb, width: lb - 1, height: Math.max(0, hb), rx: 2, fill: couleurs[i] });
    const titre = svg('title'); titre.textContent = `${s.nom} — ${v.x} : ${v.y}`; r.append(titre);
    g.append(r);
  }));
  series[0].valeurs.forEach((v, j) => {
    const t = svg('text', { x: marge + j * larg + 2, y: h + 16, class: 'axe' });
    t.textContent = v.x.slice(5).split('-').reverse().join('/');
    g.append(t);
  });
  const legende = el('div', { class: 'legende' }, series.map((s, i) => { const c = el('i'); c.style.background = couleurs[i]; return el('span', {}, c, s.nom); }));
  return el('div', {}, g, legende);
}
// un joueur : lien vers sa fiche
const lienJoueur = j => el('a', { href: '#joueur/' + j.id, class: 'personne' }, el('span', { class: 'pseudo' }, j.pseudo), j.bloque ? pastille('bloqué', 'rouge') : null);

// ================================================================ connexion
function montrerConnexion(message = '') {
  CSRF = null; MOI = null;
  $('#ecranAdmin').classList.add('cache');
  $('#ecranConnexion').classList.remove('cache');
  $('#erreurConnexion').textContent = message;
  $('#motDePasse').value = '';
  $('#identifiant').focus();
}
$('#formConnexion').addEventListener('submit', async e => {
  e.preventDefault();
  const b = $('#formConnexion button'); b.disabled = true;
  try {
    const d = await api('POST', '/connexion', { identifiant: $('#identifiant').value, mot_de_passe: $('#motDePasse').value });
    CSRF = d.csrf;
    $('#motDePasse').value = '';
    await demarrer();
  } catch (err) { $('#erreurConnexion').textContent = err.message; }
  b.disabled = false;
});
$('#btnDeconnexion').addEventListener('click', async () => { try { await api('POST', '/deconnexion'); } catch (e) { /* rien */ } montrerConnexion('Tu es déconnecté.'); });

// ================================================================ navigation (menu selon le rôle)
const PAGES = [
  { id: 'tableau', titre: '📊 Tableau de bord', perm: 'tableau', f: vueTableau },
  { groupe: 'Joueurs' },
  { id: 'joueurs', titre: '👥 Joueurs', perm: 'joueurs.voir', f: vueJoueurs },
  { groupe: 'Le jeu' },
  { id: 'cadeaux', titre: '🎁 Cadeaux', perm: 'cadeaux', f: vueCadeaux },
  { id: 'annonce', titre: '📢 Annonce', perm: 'annonce', f: vueAnnonce },
  { id: 'lecons', titre: '📚 Leçons', perm: 'contenu', f: vueLecons },
  { groupe: 'Sécurité' },
  { id: 'admins', titre: '🛡️ Administrateurs', perm: 'admins', f: vueAdmins },
  { id: 'journal', titre: '📜 Journal d\'audit', perm: 'journal', f: vueJournal },
  { id: 'sauvegardes', titre: '💾 Sauvegardes', perm: 'sauvegardes', f: vueSauvegardes },
  { id: 'serveur', titre: '🖥️ État du serveur', perm: 'serveur', f: vueServeur },
  { id: 'compte', titre: '👤 Mon compte', perm: null, f: vueCompte },
];

function dessinerMenu() {
  const nav = $('#navigation');
  nav.replaceChildren();
  let groupe = null;
  for (const p of PAGES) {
    if (p.groupe) { groupe = el('span', { class: 'separateur' }, p.groupe); continue; }
    if (p.perm && !PERM(p.perm)) continue;
    if (groupe) { nav.append(groupe); groupe = null; }
    nav.append(el('a', { href: '#' + p.id, 'data-page': p.id }, p.titre));
  }
  nav.append(el('span', { class: 'separateur' }, 'Liens'),
    el('a', { href: JEU, target: '_blank', rel: 'noopener', class: 'lien-menu' }, '🎮 Ouvrir le jeu ↗'),
    el('a', { href: JEU + 'outils.html', target: '_blank', rel: 'noopener', class: 'lien-menu' }, '🧰 Outils du navigateur ↗'));
}
function menuMobile(ouvrir) {
  document.body.classList.toggle('menu-ouvert', ouvrir);
  $('#btnMenu').setAttribute('aria-expanded', String(ouvrir));
}
$('#btnMenu').addEventListener('click', () => menuMobile(!document.body.classList.contains('menu-ouvert')));
$('#voileMenu').addEventListener('click', () => menuMobile(false));
$('#fermerTiroir').addEventListener('click', fermerTiroir);

let vueActuelle = null;
async function router() {
  if (!MOI) return;
  menuMobile(false);
  fermerTiroir();
  let [id, ...arg] = (location.hash.slice(1) || 'tableau').split('/');
  if (MOI.doit_changer_mdp) id = 'compte';
  let p = PAGES.find(x => x.id === id && (!x.perm || PERM(x.perm)));
  if (id === 'joueur' && PERM('joueurs.voir')) p = { id: 'joueurs', titre: '👥 Joueur', f: () => vueFicheJoueur(Number(arg[0])) };
  if (!p) p = PAGES.find(x => x.id === 'tableau');
  for (const a of document.querySelectorAll('#navigation a[data-page]')) a.classList.toggle('actif', a.dataset.page === p.id);
  $('#titreMobile').textContent = p.titre.replace(/^\S+\s/, '');
  const c = $('#contenu');
  c.replaceChildren(el('p', { class: 'chargement' }, 'Chargement…'));
  vueActuelle = p.id + arg.join('/');
  const moiVue = vueActuelle;
  try {
    const contenu = await p.f(c);
    if (moiVue !== vueActuelle) return; // l'admin a changé de page entre-temps
    if (contenu) c.replaceChildren(...[].concat(contenu).filter(x => x !== null && x !== undefined && x !== false));
  } catch (e) {
    if (moiVue === vueActuelle) c.replaceChildren(el('p', { class: 'erreur' }, e.message));
  }
  c.focus({ preventScroll: true });
}
window.addEventListener('hashchange', router);
const recharger = () => router();

function ouvrirTiroir(titre, ...contenu) {
  $('#tiroirTitre').textContent = titre;
  $('#tiroirCorps').replaceChildren(...contenu.filter(x => x !== null && x !== undefined && x !== false));
  $('#tiroir').classList.remove('cache');
}
function fermerTiroir() { $('#tiroir').classList.add('cache'); }

async function demarrer() {
  MOI = await api('GET', '/moi');
  CSRF = MOI.csrf;
  $('#nomAdmin').textContent = '👤 ' + MOI.identifiant;
  $('#roleAdmin').textContent = MOI.role_nom;
  dessinerMenu();
  $('#ecranConnexion').classList.add('cache');
  $('#ecranAdmin').classList.remove('cache');
  router();
}

// ================================================================ tableau de bord
async function vueTableau() {
  const d = await api('GET', '/tableau');
  const jours = [];
  for (let i = 13; i >= 0; i--) {
    const t = new Date(); t.setDate(t.getDate() - i);
    const x = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
    const v = d.par_jour.find(p => p.jour === x);
    jours.push({ x, y: v ? v.n : 0 });
  }
  const a = d.annonce;
  return [
    entete('📊 Tableau de bord', el('span', { class: 'compte' }, 'Bonjour ' + d.admin + ' !')),
    el('div', { class: 'cartes-stats' },
      carteStat('Comptes joueurs', nombre(d.comptes), 'violet'),
      carteStat('Joueurs aujourd\'hui', nombre(d.actifs_jour), 'vert'),
      carteStat('Actifs (7 jours)', nombre(d.actifs_7j), 'cyan', `${nombre(d.actifs_30j)} sur 30 jours`),
      carteStat('Nouveaux comptes', nombre(d.nouveaux_7j), 'jaune', 'ces 7 derniers jours'),
      carteStat('Leçons terminées', nombre(d.lecons), 'cyan', 'par tous les joueurs'),
      carteStat('XP gagnée', nombre(d.xp), 'jaune'),
      carteStat('Cadeaux envoyés', nombre(d.cadeaux), ''),
      carteStat('Comptes bloqués', nombre(d.bloques), d.bloques ? 'rouge' : ''),
      carteStat('Serveur', d.serveur.erreurs_24h ? `⚠️ ${d.serveur.erreurs_24h} erreur(s)` : '✅ OK', d.serveur.erreurs_24h ? 'rouge' : 'vert', 'démarré il y a ' + duree(d.serveur.depuis_s)),
      carteStat('Sauvegardes', d.sauvegardes.nb ? nombre(d.sauvegardes.nb) : 'aucune', d.sauvegardes.nb ? 'vert' : 'rouge', d.sauvegardes.derniere ? 'dernière : ' + date(d.sauvegardes.derniere) : 'pas encore faite')),
    a && a.active ? el('p', { class: 'alerte' }, '📢 Annonce affichée dans le jeu : « ' + a.texte + ' »') : null,
    panneau('Joueurs par jour (14 jours)', barres([{ nom: 'Joueurs', valeurs: jours }], ['#4fd1ff'])),
    panneau('🏆 Top 10 en XP', tableau(['Joueur', 'XP', 'Leçons', 'Série', 'Vu'],
      d.top.map(j => el('tr', {}, el('td', {}, lienJoueur(j)), el('td', {}, nombre(j.xp)), el('td', {}, j.lecons), el('td', {}, '🔥 ' + j.serie), el('td', {}, ilYa(j.vu_le)))),
      'Aucun compte joueur pour l\'instant.')),
  ];
}

// ================================================================ joueurs
const filtreJ = { q: '', tri: 'vu', page: 0 };
async function vueJoueurs(c) {
  const d = await api('GET', `/joueurs?q=${encodeURIComponent(filtreJ.q)}&tri=${filtreJ.tri}&page=${filtreJ.page}`);
  const q = el('input', { type: 'search', placeholder: 'Chercher un pseudo…', value: filtreJ.q, 'aria-label': 'Chercher un pseudo' });
  let attente = null;
  q.addEventListener('input', () => { clearTimeout(attente); attente = setTimeout(() => { filtreJ.q = q.value; filtreJ.page = 0; recharger().then(() => { const n = $('#contenu input[type=search]'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }); }, 350); });
  const tri = choix({ vu: 'Dernière visite', xp: 'XP', lecons: 'Leçons', serie: 'Série', cree: 'Inscription', pseudo: 'Pseudo' }, filtreJ.tri,
    { 'aria-label': 'Trier', onchange: e => { filtreJ.tri = e.target.value; filtreJ.page = 0; recharger(); } });
  return [
    entete('👥 Joueurs', el('span', { class: 'compte' }, nombre(d.total) + ' compte(s)')),
    el('div', { class: 'filtres' }, q, tri),
    tableau(['Joueur', 'XP', 'Leçons', 'Série', '💎', 'Vu', 'Inscrit'],
      d.joueurs.map(j => el('tr', { class: 'cliquable' + (j.bloque ? ' eteint' : ''), onclick: () => { location.hash = 'joueur/' + j.id; } },
        el('td', {}, lienJoueur(j), j.mdp_provisoire ? pastille('🔑 mdp provisoire', 'jaune') : null),
        el('td', {}, nombre(j.xp)), el('td', {}, j.lecons), el('td', {}, '🔥 ' + j.serie), el('td', {}, nombre(j.gemmes)),
        el('td', {}, ilYa(j.vu_le)), el('td', {}, date(j.cree_le)))),
      filtreJ.q ? 'Aucun joueur avec ce pseudo.' : 'Aucun compte joueur pour l\'instant.'),
    d.total > 50 ? pages(d.total, filtreJ.page, 50, p => { filtreJ.page = p; recharger(); }) : null,
  ];
}

async function vueFicheJoueur(id) {
  const d = await api('GET', '/joueurs/' + id);
  const j = d.joueur;
  const recharge = () => recharger();
  const actions = el('div', { class: 'actions' });
  if (PERM('cadeaux')) {
    actions.append(el('button', { class: 'bouton principal', onclick: () => {
      const g = el('input', { type: 'number', min: 0, max: 100000, value: 100 }), v = el('input', { type: 'number', min: 0, max: 5, value: 0 });
      const m = el('input', { maxlength: 200, placeholder: 'Bravo pour ta série !' });
      ouvrirTiroir('🎁 Cadeau pour ' + j.pseudo, el('p', { class: 'aide' }, 'Il le recevra à sa prochaine visite dans le jeu.'),
        el('div', { class: 'form-grille' }, champ('💎 Gemmes', g), champ('❤️ Vies (0 à 5)', v)), champ('Message (facultatif)', m),
        el('div', { class: 'actions' }, el('button', { class: 'bouton principal', onclick: ev => action(ev.target, async () => {
          await api('POST', '/cadeaux', { cible: 'joueur', compte_id: j.id, gemmes: +g.value || 0, vies: +v.value || 0, message: m.value });
          fermerTiroir(); recharge();
        }, 'Cadeau envoyé à ' + j.pseudo) }, 'Envoyer')));
    } }, '🎁 Donner gemmes / vies'));
  }
  if (PERM('joueurs.moderer')) {
    actions.append(
      el('button', { class: 'bouton', onclick: async ev => {
        if (!await demander({ titre: 'Mot de passe provisoire ?', texte: `Un nouveau mot de passe va être créé pour ${j.pseudo} (s'il a oublié le sien). Ses appareils seront déconnectés.`, bouton: 'Créer', danger: false })) return;
        const r = await action(ev.target, () => api('POST', `/joueurs/${j.id}/mot-de-passe`));
        if (r) { ouvrirTiroir('🔑 Mot de passe provisoire', motDePasseAffiche(r.pseudo, r.mot_de_passe, 'Donne-le au joueur : il se connecte avec, puis le change dans Profil → Compte.')); recharge(); }
      } }, '🔑 Mot de passe provisoire'),
      el('button', { class: 'bouton', onclick: () => {
        const p = el('input', { value: j.pseudo, maxlength: 20 });
        ouvrirTiroir('✏️ Renommer ' + j.pseudo, champ('Nouveau pseudo', p), el('div', { class: 'actions' },
          el('button', { class: 'bouton principal', onclick: ev => action(ev.target, async () => { await api('POST', `/joueurs/${j.id}/renommer`, { pseudo: p.value.trim() }); fermerTiroir(); recharge(); }, 'Joueur renommé') }, 'Renommer')));
      } }, '✏️ Renommer'),
      j.bloque
        ? el('button', { class: 'bouton', onclick: ev => action(ev.target, async () => { await api('POST', `/joueurs/${j.id}/bloquer`, { bloque: false }); recharge(); }, j.pseudo + ' débloqué') }, '✅ Débloquer')
        : el('button', { class: 'bouton danger', onclick: () => {
          const m = el('input', { maxlength: 200, placeholder: 'Le joueur verra ce motif' });
          ouvrirTiroir('🚫 Bloquer ' + j.pseudo, el('p', { class: 'aide' }, 'Il ne pourra plus se connecter ni sauvegarder en ligne (il peut toujours jouer sans compte). Ses appareils sont déconnectés.'),
            champ('Motif', m), el('div', { class: 'actions' }, el('button', { class: 'bouton danger', onclick: ev => action(ev.target, async () => { await api('POST', `/joueurs/${j.id}/bloquer`, { bloque: true, motif: m.value }); fermerTiroir(); recharge(); }, j.pseudo + ' bloqué') }, 'Bloquer')));
        } }, '🚫 Bloquer'));
  }
  if (PERM('joueurs.supprimer')) {
    actions.append(el('button', { class: 'bouton discret', onclick: async ev => {
      const r = await demander({ titre: 'Supprimer le compte ?', texte: `Le compte ${j.pseudo} et sa partie en ligne seront effacés pour toujours.`, mot: j.pseudo, mdp: true, bouton: 'Supprimer pour toujours' });
      if (!r) return;
      if (await action(ev.target, () => api('POST', `/joueurs/${j.id}/supprimer`, r), 'Compte supprimé')) location.hash = 'joueurs';
    } }, '🗑️ Supprimer'));
  }
  return [
    el('p', {}, el('a', { href: '#joueurs' }, '← Tous les joueurs')),
    entete('👤 ' + j.pseudo, j.bloque ? pastille('🚫 Bloqué', 'rouge') : pastille('Actif', 'vert'), j.mdp_provisoire ? pastille('🔑 mot de passe provisoire', 'jaune') : null),
    j.bloque && j.motif_blocage ? el('p', { class: 'alerte' }, 'Motif du blocage : ' + j.motif_blocage) : null,
    el('div', { class: 'cartes-stats' },
      carteStat('XP', nombre(j.xp), 'jaune'), carteStat('Leçons terminées', j.lecons, 'cyan'), carteStat('Série', '🔥 ' + j.serie, ''),
      carteStat('Gemmes', '💎 ' + nombre(j.gemmes), 'violet'), carteStat('Dernière visite', ilYa(j.vu_le), 'vert'),
      carteStat('Jours joués', d.visites.length, '', 'sur les 60 derniers'), carteStat('Inscrit le', date(j.cree_le), ''), carteStat('Dernière sauvegarde', date(j.maj_le), '')),
    panneau('Actions', actions),
    panneau('📚 Progression par cours', ...COURS.map(c => { const n = j.cours[c.id] || 0, t = totalLecons(c) || 1; return el('div', { class: 'cours-ligne' }, el('span', {}, `${c.emoji} ${c.nom}`), barreProg(100 * n / t), el('span', {}, `${n}/${t}`)); })),
    panneau('🎁 Cadeaux envoyés à ' + j.pseudo, tableau(['Envoyé', '💎', '❤️', 'Message', 'État'],
      d.cadeaux.map(g => el('tr', {}, el('td', {}, date(g.cree_le)), el('td', {}, g.gemmes), el('td', {}, g.vies), el('td', {}, g.message || '—'),
        el('td', {}, g.annule_le ? pastille('annulé', 'gris') : g.recu_le ? pastille('reçu ' + ilYa(g.recu_le), 'vert') : pastille('en attente', 'jaune')))),
      'Aucun cadeau personnel (les cadeaux « pour tous » sont dans la page Cadeaux).')),
    el('details', { class: 'panneau' }, el('summary', {}, 'Voir la partie complète (sauvegarde JSON)'), el('pre', { class: 'json' }, d.etat ? JSON.stringify(d.etat, null, 2) : 'Aucune partie enregistrée.')),
  ];
}

// ================================================================ cadeaux
async function vueCadeaux() {
  const d = await api('GET', '/cadeaux');
  const cible = choix({ tous: 'Tous les joueurs', joueur: 'Un joueur' }, 'tous');
  const pseudo = el('input', { maxlength: 20, placeholder: 'Pseudo (si « un joueur »)' });
  const g = el('input', { type: 'number', min: 0, max: 100000, value: 50 }), v = el('input', { type: 'number', min: 0, max: 5, value: 0 });
  const m = el('input', { maxlength: 200, placeholder: 'Bravo pour vos leçons !' });
  return [
    entete('🎁 Cadeaux'),
    panneau('Envoyer un cadeau',
      el('p', { class: 'aide' }, 'Les joueurs avec un compte le reçoivent à leur prochaine visite. Un cadeau « pour tous » arrive aussi aux nouveaux comptes pendant 30 jours.'),
      el('div', { class: 'form-grille' }, champ('Pour', cible), champ('Pseudo', pseudo), champ('💎 Gemmes', g), champ('❤️ Vies (0 à 5)', v)),
      champ('Message (facultatif, 200 caractères)', m),
      el('div', { class: 'actions' }, el('button', { class: 'bouton principal', onclick: ev => action(ev.target, async () => {
        if (cible.value === 'joueur' && !pseudo.value.trim()) throw new Error('Écris le pseudo du joueur.');
        const r = await api('POST', '/cadeaux', { cible: cible.value, pseudo: pseudo.value.trim(), gemmes: +g.value || 0, vies: +v.value || 0, message: m.value });
        toast('Cadeau envoyé pour ' + r.pour); recharger();
      }) }, 'Envoyer'))),
    panneau('Derniers cadeaux', tableau(['Envoyé', 'Pour', '💎', '❤️', 'Message', 'Reçu par', ''],
      d.cadeaux.map(c => el('tr', { class: c.annule_le ? 'eteint' : '' },
        el('td', {}, date(c.cree_le), el('div', { class: 'petit' }, 'par ' + (c.cree_par || '?'))),
        el('td', {}, c.tous ? el('b', {}, 'Tous') : (c.pour || '(compte supprimé)')), el('td', {}, c.gemmes), el('td', {}, c.vies), el('td', { class: 'texte-court' }, c.message || '—'),
        el('td', {}, nombre(c.recus)),
        el('td', {}, c.annule_le ? pastille('annulé', 'gris') : el('button', { class: 'bouton discret', onclick: async ev => {
          if (!await demander({ titre: 'Annuler ce cadeau ?', texte: 'Ceux qui ne l\'ont pas encore reçu ne le recevront pas. Ceux qui l\'ont déjà le gardent.', bouton: 'Annuler le cadeau' })) return;
          if (await action(ev.target, () => api('POST', `/cadeaux/${c.id}/annuler`), 'Cadeau annulé')) recharger();
        } }, 'Annuler')))), 'Aucun cadeau envoyé pour l\'instant.')),
  ];
}

// ================================================================ annonce
async function vueAnnonce() {
  const a = (await api('GET', '/annonce')).annonce || {};
  const texte = el('textarea', { rows: 3, maxlength: 300, placeholder: 'Ex. : 100 nouvelles leçons de Python sont arrivées !' }, a.texte || '');
  const style = choix({ info: '📢 Info', fete: '🎉 Fête', alerte: '⚠️ Alerte' }, a.style || 'info');
  const active = el('input', { type: 'checkbox', checked: !!a.active });
  const apercu = el('div', { class: 'apercu-annonce' });
  const majApercu = () => { apercu.textContent = texte.value || '(vide)'; apercu.className = 'apercu-annonce ' + ({ fete: 'evenement' }[style.value] || style.value); };
  texte.addEventListener('input', majApercu); style.addEventListener('change', majApercu); majApercu();
  return [
    entete('📢 Annonce'),
    panneau('Annonce dans le jeu',
      el('p', { class: 'aide' }, 'Elle s\'affiche une fois à chaque joueur (avec ou sans compte) à l\'ouverture du jeu. Changer le texte la fait réapparaître.'),
      champ('Texte (300 caractères)', texte), el('div', { class: 'form-grille' }, champ('Style', style)),
      el('label', { class: 'ligne' }, active, 'Afficher l\'annonce dans le jeu'),
      el('h3', {}, 'Aperçu'), apercu,
      el('div', { class: 'actions' }, el('button', { class: 'bouton principal', onclick: ev => action(ev.target, async () => {
        const r = await api('POST', '/annonce', { texte: texte.value, style: style.value, active: active.checked });
        toast(r.annonce.active ? 'Annonce publiée' : 'Annonce enregistrée (pas affichée)'); recharger();
      }) }, 'Enregistrer')),
      a.maj_le ? el('p', { class: 'petit' }, `Dernière modification ${ilYa(a.maj_le)} par ${a.par || '?'} · ${a.active ? '✅ affichée' : '⏸️ pas affichée'}`) : null),
  ];
}

// ================================================================ leçons (contenu du jeu, avec les réponses)
const NOMS_TYPES = { qcm: 'QCM', ordre: 'Ordre', trou: 'Trous', paires: 'Paires', ecrire: 'Écrire', sortie: 'Sortie', code: 'Code JS', html: 'Page HTML' };
function reponse(e) {
  switch (e.t) {
    case 'qcm': return e.choix[e.r];
    case 'ordre': return e.sol || (e.lignes ? e.rep.join('\n') : e.rep.join(' '));
    case 'trou': return e.rep.join(' · ');
    case 'paires': return e.paires.map(p => `${p[0]} → ${p[1]}`).join('\n');
    case 'ecrire': case 'sortie': return e.rep.join('\n   ou : ');
    case 'code': return e.solution + '\n→ affiche : ' + e.attendu;
    case 'html': return e.solution;
    default: return '?';
  }
}
const filtreL = { cours: 'tous', q: '' };
async function vueLecons() {
  if (!COURS.length) return [entete('📚 Leçons'), el('p', { class: 'erreur' }, 'Les leçons ne sont pas chargées (dossier admin/cours/ absent : relance deployer.sh).')];
  const q = el('input', { type: 'search', placeholder: 'Chercher : print, for, flex…', value: filtreL.q, 'aria-label': 'Chercher' });
  const choixCours = choix({ tous: 'Tous les cours', ...Object.fromEntries(COURS.map(c => [c.id, `${c.emoji} ${c.nom}`])) }, filtreL.cours);
  const liste = el('div', { class: 'bloc' }), compte = el('p', { class: 'aide' });
  const dessiner = () => {
    const r = filtreL.q.trim().toLowerCase();
    let n = 0;
    const blocs = [];
    for (const c of COURS.filter(x => filtreL.cours === 'tous' || x.id === filtreL.cours)) c.unites.forEach((u, ui) => u.lecons.forEach((l, li) => {
      const exos = l.exos.map((e, i) => ({ e, i })).filter(({ e }) => !r || l.titre.toLowerCase().includes(r) || [e.q, e.code, reponse(e)].join(' ').toLowerCase().includes(r));
      if (!exos.length || n > 400) return;
      n += exos.length;
      blocs.push(el('details', { class: 'lecon-adm', open: r ? true : null },
        el('summary', {}, `${c.emoji} ${ui + 1}.${li + 1} · ${l.titre} `, el('span', { class: 'petit' }, `(${exos.length} exercice${exos.length > 1 ? 's' : ''})`)),
        ...exos.map(({ e, i }) => el('div', { class: 'exo-adm' },
          el('div', {}, pastille(NOMS_TYPES[e.t] || e.t, 'cyan'), el('b', {}, ` ${i + 1}. ${e.q || (e.t === 'sortie' ? 'Qu\'affiche ce code ?' : e.t === 'paires' ? 'Associe les paires' : '')}`)),
          e.code ? el('pre', {}, e.code) : null,
          el('div', {}, el('span', { class: 'petit' }, 'Réponse : '), el('div', { class: 'rep' }, reponse(e))),
          el('a', { href: `${JEU}#test=${c.id}/${ui}-${li}`, target: '_blank', rel: 'noopener', class: 'petit' }, '▶ Tester la leçon (rien n\'est enregistré)')))));
    }));
    liste.replaceChildren(...(blocs.length ? blocs : [el('p', { class: 'vide' }, 'Aucun exercice ne correspond.')]));
    compte.textContent = `${n} exercice(s) affiché(s)` + (n > 400 ? ' — affine la recherche pour tout voir.' : '.');
  };
  let attente = null;
  q.addEventListener('input', () => { clearTimeout(attente); attente = setTimeout(() => { filtreL.q = q.value; dessiner(); }, 250); });
  choixCours.addEventListener('change', () => { filtreL.cours = choixCours.value; dessiner(); });
  const total = COURS.reduce((s, c) => s + totalLecons(c), 0);
  const exos = COURS.reduce((s, c) => s + c.unites.reduce((a, u) => a + u.lecons.reduce((b, l) => b + l.exos.length, 0), 0), 0);
  dessiner();
  return [
    entete('📚 Leçons', el('span', { class: 'compte' }, `${nombre(total)} leçons · ${nombre(exos)} exercices`)),
    el('div', { class: 'cartes-stats' }, ...COURS.map(c => carteStat(`${c.emoji} ${c.nom}`, totalLecons(c) + ' leçons', 'cyan'))),
    el('div', { class: 'filtres' }, q, choixCours), compte, liste,
  ];
}

// ================================================================ administrateurs
async function vueAdmins() {
  const d = await api('GET', '/admins');
  const ident = el('input', { maxlength: 60, placeholder: 'ex. amir', autocomplete: 'off' });
  const role = choix(d.roles, 'moderateur');
  return [
    entete('🛡️ Administrateurs'),
    panneau('Ajouter un administrateur',
      el('p', { class: 'aide' }, 'Super administrateur : tout. Administrateur : tout sauf les admins et les sauvegardes. Modérateur : voir les joueurs, les bloquer, les renommer, leur donner un mot de passe provisoire.'),
      el('div', { class: 'form-grille' }, champ('Identifiant', ident), champ('Rôle', role)),
      el('div', { class: 'actions' }, el('button', { class: 'bouton principal', onclick: async ev => {
        const c = await demander({ titre: 'Créer cet administrateur ?', texte: `« ${ident.value} » (${d.roles[role.value]}) recevra un mot de passe provisoire à changer à sa 1re connexion.`, mdp: true, bouton: 'Créer', danger: false });
        if (!c) return;
        const r = await action(ev.target, () => api('POST', '/admins', { identifiant: ident.value, role: role.value, mot_de_passe: c.mot_de_passe }));
        if (r) { ouvrirTiroir('🛡️ Nouvel administrateur', motDePasseAffiche(r.identifiant, r.mot_de_passe, `Donne-le à ${r.identifiant} avec l'adresse ${VRAIE_ADRESSE}.`)); }
      } }, 'Créer'))),
    tableau(['Identifiant', 'Rôle', 'État', 'Dernière connexion', 'Créé', ''], d.admins.map(a => {
      const moi = a.id === d.moi;
      const r = choix(d.roles, a.role, { disabled: moi ? true : null, 'aria-label': 'Rôle de ' + a.identifiant,
        onchange: async ev => { if (!await action(ev.target, () => api('POST', '/admins/' + a.id, { role: ev.target.value }), 'Rôle changé')) ev.target.value = a.role; recharger(); } });
      return el('tr', { class: a.actif ? '' : 'eteint' },
        el('td', {}, el('b', {}, a.identifiant), moi ? pastille('toi', 'cyan') : null, a.doit_changer_mdp ? pastille('mdp provisoire', 'jaune') : null),
        el('td', {}, r), el('td', {}, a.actif ? pastille('actif', 'vert') : pastille('désactivé', 'rouge')),
        el('td', {}, ilYa(a.derniere_connexion)), el('td', {}, date(a.cree_le), a.cree_par ? el('div', { class: 'petit' }, 'par ' + a.cree_par) : null),
        el('td', {}, moi ? null : el('div', { class: 'boutons-ligne' },
          el('button', { class: 'bouton discret', onclick: ev => action(ev.target, async () => { await api('POST', '/admins/' + a.id, { actif: !a.actif }); recharger(); }, a.actif ? 'Désactivé' : 'Réactivé') }, a.actif ? 'Désactiver' : 'Réactiver'),
          el('button', { class: 'bouton discret', onclick: async ev => {
            const c = await demander({ titre: 'Nouveau mot de passe provisoire ?', texte: `${a.identifiant} sera déconnecté et devra en choisir un nouveau.`, mdp: true, bouton: 'Créer', danger: false });
            if (!c) return;
            const res = await action(ev.target, () => api('POST', `/admins/${a.id}/mot-de-passe`, c));
            if (res) ouvrirTiroir('🔑 Mot de passe provisoire', motDePasseAffiche(res.identifiant, res.mot_de_passe, `Donne-le à ${res.identifiant}.`));
          } }, '🔑 Mot de passe'))));
    })),
  ];
}

// ================================================================ journal, sauvegardes, serveur, compte
async function vueJournal() {
  const d = await api('GET', '/journal');
  return [entete('📜 Journal d\'audit'), el('p', { class: 'aide' }, 'Qui a fait quoi dans ce panel (200 dernières actions).'),
    tableau(['Quand', 'Admin', 'Action', 'Cible'], d.journal.map(l => el('tr', {}, el('td', {}, date(l.cree_le)), el('td', {}, l.admin || ''), el('td', {}, l.action), el('td', {}, l.cible || ''))), 'Le journal est vide.')];
}
async function vueSauvegardes() {
  const d = await api('GET', '/sauvegardes');
  return [
    entete('💾 Sauvegardes', el('button', { class: 'bouton principal', onclick: ev => action(ev.target, async () => { await api('POST', '/sauvegardes'); recharger(); }, 'Sauvegarde faite') }, 'Faire une sauvegarde maintenant')),
    el('p', { class: 'aide' }, `Une sauvegarde automatique est faite chaque jour (les 14 dernières sont gardées, et les 10 dernières manuelles). Base actuelle : ${taille(d.base_taille)}. Les fichiers sont sur le serveur, dans ~/natxcode-serveur/donnees/sauvegardes/.`),
    tableau(['Fichier', 'Taille', 'Date'], d.sauvegardes.map(s => el('tr', {}, el('td', { class: 'code' }, s.nom), el('td', {}, taille(s.taille)), el('td', {}, date(s.date)))), 'Aucune sauvegarde pour l\'instant.'),
  ];
}
async function vueServeur() {
  const d = await api('GET', '/serveur');
  return [
    entete('🖥️ État du serveur'),
    el('div', { class: 'cartes-stats' },
      carteStat('État', d.erreurs_24h ? `⚠️ ${d.erreurs_24h} erreur(s)` : '✅ OK', d.erreurs_24h ? 'rouge' : 'vert', 'sur 24 h'),
      carteStat('Démarré il y a', duree(d.depuis_s), 'cyan', date(d.demarre_le)),
      carteStat('Base de données', taille(d.base_taille), ''), carteStat('Comptes', nombre(d.comptes), 'violet'),
      carteStat('Jours de visite notés', nombre(d.visites), ''), carteStat('Cadeaux', nombre(d.cadeaux), 'jaune'),
      carteStat('Administrateurs', nombre(d.admins), ''), carteStat('Version', `API ${d.version_api}`, '', 'Python ' + d.python)),
    panneau('Dernières erreurs', tableau(['Quand', 'Route', 'Type', 'Message'], d.erreurs.map(e => el('tr', {}, el('td', {}, date(e.cree_le)), el('td', { class: 'code' }, e.route || ''), el('td', {}, e.type || ''), el('td', {}, e.message || ''))), 'Aucune erreur. 👍')),
  ];
}
async function vueCompte() {
  const ancien = el('input', { type: 'password', autocomplete: 'current-password' });
  const n1 = el('input', { type: 'password', autocomplete: 'new-password' }), n2 = el('input', { type: 'password', autocomplete: 'new-password' });
  return [
    entete('👤 Mon compte', el('span', { class: 'compte' }, `${MOI.identifiant} · ${MOI.role_nom}`)),
    MOI.doit_changer_mdp ? el('p', { class: 'alerte' }, '🔑 Ton mot de passe est provisoire : choisis-en un nouveau pour accéder au reste du panel.') : null,
    panneau('Changer mon mot de passe',
      el('div', { class: 'form-grille' }, champ('Mot de passe actuel', ancien), champ('Nouveau (10 caractères ou plus)', n1), champ('Répète le nouveau', n2)),
      el('div', { class: 'actions' }, el('button', { class: 'bouton principal', onclick: ev => action(ev.target, async () => {
        if (n1.value !== n2.value) throw new Error('Les deux nouveaux mots de passe ne sont pas pareils.');
        await api('POST', '/compte/mot-de-passe', { ancien: ancien.value, nouveau: n1.value });
        const provisoire = MOI.doit_changer_mdp;
        await demarrer();
        if (provisoire) location.hash = 'tableau';
      }, 'Mot de passe changé') }, 'Changer'))),
    panneau('Ce panel', el('p', { class: 'aide' }, `Adresse : ${VRAIE_ADRESSE}. Ta session dure 12 h au plus, et s'arrête après 2 h sans rien faire. Les outils qui modifient la partie d'un seul navigateur (vérificateur, leçons faites, sauvegarde locale) sont dans « Outils du navigateur ».`)),
  ];
}

// ================================================================ démarrage : déjà connecté ?
(async () => {
  try { await demarrer(); } catch (e) { if (MOI === null) montrerConnexion(''); }
})();
