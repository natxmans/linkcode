/* ===== LinkCode — données partagées entre le jeu (app.js) et le panel admin (admin.js) ===== */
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
  { id: 'style', e: '🕶️', nom: 'Stylé', desc: 'Achète un cosmétique pour Bip', test: s => s.tenues.length > 1 || (s.cosm || []).length > 0 },
  { id: 'cinquante', e: '📗', nom: 'Marathonien', desc: 'Termine 50 leçons', test: s => s.stats.lecons >= 50 },
  { id: 'cent', e: '🏆', nom: 'Centurion', desc: 'Termine 100 leçons', test: s => s.stats.lecons >= 100 },
  { id: 'album', e: '📒', nom: 'Collectionneur', desc: 'Colle 20 autocollants dans ton album', test: s => MORCEAUX.filter(m => m.type === 'autocollant' && fait(s, m.c, m.k)).length >= 20 },
  { id: 'garderobe', e: '🧥', nom: 'Garde-robe', desc: 'Possède 10 cosmétiques pour Bip', test: s => s.tenues.length - 1 + (s.cosm || []).length >= 10 },
  { id: 'couturier', e: '🎩', nom: 'Grand couturier', desc: 'Possède 50 cosmétiques pour Bip', test: s => s.tenues.length - 1 + (s.cosm || []).length >= 50 }
];

/* ===== Ta page perso : UNE PAGE PAR COURS, 1 leçon = 1 morceau =====
   Les 40 premières leçons d'un cours donnent les 40 parties de la page de ce cours (dans l'ordre de PARTIES),
   les 60 suivantes un autocollant au thème du cours (AUTOCOLLANTS[cours]). 100 leçons = page complète. */
const PARTIES = [
  { id: 'titre', e: '🏷️', nom: 'Le grand titre', desc: 'Ton pseudo en haut de la page' },
  { id: 'avatar', e: '🖼️', nom: 'Ton avatar', desc: 'Bip, avec sa tenue du moment' },
  { id: 'devise', e: '✒️', nom: 'Ta devise', desc: 'Une phrase en gras et en italique' },
  { id: 'presentation', e: '💬', nom: 'Ta présentation', desc: 'Un texte rempli avec tes vraies stats' },
  { id: 'terminal', e: '🖥️', nom: 'Le bloc de code', desc: 'Ton premier programme, bien en vue' },
  { id: 'couleurs', e: '🎨', nom: 'Les couleurs', desc: 'Un fond en dégradé et des titres colorés' },
  { id: 'onglet', e: '🗂️', nom: 'Le nom de l\'onglet', desc: 'Ta page a un vrai titre et une icône' },
  { id: 'police', e: '🔤', nom: 'La police stylée', desc: 'Une écriture ronde et moderne' },
  { id: 'menu', e: '🧭', nom: 'Le menu', desc: 'Des liens pour se déplacer dans la page' },
  { id: 'cartes', e: '🗃️', nom: 'Les cartes arrondies', desc: 'Chaque partie dans sa jolie boîte' },
  { id: 'jaime', e: '📝', nom: 'Ta liste « J\'aime »', desc: 'Tes passions, en liste à puces' },
  { id: 'stats', e: '📊', nom: 'Tes statistiques', desc: 'XP, leçons et précision' },
  { id: 'badges', e: '🎖️', nom: 'Les badges', desc: 'Un badge par langage appris' },
  { id: 'console', e: '🕵️', nom: 'Le message secret', desc: 'Un mot caché dans la console (F12)' },
  { id: 'salut', e: '👋', nom: 'Bonjour ou bonsoir', desc: 'Un accueil qui change selon l\'heure' },
  { id: 'sombre', e: '🌙', nom: 'Le mode sombre', desc: 'Un bouton pour éteindre la lumière' },
  { id: 'fiche', e: '🪪', nom: 'Ta fiche de perso', desc: 'Pseudo, niveau, ligue… comme dans un RPG' },
  { id: 'niveau', e: '📈', nom: 'La barre de niveau', desc: 'Elle monte avec ton XP' },
  { id: 'serie', e: '🔥', nom: 'Le badge de série', desc: 'Ta série de jours, bien en vue' },
  { id: 'jours', e: '📅', nom: 'Ton âge de codeur', desc: 'Les jours (et les heures) depuis ton début' },
  { id: 'motbip', e: '🤖', nom: 'Le mot de Bip', desc: 'Bip accueille tes visiteurs' },
  { id: 'citations', e: '💡', nom: 'Les citations', desc: 'Une phrase au hasard à chaque clic' },
  { id: 'de', e: '🎲', nom: 'Le dé magique', desc: 'Lance un dé en un clic' },
  { id: 'like', e: '❤️', nom: 'Le bouton J\'aime', desc: 'Un cœur qui compte les clics' },
  { id: 'visites', e: '👀', nom: 'Le compteur de visites', desc: 'Compte les passages sur ta page' },
  { id: 'horloge', e: '⏰', nom: 'L\'horloge', desc: 'L\'heure en direct, à la seconde' },
  { id: 'humeur', e: '🌤️', nom: 'L\'humeur de Bip', desc: 'Elle change chaque jour' },
  { id: 'banniere', e: '📢', nom: 'La bannière', desc: 'Un message qui défile' },
  { id: 'quiz', e: '❓', nom: 'Le quiz', desc: 'Une question pour tes visiteurs' },
  { id: 'cadenas', e: '🔐', nom: 'Le coffre secret', desc: 'Le bon code révèle un secret' },
  { id: 'scores', e: '🏆', nom: 'Le tableau des cours', desc: 'Ta progression dans chaque langage' },
  { id: 'succes', e: '🏅', nom: 'La vitrine de succès', desc: 'Tous tes succès débloqués' },
  { id: 'colonnes', e: '🧱', nom: 'La mise en page', desc: 'Les cartes côte à côte (grille)' },
  { id: 'etoiles', e: '✨', nom: 'La pluie d\'étoiles', desc: 'Des étoiles qui scintillent partout' },
  { id: 'fusee', e: '🚀', nom: 'Le compte à rebours', desc: '3, 2, 1… décollage à l\'ouverture' },
  { id: 'confettis', e: '🎉', nom: 'Le bouton confettis', desc: 'La fête en un clic' },
  { id: 'binaire', e: '0️⃣', nom: 'Le traducteur binaire', desc: 'Un nombre → des 0 et des 1' },
  { id: 'cache', e: '🤫', nom: 'Le commentaire caché', desc: 'Une surprise dans le code source' },
  { id: 'jeu', e: '🎮', nom: 'Le mini-jeu', desc: 'Attrape Bip le plus de fois possible' },
  { id: 'livre', e: '✍️', nom: 'Le livre d\'or', desc: 'Tes visiteurs te laissent un message' }
];
// 60 autocollants par cours, à son thème : [émoji, nom]
const AUTOCOLLANTS = {
  python: [
    ['🐍', 'Serpent'], ['🥚', 'Œuf mystère'], ['🌿', 'Feuille'], ['🌵', 'Cactus'], ['🌴', 'Palmier'], ['🦎', 'Lézard'],
    ['🐢', 'Tortue'], ['🐸', 'Grenouille'], ['🐊', 'Crocodile'], ['🦖', 'T-rex'], ['🦕', 'Diplodocus'], ['🔬', 'Microscope'],
    ['🧪', 'Éprouvette'], ['🧬', 'ADN'], ['🔭', 'Télescope'], ['🧲', 'Aimant'], ['⚗️', 'Alambic'], ['🧮', 'Boulier'],
    ['📐', 'Équerre'], ['📏', 'Règle'], ['🧭', 'Boussole'], ['🗺️', 'Carte au trésor'], ['💎', 'Diamant'], ['🪨', 'Rocher'],
    ['🌋', 'Volcan'], ['🏔️', 'Montagne'], ['🌊', 'Vague'], ['🐚', 'Coquillage'], ['🦀', 'Crabe'], ['🐙', 'Pieuvre'],
    ['🐠', 'Poisson'], ['🐳', 'Baleine'], ['🦜', 'Perroquet'], ['🐝', 'Abeille'], ['🐞', 'Coccinelle'], ['🦋', 'Papillon'],
    ['🌻', 'Tournesol'], ['🍄', 'Champignon'], ['🍀', 'Trèfle'], ['🌙', 'Lune'], ['⭐', 'Étoile'], ['☀️', 'Soleil'],
    ['🌈', 'Arc-en-ciel'], ['❄️', 'Flocon'], ['🔥', 'Flamme'], ['⚡', 'Éclair'], ['🧊', 'Glaçon'], ['🍎', 'Pomme'],
    ['🍌', 'Banane'], ['🍉', 'Pastèque'], ['🥕', 'Carotte'], ['🧀', 'Fromage'], ['🍪', 'Cookie'], ['🧁', 'Cupcake'],
    ['🍩', 'Donut'], ['🍕', 'Pizza'], ['🎓', 'Toque de diplômé'], ['🥇', 'Médaille d\'or'], ['🏆', 'Coupe Python'], ['👑', 'Couronne du roi Python']
  ],
  javascript: [
    ['⚡', 'Éclair'], ['🚀', 'Fusée'], ['🛸', 'Soucoupe volante'], ['🌍', 'Planète Terre'], ['🪐', 'Saturne'], ['🌕', 'Pleine lune'],
    ['☄️', 'Comète'], ['👾', 'Alien pixel'], ['🤖', 'Robot'], ['🕹️', 'Joystick'], ['🎮', 'Manette'], ['💻', 'Ordinateur'],
    ['🖥️', 'Écran'], ['⌨️', 'Clavier'], ['🖱️', 'Souris'], ['💾', 'Disquette'], ['💿', 'CD'], ['📡', 'Antenne'],
    ['🔋', 'Pile'], ['🔌', 'Prise'], ['💡', 'Ampoule'], ['🔦', 'Lampe torche'], ['🛰️', 'Satellite'], ['🎧', 'Casque audio'],
    ['📱', 'Téléphone'], ['⌚', 'Montre'], ['📷', 'Appareil photo'], ['🎥', 'Caméra'], ['🎬', 'Clap de cinéma'], ['🎲', 'Dé'],
    ['🧩', 'Pièce de puzzle'], ['🃏', 'Joker'], ['🏁', 'Drapeau d\'arrivée'], ['🏎️', 'Voiture de course'], ['🛹', 'Skate'], ['🚲', 'Vélo'],
    ['🛴', 'Trottinette'], ['🚁', 'Hélicoptère'], ['✈️', 'Avion'], ['🚂', 'Locomotive'], ['🎢', 'Montagnes russes'], ['🎡', 'Grande roue'],
    ['🎪', 'Chapiteau'], ['🎯', 'Cible'], ['🎳', 'Bowling'], ['🏀', 'Ballon de basket'], ['⚽', 'Ballon de foot'], ['🏓', 'Ping-pong'],
    ['🔑', 'Clé'], ['🗝️', 'Clé ancienne'], ['🧠', 'Cerveau'], ['👓', 'Lunettes'], ['🕶️', 'Lunettes de soleil'], ['🦸', 'Super-héros'],
    ['🧙', 'Magicien'], ['🐉', 'Dragon'], ['🦄', 'Licorne'], ['🌟', 'Étoile brillante'], ['🥇', 'Médaille d\'or'], ['🏆', 'Coupe JavaScript']
  ],
  html: [
    ['🎨', 'Palette'], ['🖌️', 'Pinceau'], ['🖍️', 'Crayon de cire'], ['✏️', 'Crayon'], ['🖊️', 'Stylo'], ['✂️', 'Ciseaux'],
    ['🧱', 'Brique'], ['🏠', 'Maison'], ['🏡', 'Maison et jardin'], ['🏰', 'Château fort'], ['🏯', 'Château japonais'], ['🗼', 'Tour'],
    ['🌉', 'Pont'], ['🏗️', 'Grue'], ['🪜', 'Échelle'], ['🔨', 'Marteau'], ['🪚', 'Scie'], ['🔧', 'Clé plate'],
    ['🪛', 'Tournevis'], ['📦', 'Carton'], ['🖼️', 'Tableau encadré'], ['🪞', 'Miroir'], ['🪟', 'Fenêtre'], ['🚪', 'Porte'],
    ['🛋️', 'Canapé'], ['🪴', 'Plante en pot'], ['💐', 'Bouquet'], ['🌸', 'Fleur de cerisier'], ['🌺', 'Hibiscus'], ['🌷', 'Tulipe'],
    ['🎀', 'Ruban'], ['🎁', 'Cadeau'], ['🎈', 'Ballon'], ['🎉', 'Cotillons'], ['🎊', 'Confettis'], ['🪅', 'Piñata'],
    ['🧸', 'Ourson'], ['🪁', 'Cerf-volant'], ['🎭', 'Masques de théâtre'], ['🎤', 'Micro'], ['🎸', 'Guitare'], ['🎹', 'Piano'],
    ['🥁', 'Batterie'], ['🎺', 'Trompette'], ['🎻', 'Violon'], ['📸', 'Photo'], ['🗿', 'Statue'], ['🏛️', 'Temple'],
    ['🧶', 'Pelote de laine'], ['🧵', 'Bobine de fil'], ['👕', 'T-shirt'], ['👟', 'Basket'], ['🧢', 'Casquette'], ['🌅', 'Coucher de soleil'],
    ['🌌', 'Voie lactée'], ['🎆', 'Feu d\'artifice'], ['🌃', 'Ville la nuit'], ['🎠', 'Manège'], ['🥇', 'Médaille d\'or'], ['🏆', 'Coupe HTML & CSS']
  ]
};
const MORCEAUX = [];
COURS.forEach(c => {
  leconsPlates(c).slice(0, PARTIES.length + 60).forEach((p, i) => {
    if (i < PARTIES.length) {
      MORCEAUX.push({ c: c.id, k: p.cle, ...PARTIES[i] });
    } else {
      const a = (AUTOCOLLANTS[c.id] || [])[i - PARTIES.length];
      if (a) MORCEAUX.push({ c: c.id, k: p.cle, id: `ac-${c.id}-${i - PARTIES.length}`, e: a[0], nom: a[1], desc: 'Un autocollant pour l\'album de ta page', type: 'autocollant' });
    }
  });
});

/* ===== Sauvegarde (localStorage) ===== */
function defaut() {
  return {
    nom: '', coursActif: null, progres: {}, coffres: {}, xp: 0, xpJours: {}, gemmes: 150,
    vies: MAX_VIES, viesMaj: null, serie: 0, serieMax: 0, dernierJour: null, gels: 0, boostFin: 0,
    objectif: 20, son: true, theme: 'auto', erreurs: [], succes: {}, tenue: 'classique', tenues: ['classique'], cosm: [], equipe: {},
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

return { COURS, CLE, MAX_VIES, jour, leconsPlates, pourcentCours, LIGUES, TENUES, SUCCES, PARTIES, AUTOCOLLANTS, MORCEAUX, defaut, fusion, charger };
})();
