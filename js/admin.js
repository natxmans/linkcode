/* ===== LinkCode — outils du navigateur (l'ancien panel admin ; le vrai panel est sur le serveur) =====
   Ces outils lisent et modifient la partie enregistrée dans CE navigateur
   (localStorage « natxcode-v1 »). Il est protégé par un code choisi à la première visite. */
(() => {
'use strict';

const N = window.NATX;
const { COURS, CLE, LIGUES, TENUES, SUCCES, MORCEAUX, MAX_VIES, leconsPlates, pourcentCours, jour } = N;
const CLE_CODE = 'natxcode-admin';
const CLE_SESSION = 'natxcode-admin-ok';
const ONGLETS = [
  ['tableau', '📊', 'Tableau de bord'], ['joueur', '👤', 'Joueur'], ['lecons', '📚', 'Leçons'], ['contenu', '🔎', 'Contenu'],
  ['verif', '✅', 'Vérificateur'], ['succes', '🏅', 'Succès & tenues'], ['sauvegarde', '💾', 'Sauvegarde'],
  ['securite', '🔐', 'Sécurité']
];
const NOMS_TYPES = { qcm: 'QCM', ordre: 'Remettre dans l\'ordre', trou: 'Trous', paires: 'Paires', ecrire: 'Écrire', sortie: 'Deviner la sortie', code: 'Code JS exécuté', html: 'Page HTML' };

/* ===== Outils ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lire = cle => { try { return localStorage.getItem(cle); } catch (e) { return null; } };
const ecrire = (cle, v) => { try { localStorage.setItem(cle, v); return true; } catch (e) { return false; } };
const dateFr = s => { if (!s) return '—'; const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }); };
const entier = (v, min, max) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min; };
const coursParId = id => COURS.find(c => c.id === id);
const fait = (cid, cle) => !!(S.progres[cid] && S.progres[cid][cle]);
const totalLecons = () => COURS.reduce((s, c) => s + leconsPlates(c).length, 0);
const leconsFaites = () => COURS.reduce((s, c) => s + leconsPlates(c).filter(p => fait(c.id, p.cle)).length, 0);
const morceauxFaits = () => MORCEAUX.filter(m => fait(m.c, m.k)).length;
const morceauDe = (cid, cle) => MORCEAUX.find(m => m.c === cid && m.k === cle);
const partieExiste = () => !!lire(CLE);

let S = N.charger();
let onglet = 'tableau';
let coursSel = COURS[0] ? COURS[0].id : null;
let filtreCours = 'tous';
let recherche = '';
let dernierRapport = null;

function sauver(msg = 'Enregistré') {
  if (!ecrire(CLE, JSON.stringify(S))) { toast('⚠️', 'Impossible d\'enregistrer', 'Le stockage du navigateur est bloqué.'); return false; }
  if (msg) toast('💾', msg);
  return true;
}
function toast(e, titre, texte = '') {
  const d = document.createElement('div');
  d.className = 'toast';
  d.innerHTML = `<span class="e">${e}</span><div><b>${esc(titre)}</b>${texte ? `<small>${esc(texte)}</small>` : ''}</div>`;
  $('#toasts').appendChild(d);
  setTimeout(() => d.remove(), 4100);
}
function modale(html) {
  fermerModale();
  const v = document.createElement('div');
  v.className = 'voile';
  v.innerHTML = `<div class="modale" role="dialog" aria-modal="true">${html}</div>`;
  v.addEventListener('click', e => { if (e.target === v) fermerModale(); });
  $('#modale-zone').appendChild(v);
  const b = v.querySelector('input, .btn'); if (b) setTimeout(() => b.focus(), 30);
}
function fermerModale() { $('#modale-zone').innerHTML = ''; }
function confirmer(titre, texte, libelle, action, danger = true) {
  modale(`<div class="gros-emoji">${danger ? '⚠️' : '❓'}</div><h2>${esc(titre)}</h2><p>${texte}</p>
    <div class="modale-boutons"><button class="btn ${danger ? 'btn-rouge' : ''}" data-act="confirmer-ok">${esc(libelle)}</button><button class="btn btn-blanc" data-act="fermer">Annuler</button></div>`);
  ACTIONS['confirmer-ok'] = () => { fermerModale(); action(); };
}

/* ===== Code admin ===== */
async function hacher(txt) {
  const donnees = new TextEncoder().encode('natxcode-admin::' + txt);
  if (window.crypto && crypto.subtle) {
    const h = await crypto.subtle.digest('SHA-256', donnees);
    return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  let h = 5381; for (const b of donnees) h = ((h << 5) + h + b) | 0;
  return 'simple-' + (h >>> 0).toString(16);
}
const codeEnregistre = () => lire(CLE_CODE);
const connecte = () => { try { return !!codeEnregistre() && sessionStorage.getItem(CLE_SESSION) === codeEnregistre(); } catch (e) { return false; } };
function ouvrirSession() { try { sessionStorage.setItem(CLE_SESSION, codeEnregistre()); } catch (e) { /* rien */ } }

function ecranCode(creation) {
  return `<div class="connexion"><form class="carte" id="form-code" autocomplete="off">
    <div class="gros-emoji">🛠️</div>
    <h2>${creation ? 'Crée ton code des outils' : 'Outils du navigateur'}</h2>
    <p>${creation ? 'Choisis un code (au moins 4 caractères). Il te sera demandé à chaque ouverture du panel dans ce navigateur.' : 'Entre le code des outils.'}</p>
    <input class="saisie" type="password" id="code1" placeholder="${creation ? 'Nouveau code' : 'Code des outils'}" autocomplete="${creation ? 'new-password' : 'current-password'}" required>
    ${creation ? '<input class="saisie" type="password" id="code2" placeholder="Répète le code" autocomplete="new-password" required>' : ''}
    <p class="erreur-code" id="erreur-code"></p>
    <button class="btn btn-large" type="submit">${creation ? 'Créer le code' : 'Entrer'}</button>
    ${creation ? '' : `<p style="font-size:14px;color:var(--texte2)">C'est le code choisi la 1re fois que tu as ouvert ces outils dans ce navigateur (ce n'est pas le mot de passe du panel admin).</p>
    <button type="button" class="lien" data-act="code-oublie">🔑 Code oublié ?</button>`}
    <p style="margin-top:14px;font-size:14px"><a href="index.html">← Retour au jeu</a></p>
  </form></div>`;
}

/* ===== Rendu ===== */
function rendre() {
  const t = S.theme;
  if (t === 'dark' || t === 'light') document.documentElement.setAttribute('data-theme', t); else document.documentElement.removeAttribute('data-theme');
  const z = $('#admin');
  if (!codeEnregistre()) { z.innerHTML = ecranCode(true); $('#code1').focus(); return; }
  if (!connecte()) { z.innerHTML = ecranCode(false); $('#code1').focus(); return; }
  S = N.charger();
  z.innerHTML = `<div class="adm">
    <nav class="adm-menu" aria-label="Sections du panel">
      <div class="adm-logo">🧰 <span>link<b>code</b></span><small>outils</small></div>
      ${ONGLETS.map(([id, e, n]) => `<button class="nav-item${onglet === id ? ' actif' : ''}" data-act="onglet" data-id="${id}"><span class="ico">${e}</span><span class="lbl">${n}</span></button>`).join('')}
      <a class="nav-item" href="https://chrysalide.alwaysdata.net/natxcode/admin/" target="_blank" rel="noopener"><span class="ico">🌐</span><span class="lbl">Panel admin</span></a>
      <a class="nav-item" href="index.html" target="_blank" rel="noopener"><span class="ico">🎮</span><span class="lbl">Ouvrir le jeu</span></a>
    </nav>
    <main class="adm-centre">
      ${partieExiste() ? '' : '<div class="adm-alerte">ℹ️ Aucune partie n\'est encore enregistrée dans ce navigateur. Ouvre le jeu et termine l\'accueil, ou modifie quand même les valeurs ici : une partie sera créée.</div>'}
      ${({ tableau: vueTableau, joueur: vueJoueur, lecons: vueLecons, contenu: vueContenu, verif: vueVerif, succes: vueSucces, sauvegarde: vueSauvegarde, securite: vueSecurite })[onglet]()}
    </main>
  </div>`;
  if (onglet === 'contenu') majContenu();
}
const titre = (e, t, sous) => `<div class="adm-titre"><span class="gros-emoji" style="font-size:40px">${e}</span><h1>${t}</h1></div><p class="adm-sous">${sous}</p>`;
const stat = (e, v, t) => `<div class="stat-carte"><span class="e">${e}</span><div><b>${esc(v)}</b><small>${esc(t)}</small></div></div>`;

/* ----- Tableau de bord ----- */
function vueTableau() {
  const niveau = Math.floor(S.xp / 100) + 1;
  const precision = S.stats.exos ? Math.round(100 * S.stats.justes / S.stats.exos) : 0;
  const lg = LIGUES[S.ligue.niveau] || LIGUES[0];
  const nbExos = COURS.reduce((s, c) => s + leconsPlates(c).reduce((a, p) => a + p.l.exos.length, 0), 0);
  const parType = {};
  COURS.forEach(c => leconsPlates(c).forEach(p => p.l.exos.forEach(e => { parType[e.t] = (parType[e.t] || 0) + 1; })));
  const jours = [];
  for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = jour(d); jours.push({ k, xp: S.xpJours[k] || 0, j: ['D', 'L', 'M', 'M', 'J', 'V', 'S'][d.getDay()] }); }
  const max = Math.max(1, ...jours.map(x => x.xp));
  return titre('📊', 'Tableau de bord', 'La partie enregistrée dans ce navigateur, et le contenu du jeu.') + `
    <div class="adm-grille">
      ${stat('👤', S.nom || '(sans pseudo)', 'pseudo')}
      ${stat('⚡', S.xp, `XP · niveau ${niveau}`)}
      ${stat('📚', `${leconsFaites()}/${totalLecons()}`, 'leçons terminées')}
      ${stat('🧩', `${morceauxFaits()}/${MORCEAUX.length}`, 'morceaux de page')}
      ${stat('🔥', S.serie, `série · record ${S.serieMax}`)}
      ${stat('💎', S.gemmes, 'gemmes')}
      ${stat('❤️', `${S.vies}/${MAX_VIES}`, 'vies')}
      ${stat(lg.e, lg.nom, `ligue · ${S.ligue.xp} XP cette semaine`)}
      ${stat('🏅', `${Object.keys(S.succes).length}/${SUCCES.length}`, 'succès')}
      ${stat('🎯', precision + ' %', `de bonnes réponses (${S.stats.exos} essais)`)}
      ${stat('🐛', S.erreurs.length, 'erreurs à revoir')}
      ${stat('📅', dateFr(S.debut), 'début de la partie')}
    </div>
    <h2 class="adm-section">Progression par cours</h2>
    <div class="carte">${COURS.map(c => { const p = pourcentCours(c, S); const pl = leconsPlates(c); return `<div class="mes-cours"><span class="e">${c.emoji}</span><div class="txt"><b>${esc(c.nom)}</b> <small style="color:var(--texte2)">· ${pl.filter(x => fait(c.id, x.cle)).length}/${pl.length} leçons</small><div class="barre violet"><div style="width:${p}%"></div></div></div><b>${p} %</b></div>`; }).join('')}</div>
    <h2 class="adm-section">XP des 14 derniers jours</h2>
    <div class="carte"><div class="graphe">${jours.map((x, i) => `<div class="col${i === 13 ? ' auj' : ''}"><span class="v">${x.xp || ''}</span><div class="bar" style="height:${Math.round(100 * x.xp / max)}%"></div><span class="j">${x.j}</span></div>`).join('')}</div></div>
    <h2 class="adm-section">Contenu du jeu</h2>
    <div class="adm-grille">
      ${COURS.map(c => stat(c.emoji, `${leconsPlates(c).length} leçons`, `${c.nom} · ${leconsPlates(c).reduce((a, p) => a + p.l.exos.length, 0)} exercices`)).join('')}
      ${stat('🧮', nbExos, 'exercices en tout')}
      ${stat('🧩', MORCEAUX.length, 'morceaux de page')}
    </div>
    <div class="carte"><table class="adm-table"><tr><th>Type d'exercice</th><th>Nombre</th></tr>
      ${Object.entries(parType).sort((a, b) => b[1] - a[1]).map(([t, n]) => `<tr><td>${esc(NOMS_TYPES[t] || t)}</td><td><b>${n}</b></td></tr>`).join('')}</table></div>`;
}

/* ----- Joueur ----- */
function vueJoueur() {
  const champ = (id, label, val, type = 'number', extra = '') => `<label class="adm-champ">${label}<input id="${id}" type="${type}" value="${esc(val)}" ${extra}></label>`;
  const select = (id, label, opts, val) => `<label class="adm-champ">${label}<select id="${id}">${opts.map(([v, n]) => `<option value="${esc(v)}" ${String(v) === String(val) ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>`;
  return titre('👤', 'Joueur', 'Modifie les valeurs de la partie, puis clique sur « Enregistrer ». Les onglets du jeu ouverts se mettent à jour tout seuls.') + `
    <div class="carte"><div class="adm-form">
      ${champ('j-nom', 'Pseudo', S.nom, 'text', 'maxlength="20"')}
      ${champ('j-gemmes', '💎 Gemmes', S.gemmes, 'number', 'min="0" max="999999"')}
      ${champ('j-vies', `❤️ Vies (0 à ${MAX_VIES})`, S.vies, 'number', `min="0" max="${MAX_VIES}"`)}
      ${champ('j-xp', '⚡ XP total', S.xp, 'number', 'min="0" max="9999999"')}
      ${champ('j-serie', '🔥 Série (jours)', S.serie, 'number', 'min="0" max="9999"')}
      ${champ('j-seriemax', '🏆 Record de série', S.serieMax, 'number', 'min="0" max="9999"')}
      ${champ('j-gels', '🧊 Gels de série (0 à 2)', S.gels, 'number', 'min="0" max="2"')}
      ${select('j-ligue', '🏆 Ligue', LIGUES.map((l, i) => [i, `${l.e} ${l.nom}`]), S.ligue.niveau)}
      ${select('j-objectif', '🎯 Objectif quotidien', [10, 20, 30, 50].map(v => [v, v + ' XP']), S.objectif)}
      ${select('j-cours', '📚 Cours affiché', COURS.map(c => [c.id, `${c.emoji} ${c.nom}`]), S.coursActif || COURS[0].id)}
      ${select('j-tenue', '🤖 Tenue de Bip', TENUES.map(t => [t.id, t.nom + (S.tenues.includes(t.id) ? '' : ' (pas encore achetée)')]), S.tenue)}
      ${select('j-theme', '🌗 Thème', [['auto', 'Automatique'], ['light', 'Clair'], ['dark', 'Sombre']], S.theme)}
    </div>
    <div class="adm-actions"><button class="btn btn-vert" data-act="joueur-enregistrer">💾 Enregistrer</button></div></div>
    <h2 class="adm-section">Actions rapides</h2>
    <div class="adm-actions">
      <button class="btn btn-blanc" data-act="rapide" data-q="gemmes100">+100 💎</button>
      <button class="btn btn-blanc" data-act="rapide" data-q="gemmes1000">+1000 💎</button>
      <button class="btn btn-blanc" data-act="rapide" data-q="vies">❤️ Vies pleines</button>
      <button class="btn btn-blanc" data-act="rapide" data-q="gel">🧊 +1 gel</button>
      <button class="btn btn-blanc" data-act="rapide" data-q="boost">⚡ Potion XP ×2 (15 min)</button>
      <button class="btn btn-blanc" data-act="rapide" data-q="xp50">+50 XP aujourd'hui</button>
      <button class="btn btn-blanc" data-act="rapide" data-q="serie">🔥 Valider la série aujourd'hui</button>
      <button class="btn btn-blanc" data-act="rapide" data-q="erreurs">🐛 Effacer les erreurs à revoir</button>
    </div>
    <p class="adm-sous">⚡ Potion XP : ${S.boostFin > Date.now() ? 'active encore ' + Math.ceil((S.boostFin - Date.now()) / 60000) + ' min' : 'inactive'} · Dernier jour joué : ${dateFr(S.dernierJour)}</p>`;
}

/* ----- Leçons ----- */
function vueLecons() {
  const c = coursParId(coursSel) || COURS[0];
  const pl = leconsPlates(c);
  let lignes = '';
  c.unites.forEach((u, ui) => {
    const ouvert = !!(S.coffres[c.id] && S.coffres[c.id][ui]);
    lignes += `<tr class="unite-ligne"><td colspan="3">Unité ${ui + 1} · ${esc(u.titre)}</td><td class="col-morceau"></td><td><div class="actions"><button class="btn btn-petit btn-blanc" data-act="coffre" data-u="${ui}">${ouvert ? '✨ Coffre ouvert' : '🎁 Coffre fermé'}</button></div></td></tr>`;
    u.lecons.forEach((l, li) => {
      const cle = ui + '-' + li, p = S.progres[c.id] && S.progres[c.id][cle], m = morceauDe(c.id, cle);
      lignes += `<tr><td>${ui + 1}.${li + 1}</td><td><b>${esc(l.titre)}</b><br><small style="color:var(--texte2)">${l.exos.length} exercices</small></td>
        <td class="col-morceau">${m ? `${m.e} ${esc(m.nom)}` : '—'}</td>
        <td><span class="statut ${p ? 'oui' : 'non'}">${p ? `✔ Faite${p.fois > 1 ? ' ×' + p.fois : ''}` : 'Pas faite'}</span>${p && p.meilleur != null ? `<br><small style="color:var(--texte2)">meilleur : ${p.meilleur} %</small>` : ''}</td>
        <td><div class="actions">
          <button class="btn btn-petit ${p ? 'btn-blanc' : 'btn-vert'}" data-act="lecon" data-cle="${cle}">${p ? '↺ Pas faite' : '✔ Faite'}</button>
          <a class="btn btn-petit btn-bleu" href="index.html#test=${c.id}/${cle}" target="_blank" rel="noopener" title="Ouvre la leçon en mode test (rien n'est enregistré)">▶ Tester</a>
        </div></td></tr>`;
    });
  });
  return titre('📚', 'Leçons', 'Marque des leçons comme faites (ça débloque les suivantes et les morceaux de page), ou teste-les : le mode test n\'enregistre rien.') + `
    <div class="onglets-cours">${COURS.map(x => `<button class="onglet${x.id === c.id ? ' actif' : ''}" data-act="cours-sel" data-id="${x.id}"><span class="e">${x.emoji}</span><span class="nm">${esc(x.nom)}</span><small>${pourcentCours(x, S)} %</small></button>`).join('')}</div>
    <div class="adm-actions">
      <button class="btn btn-vert btn-petit" data-act="cours-tout" data-id="${c.id}">✔ Tout le cours ${esc(c.nom)} fait</button>
      <button class="btn btn-fantome btn-petit" data-act="cours-zero" data-id="${c.id}">↺ Remettre ${esc(c.nom)} à zéro</button>
      <button class="btn btn-petit" data-act="tout-debloquer">🔓 Débloquer les ${totalLecons()} leçons</button>
    </div>
    <div class="adm-tableau-wrap"><table class="adm-table">
      <tr><th>N°</th><th>Leçon</th><th class="col-morceau">Morceau de page</th><th>Statut</th><th style="text-align:right">Actions</th></tr>
      ${lignes}
    </table></div>
    <p class="adm-sous" style="margin-top:12px">${pl.filter(x => fait(c.id, x.cle)).length}/${pl.length} leçons faites dans ce cours.</p>`;
}
function marquer(cid, cle, faite) {
  S.progres[cid] = S.progres[cid] || {};
  if (faite) { if (!S.progres[cid][cle]) S.progres[cid][cle] = { fois: 1, meilleur: 100, date: jour(), admin: true }; }
  else delete S.progres[cid][cle];
}

/* ----- Contenu (toutes les leçons et les réponses) ----- */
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
function texteExo(e) { return [e.q, e.code, reponse(e), (e.choix || []).join(' '), e.expl].filter(Boolean).join(' ').toLowerCase(); }
function vueContenu() {
  return titre('🔎', 'Contenu', 'Toutes les leçons, avec les bonnes réponses. Pratique pour vérifier ou préparer une correction.') + `
    <div class="adm-actions" style="align-items:center">
      <label class="adm-champ" style="flex:1;min-width:220px">Rechercher<input id="c-recherche" type="search" value="${esc(recherche)}" placeholder="Ex. : print, for, flex…"></label>
      <label class="adm-champ">Cours<select id="c-cours"><option value="tous">Tous les cours</option>${COURS.map(c => `<option value="${c.id}" ${filtreCours === c.id ? 'selected' : ''}>${c.emoji} ${esc(c.nom)}</option>`).join('')}</select></label>
    </div>
    <p class="adm-sous" id="c-compte"></p>
    <div id="c-liste"></div>`;
}
function majContenu() {
  const q = recherche.trim().toLowerCase();
  let html = '', n = 0;
  COURS.filter(c => filtreCours === 'tous' || c.id === filtreCours).forEach(c => c.unites.forEach((u, ui) => u.lecons.forEach((l, li) => {
    const exos = l.exos.map((e, i) => ({ e, i })).filter(x => !q || texteExo(x.e).includes(q) || l.titre.toLowerCase().includes(q));
    if (!exos.length) return;
    n += exos.length;
    html += `<details class="lecon-adm"${q ? ' open' : ''}><summary>${c.emoji} ${ui + 1}.${li + 1} · ${esc(l.titre)} <small style="color:var(--texte2)">(${exos.length} exercice${exos.length > 1 ? 's' : ''})</small></summary>
      ${q ? '' : `<div class="exo-adm"><span class="type">Explication</span><div class="cours-texte" style="font-size:15px;margin-top:6px">${l.cours.texte}</div>${l.cours.code ? `<pre class="code">${esc(l.cours.code)}</pre>` : ''}</div>`}
      ${exos.map(({ e, i }) => `<div class="exo-adm"><span class="type">${esc(NOMS_TYPES[e.t] || e.t)}</span><b>${i + 1}. ${esc(e.q || (e.t === 'sortie' ? 'Qu\'affiche ce code ?' : e.t === 'paires' ? 'Associe les paires' : ''))}</b>
        ${e.code ? `<pre class="code">${esc(e.code)}</pre>` : ''}
        ${e.t === 'qcm' ? `<div style="font-size:14px;color:var(--texte2);margin-top:4px">Choix : ${e.choix.map((x, k) => k === e.r ? `<b style="color:var(--vert-t)">${esc(x)}</b>` : esc(x)).join(' · ')}</div>` : ''}
        <div style="margin-top:6px"><small style="color:var(--texte2)">Réponse :</small><div class="rep">${esc(reponse(e))}</div></div>
        ${e.expl ? `<div style="font-size:14px;color:var(--texte2);margin-top:4px">💡 ${esc(e.expl)}</div>` : ''}
        <div style="margin-top:6px"><a href="index.html#test=${c.id}/${ui}-${li}" target="_blank" rel="noopener" style="font-size:14px">▶ Tester la leçon</a></div></div>`).join('')}
    </details>`;
  })));
  $('#c-liste').innerHTML = html || '<div class="vide-msg">Aucun exercice ne correspond.</div>';
  $('#c-compte').textContent = `${n} exercice${n > 1 ? 's' : ''} affiché${n > 1 ? 's' : ''}.`;
}

/* ----- Vérificateur automatique ----- */
function vueVerif() {
  return titre('✅', 'Vérificateur', 'Contrôle tout le contenu : données des exercices, réponses JavaScript exécutées pour de vrai, solutions HTML testées, morceaux de page.') + `
    <div class="adm-actions"><button class="btn btn-vert" data-act="verifier" id="btn-verifier">▶ Lancer la vérification</button></div>
    <p class="adm-sous">Le Python ne peut pas s'exécuter dans le navigateur : pour ce cours, seule la cohérence des données est contrôlée.</p>
    <div id="verif-res">${dernierRapport ? rapportHTML(dernierRapport) : ''}</div>`;
}
function executer(code) {
  const out = [];
  const fmt = (v, p) => typeof v === 'string' ? (p ? JSON.stringify(v) : v) : Array.isArray(v) ? '[' + v.map(x => fmt(x, true)).join(', ') + ']' : String(v);
  const log = (...a) => out.push(a.map(x => fmt(x)).join(' '));
  try { new Function('console', code)({ log, info: log, warn: log, error: log }); return out.join('\n'); }
  catch (err) { return '⚠ ' + err.name + ': ' + err.message; }
}
const normLignes = s => String(s).replace(/\r/g, '').split('\n').map(x => x.trim().replace(/\s+/g, ' ')).join('\n').trim();
async function verifierTout() {
  const R = { donnees: [0, 0], js: [0, 0], html: [0, 0], morceaux: [0, 0], problemes: [] };
  const note = (cat, ok, txt) => { R[cat][ok ? 0 : 1]++; if (!ok) R.problemes.push(txt); };
  // 1. cohérence des données
  COURS.forEach(c => c.unites.forEach((u, ui) => u.lecons.forEach((l, li) => {
    const id = `${c.emoji} ${ui + 1}.${li + 1} « ${l.titre} »`;
    note('donnees', !!(l.cours && l.cours.texte), `${id} : pas d'explication de cours`);
    note('donnees', l.exos.length >= 3, `${id} : moins de 3 exercices`);
    l.exos.forEach((e, i) => {
      const x = `${id}, exercice ${i + 1} (${e.t})`;
      if (!NOMS_TYPES[e.t]) { note('donnees', false, `${x} : type inconnu`); return; }
      if (e.t === 'qcm') note('donnees', Array.isArray(e.choix) && e.choix[e.r] !== undefined && new Set(e.choix).size === e.choix.length, `${x} : choix ou bonne réponse incorrects`);
      if (e.t === 'trou') { const nb = e.code.split('___').length - 1; note('donnees', nb > 0 && nb === e.rep.length && e.rep.every(r => e.choix.includes(r)), `${x} : trous et réponses ne correspondent pas`); }
      if (e.t === 'ordre') note('donnees', Array.isArray(e.rep) && e.rep.length >= 2 && !(e.pieges || []).some(p => e.rep.includes(p)), `${x} : réponse ou pièges incorrects`);
      if (e.t === 'sortie' || e.t === 'ecrire') note('donnees', Array.isArray(e.rep) && e.rep.length > 0 && e.rep.every(r => String(r).trim()), `${x} : réponse manquante`);
      if (e.t === 'paires') note('donnees', Array.isArray(e.paires) && e.paires.length >= 2 && new Set(e.paires.map(p => p[0])).size === e.paires.length, `${x} : paires incorrectes`);
      if (e.t === 'code') note('donnees', typeof e.attendu === 'string' && !!e.solution, `${x} : résultat attendu ou solution manquant`);
      if (e.t === 'html') note('donnees', typeof e.verif === 'function' && !!e.solution, `${x} : vérification ou solution manquante`);
    });
  })));
  // 2. JavaScript : on exécute pour de vrai
  COURS.filter(c => c.lang === 'js').forEach(c => c.unites.forEach((u, ui) => u.lecons.forEach((l, li) => {
    const id = `${c.emoji} ${ui + 1}.${li + 1} « ${l.titre} »`;
    if (l.cours.sortie) { const r = executer(l.cours.code); note('js', normLignes(r) === normLignes(l.cours.sortie), `${id}, cours : affiche « ${r} » au lieu de « ${l.cours.sortie} »`); }
    l.exos.forEach((e, i) => {
      const x = `${id}, exercice ${i + 1}`;
      if (e.t === 'sortie') { const r = executer(e.code); note('js', normLignes(r) === normLignes(e.rep[0]), `${x} : le code affiche « ${r} » mais la réponse attendue est « ${e.rep[0]} »`); }
      if (e.t === 'code') {
        const r = executer(e.solution);
        note('js', normLignes(r) === normLignes(e.attendu), `${x} : la solution affiche « ${r} » au lieu de « ${e.attendu} »`);
        (e.doit || []).forEach(d => note('js', new RegExp(d.re).test(e.solution), `${x} : la solution ne respecte pas « ${d.msg} »`));
      }
      if (e.t === 'qcm' && e.code && /console\.log/.test(e.code) && /^Qu'affiche/.test(e.q || '')) { const r = executer(e.code); note('js', normLignes(r) === normLignes(e.choix[e.r]), `${x} : le code affiche « ${r} » mais la bonne réponse indiquée est « ${e.choix[e.r]} »`); }
    });
  })));
  // 3. HTML : la solution doit passer, le code de départ doit être refusé
  const f = document.createElement('iframe');
  f.setAttribute('sandbox', 'allow-same-origin');
  f.style.cssText = 'position:fixed;left:-4000px;top:0;width:700px;height:500px';
  document.body.appendChild(f);
  const charge = src => new Promise(r => { const t = setTimeout(r, 2000); f.addEventListener('load', () => { clearTimeout(t); r(); }, { once: true }); f.srcdoc = '<style>body{font-family:sans-serif}</style>' + src; });
  const o = { css: el => f.contentWindow.getComputedStyle(el), rgb: s => (String(s).match(/\d+(\.\d+)?/g) || []).map(Number) };
  for (const c of COURS) for (const [ui, u] of c.unites.entries()) for (const [li, l] of u.lecons.entries()) for (const [i, e] of l.exos.entries()) {
    if (e.t !== 'html') continue;
    const x = `${c.emoji} ${ui + 1}.${li + 1} « ${l.titre} », exercice ${i + 1}`;
    await charge(e.solution); let r1; try { r1 = e.verif(f.contentDocument, o); } catch (err) { r1 = err.message; }
    note('html', r1 === true, `${x} : la solution est refusée (${r1})`);
    await charge(e.depart || ''); let r2; try { r2 = e.verif(f.contentDocument, o); } catch (err) { r2 = err.message; }
    note('html', r2 !== true, `${x} : le code de départ est déjà accepté`);
  }
  f.remove();
  // 4. morceaux de page : un par leçon
  const cles = new Set();
  MORCEAUX.forEach(m => {
    const c = coursParId(m.c); const [u, l] = m.k.split('-').map(Number);
    note('morceaux', !!(c && c.unites[u] && c.unites[u].lecons[l]), `Morceau « ${m.nom} » : la leçon ${m.c} ${m.k} n'existe pas`);
    note('morceaux', !cles.has(m.c + m.k), `Morceau « ${m.nom} » : deux morceaux pour la même leçon`);
    cles.add(m.c + m.k);
  });
  note('morceaux', MORCEAUX.length === totalLecons(), `${MORCEAUX.length} morceaux pour ${totalLecons()} leçons`);
  R.date = new Date().toLocaleTimeString('fr-FR');
  return R;
}
function rapportHTML(R) {
  const ok = R.donnees[0] + R.js[0] + R.html[0] + R.morceaux[0], ko = R.problemes.length;
  const ligne = (e, n, [a, b]) => `<div class="mes-cours"><span class="e">${e}</span><div class="txt"><b>${n}</b></div><span class="statut ${b ? 'non' : 'oui'}">${b ? `❌ ${b} problème${b > 1 ? 's' : ''}` : '✔ OK'}</span><small style="color:var(--texte2);min-width:90px;text-align:right">${a} contrôle${a > 1 ? 's' : ''} réussi${a > 1 ? 's' : ''}</small></div>`;
  return `<div class="carte" style="border-color:${ko ? 'var(--rouge)' : 'var(--vert)'}">
    <h3>${ko ? `❌ ${ko} problème${ko > 1 ? 's' : ''} trouvé${ko > 1 ? 's' : ''}` : '✅ Tout est bon !'} <small style="color:var(--texte2);font-weight:400">· ${ok} contrôles réussis · à ${R.date}</small></h3>
    ${ligne('🧱', 'Données des exercices', R.donnees)}${ligne('⚡', 'JavaScript exécuté', R.js)}${ligne('🎨', 'Pages HTML testées', R.html)}${ligne('🧩', 'Morceaux de page', R.morceaux)}
    ${ko ? `<h3 style="margin-top:14px">Détails</h3><ul class="verif-res">${R.problemes.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}</div>`;
}

/* ----- Succès & tenues ----- */
function vueSucces() {
  return titre('🏅', 'Succès & tenues', 'Débloque ou retire des succès (sans donner les gemmes), et gère la garde-robe de Bip.') + `
    <div class="adm-actions"><button class="btn btn-petit" data-act="succes-tous">🏅 Tout débloquer</button><button class="btn btn-petit btn-fantome" data-act="succes-aucun">↺ Tout retirer</button></div>
    <div class="succes-grille">${SUCCES.map(x => { const ok = !!S.succes[x.id]; return `<div class="succes${ok ? '' : ' bloque'}"><div class="e">${x.e}</div><b>${esc(x.nom)}</b><small>${esc(x.desc)}</small>
      <button class="btn btn-petit ${ok ? 'btn-blanc' : ''}" style="margin-top:8px" data-act="succes" data-id="${x.id}">${ok ? 'Retirer' : 'Débloquer'}</button></div>`; }).join('')}</div>
    <h2 class="adm-section">Tenues de Bip</h2>
    <div class="adm-actions"><button class="btn btn-petit" data-act="tenues-toutes">🕶️ Donner toutes les couleurs</button>
      ${window.LINKCODE_COSM ? `<button class="btn btn-petit" data-act="cosm-tous">🎩 Donner tous les cosmétiques (${LINKCODE_COSM.OBJETS.length})</button>
      <button class="btn btn-petit btn-blanc" data-act="cosm-aucun">Retirer tous les cosmétiques</button>` : ''}</div>
    <p class="adm-sous">Cosmétiques possédés : ${(S.cosm || []).length} / ${window.LINKCODE_COSM ? LINKCODE_COSM.OBJETS.length : 0} (chapeaux, visage, cou, dos, main, effets, écrans). Les couleurs sont juste en dessous.</p>
    <div class="tenues">${TENUES.map(t => { const a = S.tenues.includes(t.id), porte = S.tenue === t.id; return `<div class="tenue${porte ? ' porte' : ''}">
      <div class="gros-emoji" style="font-size:44px;color:${t.corps}">●</div><b>${esc(t.nom)}</b><small>${a ? (porte ? 'Portée ✔' : 'Achetée') : `Pas achetée · ${t.prix} 💎`}</small>
      <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center">
        ${t.id === 'classique' ? '' : `<button class="btn btn-petit btn-blanc" data-act="tenue-donner" data-id="${t.id}">${a ? 'Retirer' : 'Donner'}</button>`}
        ${porte ? '' : `<button class="btn btn-petit" data-act="tenue-porter" data-id="${t.id}">Porter</button>`}
      </div></div>`; }).join('')}</div>`;
}

/* ----- Sauvegarde ----- */
function vueSauvegarde() {
  return titre('💾', 'Sauvegarde', 'Exporte ta partie pour la garder ou la mettre sur un autre appareil (par exemple du PC au téléphone), puis importe-la là-bas.') + `
    <div class="adm-actions">
      <button class="btn" data-act="exporter">⬇️ Exporter (fichier .json)</button>
      <label class="btn btn-blanc" style="cursor:pointer">⬆️ Importer un fichier<input type="file" id="fichier-import" accept=".json,application/json" hidden></label>
      <button class="btn btn-blanc" data-act="copier">📋 Copier le code de sauvegarde</button>
    </div>
    <h2 class="adm-section">Code de sauvegarde (modifiable)</h2>
    <p class="adm-sous">Tu peux coller ici un code copié sur un autre appareil, ou modifier une valeur à la main, puis enregistrer.</p>
    <textarea class="saisie json-zone" id="json-zone" spellcheck="false">${esc(JSON.stringify(S, null, 2))}</textarea>
    <div class="adm-actions"><button class="btn btn-vert" data-act="json-enregistrer">💾 Enregistrer ce code</button></div>
    <h2 class="adm-section" style="color:var(--rouge-t)">Zone dangereuse</h2>
    <div class="carte" style="border-color:var(--rouge)"><p>Effacer la partie de ce navigateur : progression, XP, gemmes, succès et page perso. Exporte-la d'abord si tu veux la garder.</p>
      <button class="btn btn-rouge" data-act="effacer-partie">🗑️ Effacer la partie</button></div>`;
}
function importer(brut, source) {
  let obj;
  try { obj = JSON.parse(brut); } catch (e) { toast('⚠️', 'Code invalide', 'Ce n\'est pas une sauvegarde LinkCode (JSON illisible).'); return; }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj) || typeof obj.progres !== 'object') { toast('⚠️', 'Code invalide', 'Il manque la progression (« progres »).'); return; }
  const n = N.fusion(obj);
  const nb = COURS.reduce((s, c) => s + leconsPlates(c).filter(p => n.progres[c.id] && n.progres[c.id][p.cle]).length, 0);
  confirmer('Remplacer la partie ?', `${esc(source)} : <b>${esc(n.nom || '(sans pseudo)')}</b>, ${n.xp} XP, ${nb} leçons faites.<br>La partie actuelle de ce navigateur sera remplacée.`, 'Remplacer', () => { S = n; if (sauver('Sauvegarde importée')) rendre(); });
}

/* ----- Sécurité ----- */
function vueSecurite() {
  return titre('🔐', 'Sécurité', 'Le code protège l\'accès au panel dans ce navigateur.') + `
    <div class="carte"><h3>Changer le code admin</h3>
      <form id="form-changer" class="adm-form" autocomplete="off">
        <label class="adm-champ">Code actuel<input type="password" id="s-ancien" autocomplete="current-password" required></label>
        <label class="adm-champ">Nouveau code<input type="password" id="s-nouveau" autocomplete="new-password" required></label>
        <label class="adm-champ">Répète le nouveau code<input type="password" id="s-nouveau2" autocomplete="new-password" required></label>
        <div style="align-self:end"><button class="btn" type="submit">Changer</button></div>
      </form></div>
    <div class="adm-actions" style="margin-top:16px"><button class="btn btn-blanc" data-act="deconnexion">🚪 Se déconnecter</button></div>
    <div class="carte" style="margin-top:16px"><h3>À savoir</h3>
      <p>• Ces outils ne modifient que la partie de l'appareil où tu les ouvres. Pour voir tous les joueurs (comptes en ligne), utilise le <a href="https://chrysalide.alwaysdata.net/natxcode/admin/" target="_blank" rel="noopener">panel admin</a>.</p>
      <p>• Le code bloque les curieux, mais ce n'est pas une sécurité de banque : quelqu'un qui s'y connaît peut toujours modifier sa propre partie avec les outils du navigateur (F12). Ça ne touche que son appareil.</p>
      <p>• Code oublié ? Sur l'écran du code, clique « 🔑 Code oublié ? » et connecte-toi avec ton compte admin du serveur : tu choisis alors un nouveau code, sans rien effacer. (N'efface pas les données du site natxmans.github.io : ça effacerait aussi celles de tes autres jeux.)</p></div>`;
}

/* ===== Actions ===== */
const ACTIONS = {
  'fermer': () => fermerModale(),
  'onglet': b => { onglet = b.dataset.id; rendre(); window.scrollTo(0, 0); },
  'cours-sel': b => { coursSel = b.dataset.id; rendre(); },
  'joueur-enregistrer': () => {
    S.nom = $('#j-nom').value.trim().slice(0, 20);
    S.gemmes = entier($('#j-gemmes').value, 0, 999999);
    const vies = entier($('#j-vies').value, 0, MAX_VIES);
    if (vies !== S.vies) { S.vies = vies; S.viesMaj = vies >= MAX_VIES ? null : Date.now(); }
    S.xp = entier($('#j-xp').value, 0, 9999999);
    S.serie = entier($('#j-serie').value, 0, 9999);
    S.serieMax = Math.max(S.serie, entier($('#j-seriemax').value, 0, 9999));
    if (S.serie > 0 && !S.dernierJour) S.dernierJour = jour();
    S.gels = entier($('#j-gels').value, 0, 2);
    S.ligue.niveau = entier($('#j-ligue').value, 0, LIGUES.length - 1);
    S.objectif = [10, 20, 30, 50].includes(+$('#j-objectif').value) ? +$('#j-objectif').value : 20;
    S.coursActif = $('#j-cours').value;
    S.tenue = $('#j-tenue').value;
    if (!S.tenues.includes(S.tenue)) S.tenues.push(S.tenue);
    S.theme = $('#j-theme').value;
    if (sauver('Joueur enregistré')) rendre();
  },
  'rapide': b => {
    const q = b.dataset.q, auj = jour();
    if (q === 'gemmes100') S.gemmes += 100;
    if (q === 'gemmes1000') S.gemmes += 1000;
    if (q === 'vies') { S.vies = MAX_VIES; S.viesMaj = null; }
    if (q === 'gel') S.gels = Math.min(2, S.gels + 1);
    if (q === 'boost') S.boostFin = Date.now() + 15 * 60 * 1000;
    if (q === 'xp50') { S.xp += 50; S.xpJours[auj] = (S.xpJours[auj] || 0) + 50; S.ligue.xp += 50; }
    if (q === 'serie') { if (S.dernierJour !== auj) { S.serie = Math.max(1, S.serie + 1); S.dernierJour = auj; S.serieMax = Math.max(S.serieMax, S.serie); } }
    if (q === 'erreurs') S.erreurs = [];
    if (sauver(b.textContent.trim())) rendre();
  },
  'lecon': b => { const cle = b.dataset.cle; marquer(coursSel, cle, !fait(coursSel, cle)); if (sauver(fait(coursSel, cle) ? 'Leçon marquée faite' : 'Leçon remise à faire')) rendre(); },
  'coffre': b => {
    const u = +b.dataset.u;
    S.coffres[coursSel] = S.coffres[coursSel] || {};
    if (S.coffres[coursSel][u]) delete S.coffres[coursSel][u]; else S.coffres[coursSel][u] = true;
    if (sauver('Coffre modifié')) rendre();
  },
  'cours-tout': b => { const c = coursParId(b.dataset.id); leconsPlates(c).forEach(p => marquer(c.id, p.cle, true)); if (sauver(`${c.nom} : tout est fait`)) rendre(); },
  'cours-zero': b => {
    const c = coursParId(b.dataset.id);
    confirmer(`Remettre ${c.nom} à zéro ?`, 'Toutes les leçons de ce cours redeviennent « à faire », les coffres se referment et les morceaux de page liés disparaissent. L\'XP et les gemmes ne changent pas.', 'Remettre à zéro', () => {
      delete S.progres[c.id]; delete S.coffres[c.id];
      S.erreurs = S.erreurs.filter(r => r.c !== c.id);
      if (sauver(`${c.nom} remis à zéro`)) rendre();
    });
  },
  'tout-debloquer': () => confirmer('Débloquer toutes les leçons ?', `Les ${totalLecons()} leçons seront marquées comme faites : la page perso sera complète. L'XP et les gemmes ne changent pas.`, 'Tout débloquer', () => {
    COURS.forEach(c => leconsPlates(c).forEach(p => marquer(c.id, p.cle, true)));
    if (!S.coursActif) S.coursActif = COURS[0].id;
    if (sauver('Toutes les leçons sont débloquées')) rendre();
  }, false),
  'verifier': async b => {
    b.disabled = true; b.textContent = '⏳ Vérification en cours…';
    try { dernierRapport = await verifierTout(); } catch (e) { toast('⚠️', 'Erreur pendant la vérification', e.message); }
    if (onglet === 'verif') rendre();
  },
  'succes': b => { const id = b.dataset.id; if (S.succes[id]) delete S.succes[id]; else S.succes[id] = jour(); if (sauver()) rendre(); },
  'succes-tous': () => { SUCCES.forEach(x => { if (!S.succes[x.id]) S.succes[x.id] = jour(); }); if (sauver('Tous les succès débloqués')) rendre(); },
  'succes-aucun': () => { S.succes = {}; if (sauver('Succès retirés')) rendre(); },
  'tenue-donner': b => {
    const id = b.dataset.id;
    if (S.tenues.includes(id)) { S.tenues = S.tenues.filter(x => x !== id); if (S.tenue === id) S.tenue = 'classique'; }
    else S.tenues.push(id);
    if (sauver()) rendre();
  },
  'tenue-porter': b => { const id = b.dataset.id; if (!S.tenues.includes(id)) S.tenues.push(id); S.tenue = id; if (sauver('Tenue portée')) rendre(); },
  'cosm-tous': () => { S.cosm = LINKCODE_COSM.OBJETS.map(o => o.id); if (sauver('Tous les cosmétiques donnés')) rendre(); },
  'cosm-aucun': () => { S.cosm = []; S.equipe = {}; if (sauver('Cosmétiques retirés')) rendre(); },
  'tenues-toutes': () => { TENUES.forEach(t => { if (!S.tenues.includes(t.id)) S.tenues.push(t.id); }); if (sauver('Toutes les tenues données')) rendre(); },
  'exporter': () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }));
    a.download = `natxcode-sauvegarde-${jour()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    toast('⬇️', 'Sauvegarde exportée');
  },
  'copier': async () => {
    const txt = JSON.stringify(S);
    try { await navigator.clipboard.writeText(txt); toast('📋', 'Code copié', 'Colle-le dans le panel admin de l\'autre appareil.'); }
    catch (e) { const z = $('#json-zone'); z.value = txt; z.select(); toast('📋', 'Sélectionné', 'Fais Ctrl+C pour copier.'); }
  },
  'json-enregistrer': () => importer($('#json-zone').value, 'Code collé'),
  'effacer-partie': () => confirmer('Effacer la partie ?', 'Tout sera supprimé de ce navigateur. Impossible d\'annuler.', 'Oui, tout effacer', () => {
    try { localStorage.removeItem(CLE); } catch (e) { /* rien */ }
    S = N.defaut(); toast('🗑️', 'Partie effacée'); rendre();
  }),
  'deconnexion': () => { try { sessionStorage.removeItem(CLE_SESSION); } catch (e) { /* rien */ } rendre(); }
};

document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (b && !b.disabled && ACTIONS[b.dataset.act]) ACTIONS[b.dataset.act](b, e);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') fermerModale(); });
document.addEventListener('input', e => {
  if (e.target.id === 'c-recherche') { recherche = e.target.value; majContenu(); }
});
document.addEventListener('change', e => {
  if (e.target.id === 'c-cours') { filtreCours = e.target.value; majContenu(); }
  if (e.target.id === 'fichier-import' && e.target.files[0]) {
    const f = e.target.files[0];
    if (f.size > 2e6) { toast('⚠️', 'Fichier trop gros'); return; }
    f.text().then(t => importer(t, `Fichier ${f.name}`));
    e.target.value = '';
  }
});
document.addEventListener('submit', async e => {
  e.preventDefault();
  const err = m => { const z = $('#erreur-code'); if (z) z.textContent = m; else toast('⚠️', m); };
  if (e.target.id === 'form-code') {
    const c1 = $('#code1').value, c2 = $('#code2') ? $('#code2').value : null;
    if (!codeEnregistre()) {
      if (c1.length < 4) return err('Le code doit faire au moins 4 caractères.');
      if (c1 !== c2) return err('Les deux codes ne sont pas pareils.');
      if (!ecrire(CLE_CODE, await hacher(c1))) return err('Impossible d\'enregistrer le code dans ce navigateur.');
      ouvrirSession(); toast('🔐', 'Code admin créé'); rendre();
    } else if ((await hacher(c1)) === codeEnregistre()) {
      ouvrirSession(); rendre();
    } else {
      $('#code1').value = ''; err('Mauvais code.');
    }
  }
  if (e.target.id === 'form-changer') {
    const a = $('#s-ancien').value, n1 = $('#s-nouveau').value, n2 = $('#s-nouveau2').value;
    if ((await hacher(a)) !== codeEnregistre()) return err('Le code actuel est faux.');
    if (n1.length < 4) return err('Le nouveau code doit faire au moins 4 caractères.');
    if (n1 !== n2) return err('Les deux nouveaux codes ne sont pas pareils.');
    ecrire(CLE_CODE, await hacher(n1)); ouvrirSession(); toast('🔐', 'Code changé'); rendre();
  }
});
// Le jeu (ouvert dans un autre onglet) a changé la partie : on se met à jour, sauf si un champ est en cours d'édition.
window.addEventListener('storage', ev => {
  if (ev.key !== CLE) return;
  S = N.charger();
  if (!document.activeElement || !document.activeElement.matches('input, textarea, select')) rendre();
});

/* ======================================================================
   « Code oublié ? » : le compte admin du serveur (panel https://chrysalide.alwaysdata.net/natxcode/admin/)
   prouve que c'est bien toi → l'ancien code des outils est effacé, tu en choisis un nouveau. Rien d'autre n'est effacé.
   ====================================================================== */
const API_SERVEUR = (() => {
  // pour les tests en local : localStorage.setItem('natxcode-api', 'http://127.0.0.1:8832/natxcode')
  try { const x = localStorage.getItem('natxcode-api'); if (x && /^https?:\/\/[\w.:-]+(\/[\w-]+)*\/?$/.test(x)) return x.replace(/\/$/, ''); } catch (e) { /* rien */ }
  return 'https://chrysalide.alwaysdata.net/natxcode';
})();
async function verifierIdentiteServeur(identifiant, motDePasse) {
  let r;
  try {
    r = await fetch(API_SERVEUR + '/api/admin/verifier-identite', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifiant, mot_de_passe: motDePasse }), cache: 'no-store' });
  } catch (e) { throw new Error('Serveur injoignable (pas de connexion Internet ?).'); }
  let d = {};
  try { d = await r.json(); } catch (e) { /* vide */ }
  if (!r.ok) throw new Error(d.erreur || `Erreur ${r.status}`);
  return d;
}
function ecranRecuperation() {
  return `<div class="connexion"><form class="carte" id="form-srv-recuperation" autocomplete="on">
    <div class="gros-emoji">🔑</div><h2>Code des outils oublié</h2>
    <p>Connecte-toi avec ton <b>compte admin du serveur</b> (le même que pour le panel admin). Ensuite tu choisiras un nouveau code pour les outils. Rien n'est effacé.</p>
    <input class="saisie" id="rec-id" placeholder="Identifiant (ex. nathan)" autocomplete="username" required>
    <input class="saisie" type="password" id="rec-mdp" placeholder="Mot de passe du panel admin" autocomplete="current-password" required>
    <p class="erreur-code"></p>
    <button class="btn btn-large" type="submit">Vérifier</button>
    <p style="margin-top:14px;font-size:14px"><a href="outils.html">← Retour</a></p>
  </form></div>`;
}
ACTIONS['code-oublie'] = () => { $('#admin').innerHTML = ecranRecuperation(); $('#rec-id').focus(); };
document.addEventListener('submit', async e => {
  const f = e.target;
  if (f.id !== 'form-srv-recuperation') return;
  e.preventDefault();
  const b = f.querySelector('button[type=submit]');
  b.disabled = true;
  try {
    await verifierIdentiteServeur(f.querySelector('#rec-id').value.trim(), f.querySelector('#rec-mdp').value);
    try { localStorage.removeItem(CLE_CODE); sessionStorage.removeItem(CLE_SESSION); } catch (e2) { /* rien */ }
    toast('🔑', 'Compte vérifié', 'Choisis maintenant un nouveau code pour les outils.');
    rendre();
  } catch (x) {
    f.querySelector('.erreur-code').textContent = x.message;
  } finally {
    b.disabled = false;
  }
});

rendre();
window.natxAdmin = { etat: () => S, verifierTout };
})();
