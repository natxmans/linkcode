/* Natx Code — cours JavaScript ⚡
   Les exercices « code » sont vraiment exécutés (console.log est capturé). */
window.NATX_COURS = window.NATX_COURS || [];
window.NATX_COURS.push({
  id: "javascript", nom: "JavaScript", emoji: "⚡", couleur: "#eab308", lang: "js",
  desc: "Le langage des sites web : boutons, animations, jeux dans le navigateur. Ton code s'exécute pour de vrai !",
  unites: [
  // ───────────── UNITÉ 1 ─────────────
  { titre: "Premiers pas", desc: "Afficher, calculer, commenter", lecons: [
    { titre: "console.log",
      cours: { texte: "En JavaScript, <code>console.log()</code> affiche un message dans la <b>console</b>.<br>Le texte se met entre guillemets, et on termine la ligne par un <code>;</code>.", code: 'console.log("Bonjour !");', sortie: "Bonjour !" },
      exos: [
        { t: "qcm", q: "Quelle instruction affiche un message en JavaScript ?", choix: ["console.log()", "print()", "echo()"], r: 0, mono: true },
        { t: "sortie", code: 'console.log("JS");', rep: ["JS"] },
        { t: "ordre", q: "Écris le code qui affiche Salut", rep: ["console", ".", "log", "(", '"Salut"', ")", ";"], pieges: ["print"] },
        { t: "trou", q: "Complète l'instruction", code: 'console.___("Coucou");', choix: ["log", "print", "write"], rep: ["log"] },
        { t: "code", q: "À toi ! Écris le code qui affiche Hello World", attendu: "Hello World", solution: 'console.log("Hello World");' },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'console.log("3 + 3");', choix: ["3 + 3", "6", '"3 + 3"'], r: 0, mono: true }
      ] },
    { titre: "Les calculs",
      cours: { texte: "Comme en maths : <code>+</code> <code>-</code> <code>*</code> <code>/</code>.<br>Et <code>%</code> donne le <b>reste</b> de la division.", code: 'console.log(6 * 7);\nconsole.log(17 % 5);', sortie: "42\n2" },
      exos: [
        { t: "sortie", code: 'console.log(9 + 1);', rep: ["10"] },
        { t: "sortie", code: 'console.log(20 / 4);', rep: ["5"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'console.log(10 % 3);', choix: ["1", "3", "3.33"], r: 0, mono: true, expl: "10 = 3 × 3 + 1 : le reste est 1." },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'console.log("2" + 2);', choix: ["22", "4", "Une erreur"], r: 0, mono: true, expl: "En JS, texte + nombre colle les deux : ça donne \"22\"." },
        { t: "code", q: "Affiche le résultat de 123 × 4 (laisse JavaScript calculer)", attendu: "492", doit: [{ re: "\\*", msg: "Utilise * pour que JavaScript fasse le calcul lui-même." }], solution: 'console.log(123 * 4);' },
        { t: "paires", paires: [["+", "additionner"], ["*", "multiplier"], ["/", "diviser"], ["%", "reste de la division"]] }
      ] },
    { titre: "Les commentaires",
      cours: { texte: "<code>//</code> crée un commentaire sur une ligne, <code>/* ... */</code> sur plusieurs lignes. JavaScript les ignore.<br><code>console.log()</code> peut aussi afficher plusieurs valeurs séparées par des <b>virgules</b>.", code: '// ceci est ignoré\nconsole.log("Score :", 50); // ici aussi', sortie: "Score : 50" },
      exos: [
        { t: "qcm", q: "Qu'affiche ce code ?", code: '// console.log("A");\nconsole.log("B");', choix: ["B", "A puis B", "Rien"], r: 0 },
        { t: "trou", q: "Transforme cette ligne en commentaire", code: '___ Mon premier programme', choix: ["//", "#", "<!--"], rep: ["//"] },
        { t: "sortie", code: 'console.log("A", "B");', rep: ["A B"] },
        { t: "qcm", q: "Lequel est un commentaire JavaScript ?", choix: ["/* note */", "# note", "<!-- note -->"], r: 0, mono: true },
        { t: "code", q: "Affiche deux lignes : Ligne 1, puis Ligne 2", attendu: "Ligne 1\nLigne 2", solution: 'console.log("Ligne 1");\nconsole.log("Ligne 2");' }
      ] }
  ] },
  // ───────────── UNITÉ 2 ─────────────
  { titre: "Les variables", desc: "let, const et les textes", lecons: [
    { titre: "let et const",
      cours: { texte: "On crée une variable avec <code>let</code> (elle pourra changer) ou <code>const</code> (elle ne changera jamais).", code: 'let score = 0;\nconst pseudo = "Bip";\nscore = score + 10;\nconsole.log(pseudo, score);', sortie: "Bip 10" },
      exos: [
        { t: "qcm", q: "Quel mot crée une variable qui ne peut pas changer ?", choix: ["const", "let", "change"], r: 0, mono: true },
        { t: "sortie", code: 'let x = 4;\nx = x * 3;\nconsole.log(x);', rep: ["12"] },
        { t: "qcm", q: "Que se passe-t-il ?", code: 'const a = 5;\na = 6;', choix: ["Une erreur : on ne peut pas changer une const", "a vaut 6", "a vaut 11"], r: 0 },
        { t: "trou", q: "Complète pour pouvoir enlever une vie", code: '___ vies = 3;\nvies = vies - 1;', choix: ["let", "const", "print"], rep: ["let"] },
        { t: "ordre", q: "Crée une variable niveau (qui pourra changer) qui vaut 1", rep: ["let", "niveau", "=", "1", ";"], pieges: ["const", "=="] },
        { t: "code", q: "Crée une variable pieces qui vaut 50, ajoute-lui 25, puis affiche-la", attendu: "75", doit: [{ re: "pieces", msg: "Utilise une variable qui s'appelle pieces." }], solution: 'let pieces = 50;\npieces = pieces + 25;\nconsole.log(pieces);' }
      ] },
    { titre: "Changer les valeurs",
      cours: { texte: "Des raccourcis pratiques :<br><code>x += 5</code> ajoute 5, <code>x -= 1</code> enlève 1, <code>x *= 2</code> double,<br>et <code>x++</code> ajoute 1.", code: 'let combo = 0;\ncombo++;\ncombo++;\ncombo += 10;\nconsole.log(combo);', sortie: "12" },
      exos: [
        { t: "sortie", code: 'let a = 10;\na -= 3;\nconsole.log(a);', rep: ["7"] },
        { t: "sortie", code: 'let n = 5;\nn++;\nconsole.log(n);', rep: ["6"] },
        { t: "paires", paires: [["x++", "ajoute 1"], ["x--", "enlève 1"], ["x *= 2", "double"], ["x += 5", "ajoute 5"]] },
        { t: "trou", q: "Double la valeur de p", code: 'let p = 8;\np ___ 2;', choix: ["*=", "+=", "="], rep: ["*="] },
        { t: "code", q: "xp vaut 100 (c'est déjà écrit). Ajoute 50 avec += puis affiche xp", depart: 'let xp = 100;\n', attendu: "150", doit: [{ re: "\\+=", msg: "Utilise += pour ajouter." }], solution: 'let xp = 100;\nxp += 50;\nconsole.log(xp);' },
        { t: "sortie", code: 'let v = 3;\nv--;\nv--;\nconsole.log(v);', rep: ["1"] }
      ] },
    { titre: "Textes et gabarits",
      cours: { texte: "Pour mettre des variables dans un texte, utilise des <b>backticks</b> <code>`</code> (touches AltGr + 7) et <code>${variable}</code>.<br>C'est un <b>gabarit</b> (template literal).", code: 'const nom = "Bip";\nconst age = 3;\nconsole.log(`${nom} a ${age} ans`);', sortie: "Bip a 3 ans" },
      exos: [
        { t: "sortie", code: 'const v = 3;\nconsole.log(`Vies : ${v}`);', rep: ["Vies : 3"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'console.log("Salut" + " " + "toi");', choix: ["Salut toi", "Saluttoi", "Salut + toi"], r: 0 },
        { t: "sortie", code: 'console.log("abc".length);', rep: ["3"], expl: ".length donne le nombre de caractères." },
        { t: "sortie", code: 'console.log("bip".toUpperCase());', rep: ["BIP"] },
        { t: "trou", q: "Complète pour afficher Niveau 7", code: 'const n = 7;\nconsole.log(`Niveau ___`);', choix: ["${n}", "{n}", "n"], rep: ["${n}"] },
        { t: "code", q: "pseudo vaut \"Neo\". Affiche Bienvenue Neo ! avec un gabarit", depart: 'const pseudo = "Neo";\n', attendu: "Bienvenue Neo !", doit: [{ re: "\\$\\{\\s*pseudo\\s*\\}", msg: "Utilise ${pseudo} dans un gabarit avec des backticks `." }], solution: 'const pseudo = "Neo";\nconsole.log(`Bienvenue ${pseudo} !`);' }
      ] }
  ] },
  // ───────────── UNITÉ 3 ─────────────
  { titre: "Les conditions", desc: "if, else et la logique", lecons: [
    { titre: "if et else",
      cours: { texte: "<code>if (condition) { … }</code> exécute le bloc si la condition est vraie, <code>else { … }</code> sinon.<br>En JS, on compare avec <code>===</code> (égal) et <code>!==</code> (différent).", code: 'let vies = 0;\nif (vies === 0) {\n  console.log("Game over");\n} else {\n  console.log("Continue !");\n}', sortie: "Game over" },
      exos: [
        { t: "sortie", code: 'let x = 8;\nif (x > 5) {\n  console.log("Grand");\n} else {\n  console.log("Petit");\n}', rep: ["Grand"] },
        { t: "qcm", q: "Comment teste-t-on l'égalité en JavaScript ?", choix: ["===", "=", "=>"], r: 0, mono: true },
        { t: "trou", q: "Affiche Parfait ! si score vaut 100", code: 'if (score ___ 100) {\n  console.log("Parfait !");\n}', choix: ["===", "=", "+="], rep: ["==="] },
        { t: "ordre", q: "Remets les lignes dans l'ordre", lignes: true, rep: ["if (pluie) {", '  console.log("Parapluie");', "} else {", '  console.log("Soleil");', "}"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'console.log(5 === "5");', choix: ["false", "true", "Une erreur"], r: 0, mono: true, expl: "=== vérifie aussi le type : le nombre 5 n'est pas le texte \"5\"." },
        { t: "code", q: "age vaut 14. Si age est supérieur ou égal à 13, affiche Accès OK, sinon affiche Trop jeune", depart: 'const age = 14;\n', attendu: "Accès OK", doit: [{ re: "if\\s*\\(", msg: "Utilise un if." }, { re: "else", msg: "Ajoute un else pour le cas « Trop jeune »." }], solution: 'const age = 14;\nif (age >= 13) {\n  console.log("Accès OK");\n} else {\n  console.log("Trop jeune");\n}' }
      ] },
    { titre: "else if, ET, OU",
      cours: { texte: "<code>else if</code> teste une autre condition.<br><code>&amp;&amp;</code> = ET, <code>||</code> = OU, <code>!</code> = NON.", code: 'const note = 12;\nif (note >= 16) {\n  console.log("Top");\n} else if (note >= 10) {\n  console.log("Bien");\n} else {\n  console.log("Courage");\n}', sortie: "Bien" },
      exos: [
        { t: "paires", paires: [["&&", "et"], ["||", "ou"], ["!", "non"], ["!==", "différent"]] },
        { t: "sortie", code: 'console.log(true && false);', rep: ["false"] },
        { t: "sortie", code: 'console.log(true || false);', rep: ["true"] },
        { t: "sortie", code: 'const t = 5;\nif (t > 20) {\n  console.log("Chaud");\n} else if (t > 10) {\n  console.log("Doux");\n} else {\n  console.log("Froid");\n}', rep: ["Froid"] },
        { t: "trou", q: "Affiche Week-end le samedi ou le dimanche", code: 'if (jour === "sam" ___ jour === "dim") {\n  console.log("Week-end");\n}', choix: ["||", "&&", "!"], rep: ["||"] },
        { t: "code", q: "nb vaut 7. Affiche Pair si nb est pair, sinon Impair (indice : nb % 2 === 0)", depart: 'const nb = 7;\n', attendu: "Impair", doit: [{ re: "%", msg: "Utilise % pour savoir si le nombre est pair." }], solution: 'const nb = 7;\nif (nb % 2 === 0) {\n  console.log("Pair");\n} else {\n  console.log("Impair");\n}' }
      ] }
  ] },
  // ───────────── UNITÉ 4 ─────────────
  { titre: "Boucles et tableaux", desc: "Répéter et ranger plein de valeurs", lecons: [
    { titre: "La boucle for",
      cours: { texte: "<code>for (let i = 0; i &lt; 3; i++) { … }</code><br>Trois parties : le <b>départ</b>, la <b>condition</b> pour continuer, et ce qu'on fait <b>après chaque tour</b>.", code: 'for (let i = 0; i < 3; i++) {\n  console.log(i);\n}', sortie: "0\n1\n2" },
      exos: [
        { t: "qcm", q: "Combien de fois s'affiche Yo ?", code: 'for (let i = 0; i < 4; i++) {\n  console.log("Yo");\n}', choix: ["4", "3", "5"], r: 0 },
        { t: "sortie", code: 'for (let i = 1; i <= 3; i++) {\n  console.log(i * 10);\n}', rep: ["10\n20\n30"] },
        { t: "trou", q: "Complète pour que i augmente de 1", code: 'for (let i = 0; i < 5; ___) {\n  console.log(i);\n}', choix: ["i++", "i--", "i"], rep: ["i++"] },
        { t: "qcm", q: "Que fait i++ à la fin de chaque tour ?", choix: ["Ajoute 1 à i", "Remet i à 0", "Arrête la boucle"], r: 0 },
        { t: "sortie", code: 'let s = 0;\nfor (let i = 1; i <= 4; i++) {\n  s += i;\n}\nconsole.log(s);', rep: ["10"], expl: "1 + 2 + 3 + 4 = 10" },
        { t: "code", q: "Affiche les nombres de 1 à 5 (un par ligne) avec une boucle for", attendu: "1\n2\n3\n4\n5", doit: [{ re: "for\\s*\\(", msg: "Utilise une boucle for." }], solution: 'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}' }
      ] },
    { titre: "La boucle while",
      cours: { texte: "<code>while (condition) { … }</code> répète <b>tant que</b> la condition est vraie.", code: 'let n = 3;\nwhile (n > 0) {\n  console.log(n);\n  n--;\n}\nconsole.log("Go !");', sortie: "3\n2\n1\nGo !" },
      exos: [
        { t: "sortie", code: 'let x = 1;\nwhile (x < 20) {\n  x *= 3;\n}\nconsole.log(x);', rep: ["27"], expl: "1 → 3 → 9 → 27. 27 n'est plus < 20 : stop." },
        { t: "qcm", q: "Que se passe-t-il ?", code: 'let a = 1;\nwhile (a > 0) {\n  a++;\n}', choix: ["Boucle infinie", "Ça s'arrête à 2", "Ça s'arrête à 10"], r: 0 },
        { t: "trou", q: "Complète la boucle", code: 'let vies = 3;\n___ (vies > 0) {\n  vies--;\n}', choix: ["while", "for", "if"], rep: ["while"] },
        { t: "ordre", q: "Remets les lignes dans l'ordre (le programme affiche 3)", lignes: true, rep: ["let n = 0;", "while (n < 3) {", "  n++;", "}", "console.log(n);"] },
        { t: "code", q: "Avec une boucle while, affiche 10, 20 et 30 (un par ligne)", attendu: "10\n20\n30", doit: [{ re: "while\\s*\\(", msg: "Utilise une boucle while." }], solution: 'let n = 10;\nwhile (n <= 30) {\n  console.log(n);\n  n += 10;\n}' }
      ] },
    { titre: "Les tableaux",
      cours: { texte: "Un <b>tableau</b> range plusieurs valeurs : <code>[1, 2, 3]</code>.<br>Le 1er élément est à l'index <b>0</b>. <code>.length</code> donne la taille, <code>.push()</code> ajoute à la fin.<br><code>for (const x of tableau)</code> parcourt chaque élément.", code: 'const fruits = ["pomme", "kiwi"];\nfruits.push("mangue");\nconsole.log(fruits[0]);\nconsole.log(fruits.length);', sortie: "pomme\n3" },
      exos: [
        { t: "sortie", code: 'const t = ["a", "b", "c"];\nconsole.log(t[2]);', rep: ["c"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'const n = [5, 10, 15, 20];\nconsole.log(n.length);', choix: ["4", "3", "20"], r: 0, mono: true },
        { t: "trou", q: "Ajoute une épée dans le sac", code: 'const sac = [];\nsac.___("épée");', choix: ["push", "append", "add"], rep: ["push"] },
        { t: "sortie", code: 'for (const f of ["x", "y"]) {\n  console.log(f);\n}', rep: ["x\ny"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'const t = [3, 6, 9];\nconsole.log(t[t.length - 1]);', choix: ["9", "6", "Une erreur"], r: 0, mono: true, expl: "t.length vaut 3, donc t[2] : le dernier élément." },
        { t: "code", q: "Le tableau notes est déjà créé. Affiche la somme de toutes les notes avec une boucle", depart: 'const notes = [12, 15, 9, 18];\n', attendu: "54", doit: [{ re: "for|while|forEach|reduce", msg: "Utilise une boucle pour additionner les notes." }], solution: 'const notes = [12, 15, 9, 18];\nlet total = 0;\nfor (const n of notes) {\n  total += n;\n}\nconsole.log(total);' }
      ] }
  ] },
  // ───────────── UNITÉ 5 ─────────────
  { titre: "Les fonctions", desc: "Ranger du code pour le réutiliser", lecons: [
    { titre: "Créer des fonctions",
      cours: { texte: "<code>function nom(paramètres) { … }</code> crée une fonction.<br><code>return</code> renvoie un résultat.", code: 'function double(n) {\n  return n * 2;\n}\nconsole.log(double(21));', sortie: "42" },
      exos: [
        { t: "sortie", code: 'function bip() {\n  console.log("bip");\n}\nbip();\nbip();', rep: ["bip\nbip"] },
        { t: "qcm", q: "Quel mot crée une fonction en JavaScript ?", choix: ["function", "def", "fn"], r: 0, mono: true },
        { t: "sortie", code: 'function aire(l, h) {\n  return l * h;\n}\nconsole.log(aire(3, 4));', rep: ["12"] },
        { t: "trou", q: "Complète pour renvoyer la somme", code: 'function somme(a, b) {\n  ___ a + b;\n}', choix: ["return", "console.log", "function"], rep: ["return"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'function f() {\n  return 5;\n  console.log("après");\n}\nconsole.log(f());', choix: ["5", "après puis 5", "5 puis après"], r: 0, expl: "Après return, la fonction s'arrête : la ligne suivante n'est jamais lue." },
        { t: "code", q: "Crée une fonction triple(n) qui renvoie n × 3, puis affiche triple(7)", attendu: "21", doit: [{ re: "function\\s+triple|triple\\s*=", msg: "Crée une fonction qui s'appelle triple." }, { re: "return", msg: "La fonction doit utiliser return." }], solution: 'function triple(n) {\n  return n * 3;\n}\nconsole.log(triple(7));' }
      ] },
    { titre: "Fonctions fléchées",
      cours: { texte: "Une écriture plus courte : la <b>fonction fléchée</b> <code>(n) =&gt; n * 2</code>.<br><code>tableau.forEach(…)</code> appelle une fonction pour chaque élément.", code: 'const carre = (n) => n * n;\nconsole.log(carre(5));', sortie: "25" },
      exos: [
        { t: "sortie", code: 'const plus1 = (x) => x + 1;\nconsole.log(plus1(9));', rep: ["10"] },
        { t: "qcm", q: "Laquelle est une fonction fléchée ?", choix: ["(a) => a + 1", "function => a", "a -> a + 1"], r: 0, mono: true },
        { t: "sortie", code: 'const salut = (nom) => `Salut ${nom}`;\nconsole.log(salut("Bip"));', rep: ["Salut Bip"] },
        { t: "sortie", code: '[1, 2, 3].forEach((n) => console.log(n * 2));', rep: ["2\n4\n6"] },
        { t: "paires", paires: [["function f() {}", "fonction classique"], ["(n) => n * 2", "fonction fléchée"], ["return", "renvoie une valeur"], ["f(4)", "appelle la fonction"]] },
        { t: "code", q: "Crée une fonction fléchée moitie qui renvoie n / 2, puis affiche moitie(50)", attendu: "25", doit: [{ re: "=>", msg: "Utilise une fonction fléchée avec =>." }], solution: 'const moitie = (n) => n / 2;\nconsole.log(moitie(50));' }
      ] }
  ] }
  ]
});
