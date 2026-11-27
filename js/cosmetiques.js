/* ===== LinkCode — cosmétiques de Bip =====
   Chaque cosmétique se porte à un emplacement : couleur, tête, visage, cou, dos, main, effet, écran.
   Les dessins sont en SVG, dans le même repère que Bip (viewBox 0 0 120 130) :
   corps x 15→105 / y 25→101, écran x 26→94 / y 36→86, yeux vers (45.5, 54) et (74.5, 54),
   bras x 7→20 et 100→113 (y 47→75, main vers 106, 76), pied x 42→78 (y 98→122), antenne (60, 3→27).
   Chargé après commun.js et avant app.js (et outils.html). */
(function () {
'use strict';
const N = window.NATX;

const RARETES = {
  commun: { nom: 'Commun', prix: 80, poids: 60 },
  rare: { nom: 'Rare', prix: 180, poids: 28 },
  epique: { nom: 'Épique', prix: 350, poids: 10 },
  legendaire: { nom: 'Légendaire', prix: 700, poids: 2 },
  special: { nom: 'Spécial', prix: 0, poids: 0 }
};
const ORDRE_RARETE = ['commun', 'rare', 'epique', 'legendaire', 'special'];
const EMPLACEMENTS = [
  { id: 'couleur', nom: 'Couleurs', e: '🎨' },
  { id: 'tete', nom: 'Chapeaux', e: '🎩' },
  { id: 'visage', nom: 'Visage', e: '🕶️' },
  { id: 'cou', nom: 'Cou & badges', e: '🎀' },
  { id: 'dos', nom: 'Dos', e: '🪽' },
  { id: 'main', nom: 'Dans la main', e: '🪄' },
  { id: 'effet', nom: 'Effets', e: '✨' },
  { id: 'ecran', nom: 'Écrans', e: '🖥️' }
];
const PRIX_SURPRISE = 120;

/* ---------- petites aides de dessin ---------- */
const miroir = s => `<g transform="matrix(-1 0 0 1 120 0)">${s}</g>`;
const paire = s => s + miroir(s);
const f1 = n => +n.toFixed(1);
function etoile(cx, cy, r, fill, extra = '') {
  const p = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r;
    p.push(f1(cx + rr * Math.cos(a)) + ' ' + f1(cy + rr * Math.sin(a)));
  }
  return `<path d="M${p.join(' L')} Z" fill="${fill}"${extra}/>`;
}
const brille = (cx, cy, r, fill, extra = '') =>
  `<path d="M${cx} ${cy - r} Q${cx} ${cy} ${cx + r} ${cy} Q${cx} ${cy} ${cx} ${cy + r} Q${cx} ${cy} ${cx - r} ${cy} Q${cx} ${cy} ${cx} ${cy - r} Z" fill="${fill}"${extra}/>`;
const coeur = (cx, cy, s, fill, extra = '') =>
  `<path d="M${cx} ${f1(cy + 6 * s)} C${f1(cx - 9 * s)} ${cy} ${f1(cx - 6 * s)} ${f1(cy - 7 * s)} ${cx} ${f1(cy - 3 * s)} C${f1(cx + 6 * s)} ${f1(cy - 7 * s)} ${f1(cx + 9 * s)} ${cy} ${cx} ${f1(cy + 6 * s)} Z" fill="${fill}"${extra}/>`;
const fleur = (cx, cy, c, r = 3.2, coeurF = '#fde047') => [0, 72, 144, 216, 288].map(a =>
  `<circle cx="${f1(cx + r * Math.cos(a * Math.PI / 180))}" cy="${f1(cy + r * Math.sin(a * Math.PI / 180))}" r="${f1(r * .85)}" fill="${c}"/>`).join('') +
  `<circle cx="${cx}" cy="${cy}" r="${f1(r * .7)}" fill="${coeurF}"/>`;
const anim = (cls, d) => ` class="${cls}${d ? ' c-d' + d : ''}"`;
const txt = (x, y, t, taille, fill, extra = '') =>
  `<text x="${x}" y="${y}" font-size="${taille}" font-weight="700" text-anchor="middle" fill="${fill}" font-family="Fredoka, 'Segoe UI', sans-serif"${extra}>${t}</text>`;

/* ---------- la liste ---------- */
const OBJETS = [];
function ajoute(slot, id, nom, r, svg, opts = {}) {
  OBJETS.push({ slot, id: slot + '-' + id, nom, r, svg, prix: opts.prix != null ? opts.prix : RARETES[r].prix, ...opts });
}
const cours = id => (N.COURS || []).find(c => c.id === id);
const pc = (s, id) => { const c = cours(id); return c ? N.pourcentCours(c, s) : 0; };

/* ===================== TÊTE ===================== */
// casquettes
[['rouge', 'Casquette rouge', '#ef4444', '#b91c1c', '', 'commun'], ['bleue', 'Casquette bleue', '#3b82f6', '#1d4ed8', '', 'commun'],
 ['noire', 'Casquette noire', '#27272a', '#09090b', '', 'commun'], ['verte', 'Casquette verte', '#22c55e', '#15803d', '', 'commun'],
 ['python', 'Casquette Python', '#3776ab', '#ffd43b', 'Py', 'rare'], ['js', 'Casquette JS', '#f7df1e', '#27272a', 'JS', 'rare'],
 ['code', 'Casquette </>', '#7c4dff', '#5b2ee0', '&lt;/&gt;', 'rare', '#ffffff']
].forEach(([id, nom, c1, c2, logo, r, cLogo]) => ajoute('tete', 'casquette-' + id, nom, r,
  `<path d="M32 29 Q32 5 60 5 Q88 5 88 29 Z" fill="${c1}"/>
   <path d="M60 5 L60 28 M46 8 Q42 18 43 28 M74 8 Q78 18 77 28" stroke="rgba(0,0,0,.18)" stroke-width="1.5" fill="none"/>
   <circle cx="60" cy="6" r="3" fill="${c2}"/>
   <path d="M27 28 Q60 21 93 28 Q95 35 60 38 Q25 35 27 28 Z" fill="${c2}"/>
   ${logo ? txt(60, 23, logo, logo.length > 4 ? 9 : 11, cLogo || c2) : ''}`));
// bonnets
[['rouge', 'Bonnet rouge', '#ef4444', '#fafafa'], ['bleu', 'Bonnet bleu', '#3b82f6', '#e0f2fe'], ['vert', 'Bonnet vert', '#16a34a', '#fde047'],
 ['rose', 'Bonnet rose', '#f472b6', '#ffffff']
].forEach(([id, nom, c1, c2]) => ajoute('tete', 'bonnet-' + id, nom, 'commun',
  `<path d="M31 30 Q29 4 60 4 Q91 4 89 30 Z" fill="${c1}"/>
   <circle cx="46" cy="16" r="2" fill="${c2}" opacity=".7"/><circle cx="60" cy="12" r="2" fill="${c2}" opacity=".7"/><circle cx="74" cy="16" r="2" fill="${c2}" opacity=".7"/>
   <rect x="28" y="22" width="64" height="11" rx="5.5" fill="${c2}"/>
   <path d="M36 24 v7 M44 24 v7 M52 24 v7 M60 24 v7 M68 24 v7 M76 24 v7 M84 24 v7" stroke="rgba(0,0,0,.12)" stroke-width="2"/>
   <circle cx="60" cy="3" r="7" fill="${c2}"/>`));
// hauts-de-forme
[['noir', 'Haut-de-forme', '#18181b', '#ef4444', 'rare'], ['blanc', 'Haut-de-forme blanc', '#f4f4f5', '#7c4dff', 'rare'],
 ['violet', 'Chapeau de magicien de scène', '#5b21b6', '#fde047', 'epique']
].forEach(([id, nom, c, ruban, r]) => ajoute('tete', 'haut-de-forme-' + id, nom, r,
  `<rect x="40" y="-7" width="40" height="33" rx="3" fill="${c}"/>
   <ellipse cx="60" cy="-7" rx="20" ry="3.5" fill="${c}" stroke="rgba(255,255,255,.2)"/>
   <rect x="40" y="15" width="40" height="7" fill="${ruban}"/>
   <ellipse cx="60" cy="27" rx="33" ry="5.5" fill="${c}"/>
   <path d="M44 -2 v14" stroke="rgba(255,255,255,.25)" stroke-width="3" stroke-linecap="round"/>`));
// couronnes
[['or', 'Couronne d\'or', '#fbbf24', '#b45309', '#ef4444', 'epique'], ['argent', 'Couronne d\'argent', '#e2e8f0', '#64748b', '#3b82f6', 'rare'],
 ['glace', 'Couronne de glace', '#a5f3fc', '#0891b2', '#ffffff', 'epique']
].forEach(([id, nom, c, f, g, r]) => ajoute('tete', 'couronne-' + id, nom, r,
  `<path d="M34 29 L32 7 L46 17 L60 -1 L74 17 L88 7 L86 29 Z" fill="${c}" stroke="${f}" stroke-width="2" stroke-linejoin="round"/>
   <rect x="33" y="22" width="54" height="7" rx="2" fill="${f}"/>
   <circle cx="46" cy="25.5" r="2.6" fill="${g}"/><circle cx="60" cy="25.5" r="2.6" fill="${g}"/><circle cx="74" cy="25.5" r="2.6" fill="${g}"/>
   <circle cx="32" cy="6" r="3" fill="${c}"/><circle cx="60" cy="-2" r="3.5" fill="${c}"/><circle cx="88" cy="6" r="3" fill="${c}"/>`));
ajoute('tete', 'couronne-diamant', 'Couronne de diamant', 'special',
  `<path d="M34 29 L32 7 L46 17 L60 -1 L74 17 L88 7 L86 29 Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2" stroke-linejoin="round"/>
   <rect x="33" y="22" width="54" height="7" rx="2" fill="#0ea5e9"/>
   <path d="M60 4 L66 12 L60 20 L54 12 Z" fill="#7dd3fc" stroke="#fff" stroke-width="1.2"/>
   ${brille(36, 2, 4, '#fff', anim('c-scintille'))}${brille(86, 0, 3.5, '#fff', anim('c-scintille', 2))}`,
  { debloque: s => s.ligue.niveau >= 6, quoi: 'Atteins la ligue Diamant' });
// magiciens et sorcière
[['violet', 'Chapeau de magicien', '#6d28d9', '#fde047', 'rare'], ['nuit', 'Chapeau des étoiles', '#1e3a8a', '#e0f2fe', 'epique']
].forEach(([id, nom, c, e, r]) => ajoute('tete', 'magicien-' + id, nom, r,
  `<path d="M34 29 Q48 16 52 -2 Q56 -16 72 -13 Q63 -6 66 6 Q70 18 86 29 Z" fill="${c}"/>
   <ellipse cx="60" cy="28" rx="36" ry="6" fill="${c}"/>
   ${etoile(58, 12, 4.5, e)}${etoile(70, 21, 3, e)}${etoile(48, 22, 2.5, e)}${etoile(64, -2, 2.5, e)}`));
ajoute('tete', 'sorciere', 'Chapeau de sorcière', 'rare',
  `<path d="M38 28 L56 -14 Q60 -18 62 -12 L82 28 Z" fill="#1f2937"/>
   <ellipse cx="60" cy="28" rx="38" ry="6" fill="#111827"/>
   <rect x="40" y="18" width="40" height="7" fill="#7c3aed"/>
   <rect x="55" y="17" width="10" height="9" rx="1.5" fill="none" stroke="#fde047" stroke-width="2"/>`);
// chapeaux de fête
[['rose', 'Chapeau de fête rose', '#f472b6', '#fde047'], ['bleu', 'Chapeau de fête bleu', '#38bdf8', '#f472b6'], ['vert', 'Chapeau de fête vert', '#4ade80', '#a78bfa']
].forEach(([id, nom, c1, c2]) => ajoute('tete', 'fete-' + id, nom, 'commun',
  `<path d="M42 29 L60 -8 L78 29 Z" fill="${c1}"/>
   <circle cx="54" cy="20" r="2.5" fill="${c2}"/><circle cx="64" cy="13" r="2.5" fill="${c2}"/><circle cx="58" cy="4" r="2" fill="${c2}"/><circle cx="68" cy="24" r="2.5" fill="${c2}"/>
   <path d="M42 29 Q60 33 78 29" stroke="${c2}" stroke-width="3" fill="none"/>
   <circle cx="60" cy="-9" r="5" fill="${c2}"/>`));
// casques de chantier
[['jaune', 'Casque de chantier', '#facc15', '#ca8a04'], ['orange', 'Casque orange', '#fb923c', '#c2410c']
].forEach(([id, nom, c, f]) => ajoute('tete', 'chantier-' + id, nom, 'commun',
  `<path d="M32 28 Q32 4 60 4 Q88 4 88 28 Z" fill="${c}"/>
   <rect x="55" y="4" width="10" height="23" rx="4" fill="#fff" opacity=".35"/>
   <rect x="25" y="24" width="70" height="7" rx="3.5" fill="${f}"/>`));
// cowboys
[['brun', 'Chapeau de cowboy', '#a16207', '#713f12'], ['noir', 'Chapeau de cowboy noir', '#292524', '#a8a29e']
].forEach(([id, nom, c, b]) => ajoute('tete', 'cowboy-' + id, nom, 'rare',
  `<path d="M38 27 Q36 5 48 5 Q56 5 60 10 Q64 5 72 5 Q84 5 82 27 Z" fill="${c}"/>
   <rect x="38" y="19" width="44" height="5" fill="${b}"/>
   <path d="M12 21 Q24 31 60 31 Q96 31 108 21 Q106 33 60 37 Q14 33 12 21 Z" fill="${c}"/>`));
ajoute('tete', 'pirate', 'Tricorne de pirate', 'rare',
  `<path d="M20 30 Q30 0 60 8 Q90 0 100 30 Q60 21 20 30 Z" fill="#18181b" stroke="#facc15" stroke-width="2"/>
   <circle cx="60" cy="16" r="5.5" fill="#fafafa"/><circle cx="58" cy="15.5" r="1.4" fill="#18181b"/><circle cx="62" cy="15.5" r="1.4" fill="#18181b"/>
   <path d="M52 21 L68 27 M68 21 L52 27" stroke="#fafafa" stroke-width="2" stroke-linecap="round"/>`);
ajoute('tete', 'chef', 'Toque de chef', 'rare',
  `<circle cx="44" cy="10" r="10" fill="#fff" stroke="#e4e4e7" stroke-width="1.5"/><circle cx="76" cy="10" r="10" fill="#fff" stroke="#e4e4e7" stroke-width="1.5"/>
   <circle cx="60" cy="3" r="12" fill="#fff" stroke="#e4e4e7" stroke-width="1.5"/>
   <rect x="38" y="13" width="44" height="16" rx="3" fill="#fff" stroke="#e4e4e7" stroke-width="1.5"/>`);
ajoute('tete', 'viking', 'Casque de viking', 'epique',
  `<path d="M34 22 Q16 20 12 -2 Q24 10 40 13 Z" fill="#fef3c7" stroke="#d6d3d1" stroke-width="1.5"/>
   <path d="M86 22 Q104 20 108 -2 Q96 10 80 13 Z" fill="#fef3c7" stroke="#d6d3d1" stroke-width="1.5"/>
   <path d="M32 30 Q32 5 60 5 Q88 5 88 30 Z" fill="#94a3b8"/>
   <rect x="57" y="5" width="6" height="24" fill="#64748b"/>
   <rect x="30" y="24" width="60" height="7" rx="3" fill="#64748b"/>
   <circle cx="40" cy="27.5" r="1.6" fill="#e2e8f0"/><circle cx="52" cy="27.5" r="1.6" fill="#e2e8f0"/><circle cx="68" cy="27.5" r="1.6" fill="#e2e8f0"/><circle cx="80" cy="27.5" r="1.6" fill="#e2e8f0"/>`);
// oreilles (l'antenne reste)
ajoute('tete', 'oreilles-chat', 'Oreilles de chat noir', 'commun',
  paire('<path d="M29 33 L33 5 L52 25 Z" fill="#27272a"/><path d="M34 26 L36 13 L45 23 Z" fill="#f9a8d4"/>'), { antenne: true });
ajoute('tete', 'oreilles-chat-roux', 'Oreilles de chat roux', 'commun',
  paire('<path d="M29 33 L33 5 L52 25 Z" fill="#f97316"/><path d="M34 26 L36 13 L45 23 Z" fill="#fed7aa"/>'), { antenne: true });
ajoute('tete', 'oreilles-renard', 'Oreilles de renard', 'rare',
  paire('<path d="M27 34 L30 0 L54 24 Z" fill="#ea580c"/><path d="M30 8 L30 0 L37 7 Z" fill="#1c1917"/><path d="M33 27 L34 12 L45 23 Z" fill="#fff7ed"/>'), { antenne: true });
ajoute('tete', 'oreilles-lapin', 'Oreilles de lapin', 'rare',
  paire('<ellipse cx="44" cy="2" rx="7.5" ry="22" fill="#fafafa" transform="rotate(-12 44 2)"/><ellipse cx="44" cy="4" rx="3.6" ry="15" fill="#f9a8d4" transform="rotate(-12 44 4)"/>'), { antenne: true });
ajoute('tete', 'oreilles-ours', 'Oreilles d\'ours', 'commun',
  paire('<circle cx="36" cy="25" r="11" fill="#92400e"/><circle cx="36" cy="25" r="5.5" fill="#d6a77a"/>'), { antenne: true });
ajoute('tete', 'oreilles-panda', 'Oreilles de panda', 'rare',
  paire('<circle cx="35" cy="24" r="11" fill="#18181b"/><circle cx="35" cy="24" r="5" fill="#3f3f46"/>'), { antenne: true });
ajoute('tete', 'aureole', 'Auréole', 'epique',
  `<g${anim('c-flotte')}><ellipse cx="60" cy="-4" rx="21" ry="5.5" fill="none" stroke="#fde047" stroke-width="9" opacity=".25"/>
   <ellipse cx="60" cy="-4" rx="21" ry="5.5" fill="none" stroke="#fde047" stroke-width="3.5"/></g>`, { antenne: true });
ajoute('tete', 'cornes', 'Cornes de diablotin', 'rare',
  paire('<path d="M31 31 Q20 17 27 2 Q31 16 43 24 Z" fill="#dc2626" stroke="#991b1b" stroke-width="1.5"/>'), { antenne: true });
ajoute('tete', 'fleurs-printemps', 'Couronne de printemps', 'rare',
  `<path d="M28 30 Q60 16 92 30" stroke="#16a34a" stroke-width="3" fill="none"/>
   <ellipse cx="38" cy="22" rx="4" ry="2" fill="#22c55e" transform="rotate(-30 38 22)"/><ellipse cx="82" cy="22" rx="4" ry="2" fill="#22c55e" transform="rotate(30 82 22)"/>
   ${fleur(31, 28, '#f472b6')}${fleur(44, 23, '#fafafa')}${fleur(60, 21, '#60a5fa', 3.6)}${fleur(76, 23, '#fafafa')}${fleur(89, 28, '#f472b6')}`, { antenne: true });
ajoute('tete', 'fleurs-roses', 'Couronne de roses', 'epique',
  `<path d="M28 30 Q60 16 92 30" stroke="#15803d" stroke-width="3" fill="none"/>
   ${fleur(31, 28, '#e11d48', 3.4, '#9f1239')}${fleur(45, 23, '#fb7185', 3.4, '#be123c')}${fleur(60, 21, '#e11d48', 3.8, '#9f1239')}${fleur(75, 23, '#fb7185', 3.4, '#be123c')}${fleur(89, 28, '#e11d48', 3.4, '#9f1239')}`, { antenne: true });
[['rouge', 'Béret rouge', '#dc2626'], ['noir', 'Béret noir', '#27272a']].forEach(([id, nom, c]) => ajoute('tete', 'beret-' + id, nom, 'commun',
  `<rect x="55" y="7" width="4" height="7" rx="2" fill="${c}"/>
   <ellipse cx="57" cy="20" rx="31" ry="10" fill="${c}" transform="rotate(-7 57 20)"/>
   <path d="M34 28 Q60 33 86 28" stroke="rgba(0,0,0,.3)" stroke-width="3" fill="none"/>`));
[['beige', 'Bob beige', '#d6c3a0', '#b49a6c'], ['camouflage', 'Bob camouflage', '#65a30d', '#3f6212']].forEach(([id, nom, c, f]) => ajoute('tete', 'bob-' + id, nom, 'commun',
  `<path d="M38 26 Q38 6 60 6 Q82 6 82 26 Z" fill="${c}"/>
   ${id === 'camouflage' ? '<circle cx="50" cy="14" r="4" fill="#3f6212"/><circle cx="68" cy="18" r="5" fill="#a16207" opacity=".7"/><circle cx="62" cy="10" r="3" fill="#1a2e05"/>' : ''}
   <path d="M24 26 Q60 20 96 26 L102 34 Q60 28 18 34 Z" fill="${f}"/>`));
[['noir', 'Casque audio', '#27272a', '#52525b', 'commun'], ['rose', 'Casque audio rose', '#f472b6', '#db2777', 'rare'], ['neon', 'Casque néon', '#22d3ee', '#a855f7', 'epique']
].forEach(([id, nom, c, c2, r]) => ajoute('tete', 'casque-' + id, nom, r,
  `<path d="M16 46 Q16 3 60 3 Q104 3 104 46" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>
   ${paire(`<rect x="7" y="35" width="17" height="27" rx="8" fill="${c2}"/><rect x="10" y="39" width="8" height="19" rx="4" fill="${c}"/>`)}`));
[['rouge', 'Bandeau rouge', '#ef4444', 'commun'], ['noir', 'Bandeau de ninja', '#18181b', 'rare'], ['bleu', 'Bandeau bleu', '#3b82f6', 'commun']
].forEach(([id, nom, c, r]) => ajoute('tete', 'bandeau-' + id, nom, r,
  `<path d="M28 28 Q60 24 92 28 L93 35 Q60 31 27 35 Z" fill="${c}"/>
   <path d="M92 31 Q104 32 113 42 M92 33 Q101 41 104 53" stroke="${c}" stroke-width="4.5" stroke-linecap="round" fill="none"/>
   ${id === 'noir' ? '<rect x="52" y="27" width="16" height="6" rx="1.5" fill="#94a3b8"/>' : ''}`, { antenne: true }));
ajoute('tete', 'helice', 'Casquette à hélice', 'rare',
  `<path d="M34 28 Q34 6 60 6 L60 28 Z" fill="#ef4444"/><path d="M60 6 Q86 6 86 28 L60 28 Z" fill="#3b82f6"/>
   <path d="M47 10 Q44 18 44 28 L52 28 Q52 16 60 6 Z" fill="#facc15"/><path d="M73 10 Q76 18 76 28 L68 28 Q68 16 60 6 Z" fill="#22c55e"/>
   <rect x="58.5" y="-4" width="3" height="11" fill="#71717a"/>
   <g${anim('c-helice')}><ellipse cx="49" cy="-4" rx="11" ry="2.8" fill="#f472b6"/><ellipse cx="71" cy="-4" rx="11" ry="2.8" fill="#a78bfa"/></g>
   <circle cx="60" cy="-4" r="2.5" fill="#52525b"/>`);
ajoute('tete', 'noel', 'Bonnet de Noël', 'rare',
  `<path d="M32 29 Q38 -2 70 3 Q94 8 102 32 Q92 19 80 16 Q85 22 88 29 Z" fill="#dc2626"/>
   <rect x="28" y="23" width="64" height="10" rx="5" fill="#fafafa"/>
   <circle cx="102" cy="33" r="6" fill="#fafafa"/>`);
[['python', 'Toque de diplômé Python', '#3776ab', '#ffd43b', 'python'], ['js', 'Toque de diplômé JavaScript', '#27272a', '#f7df1e', 'javascript'], ['html', 'Toque de diplômé HTML', '#27272a', '#e34c26', 'html']
].forEach(([id, nom, c, pompon, cid]) => ajoute('tete', 'diplome-' + id, nom, 'special',
  `<path d="M38 13 L38 26 Q60 33 82 26 L82 13 Q60 21 38 13 Z" fill="${c}"/>
   <path d="M60 -1 L99 9 L60 19 L21 9 Z" fill="${c}" stroke="rgba(255,255,255,.25)" stroke-width="1"/>
   <path d="M60 9 L91 12 L92 26" stroke="${pompon}" stroke-width="2" fill="none"/>
   <rect x="89" y="25" width="6" height="10" rx="2" fill="${pompon}"/><circle cx="60" cy="9" r="2.5" fill="${pompon}"/>`,
  { debloque: s => pc(s, cid) >= 100, quoi: 'Termine tout le cours ' + (cid === 'javascript' ? 'JavaScript' : cid === 'html' ? 'HTML & CSS' : 'Python') }));
ajoute('tete', 'champignon', 'Chapeau champignon', 'rare',
  `<path d="M22 31 Q20 -6 60 -6 Q100 -6 98 31 Q60 24 22 31 Z" fill="#ef4444"/>
   <circle cx="44" cy="8" r="6" fill="#fff"/><circle cx="70" cy="3" r="5" fill="#fff"/><circle cx="82" cy="18" r="4.5" fill="#fff"/><circle cx="32" cy="22" r="3.5" fill="#fff"/><circle cx="60" cy="19" r="3.5" fill="#fff"/>`);
ajoute('tete', 'couronne-papier', 'Couronne en papier', 'commun',
  `<path d="M33 29 L33 9 L42 18 L51 7 L60 18 L69 7 L78 18 L87 9 L87 29 Z" fill="#fde68a" stroke="#f59e0b" stroke-width="1.5" stroke-linejoin="round"/>
   <circle cx="47" cy="23" r="2" fill="#f472b6"/><circle cx="60" cy="23" r="2" fill="#60a5fa"/><circle cx="73" cy="23" r="2" fill="#4ade80"/>`);
const tige = '<line x1="60" y1="12" x2="60" y2="27" stroke="var(--bip-fonce)" stroke-width="5" stroke-linecap="round"/>';
ajoute('tete', 'antenne-coeur', 'Antenne cœur', 'commun', tige + coeur(60, 5, 1.7, '#f43f5e', anim('c-pulse')));
ajoute('tete', 'antenne-etoile', 'Antenne étoile', 'commun', tige + etoile(60, 4, 12, '#facc15', anim('c-pulse')));
ajoute('tete', 'antenne-double', 'Double antenne', 'rare',
  `<path d="M48 27 L40 6 M72 27 L80 6" stroke="var(--bip-fonce)" stroke-width="5" stroke-linecap="round"/>
   <circle cx="40" cy="5" r="6" class="bip-led"/><circle cx="80" cy="5" r="6" class="bip-led c-d2"/>`);
ajoute('tete', 'tiare', 'Tiare de princesse', 'epique',
  `<path d="M33 28 Q60 12 87 28" fill="none" stroke="#e5e7eb" stroke-width="3"/>
   <path d="M46 21 L50 12 L54 19 M66 19 L70 12 L74 21" fill="none" stroke="#e5e7eb" stroke-width="2.5" stroke-linejoin="round"/>
   <path d="M60 4 L66 12 L60 20 L54 12 Z" fill="#f472b6" stroke="#fff" stroke-width="1.5"/>
   <circle cx="50" cy="11" r="2" fill="#a5f3fc"/><circle cx="70" cy="11" r="2" fill="#a5f3fc"/>`, { antenne: true });
ajoute('tete', 'paille', 'Chapeau de paille', 'commun',
  `<ellipse cx="60" cy="26" rx="45" ry="8" fill="#fcd34d"/>
   <path d="M40 26 Q40 6 60 6 Q80 6 80 26 Z" fill="#fbbf24"/>
   <rect x="40" y="17" width="40" height="5" fill="#dc2626"/>
   <path d="M22 26 Q60 34 98 26" stroke="#d97706" stroke-width="1.2" fill="none" opacity=".6"/>`);
ajoute('tete', 'astronaute', 'Bulle d\'astronaute', 'legendaire',
  `<circle cx="60" cy="62" r="57" fill="#bae6fd" opacity=".16" stroke="#e0f2fe" stroke-width="3"/>
   <path d="M22 40 Q30 18 52 11" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".55"/>
   <rect x="34" y="112" width="52" height="9" rx="4" fill="#cbd5e1"/>`, { antenne: true });
[['noir', 'Chapeau melon', '#1c1917'], ['brun', 'Chapeau melon brun', '#78350f']].forEach(([id, nom, c]) => ajoute('tete', 'melon-' + id, nom, 'commun',
  `<path d="M38 26 Q38 3 60 3 Q82 3 82 26 Z" fill="${c}"/>
   <rect x="38" y="19" width="44" height="5" fill="rgba(255,255,255,.18)"/>
   <ellipse cx="60" cy="27" rx="31" ry="5" fill="${c}"/>`));
ajoute('tete', 'couronne-laurier', 'Couronne de laurier', 'epique',
  paire(`<path d="M30 32 Q34 16 54 10" stroke="#ca8a04" stroke-width="2" fill="none"/>
   <ellipse cx="33" cy="25" rx="5" ry="2.3" fill="#facc15" transform="rotate(-60 33 25)"/><ellipse cx="38" cy="18" rx="5" ry="2.3" fill="#facc15" transform="rotate(-40 38 18)"/>
   <ellipse cx="45" cy="13" rx="5" ry="2.3" fill="#facc15" transform="rotate(-20 45 13)"/><ellipse cx="38" cy="25" rx="4.5" ry="2" fill="#eab308" transform="rotate(20 38 25)"/>`), { antenne: true });
ajoute('tete', 'pompier', 'Casque de pompier', 'rare',
  `<path d="M30 30 Q30 2 60 2 Q90 2 90 30 Z" fill="#dc2626"/>
   <path d="M22 28 Q60 22 98 28 L104 34 Q60 28 16 34 Z" fill="#b91c1c"/>
   <path d="M60 6 L67 13 L67 24 L53 24 L53 13 Z" fill="#facc15"/>`);

/* ===================== VISAGE ===================== */
const branches = c => `<path d="M33 50 L25 47 M87 50 L95 47" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>`;
[['noires', 'Lunettes de soleil', '#e4e4e7', '#111827', 'commun'], ['roses', 'Lunettes roses', '#be185d', '#f472b6', 'commun'],
 ['miroir', 'Lunettes miroir', '#1e3a8a', '#38bdf8', 'rare'], ['oranges', 'Lunettes orange', '#9a3412', '#fb923c', 'commun']
].forEach(([id, nom, monture, verre, r]) => ajoute('visage', 'soleil-' + id, nom, r,
  `${branches(monture)}${paire(`<rect x="33" y="45" width="24" height="16" rx="6" fill="${verre}" stroke="${monture}" stroke-width="2"/><path d="M37 49 L43 49" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`)}
   <path d="M57 50 Q60 47 63 50" stroke="${monture}" stroke-width="3" fill="none"/>`));
ajoute('visage', 'aviateur', 'Lunettes d\'aviateur', 'rare',
  `${branches('#ca8a04')}${paire('<path d="M32 47 Q32 44 36 44 L53 44 Q57 44 57 48 Q57 61 46 61 Q32 61 32 47 Z" fill="#422006" stroke="#eab308" stroke-width="2"/><path d="M36 48 L42 48" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/>')}
   <path d="M57 47 Q60 44 63 47" stroke="#eab308" stroke-width="2.5" fill="none"/>`);
[['blanches', 'Lunettes rondes blanches', '#f4f4f5', 'commun'], ['or', 'Lunettes rondes dorées', '#eab308', 'rare'], ['rouges', 'Lunettes rondes rouges', '#dc2626', 'commun']
].forEach(([id, nom, c, r]) => ajoute('visage', 'rondes-' + id, nom, r,
  `${branches(c)}${paire(`<circle cx="45.5" cy="54" r="11" fill="rgba(255,255,255,.07)" stroke="${c}" stroke-width="3"/>`)}
   <path d="M56.5 52 Q60 49 63.5 52" stroke="${c}" stroke-width="3" fill="none"/>`));
[['intello', 'Lunettes d\'intello', '#d97706', 'commun'], ['bleues', 'Lunettes carrées bleues', '#2563eb', 'commun']
].forEach(([id, nom, c, r]) => ajoute('visage', 'carrees-' + id, nom, r,
  `${branches(c)}${paire(`<rect x="33" y="44" width="24" height="19" rx="3" fill="rgba(255,255,255,.07)" stroke="${c}" stroke-width="4"/>`)}
   <path d="M57 51 L63 51" stroke="${c}" stroke-width="4"/>`));
ajoute('visage', '3d', 'Lunettes 3D', 'rare',
  `${branches('#f5f5f4')}<rect x="32" y="44" width="56" height="20" rx="3" fill="#f5f5f4"/>
   <rect x="35" y="47" width="21" height="14" rx="2" fill="#ef4444" opacity=".85"/><rect x="64" y="47" width="21" height="14" rx="2" fill="#38bdf8" opacity=".85"/>`);
ajoute('visage', 'monocle', 'Monocle', 'rare',
  `<circle cx="74.5" cy="54" r="11" fill="rgba(255,255,255,.1)" stroke="#eab308" stroke-width="3"/>
   <path d="M85 58 Q92 72 88 90" stroke="#eab308" stroke-width="1.5" fill="none" stroke-dasharray="2 2"/>`);
[['rouge', 'Masque de héros rouge', '#dc2626'], ['violet', 'Masque de héros violet', '#a855f7'], ['bleu', 'Masque de héros bleu', '#2563eb'], ['vert', 'Masque de héros vert', '#16a34a']
].forEach(([id, nom, c]) => ajoute('visage', 'masque-' + id, nom, id === 'violet' ? 'rare' : 'commun',
  `<path fill-rule="evenodd" fill="${c}" d="M27 52 Q29 41 45 43 Q55 44 60 48 Q65 44 75 43 Q91 41 93 52 Q93 63 78 64 Q66 65 60 58 Q54 65 42 64 Q27 63 27 52 Z
   M37.5 54 a8 6.5 0 1 0 16 0 a8 6.5 0 1 0 -16 0 Z M66.5 54 a8 6.5 0 1 0 16 0 a8 6.5 0 1 0 -16 0 Z"/>
   <path d="M27 51 L18 47 M27 54 L17 57" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`));
[['cyan', 'Visière cyber', '#22d3ee', 'rare'], ['rose', 'Visière rose', '#f472b6', 'rare'], ['matrix', 'Visière Matrix', '#22c55e', 'epique']
].forEach(([id, nom, c, r]) => ajoute('visage', 'visiere-' + id, nom, r,
  `<rect x="28" y="44" width="64" height="19" rx="9.5" fill="${c}" opacity=".45" stroke="${c}" stroke-width="2"/>
   <path d="M34 49 L62 49" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>
   <rect x="22" y="50" width="7" height="7" rx="2" fill="${c}"/><rect x="91" y="50" width="7" height="7" rx="2" fill="${c}"/>`));
ajoute('visage', 'coeurs', 'Lunettes cœurs', 'rare',
  `${branches('#be185d')}${coeur(45.5, 54, 1.45, '#f472b6', ' opacity=".9" stroke="#be185d" stroke-width="1.5"')}${coeur(74.5, 54, 1.45, '#f472b6', ' opacity=".9" stroke="#be185d" stroke-width="1.5"')}
   <path d="M57 51 Q60 49 63 51" stroke="#be185d" stroke-width="2.5" fill="none"/>`);
ajoute('visage', 'etoiles', 'Lunettes étoiles', 'rare',
  `${branches('#ca8a04')}${etoile(45.5, 54, 12, '#facc15', ' opacity=".92" stroke="#ca8a04" stroke-width="1.5"')}${etoile(74.5, 54, 12, '#facc15', ' opacity=".92" stroke="#ca8a04" stroke-width="1.5"')}`);
ajoute('visage', 'cache-oeil', 'Cache-œil de pirate', 'commun',
  `<path d="M30 40 L92 64" stroke="#a1a1aa" stroke-width="2.5"/>
   <ellipse cx="74.5" cy="55" rx="10.5" ry="9.5" fill="#18181b" stroke="#a1a1aa" stroke-width="2"/>
   <path d="M70 52 L79 58 M79 52 L70 58" stroke="#f4f4f5" stroke-width="1.6" stroke-linecap="round"/>`);
ajoute('visage', 'ski', 'Masque de ski', 'rare',
  `<rect x="20" y="49" width="80" height="6" fill="#1e293b"/>
   <rect x="28" y="42" width="64" height="23" rx="11" fill="#f97316" stroke="#1e293b" stroke-width="3"/>
   <path d="M34 50 Q50 44 70 47" stroke="#fde68a" stroke-width="3" stroke-linecap="round" fill="none" opacity=".8"/>`);
ajoute('visage', 'pixel', 'Lunettes pixel', 'special',
  `<path fill="#0a0a0a" stroke="#f4f4f5" stroke-width="1.3" d="M27 45 H93 V50 H88 V60 H83 V64 H70 V60 H65 V50 H55 V60 H50 V64 H37 V60 H32 V50 H27 Z"/>
   <rect x="37" y="51" width="4" height="4" fill="#fff"/><rect x="70" y="51" width="4" height="4" fill="#fff"/><rect x="41" y="55" width="4" height="4" fill="#fff"/><rect x="74" y="55" width="4" height="4" fill="#fff"/>`,
  { debloque: s => s.stats.comboMax >= 20, quoi: 'Fais 20 bonnes réponses d\'affilée' });
[['classique', 'Moustache', '#b45309'], ['guidon', 'Moustache guidon rousse', '#ea580c'], ['blanche', 'Moustache de savant', '#f5f5f4']
].forEach(([id, nom, c]) => ajoute('visage', 'moustache-' + id, nom, id === 'guidon' ? 'rare' : 'commun',
  id === 'guidon'
    ? `<path d="M60 70 Q52 63 42 67 Q35 70 32 64 Q28 70 34 73 Q44 77 60 72 Q76 77 86 73 Q92 70 88 64 Q85 70 78 67 Q68 63 60 70 Z" fill="${c}"/>`
    : `<path d="M60 69 Q53 63 44 65 Q37 67 35 73 Q45 77 60 72 Q75 77 85 73 Q83 67 76 65 Q67 63 60 69 Z" fill="${c}"/>`));
ajoute('visage', 'joues', 'Joues roses', 'commun',
  '<ellipse cx="35" cy="69" rx="6" ry="3.5" fill="#f472b6" opacity=".6"/><ellipse cx="85" cy="69" rx="6" ry="3.5" fill="#f472b6" opacity=".6"/>');
ajoute('visage', 'plongee', 'Masque de plongée', 'rare',
  `<rect x="29" y="42" width="62" height="24" rx="12" fill="#7dd3fc" opacity=".35" stroke="#0ea5e9" stroke-width="3.5"/>
   <path d="M94 48 L101 48 L101 16 Q101 10 107 10" stroke="#f97316" stroke-width="5" stroke-linecap="round" fill="none"/>`);
ajoute('visage', 'nuit', 'Lunettes de vision nocturne', 'epique',
  `<path d="M28 44 L92 44" stroke="#3f3f46" stroke-width="4"/>
   ${paire('<rect x="34" y="44" width="23" height="18" rx="4" fill="#3f3f46"/><circle cx="45.5" cy="53" r="6.5" fill="#4ade80"/><circle cx="43.5" cy="51" r="2" fill="#dcfce7"/>')}`);
ajoute('visage', 'bandeau-yeux', 'Bandeau de dormeur', 'commun',
  `<path d="M24 49 L96 49" stroke="#a78bfa" stroke-width="3"/>
   <rect x="30" y="43" width="60" height="20" rx="10" fill="#c4b5fd"/>
   <path d="M38 55 Q45.5 60 53 55 M67 55 Q74.5 60 82 55" stroke="#4c1d95" stroke-width="2" stroke-linecap="round" fill="none"/>`);

/* ===================== COU ===================== */
[['rouge', 'Nœud papillon rouge', '#dc2626', '#991b1b', 'commun'], ['noir', 'Nœud papillon noir', '#18181b', '#000', 'commun'], ['turquoise', 'Nœud papillon turquoise', '#14b8a6', '#0f766e', 'commun'],
 ['pois', 'Nœud papillon à pois', '#2563eb', '#1e3a8a', 'rare'], ['or', 'Nœud papillon doré', '#facc15', '#a16207', 'epique']
].forEach(([id, nom, c, f, r]) => ajoute('cou', 'noeud-' + id, nom, r,
  `<path d="M60 93 L40 82 Q35 93 40 104 Z M60 93 L80 82 Q85 93 80 104 Z" fill="${c}" stroke="${f}" stroke-width="1.5" stroke-linejoin="round"/>
   ${id === 'pois' ? '<circle cx="46" cy="88" r="2" fill="#fff"/><circle cx="45" cy="98" r="2" fill="#fff"/><circle cx="74" cy="88" r="2" fill="#fff"/><circle cx="75" cy="98" r="2" fill="#fff"/>' : ''}
   ${id === 'or' ? brille(82, 80, 4, '#fff', anim('c-scintille')) : ''}
   <rect x="55" y="88" width="10" height="10" rx="3" fill="${f}"/>`));
[['rouge', 'Cravate rouge', '#dc2626', ''], ['bleue', 'Cravate bleue', '#2563eb', ''], ['rayee', 'Cravate rayée', '#16a34a', '#fde047']
].forEach(([id, nom, c, rayure]) => ajoute('cou', 'cravate-' + id, nom, 'commun',
  `<path d="M54 86 L66 86 L63.5 94 L56.5 94 Z" fill="${c}"/>
   <path d="M56.5 94 L63.5 94 L68 113 L60 121 L52 113 Z" fill="${c}"/>
   ${rayure ? `<path d="M55 101 L66 97 M54 108 L67 104 M54 115 L65 111" stroke="${rayure}" stroke-width="2.5"/>` : ''}
   <path d="M54 86 L66 86 L63.5 94 L56.5 94 Z" fill="rgba(0,0,0,.2)"/>`));
[['rouge', 'Écharpe rouge', '#dc2626', '', 'commun'], ['rayee', 'Écharpe rayée', '#fafafa', '#dc2626', 'rare'], ['bleue', 'Écharpe bleue', '#2563eb', '', 'commun'], ['arc', 'Écharpe arc-en-ciel', '#a855f7', 'arc', 'epique']
].forEach(([id, nom, c, c2, r]) => ajoute('cou', 'echarpe-' + id, nom, r,
  `<path d="M16 84 Q60 98 104 84 L103 94 Q60 108 17 94 Z" fill="${c}"/>
   ${c2 === 'arc' ? '<path d="M17 87 Q60 101 103 87" stroke="#ef4444" stroke-width="3" fill="none"/><path d="M17 91 Q60 105 103 91" stroke="#facc15" stroke-width="3" fill="none"/><path d="M18 94.5 Q60 108 102 94.5" stroke="#22c55e" stroke-width="2.5" fill="none"/>'
      : c2 ? `<path d="M17 89 Q60 103 103 89" stroke="${c2}" stroke-width="10" fill="none" stroke-dasharray="6 6"/>` : ''}
   <path d="M73 95 L86 93 L90 119 L77 121 Z" fill="${c === '#fafafa' ? '#dc2626' : c}"/>
   <path d="M78 121 L77 126 M82 120 L82 126 M86 120 L87 125" stroke="${c === '#fafafa' ? '#dc2626' : c}" stroke-width="2" stroke-linecap="round"/>`));
[['bronze', 'Médaille de bronze', '#d97706', '#92400e', 10], ['argent', 'Médaille d\'argent', '#e2e8f0', '#64748b', 50], ['or', 'Médaille d\'or', '#facc15', '#a16207', 150]
].forEach(([id, nom, c, f, n]) => ajoute('cou', 'medaille-' + id, nom, 'special',
  `<path d="M48 86 L60 104 L72 86" stroke="#2563eb" stroke-width="5" fill="none" stroke-linejoin="round"/>
   <path d="M52 86 L60 98 L68 86" stroke="#ef4444" stroke-width="2" fill="none"/>
   <circle cx="60" cy="108" r="9" fill="${c}" stroke="${f}" stroke-width="2"/>${etoile(60, 108, 5, f)}`,
  { debloque: s => s.stats.lecons >= n, quoi: `Termine ${n} leçons` }));
ajoute('cou', 'perles', 'Collier de perles', 'rare',
  Array.from({ length: 11 }, (_, i) => { const t = i / 10, x = 28 + 64 * t, y = 86 + 22 * t * (1 - t) * 2; return `<circle cx="${f1(x)}" cy="${f1(y)}" r="3" fill="#fafafa" stroke="#e5e7eb"/>`; }).join(''));
ajoute('cou', 'pendentif-code', 'Pendentif </>', 'epique',
  `<path d="M34 86 Q60 104 86 86" stroke="#eab308" stroke-width="2" fill="none" stroke-dasharray="3 1.5"/>
   <rect x="49" y="95" width="22" height="14" rx="4" fill="#facc15" stroke="#a16207" stroke-width="1.5"/>${txt(60, 105.5, '&lt;/&gt;', 8.5, '#713f12')}`);
[['rouge', 'Bandana rouge', '#dc2626'], ['bleu', 'Bandana bleu', '#2563eb']].forEach(([id, nom, c]) => ajoute('cou', 'bandana-' + id, nom, 'commun',
  `<path d="M24 85 Q60 96 96 85 L60 114 Z" fill="${c}"/>
   <circle cx="48" cy="95" r="1.8" fill="#fff"/><circle cx="60" cy="100" r="1.8" fill="#fff"/><circle cx="72" cy="95" r="1.8" fill="#fff"/><circle cx="60" cy="92" r="1.5" fill="#fff"/><circle cx="60" cy="107" r="1.5" fill="#fff"/>`));
ajoute('cou', 'gros-noeud', 'Gros nœud rose', 'rare',
  `<path d="M60 93 Q42 76 36 88 Q32 100 60 93 Z M60 93 Q78 76 84 88 Q88 100 60 93 Z" fill="#f472b6" stroke="#db2777" stroke-width="1.5"/>
   <path d="M57 95 L50 110 M63 95 L70 110" stroke="#f472b6" stroke-width="5" stroke-linecap="round"/>
   <circle cx="60" cy="93" r="5" fill="#db2777"/>`);
ajoute('cou', 'collier-fleurs', 'Collier de fleurs', 'rare',
  Array.from({ length: 8 }, (_, i) => { const t = i / 7, x = 26 + 68 * t, y = 86 + 24 * t * (1 - t) * 2; return fleur(f1(x), f1(y), ['#f472b6', '#fb923c', '#facc15', '#a78bfa'][i % 4], 3.4, '#fff'); }).join(''));
[['code', 'Pin\'s </>', '#7c4dff', '#fff', '&lt;/&gt;'], ['bug', 'Pin\'s coccinelle', '#ef4444', '#18181b', ''], ['etoile', 'Pin\'s étoile', '#facc15', '#a16207', '']
].forEach(([id, nom, c, c2, t]) => ajoute('cou', 'pins-' + id, nom, 'commun',
  id === 'bug'
    ? `<circle cx="83" cy="91" r="9.5" fill="${c}" stroke="#7f1d1d" stroke-width="1.5"/><path d="M83 82 L83 100" stroke="${c2}" stroke-width="1.8"/><circle cx="83" cy="82.5" r="4" fill="${c2}"/><circle cx="79" cy="90" r="2" fill="${c2}"/><circle cx="87" cy="93" r="2" fill="${c2}"/><circle cx="79" cy="96" r="1.6" fill="${c2}"/>`
    : id === 'etoile' ? etoile(83, 91, 11, c, ` stroke="${c2}" stroke-width="1.5"`)
    : `<circle cx="83" cy="91" r="10.5" fill="${c}" stroke="#fff" stroke-width="2"/>${txt(83, 95, t, 8.5, c2)}`));
ajoute('cou', 'grelot', 'Collier à grelot', 'commun',
  `<path d="M20 87 Q60 100 100 87" stroke="#dc2626" stroke-width="5" fill="none"/>
   <circle cx="60" cy="100" r="6" fill="#facc15" stroke="#a16207" stroke-width="1.5"/><path d="M55 100 L65 100" stroke="#a16207" stroke-width="1.5"/><circle cx="60" cy="103" r="1.3" fill="#a16207"/>`);
ajoute('cou', 'chaine-or', 'Grosse chaîne en or', 'legendaire',
  `<path d="M24 86 Q60 112 96 86" stroke="#eab308" stroke-width="5" fill="none" stroke-dasharray="5 2"/>
   <circle cx="60" cy="104" r="9" fill="#facc15" stroke="#a16207" stroke-width="2"/>${txt(60, 108, '$', 11, '#713f12')}
   ${brille(70, 96, 3.5, '#fff', anim('c-scintille'))}`);

/* ===================== DOS (derrière Bip) ===================== */
[['rouge', 'Cape rouge', '#dc2626', '#991b1b', 'commun'], ['violette', 'Cape violette', '#7c3aed', '#4c1d95', 'commun'], ['noire', 'Cape noire', '#18181b', '#7f1d1d', 'rare'],
 ['bleue', 'Cape bleue', '#2563eb', '#1e3a8a', 'commun'], ['or', 'Cape dorée', '#facc15', '#b45309', 'legendaire'], ['etoiles', 'Cape étoilée', '#1e1b4b', '#312e81', 'epique']
].forEach(([id, nom, c, f, r]) => ajoute('dos', 'cape-' + id, nom, r,
  `<path d="M26 34 Q4 80 -2 127 Q60 119 122 127 Q116 80 94 34 Z" fill="${c}"/>
   <path d="M-2 127 Q60 119 122 127 L120 122 Q60 114 0 122 Z" fill="${f}"/>
   ${id === 'etoiles' ? etoile(4, 104, 4, '#fde047') + etoile(114, 96, 3.5, '#fde047') + etoile(10, 80, 2.5, '#fff') + etoile(110, 118, 3, '#fff') : ''}
   ${id === 'or' ? brille(6, 96, 4, '#fff', anim('c-scintille')) + brille(114, 110, 3.5, '#fff', anim('c-scintille', 2)) : ''}`));
const aile = (fill, trait) => `<path d="M20 52 Q-4 26 -12 44 Q-4 49 -10 57 Q0 59 -6 67 Q6 68 4 76 Q14 72 20 66 Z" fill="${fill}" stroke="${trait}" stroke-width="1.5" stroke-linejoin="round"/>`;
ajoute('dos', 'ailes-ange', 'Ailes d\'ange', 'epique',
  `<g${anim('c-battre')}>${aile('#fafafa', '#d4d4d8')}</g><g${anim('c-battre-d')}>${miroir(aile('#fafafa', '#d4d4d8'))}</g>`);
const ailePointue = (fill, trait) => `<path d="M20 50 Q6 30 -14 36 Q-8 44 -15 53 Q-5 52 -8 62 Q2 57 4 68 Q11 59 20 64 Z" fill="${fill}" stroke="${trait}" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M20 52 L-14 37 M20 56 L-15 53 M20 60 L-8 62" stroke="${trait}" stroke-width="1" opacity=".7"/>`;
ajoute('dos', 'ailes-chauve-souris', 'Ailes de chauve-souris', 'rare',
  `<g${anim('c-battre')}>${ailePointue('#3b0764', '#1e1b4b')}</g><g${anim('c-battre-d')}>${miroir(ailePointue('#3b0764', '#1e1b4b'))}</g>`);
ajoute('dos', 'ailes-dragon', 'Ailes de dragon', 'epique',
  `<g${anim('c-battre')}>${ailePointue('#16a34a', '#14532d')}</g><g${anim('c-battre-d')}>${miroir(ailePointue('#16a34a', '#14532d'))}</g>`);
const papillon = '<ellipse cx="2" cy="44" rx="15" ry="12" fill="#f97316" stroke="#7c2d12" stroke-width="1.5" transform="rotate(-25 2 44)"/><ellipse cx="5" cy="68" rx="10" ry="9" fill="#fb923c" stroke="#7c2d12" stroke-width="1.5"/><circle cx="-2" cy="42" r="3.5" fill="#fff"/><circle cx="3" cy="69" r="2.5" fill="#7c2d12"/>';
ajoute('dos', 'ailes-papillon', 'Ailes de papillon', 'rare', `<g${anim('c-battre')}>${papillon}</g><g${anim('c-battre-d')}>${miroir(papillon)}</g>`);
const fee = '<ellipse cx="0" cy="42" rx="16" ry="9" fill="#a5f3fc" opacity=".55" stroke="#22d3ee" stroke-width="1.5" transform="rotate(-30 0 42)"/><ellipse cx="4" cy="66" rx="11" ry="6" fill="#f0abfc" opacity=".55" stroke="#e879f9" stroke-width="1.5" transform="rotate(25 4 66)"/>';
ajoute('dos', 'ailes-fee', 'Ailes de fée', 'epique', `<g${anim('c-battre')}>${fee}</g><g${anim('c-battre-d')}>${miroir(fee)}</g>${brille(-8, 28, 3, '#fff', anim('c-scintille'))}${brille(126, 80, 3, '#fff', anim('c-scintille', 2))}`);
const meca = '<rect x="-6" y="34" width="28" height="8" rx="4" fill="#94a3b8" transform="rotate(-25 20 40)"/><rect x="-10" y="46" width="32" height="8" rx="4" fill="#cbd5e1" transform="rotate(-10 20 50)"/><rect x="-6" y="58" width="28" height="8" rx="4" fill="#94a3b8" transform="rotate(8 20 62)"/><circle cx="20" cy="50" r="4" fill="#475569"/>';
ajoute('dos', 'ailes-robot', 'Ailes de robot', 'epique', `<g${anim('c-battre')}>${meca}</g><g${anim('c-battre-d')}>${miroir(meca)}</g>`);
const feu = '<path d="M20 50 Q0 40 -12 22 Q-4 38 -16 40 Q-6 48 -16 58 Q-4 56 -10 70 Q4 62 20 66 Z" fill="#f97316"/><path d="M20 53 Q6 46 -2 36 Q0 46 -8 50 Q2 54 -4 62 Q8 58 20 62 Z" fill="#facc15"/>';
ajoute('dos', 'ailes-feu', 'Ailes de feu', 'legendaire', `<g${anim('c-flamme')}>${feu}</g><g${anim('c-flamme', 2)}>${miroir(feu)}</g>`);
ajoute('dos', 'jetpack', 'Jetpack', 'epique',
  paire(`<g${anim('c-flamme')}><path d="M6 82 Q12 104 18 82 Z" fill="#f97316"/><path d="M9 82 Q12 96 15 82 Z" fill="#fde047"/></g>
   <rect x="4" y="38" width="16" height="44" rx="8" fill="#94a3b8" stroke="#475569" stroke-width="2"/><rect x="7" y="44" width="10" height="5" rx="2" fill="#ef4444"/>`));
[['chat', 'Queue de chat', '#27272a', 'rare'], ['diable', 'Queue de diablotin', '#dc2626', 'rare']].forEach(([id, nom, c, r]) => ajoute('dos', 'queue-' + id, nom, r,
  `<path d="M92 94 Q120 100 118 76 Q117 62 126 56" stroke="${c}" stroke-width="7" stroke-linecap="round" fill="none"/>
   ${id === 'diable' ? '<path d="M120 50 L134 52 L124 62 Z" fill="#dc2626"/>' : ''}`));
ajoute('dos', 'queue-renard', 'Queue de renard', 'epique',
  `<path d="M90 96 Q118 104 124 80 Q128 62 118 52 Q130 54 132 70 Q134 92 116 104 Q102 110 90 102 Z" fill="#ea580c"/>
   <path d="M118 52 Q130 54 132 70 Q126 62 120 60 Z" fill="#fff7ed"/>`);
ajoute('dos', 'queue-dragon', 'Queue de dragon', 'epique',
  `<path d="M90 96 Q122 104 124 80 Q125 66 132 60" stroke="#16a34a" stroke-width="9" stroke-linecap="round" fill="none"/>
   <path d="M108 99 L112 90 L116 98 Z M120 88 L127 82 L127 91 Z M124 72 L132 70 L127 78 Z" fill="#facc15"/>`);
ajoute('dos', 'arc-en-ciel', 'Arc-en-ciel', 'legendaire',
  ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#8b5cf6'].map((c, i) => `<path d="M${-4 + i * 5} 90 A${64 - i * 5} ${64 - i * 5} 0 0 1 ${124 - i * 5} 90" stroke="${c}" stroke-width="5" fill="none"/>`).join(''));

/* ===================== MAIN (main droite, vers 106, 76) ===================== */
ajoute('main', 'baguette', 'Baguette magique', 'rare',
  `<path d="M104 80 L117 52" stroke="#3f2a1d" stroke-width="3.5" stroke-linecap="round"/>
   ${etoile(118, 48, 8, '#facc15', ' stroke="#ca8a04" stroke-width="1"')}${brille(110, 38, 3, '#fff', anim('c-scintille'))}${brille(126, 60, 2.5, '#fde047', anim('c-scintille', 2))}`);
[['rouge', 'Ballon rouge', '#ef4444'], ['bleu', 'Ballon bleu', '#3b82f6'], ['vert', 'Ballon vert', '#22c55e']].forEach(([id, nom, c]) => ajoute('main', 'ballon-' + id, nom, 'commun',
  `<path d="M107 74 Q118 50 114 30" stroke="#71717a" stroke-width="1.2" fill="none"/>
   <g${anim('c-flotte')}><ellipse cx="114" cy="16" rx="11" ry="13" fill="${c}"/><path d="M111 30 L117 30 L114 27 Z" fill="${c}"/><ellipse cx="110" cy="11" rx="3" ry="4.5" fill="#fff" opacity=".45"/></g>`));
ajoute('main', 'ballon-coeur', 'Ballon cœur', 'rare',
  `<path d="M107 74 Q118 50 114 30" stroke="#71717a" stroke-width="1.2" fill="none"/><g${anim('c-flotte')}>${coeur(114, 18, 2, '#f43f5e')}</g>`);
ajoute('main', 'glace', 'Cornet de glace', 'commun',
  `<path d="M100 66 L112 66 L106 84 Z" fill="#d97706"/><path d="M102 69 L110 69 M103 73 L109 73" stroke="#92400e" stroke-width="1"/>
   <circle cx="106" cy="62" r="7" fill="#f9a8d4"/><circle cx="106" cy="53" r="6" fill="#fef3c7"/><circle cx="106" cy="46" r="2.5" fill="#dc2626"/>`);
[['bleue', 'Épée laser bleue', '#38bdf8', 'epique'], ['verte', 'Épée laser verte', '#4ade80', 'epique'], ['rouge', 'Épée laser rouge', '#f87171', 'epique']
].forEach(([id, nom, c, r]) => ajoute('main', 'laser-' + id, nom, r,
  `<rect x="102" y="14" width="9" height="56" rx="4.5" fill="${c}" opacity=".35"${anim('c-pulse')}/>
   <rect x="104" y="16" width="5" height="54" rx="2.5" fill="${c}"/><rect x="105.5" y="18" width="2" height="50" rx="1" fill="#fff" opacity=".8"/>
   <rect x="102.5" y="68" width="8" height="14" rx="2" fill="#71717a"/><rect x="102.5" y="72" width="8" height="2" fill="#27272a"/>`));
ajoute('main', 'fleur', 'Une fleur', 'commun',
  `<path d="M106 80 Q104 62 110 46" stroke="#16a34a" stroke-width="2.5" fill="none"/><ellipse cx="104" cy="62" rx="5" ry="2.2" fill="#22c55e" transform="rotate(-30 104 62)"/>
   ${fleur(110, 42, '#f472b6', 5)}`);
ajoute('main', 'drapeau', 'Drapeau </>', 'rare',
  `<path d="M106 82 L106 18" stroke="#a1a1aa" stroke-width="2.5" stroke-linecap="round"/>
   <path d="M106 18 L132 22 L106 34 Z" fill="#7c4dff"/>${txt(116, 29, '&lt;/&gt;', 7, '#fff')}`);
ajoute('main', 'cafe', 'Tasse de café', 'commun',
  `<path d="M100 64 L112 64 L111 80 Q106 83 101 80 Z" fill="#fafafa" stroke="#d4d4d8" stroke-width="1.2"/>
   <path d="M112 68 Q118 69 117 74 Q116 78 111 77" stroke="#d4d4d8" stroke-width="2" fill="none"/><ellipse cx="106" cy="64.5" rx="6" ry="1.6" fill="#78350f"/>
   <path d="M103 60 Q101 56 104 53 M108 60 Q106 55 109 51" stroke="#a1a1aa" stroke-width="1.5" stroke-linecap="round" fill="none"${anim('c-fumee')}/>`);
ajoute('main', 'loupe', 'Loupe à bugs', 'special',
  `<path d="M106 80 L113 64" stroke="#3f2a1d" stroke-width="4" stroke-linecap="round"/>
   <circle cx="117" cy="54" r="11" fill="rgba(186,230,253,.35)" stroke="#a1a1aa" stroke-width="3.5"/>
   <circle cx="117" cy="55" r="3.5" fill="#ef4444"/><circle cx="117" cy="51" r="1.8" fill="#18181b"/><path d="M117 52 L117 58" stroke="#18181b" stroke-width="1"/>`,
  { debloque: s => s.stats.corrigees >= 25, quoi: 'Corrige 25 erreurs en révision' });
ajoute('main', 'cle', 'Clé à molette', 'commun',
  `<path d="M105 82 L116 52" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
   <path d="M111 52 Q110 42 118 42 L116 48 L121 50 L124 45 Q127 54 118 56 Z" fill="#94a3b8"/>`);
ajoute('main', 'manette', 'Manette de jeu', 'rare',
  `<path d="M96 70 Q96 62 104 62 L114 62 Q122 62 122 70 Q124 82 117 82 Q113 82 112 77 L106 77 Q105 82 101 82 Q94 82 96 70 Z" fill="#3f3f46"/>
   <path d="M101 69 h6 M104 66 v6" stroke="#e4e4e7" stroke-width="2"/><circle cx="115" cy="67" r="1.8" fill="#ef4444"/><circle cx="118" cy="71" r="1.8" fill="#22c55e"/>`);
ajoute('main', 'trophee', 'Trophée', 'special',
  `<path d="M98 54 L116 54 L114 66 Q107 72 100 66 Z" fill="#facc15" stroke="#a16207" stroke-width="1.5"/>
   <path d="M98 56 Q91 57 93 62 Q95 66 100 65 M116 56 Q123 57 121 62 Q119 66 114 65" stroke="#a16207" stroke-width="2" fill="none"/>
   <rect x="105" y="69" width="4" height="7" fill="#a16207"/><rect x="100" y="76" width="14" height="5" rx="1.5" fill="#78350f"/>
   ${brille(118, 48, 3.5, '#fff', anim('c-scintille'))}`,
  { debloque: s => s.ligue.niveau >= 3, quoi: 'Atteins la ligue Saphir' });
ajoute('main', 'pinceau', 'Pinceau', 'commun',
  `<path d="M104 82 L114 54" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>
   <rect x="111" y="46" width="6" height="8" fill="#a1a1aa" transform="rotate(20 114 50)"/><path d="M113 46 Q116 34 119 40 Q120 45 117 48 Z" fill="#ec4899"/>`);
ajoute('main', 'serpent', 'Python apprivoisé', 'special',
  `<path d="M104 80 Q96 72 104 66 Q114 60 108 52 Q102 44 112 40" stroke="#3776ab" stroke-width="7" stroke-linecap="round" fill="none"/>
   <path d="M104 80 Q96 72 104 66 Q114 60 108 52 Q102 44 112 40" stroke="#ffd43b" stroke-width="2.5" stroke-linecap="round" fill="none" stroke-dasharray="3 5"/>
   <ellipse cx="114" cy="38" rx="6" ry="4.5" fill="#3776ab"/><circle cx="116" cy="36.5" r="1.3" fill="#fff"/><path d="M119 39 L123 40 M123 40 L125 38 M123 40 L125 42" stroke="#ef4444" stroke-width="1"/>`,
  { debloque: s => pc(s, 'python') >= 50, quoi: 'Fais la moitié du cours Python' });
ajoute('main', 'tasse-js', 'Tasse JS', 'special',
  `<path d="M99 62 L113 62 L112 80 Q106 83 100 80 Z" fill="#f7df1e" stroke="#ca8a04" stroke-width="1.2"/>
   <path d="M113 66 Q119 67 118 72 Q117 77 112 76" stroke="#ca8a04" stroke-width="2" fill="none"/>${txt(106, 75, 'JS', 8, '#27272a')}
   <path d="M103 58 Q101 54 104 51 M109 58 Q107 53 110 49" stroke="#a1a1aa" stroke-width="1.5" stroke-linecap="round" fill="none"${anim('c-fumee')}/>`,
  { debloque: s => pc(s, 'javascript') >= 50, quoi: 'Fais la moitié du cours JavaScript' });
ajoute('main', 'balise', 'Panneau </>', 'special',
  `<path d="M106 82 L106 56" stroke="#a1a1aa" stroke-width="3" stroke-linecap="round"/>
   <rect x="92" y="38" width="30" height="20" rx="4" fill="#e34c26" stroke="#9a3412" stroke-width="1.5"/>${txt(107, 52, '&lt;/&gt;', 10, '#fff')}`,
  { debloque: s => pc(s, 'html') >= 50, quoi: 'Fais la moitié du cours HTML & CSS' });
ajoute('main', 'sucette', 'Sucette géante', 'commun',
  `<path d="M106 82 L108 58" stroke="#fafafa" stroke-width="3" stroke-linecap="round"/>
   <circle cx="109" cy="48" r="11" fill="#f472b6"/>
   <path d="M109 48 m-3 0 a3 3 0 1 1 6 0 a6 6 0 1 1 -12 0 a9 9 0 1 1 18 0" stroke="#fff" stroke-width="2" fill="none"/>`);
ajoute('main', 'micro', 'Micro', 'rare',
  `<path d="M105 82 L110 62" stroke="#27272a" stroke-width="5" stroke-linecap="round"/>
   <circle cx="112" cy="55" r="7.5" fill="#a1a1aa" stroke="#52525b" stroke-width="1.5"/><path d="M107 52 L117 58 M107 57 L116 51" stroke="#52525b" stroke-width="1"/>`);
ajoute('main', 'parapluie', 'Parapluie', 'rare',
  `<path d="M108 24 L108 74 Q108 80 103 80" stroke="#52525b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
   <path d="M86 28 Q86 8 108 8 Q130 8 130 28 Q125 24 119 28 Q114 24 108 28 Q102 24 97 28 Q91 24 86 28 Z" fill="#8b5cf6"/>
   <path d="M108 8 Q100 16 97 28 M108 8 Q116 16 119 28" stroke="#6d28d9" stroke-width="1.2" fill="none"/>`);
ajoute('main', 'foot', 'Ballon de foot', 'commun',
  `<circle cx="110" cy="72" r="10" fill="#fafafa" stroke="#27272a" stroke-width="1.5"/>
   <path d="M110 67 L114 70 L112.5 75 L107.5 75 L106 70 Z" fill="#27272a"/><path d="M110 62 L110 67 M114 70 L119 68 M112.5 75 L115 80 M107.5 75 L105 80 M106 70 L101 68" stroke="#27272a" stroke-width="1.2"/>`);
ajoute('main', 'crayon', 'Crayon', 'commun',
  `<path d="M103 82 L116 52" stroke="#facc15" stroke-width="7" stroke-linecap="butt"/>
   <path d="M113.5 52.5 L118.5 54.5 L118 44 Z" fill="#fde68a"/><path d="M117 46.5 L118 44 L118.2 47.5 Z" fill="#27272a"/>
   <path d="M102 84 L104.5 78" stroke="#f472b6" stroke-width="7"/>`);
ajoute('main', 'livre', 'Livre de code', 'rare',
  `<rect x="98" y="58" width="20" height="25" rx="2" fill="#7c4dff" transform="rotate(-8 108 70)"/>
   <rect x="100" y="60" width="3" height="21" fill="#5b2ee0" transform="rotate(-8 108 70)"/>${txt(110, 74, '{ }', 8, '#fff', ' transform="rotate(-8 108 70)"')}`);
ajoute('main', 'fusee', 'Fusée jouet', 'rare',
  `<g transform="rotate(25 112 56)"><path d="M112 36 Q120 46 118 66 L106 66 Q104 46 112 36 Z" fill="#e5e7eb"/>
   <circle cx="112" cy="50" r="3.5" fill="#38bdf8" stroke="#64748b"/><path d="M106 58 L100 68 L106 66 Z M118 58 L124 68 L118 66 Z" fill="#ef4444"/>
   <path d="M108 66 Q112 78 116 66 Z" fill="#f97316"${anim('c-flamme')}/></g>`);
ajoute('main', 'cactus', 'Petit cactus', 'commun',
  `<path d="M100 72 L114 72 L112 84 L102 84 Z" fill="#c2410c"/>
   <rect x="103" y="52" width="8" height="21" rx="4" fill="#22c55e"/><path d="M103 62 Q97 62 98 54 M111 58 Q116 58 115 51" stroke="#22c55e" stroke-width="4" stroke-linecap="round" fill="none"/>
   <circle cx="107" cy="51" r="2.2" fill="#f472b6"/>`);

/* ===================== EFFETS ===================== */
[['violette', 'Aura violette', '#8b5cf6', 'rare'], ['verte', 'Aura verte', '#22c55e', 'rare'], ['rose', 'Aura rose', '#f472b6', 'rare'], ['bleue', 'Aura bleue', '#38bdf8', 'rare']
].forEach(([id, nom, c, r]) => ajoute('effet', 'aura-' + id, nom, r,
  `<g${anim('c-pulse')}><circle cx="60" cy="66" r="62" fill="${c}" opacity=".14"/><circle cx="60" cy="66" r="50" fill="${c}" opacity=".18"/></g>`, { derriere: true }));
ajoute('effet', 'aura-or', 'Aura dorée', 'special',
  `<g${anim('c-pulse')}><circle cx="60" cy="66" r="64" fill="#facc15" opacity=".16"/><circle cx="60" cy="66" r="52" fill="#fde047" opacity=".2"/></g>
   ${brille(4, 30, 4, '#fde047', anim('c-scintille'))}${brille(116, 40, 3.5, '#fde047', anim('c-scintille', 2))}`, { derriere: true, debloque: s => s.xp >= 5000, quoi: 'Gagne 5 000 XP' });
ajoute('effet', 'etincelles', 'Étincelles', 'commun',
  brille(6, 22, 5, '#fde047', anim('c-scintille')) + brille(114, 14, 4, '#fff', anim('c-scintille', 1)) + brille(118, 98, 4.5, '#fde047', anim('c-scintille', 2)) + brille(0, 90, 3.5, '#fff', anim('c-scintille', 3)));
ajoute('effet', 'coeurs', 'Cœurs flottants', 'rare',
  `<g${anim('c-monte')}>${coeur(6, 40, .9, '#f43f5e')}</g><g${anim('c-monte', 2)}>${coeur(116, 30, .75, '#f472b6')}</g><g${anim('c-monte', 3)}>${coeur(112, 90, .8, '#f43f5e')}</g>`);
ajoute('effet', 'notes', 'Notes de musique', 'rare',
  `<g${anim('c-monte')}>${txt(4, 46, '♪', 22, '#8b5cf6')}</g><g${anim('c-monte', 2)}>${txt(117, 34, '♫', 21, '#0ea5e9')}</g><g${anim('c-monte', 3)}>${txt(115, 98, '♪', 19, '#ec4899')}</g>`);
ajoute('effet', 'flammes', 'Flammes', 'special',
  [[22, 118, 1], [60, 124, 1.3], [98, 118, 1]].map(([x, y, s], i) => `<g${anim('c-flamme', i + 1)}><path d="M${x - 10 * s} ${y} Q${x - 9 * s} ${y - 16 * s} ${x} ${y - 26 * s} Q${x + 2 * s} ${y - 12 * s} ${x + 10 * s} ${y} Z" fill="#f97316" opacity=".85"/><path d="M${x - 5 * s} ${y} Q${x - 4 * s} ${y - 9 * s} ${x} ${y - 15 * s} Q${x + 2 * s} ${y - 7 * s} ${x + 5 * s} ${y} Z" fill="#fde047"/></g>`).join(''),
  { derriere: true, debloque: s => s.serieMax >= 30, quoi: 'Fais une série de 30 jours' });
ajoute('effet', 'binaire', 'Pluie binaire', 'epique',
  [[2, 20, '1'], [10, 46, '0'], [0, 74, '1'], [112, 16, '0'], [120, 50, '1'], [114, 82, '0'], [6, 104, '0'], [118, 110, '1']].map(([x, y, b], i) => `<g${anim('c-tombe', i % 4)}>${txt(x, y, b, 11, '#22c55e', ' font-family="JetBrains Mono, monospace"')}</g>`).join(''));
ajoute('effet', 'bulles', 'Bulles', 'commun',
  [[4, 60, 5], [12, 36, 3.5], [114, 70, 4.5], [108, 28, 3], [118, 104, 3.5]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="rgba(186,230,253,.3)" stroke="#0ea5e9" stroke-width="1.6"${anim('c-monte', i % 4)}/>`).join(''));
ajoute('effet', 'eclairs', 'Éclairs', 'epique',
  `<path d="M2 26 L12 26 L6 40 L16 40 L0 62 L6 44 L-2 44 Z" fill="#facc15"${anim('c-scintille')}/><path d="M112 54 L122 54 L116 68 L126 68 L110 90 L116 72 L108 72 Z" fill="#facc15"${anim('c-scintille', 2)}/>`);
ajoute('effet', 'flocons', 'Flocons de neige', 'rare',
  [[4, 30], [116, 20], [10, 92], [120, 84], [112, 120]].map(([x, y], i) => `<g${anim('c-tombe', i % 4)}><path d="M${x - 5} ${y} L${x + 5} ${y} M${x - 2.5} ${y - 4.3} L${x + 2.5} ${y + 4.3} M${x + 2.5} ${y - 4.3} L${x - 2.5} ${y + 4.3}" stroke="#e0f2fe" stroke-width="1.8" stroke-linecap="round"/></g>`).join(''));
ajoute('effet', 'confettis', 'Confettis', 'commun',
  [[4, 24, '#f43f5e', 20], [14, 50, '#facc15', -30], [2, 86, '#22c55e', 45], [112, 18, '#3b82f6', -15], [120, 56, '#a855f7', 30], [110, 96, '#f97316', -40], [118, 122, '#22d3ee', 10]]
    .map(([x, y, c, a], i) => `<g${anim('c-tombe', i % 4)}><rect x="${x - 3}" y="${y - 1.5}" width="6" height="3" rx="1" fill="${c}" transform="rotate(${a} ${x} ${y})"/></g>`).join(''));
ajoute('effet', 'lune', 'Lune et étoiles', 'special',
  `<path d="M114 8 A11 11 0 1 0 124 24 A9 9 0 1 1 114 8 Z" fill="#fde68a"/>${etoile(6, 20, 3.5, '#fde68a', anim('c-scintille'))}${etoile(4, 74, 2.5, '#fff', anim('c-scintille', 2))}${etoile(120, 70, 2.5, '#fff', anim('c-scintille', 3))}`,
  { debloque: s => !!s.stats.nuit, quoi: 'Fais une leçon après 21 h' });
ajoute('effet', 'orbite', 'Petite planète en orbite', 'legendaire',
  `<ellipse cx="60" cy="64" rx="64" ry="18" fill="none" stroke="#a78bfa" stroke-width="1" opacity=".5" transform="rotate(-12 60 64)"/>
   <g${anim('c-orbite')}><circle cx="124" cy="64" r="6" fill="#38bdf8"/><ellipse cx="124" cy="64" rx="10" ry="2.5" fill="none" stroke="#fde047" stroke-width="1.5" transform="rotate(-20 124 64)"/></g>`);
ajoute('effet', 'pixels', 'Pixels', 'commun',
  [[0, 30, '#22d3ee'], [8, 64, '#a855f7'], [-2, 98, '#f472b6'], [114, 24, '#4ade80'], [120, 62, '#facc15'], [112, 104, '#22d3ee']].map(([x, y, c], i) => `<rect x="${x}" y="${y}" width="5" height="5" fill="${c}"${anim('c-scintille', i % 4)}/>`).join(''));
ajoute('effet', 'feuilles', 'Feuilles d\'automne', 'rare',
  [[4, 26, '#f97316', 30], [118, 40, '#dc2626', -20], [8, 88, '#eab308', 60], [114, 106, '#ea580c', -45]].map(([x, y, c, a], i) => `<g${anim('c-tombe', i)}><ellipse cx="${x}" cy="${y}" rx="5.5" ry="3" fill="${c}" transform="rotate(${a} ${x} ${y})"/></g>`).join(''));
ajoute('effet', 'etoile-filante', 'Étoile filante', 'special',
  `<g${anim('c-filante')}><path d="M-6 6 L18 18" stroke="#fde68a" stroke-width="3" stroke-linecap="round" opacity=".6"/>${etoile(20, 19, 6, '#facc15')}</g>`,
  { debloque: s => s.serieMax >= 7, quoi: 'Fais une série de 7 jours' });
ajoute('effet', 'galaxie', 'Halo galaxie', 'legendaire',
  `<circle cx="60" cy="66" r="62" fill="#1e1b4b" opacity=".75"/><circle cx="60" cy="66" r="62" fill="none" stroke="#a78bfa" stroke-width="1.5" opacity=".6"/>
   ${[[10, 40], [22, 18], [100, 16], [112, 48], [8, 96], [110, 104], [40, 120], [86, 124]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.2 : 1.8}" fill="#fff"${anim('c-scintille', i % 4)}/>`).join('')}`,
  { derriere: true });
ajoute('effet', 'arc-cercle', 'Cercle arc-en-ciel', 'epique',
  `<g${anim('c-tourne')}>${['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#8b5cf6'].map((c, i) => `<path d="M60 66 L${f1(60 + 66 * Math.cos(i * Math.PI / 3))} ${f1(66 + 66 * Math.sin(i * Math.PI / 3))} A66 66 0 0 1 ${f1(60 + 66 * Math.cos((i + 1) * Math.PI / 3))} ${f1(66 + 66 * Math.sin((i + 1) * Math.PI / 3))} Z" fill="${c}" opacity=".22"/>`).join('')}</g>`,
  { derriere: true });

/* ===================== ÉCRANS (couleur et motif de l'écran) ===================== */
const ECRAN = { x: 26, y: 36, w: 68, h: 50 };
const lignesH = (c, op, pas = 4) => Array.from({ length: Math.floor(ECRAN.h / pas) - 1 }, (_, i) => `<path d="M28 ${ECRAN.y + pas * (i + 1)} H92" stroke="${c}" stroke-width="1" opacity="${op}"/>`).join('');
[['terminal', 'Écran terminal', '#0b2545', '', 'commun'], ['rose', 'Écran rose', '#4a0d2e', '', 'commun'], ['rouge', 'Écran rouge', '#450a0a', '', 'commun'],
 ['vert', 'Écran vert', '#052e16', '', 'commun'], ['marine', 'Écran marine', '#172554', '', 'commun'], ['cafe', 'Écran chocolat', '#292524', '', 'commun'],
 ['scanlines', 'Écran rétro', '#1d1733', lignesH('#fff', .08, 3), 'rare'],
 ['grille', 'Écran quadrillé', '#0f172a', lignesH('#38bdf8', .18, 6) + [38, 50, 60, 70, 82].map(x => `<path d="M${x} 38 V84" stroke="#38bdf8" stroke-width="1" opacity=".18"/>`).join(''), 'rare'],
 ['matrix', 'Écran Matrix', '#03140a', [[34, '1 0 1'], [52, '0 1'], [70, '1 1 0'], [86, '0']].map(([x, t], i) => txt(x, 44 + (i % 2) * 34, t, 6, '#22c55e', ' opacity=".35" font-family="JetBrains Mono, monospace"')).join(''), 'epique'],
 ['etoiles', 'Écran étoilé', '#0c0a2a', [[32, 42], [46, 80], [62, 40], [84, 44], [88, 78], [38, 66], [70, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1" fill="#fff" opacity=".7"/>`).join(''), 'rare'],
 ['coucher', 'Écran coucher de soleil', '#3b0a2a', '<path d="M27 74 H93 V78 H27 Z M28 80 H92 V83 H28 Z" fill="#f97316" opacity=".35"/><circle cx="60" cy="74" r="10" fill="#fb923c" opacity=".3"/>', 'epique'],
 ['ocean', 'Écran océan', '#082f49', '<path d="M28 74 Q36 70 44 74 T60 74 T76 74 T92 74" stroke="#38bdf8" stroke-width="2" fill="none" opacity=".35"/><path d="M30 80 Q38 76 46 80 T62 80 T78 80 T92 80" stroke="#38bdf8" stroke-width="2" fill="none" opacity=".25"/>', 'rare']
].forEach(([id, nom, fond, motif, r]) => ajoute('ecran', id, nom, r, '', { fond, motif }));

/* ===================== SPÉCIAUX débloqués : on vérifie qu'ils ont bien une condition ===================== */
OBJETS.forEach(o => { if (o.r === 'special' && !o.debloque) o.r = 'epique', o.prix = RARETES.epique.prix; });

/* ===================== COULEURS (les « tenues » de Bip : elles changent le corps) ===================== */
const NOUVELLES_COULEURS = [
  ['ciel', 'Ciel', '#38bdf8', '#0284c7', '#ffffff', 'commun'], ['menthe', 'Menthe', '#34d399', '#059669', '#ecfeff', 'commun'],
  ['citron', 'Citron', '#facc15', '#ca8a04', '#fef9c3', 'commun'], ['framboise', 'Framboise', '#e11d48', '#9f1239', '#fecdd3', 'commun'],
  ['corail', 'Corail', '#fb7185', '#e11d48', '#fff7ed', 'commun'], ['peche', 'Pêche', '#fdba74', '#ea580c', '#ffffff', 'commun'],
  ['lavande', 'Lavande', '#c4b5fd', '#8b5cf6', '#ffffff', 'commun'], ['ocean', 'Océan', '#0ea5e9', '#075985', '#a5f3fc', 'commun'],
  ['turquoise', 'Turquoise', '#2dd4bf', '#0f766e', '#fef08a', 'commun'], ['chocolat', 'Chocolat', '#92400e', '#5b2a06', '#fcd34d', 'commun'],
  ['cafe', 'Café au lait', '#c08457', '#7c4a24', '#fef3c7', 'commun'], ['neige', 'Neige', '#f1f5f9', '#94a3b8', '#38bdf8', 'rare'],
  ['charbon', 'Charbon', '#334155', '#0f172a', '#22c55e', 'rare'], ['acier', 'Acier', '#94a3b8', '#64748b', '#f87171', 'commun'],
  ['bronze', 'Bronze', '#b45309', '#78350f', '#fde68a', 'rare'], ['argent', 'Argent', '#cbd5e1', '#94a3b8', '#ffffff', 'rare'],
  ['platine', 'Platine', '#e2e8f0', '#a1a1aa', '#a78bfa', 'epique'], ['emeraude', 'Émeraude', '#10b981', '#047857', '#fef9c3', 'rare'],
  ['saphir', 'Saphir', '#2563eb', '#1e3a8a', '#93c5fd', 'rare'], ['rubis', 'Rubis', '#dc2626', '#7f1d1d', '#fecaca', 'rare'],
  ['amethyste', 'Améthyste', '#9333ea', '#581c87', '#f0abfc', 'rare'], ['jade', 'Jade', '#4ade80', '#16a34a', '#ffffff', 'commun'],
  ['galaxie', 'Galaxie', '#4c1d95', '#1e1b4b', '#f0abfc', 'epique'], ['aurore', 'Aurore', '#f0abfc', '#c026d3', '#fef08a', 'epique'],
  ['glace', 'Glace', '#a5f3fc', '#22d3ee', '#e0f2fe', 'rare'], ['citrouille', 'Citrouille', '#ea580c', '#9a3412', '#fde047', 'commun'],
  ['sapin', 'Sapin', '#166534', '#14532d', '#fca5a5', 'commun'], ['banane', 'Banane', '#fde047', '#eab308', '#f97316', 'commun'],
  ['myrtille', 'Myrtille', '#6366f1', '#3730a3', '#c7d2fe', 'commun'], ['pistache', 'Pistache', '#a3e635', '#65a30d', '#ffffff', 'commun'],
  ['rose-or', 'Rose doré', '#f9a8d4', '#be8a6b', '#ffffff', 'epique'], ['nuit-etoilee', 'Nuit étoilée', '#1e3a8a', '#172554', '#fde047', 'rare'],
  ['fantome', 'Fantôme', '#e5e7eb', '#9ca3af', '#a5f3fc', 'rare'], ['zombie', 'Zombie', '#84cc16', '#4d7c0f', '#ef4444', 'rare'],
  ['volcan', 'Volcan', '#7f1d1d', '#450a0a', '#fb923c', 'epique'], ['diamant', 'Diamant', '#bae6fd', '#38bdf8', '#ffffff', 'legendaire'],
  ['ombre', 'Ombre', '#18181b', '#000000', '#a855f7', 'legendaire'], ['soleil', 'Soleil', '#fbbf24', '#f97316', '#fffbeb', 'legendaire']
];
const TENUES = N.TENUES;
TENUES.forEach(t => { if (!t.r) t.r = t.prix >= 500 ? 'legendaire' : t.prix >= 250 ? 'rare' : 'commun'; });
NOUVELLES_COULEURS.forEach(([id, nom, corps, fonce, yeux, r]) => {
  if (!TENUES.some(t => t.id === id)) TENUES.push({ id, nom, prix: RARETES[r].prix, corps, fonce, yeux, r });
});

/* ===================== outils ===================== */
const PAR_ID = {};
OBJETS.forEach(o => { PAR_ID[o.id] = o; });
// tous les cosmétiques, couleurs comprises (pour la collection et la boîte surprise)
function tous() {
  return TENUES.map(t => ({ slot: 'couleur', id: t.id, nom: t.nom, r: t.r || 'commun', prix: t.prix, couleur: t })).concat(OBJETS);
}
function possede(s, id) {
  return (s.tenues || []).includes(id) || (s.cosm || []).includes(id);
}
function nbPossedes(s) {
  return tous().filter(o => possede(s, o.id)).length;
}
// les couches de dessin d'un « look » { tete, visage, cou, dos, main, effet, ecran }
function couches(look) {
  const o = {};
  EMPLACEMENTS.forEach(e => { const it = look && look[e.id] && PAR_ID[look[e.id]]; if (it && it.slot === e.id) o[e.id] = it; });
  return {
    derriere: (o.effet && o.effet.derriere ? o.effet.svg : '') + (o.dos ? o.dos.svg : ''),
    ecran: o.ecran ? o.ecran.fond : null,
    motifEcran: o.ecran ? o.ecran.motif || '' : '',
    antenne: !o.tete || !!o.tete.antenne,
    devant: (o.cou ? o.cou.svg : '') + (o.visage ? o.visage.svg : '') + (o.tete ? o.tete.svg : '') + (o.main ? `<g transform="translate(106 76) scale(1.2) translate(-106 -76)">${o.main.svg}</g>` : '') + (o.effet && !o.effet.derriere ? o.effet.svg : '')
  };
}
// les cosmétiques spéciaux que la sauvegarde mérite et n'a pas encore (on les ajoute dans app.js)
function aDebloquer(s) {
  return OBJETS.filter(o => o.debloque && !possede(s, o.id) && (() => { try { return o.debloque(s); } catch (e) { return false; } })());
}
// tirage de la boîte surprise : un cosmétique pas encore possédé (pas les spéciaux)
function tirage(s) {
  const reste = tous().filter(o => o.r !== 'special' && !possede(s, o.id));
  if (!reste.length) return null;
  const parR = {};
  reste.forEach(o => { (parR[o.r] = parR[o.r] || []).push(o); });
  const rs = Object.keys(parR), total = rs.reduce((n, r) => n + RARETES[r].poids, 0);
  let x = Math.random() * total, r = rs[0];
  for (const k of rs) { x -= RARETES[k].poids; if (x <= 0) { r = k; break; } }
  const liste = parR[r];
  return liste[Math.floor(Math.random() * liste.length)];
}

window.LINKCODE_COSM = { RARETES, ORDRE_RARETE, EMPLACEMENTS, OBJETS, PAR_ID, PRIX_SURPRISE, tous, possede, nbPossedes, couches, aDebloquer, tirage };
})();
