/* ===== Natx Code — données partagées entre le jeu (app.js) et le panel admin (admin.js) ===== */
window.NATX = (() => {
'use strict';
const COURS = window.NATX_COURS || [];
const CLE = 'natxcode-v1';
const MAX_VIES = 5;
const pad = n => String(n).padStart(2, '0');
const jour = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
function leconsPlates(c) { const out = []; c.unites.forEach((u, ui) => u.lecons.forEach((l, li) => out.push({ ui, li, l, cle: ui + '-' + li }))); return out; }
const fait = (s, cid, cle) => !!(s.progres[cid] && s.progres[cid][cle]);
function pourcentCours(c, s) { const p = leconsPlates(c); return Math.round(100 * p.filter(x => fait(s, c.id, x.cle)).length / p.length); }

const LIGUES = [
  { nom: 'Bronze', e: '🥉' }, { nom: 'Argent', e: '🥈' }, { nom: 'Or', e: '🥇' },
  { nom: 'Saphir', e: '🔷' }, { nom: 'Rubis', e: '🔺' }, { nom: 'Améthyste', e: '🔮' }, { nom: 'Diamant', e: '💎' }
];
const TENUES = [
  { id: 'classique', nom: 'Classique', prix: 0, corps: '#8b5cf6', fonce: '#6d3be0', yeux: '#5ef3ff' },
  { id: 'neon', nom: 'Néon', prix: 150, corps: '#22d3ee', fonce: '#0e9fb8', yeux: '#f0abfc' },
  { id: 'lave', nom: 'Lave', prix: 200, corps: '#f97316', fonce: '#c2410c', yeux: '#fde047' },
  { id: 'foret', nom: 'Forêt', prix: 200, corps: '#22c55e', fonce: '#15803d', yeux: '#d9f99d' },
  { id: 'minuit', nom: 'Minuit', prix: 250, corps: '#475569', fonce: '#1e293b', yeux: '#f472b6' },
  { id: 'bonbon', nom: 'Bonbon', prix: 250, corps: '#f472b6', fonce: '#db2777', yeux: '#ffffff' },
  { id: 'or', nom: 'Or massif', prix: 500, corps: '#f5b400', fonce: '#b98500', yeux: '#ffffff' }
];
const SUCCES = [
  { id: 'premiere', e: '🚀', nom: 'Décollage', desc: 'Termine ta première leçon', test: s => s.stats.lecons >= 1 },
  { id: 'parfait', e: '💯', nom: 'Sans faute', desc: 'Termine une leçon sans erreur', test: s => s.stats.parfaites >= 1 },
  { id: 'dix', e: '📚', nom: 'Bosseur', desc: 'Termine 10 leçons', test: s => s.stats.lecons >= 10 },
  { id: 'trente', e: '🎓', nom: 'Expert', desc: 'Termine 30 leçons', test: s => s.stats.lecons >= 30 },
  { id: 'serie3', e: '🔥', nom: 'En feu', desc: '3 jours de suite', test: s => s.serieMax >= 3 },
  { id: 'serie7', e: '☄️', nom: 'Inarrêtable', desc: '7 jours de suite', test: s => s.serieMax >= 7 },
  { id: 'xp500', e: '⚡', nom: 'Survolté', desc: 'Gagne 500 XP', test: s => s.xp >= 500 },
  { id: 'xp2000', e: '🌩️', nom: 'Centrale électrique', desc: 'Gagne 2000 XP', test: s => s.xp >= 2000 },
  { id: 'combo10', e: '🎯', nom: 'Sniper', desc: '10 bonnes réponses d\'affilée', test: s => s.stats.comboMax >= 10 },
  { id: 'coffre', e: '🎁', nom: 'Chasseur de trésor', desc: 'Ouvre un coffre d\'unité', test: s => Object.values(s.coffres).some(o => Object.keys(o).length) },
  { id: 'trilingue', e: '🌍', nom: 'Polyglotte du code', desc: 'Fais une leçon dans les 3 cours', test: s => COURS.every(c => Object.keys(s.progres[c.id] || {}).length > 0) },
  { id: 'bugs', e: '🐛', nom: 'Chasseur de bugs', desc: 'Corrige 10 erreurs en révision', test: s => s.stats.corrigees >= 10 },
  { id: 'chrono', e: '⏱️', nom: 'Éclair', desc: '15 bonnes réponses en défi chrono', test: s => s.stats.chronoMax >= 15 },
  { id: 'nuit', e: '🌙', nom: 'Codeur de nuit', desc: 'Fais une leçon après 21 h', test: s => !!s.stats.nuit },
  { id: 'maitre', e: '👑', nom: 'Maître', desc: 'Termine un cours en entier', test: s => COURS.some(c => pourcentCours(c, s) === 100) },
  { id: 'style', e: '🕶️', nom: 'Stylé', desc: 'Achète une tenue pour Bip', test: s => s.tenues.length > 1 },
  { id: 'cinquante', e: '📗', nom: 'Marathonien', desc: 'Termine 50 leçons', test: s => s.stats.lecons >= 50 },
  { id: 'cent', e: '🏆', nom: 'Centurion', desc: 'Termine 100 leçons', test: s => s.stats.lecons >= 100 },
  { id: 'album', e: '📒', nom: 'Collectionneur', desc: 'Colle 20 autocollants dans ton album', test: s => MORCEAUX.filter(m => m.type === 'autocollant' && fait(s, m.c, m.k)).length >= 20 }
];

/* ===== Ta page perso : 1 leçon = 1 morceau =====
   Les 40 premières leçons donnent les parties de la page : HTML & CSS = la structure et le style,
   JavaScript = ce qui bouge, Python = le « cerveau » (stats, outils).
   Les leçons suivantes donnent chacune un AUTOCOLLANT pour l'album de la page (voir AUTOCOLLANTS plus bas). */
const MORCEAUX = [
  { c: 'html', k: '0-0', id: 'titre', e: '🏷️', nom: 'Le grand titre', desc: 'Ton pseudo en haut de la page' },
  { c: 'html', k: '0-1', id: 'devise', e: '✒️', nom: 'Ta devise', desc: 'Une phrase en gras et en italique' },
  { c: 'html', k: '0-2', id: 'onglet', e: '🗂️', nom: 'Le nom de l\'onglet', desc: 'Ta page a un vrai titre et une icône' },
  { c: 'html', k: '1-0', id: 'menu', e: '🧭', nom: 'Le menu', desc: 'Des liens pour se déplacer dans la page' },
  { c: 'html', k: '1-1', id: 'avatar', e: '🖼️', nom: 'Ton avatar', desc: 'Bip, avec sa tenue du moment' },
  { c: 'html', k: '1-2', id: 'jaime', e: '📝', nom: 'Ta liste « J\'aime »', desc: 'Tes passions, en liste à puces' },
  { c: 'html', k: '2-0', id: 'couleurs', e: '🎨', nom: 'Les couleurs', desc: 'Un fond en dégradé et des titres colorés' },
  { c: 'html', k: '2-1', id: 'police', e: '🔤', nom: 'La police stylée', desc: 'Une écriture ronde et moderne' },
  { c: 'html', k: '2-2', id: 'badges', e: '🎖️', nom: 'Les badges', desc: 'Un badge par langage appris' },
  { c: 'html', k: '3-0', id: 'cartes', e: '🗃️', nom: 'Les cartes arrondies', desc: 'Chaque partie dans sa jolie boîte' },
  { c: 'html', k: '3-1', id: 'colonnes', e: '🧱', nom: 'La mise en page', desc: 'Les cartes côte à côte (flexbox/grille)' },
  { c: 'html', k: '3-2', id: 'livre', e: '✍️', nom: 'Le livre d\'or', desc: 'Tes visiteurs te laissent un message' },
  { c: 'javascript', k: '0-0', id: 'console', e: '🕵️', nom: 'Le message secret', desc: 'Un mot caché dans la console (F12)' },
  { c: 'javascript', k: '0-1', id: 'jours', e: '📅', nom: 'Ton âge de codeur', desc: 'Les jours (et les heures) depuis ton début' },
  { c: 'javascript', k: '0-2', id: 'cache', e: '🤫', nom: 'Le commentaire caché', desc: 'Une surprise dans le code source' },
  { c: 'javascript', k: '1-0', id: 'visites', e: '👀', nom: 'Le compteur de visites', desc: 'Compte les passages sur ta page' },
  { c: 'javascript', k: '1-1', id: 'like', e: '❤️', nom: 'Le bouton J\'aime', desc: 'Un cœur qui compte les clics' },
  { c: 'javascript', k: '1-2', id: 'presentation', e: '💬', nom: 'Ta présentation', desc: 'Un texte rempli avec tes vraies stats' },
  { c: 'javascript', k: '2-0', id: 'sombre', e: '🌙', nom: 'Le mode sombre', desc: 'Un bouton pour éteindre la lumière' },
  { c: 'javascript', k: '2-1', id: 'salut', e: '👋', nom: 'Bonjour ou bonsoir', desc: 'Un accueil qui change selon l\'heure' },
  { c: 'javascript', k: '3-0', id: 'etoiles', e: '✨', nom: 'La pluie d\'étoiles', desc: 'Des étoiles qui scintillent partout' },
  { c: 'javascript', k: '3-1', id: 'fusee', e: '🚀', nom: 'Le compte à rebours', desc: '3, 2, 1… décollage à l\'ouverture' },
  { c: 'javascript', k: '3-2', id: 'citations', e: '💡', nom: 'Les citations', desc: 'Une phrase au hasard à chaque clic' },
  { c: 'javascript', k: '4-0', id: 'confettis', e: '🎉', nom: 'Le bouton confettis', desc: 'La fête en un clic' },
  { c: 'javascript', k: '4-1', id: 'jeu', e: '🎮', nom: 'Le mini-jeu', desc: 'Attrape Bip le plus de fois possible' },
  { c: 'python', k: '0-0', id: 'terminal', e: '🖥️', nom: 'Le terminal', desc: 'Ton premier print, comme dans une vraie console' },
  { c: 'python', k: '0-1', id: 'stats', e: '📊', nom: 'Tes statistiques', desc: 'XP, leçons et précision' },
  { c: 'python', k: '0-2', id: 'motbip', e: '🤖', nom: 'Le mot de Bip', desc: 'Bip accueille tes visiteurs' },
  { c: 'python', k: '1-0', id: 'fiche', e: '🪪', nom: 'Ta fiche de perso', desc: 'Pseudo, niveau, ligue… comme dans un RPG' },
  { c: 'python', k: '1-1', id: 'niveau', e: '📈', nom: 'La barre de niveau', desc: 'Elle monte avec ton XP' },
  { c: 'python', k: '1-2', id: 'banniere', e: '📢', nom: 'La bannière', desc: 'Un message qui défile' },
  { c: 'python', k: '1-3', id: 'quiz', e: '❓', nom: 'Le quiz', desc: 'Une question pour tes visiteurs' },
  { c: 'python', k: '2-0', id: 'serie', e: '🔥', nom: 'Le badge de série', desc: 'Ta série de jours, bien en vue' },
  { c: 'python', k: '2-1', id: 'humeur', e: '🌤️', nom: 'L\'humeur de Bip', desc: 'Elle change chaque jour' },
  { c: 'python', k: '2-2', id: 'cadenas', e: '🔐', nom: 'Le coffre secret', desc: 'Le bon code révèle un secret' },
  { c: 'python', k: '3-0', id: 'scores', e: '🏆', nom: 'Le tableau des cours', desc: 'Ta progression dans chaque langage' },
  { c: 'python', k: '3-1', id: 'horloge', e: '⏰', nom: 'L\'horloge', desc: 'L\'heure en direct, à la seconde' },
  { c: 'python', k: '3-2', id: 'succes', e: '🏅', nom: 'La vitrine de succès', desc: 'Tous tes succès débloqués' },
  { c: 'python', k: '4-0', id: 'de', e: '🎲', nom: 'Le dé magique', desc: 'Lance un dé en un clic' },
  { c: 'python', k: '4-1', id: 'binaire', e: '0️⃣', nom: 'Le traducteur binaire', desc: 'Un nombre → des 0 et des 1' }
];
// [cours, leçon (unité-leçon), émoji, nom] : un autocollant par leçon ajoutée après les 40 premières
const AUTOCOLLANTS = [
  ['python', '0-3', '🧮', 'Boulier'], ['python', '1-4', '🔄', 'Flèches d\'échange'], ['python', '2-3', '🪆', 'Poupées russes'],
  ['python', '3-3', '🛑', 'Panneau stop'], ['python', '3-4', '🌀', 'Tourbillon'], ['python', '4-2', '🎛️', 'Table de réglages'],
  ['python', '5-0', '🔠', 'Lettres majuscules'], ['python', '5-1', '✂️', 'Ciseaux à texte'], ['python', '5-2', '🔍', 'Loupe de détective'],
  ['python', '6-0', '📏', 'Règle à trier'], ['python', '6-1', '🎒', 'Sac à dos'], ['python', '6-2', '🧭', 'Boussole'],
  ['python', '7-0', '📖', 'Dictionnaire magique'], ['python', '7-1', '🗝️', 'Clé dorée'], ['python', '7-2', '🗂️', 'Classeur rangé'],
  ['python', '8-0', '🧰', 'Boîte à outils'], ['python', '8-1', '🎲', 'Dé porte-bonheur'], ['python', '8-2', '🤔', 'Nombre mystère'],
  ['python', '9-0', '➗', 'Signe diviser'], ['python', '9-1', '🏅', 'Médaille de champion'],
  ['javascript', '0-3', '🏷️', 'Étiquette de type'], ['javascript', '1-3', '🔢', 'Chiffres magiques'], ['javascript', '2-2', '🔀', 'Aiguillage'],
  ['javascript', '2-3', '❔', 'Point d\'interrogation'], ['javascript', '3-3', '📦', 'Caisse d\'objets'], ['javascript', '3-4', '🔁', 'Flèches qui tournent'],
  ['javascript', '4-2', '🤝', 'Poignée de main'], ['javascript', '5-0', '🔡', 'Alphabet'], ['javascript', '5-1', '🧩', 'Pièce de puzzle'],
  ['javascript', '5-2', '🧽', 'Éponge'], ['javascript', '6-0', '🪪', 'Carte d\'identité'], ['javascript', '6-1', '🛠️', 'Clé à molette'],
  ['javascript', '6-2', '🗃️', 'Fichier à cartes'], ['javascript', '7-0', '🪄', 'Baguette magique'], ['javascript', '7-1', '🧺', 'Panier de tri'],
  ['javascript', '7-2', '🎯', 'Cible'], ['javascript', '7-3', '🍯', 'Pot de miel'], ['javascript', '8-0', '🌈', 'Arc-en-ciel du hasard'],
  ['javascript', '8-1', '🦸', 'Super-héros'], ['javascript', '8-2', '🕹️', 'Manette'],
  ['html', '0-3', '➖', 'Trait de séparation'], ['html', '1-3', '📊', 'Tableau'], ['html', '2-3', '🎨', 'Palette de peintre'],
  ['html', '2-4', '🌗', 'Ombre et lumière'], ['html', '3-3', '🧲', 'Aimant'], ['html', '4-0', '☑️', 'Case cochée'],
  ['html', '4-1', '📜', 'Parchemin'], ['html', '4-2', '📬', 'Boîte aux lettres'], ['html', '5-0', '🖱️', 'Souris'],
  ['html', '5-1', '💫', 'Étoile filante'], ['html', '5-2', '🌪️', 'Tornade'], ['html', '5-3', '🎞️', 'Pellicule'],
  ['html', '6-0', '🔲', 'Grille'], ['html', '6-1', '📌', 'Punaise'], ['html', '6-2', '📱', 'Téléphone'],
  ['html', '6-3', '🔭', 'Longue-vue'], ['html', '7-0', '🏛️', 'Temple bien rangé'], ['html', '7-1', '⚓', 'Ancre'],
  ['html', '7-2', '🎬', 'Clap de cinéma'], ['html', '7-3', '📇', 'Carte de visite']
];
AUTOCOLLANTS.forEach(([c, k, e, nom]) => MORCEAUX.push({ c, k, id: `ac-${c}-${k}`, e, nom, desc: 'Un autocollant pour l\'album de ta page', type: 'autocollant' }));

/* ===== Sauvegarde (localStorage) ===== */
function defaut() {
  return {
    nom: '', coursActif: null, progres: {}, coffres: {}, xp: 0, xpJours: {}, gemmes: 150,
    vies: MAX_VIES, viesMaj: null, serie: 0, serieMax: 0, dernierJour: null, gels: 0, boostFin: 0,
    objectif: 20, son: true, theme: 'auto', erreurs: [], succes: {}, tenue: 'classique', tenues: ['classique'],
    stats: { lecons: 0, exos: 0, justes: 0, parfaites: 0, comboMax: 0, corrigees: 0, chronoMax: 0, nuit: false },
    ligue: { semaine: null, xp: 0, niveau: 0, resultat: null }, debut: jour(),
    page: { devise: '', passions: [], couleur: '#7c4dff' }
  };
}
// complète une sauvegarde (même ancienne ou incomplète) avec les valeurs par défaut
function fusion(brut) {
  const d = defaut();
  if (!brut || typeof brut !== 'object' || Array.isArray(brut)) return d;
  return { ...d, ...brut, stats: { ...d.stats, ...(brut.stats || {}) }, ligue: { ...d.ligue, ...(brut.ligue || {}) }, page: { ...d.page, ...(brut.page || {}) } };
}
function charger() {
  try { return fusion(JSON.parse(localStorage.getItem(CLE) || 'null')); } catch (e) { return defaut(); }
}

return { COURS, CLE, MAX_VIES, jour, leconsPlates, pourcentCours, LIGUES, TENUES, SUCCES, MORCEAUX, defaut, fusion, charger };
})();
