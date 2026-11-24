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
      ] },
    { titre: "Les types de valeurs",
      cours: { texte: "Chaque valeur a un <b>type</b> : <code>\"texte\"</code> (string), <code>42</code> (number), <code>true</code> / <code>false</code> (boolean).<br><code>typeof</code> donne le type d'une valeur.", code: 'console.log(typeof "Bip");\nconsole.log(typeof 42);\nconsole.log(typeof true);', sortie: "string\nnumber\nboolean" },
      exos: [
        { t: "sortie", code: 'console.log(typeof 3.5);', rep: ["number"] },
        { t: "sortie", code: 'console.log(typeof "7");', rep: ["string"], expl: "Entre guillemets, même un chiffre est du texte." },
        { t: "qcm", q: "Quel est le type de false ?", choix: ["boolean", "string", "number"], r: 0, mono: true },
        { t: "paires", paires: [['"salut"', "string"], ["12", "number"], ["true", "boolean"], ["typeof", "donne le type"]] },
        { t: "sortie", code: 'console.log(Number("5") + 1);', rep: ["6"], expl: "Number() transforme un texte en nombre." },
        { t: "code", q: "Affiche le type de la valeur 100 avec typeof", attendu: "number", doit: [{ re: "typeof", msg: "Utilise typeof." }], solution: 'console.log(typeof 100);' }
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
      ] },
    { titre: "Les nombres",
      cours: { texte: "L'objet <code>Math</code> a plein d'outils :<br><code>Math.round()</code> arrondit au plus proche, <code>Math.floor()</code> en dessous, <code>Math.ceil()</code> au-dessus,<br><code>Math.abs()</code> enlève le signe moins.", code: 'console.log(Math.round(4.6));\nconsole.log(Math.floor(4.6));\nconsole.log(Math.ceil(4.1));', sortie: "5\n4\n5" },
      exos: [
        { t: "sortie", code: 'console.log(Math.round(2.4));', rep: ["2"] },
        { t: "sortie", code: 'console.log(Math.floor(9.99));', rep: ["9"] },
        { t: "sortie", code: 'console.log(Math.abs(-7));', rep: ["7"] },
        { t: "paires", paires: [["Math.round", "arrondi au plus proche"], ["Math.floor", "arrondi en dessous"], ["Math.ceil", "arrondi au-dessus"], ["Math.abs", "sans le signe moins"]] },
        { t: "sortie", code: 'console.log((3.14159).toFixed(2));', rep: ["3.14"], expl: ".toFixed(2) garde 2 chiffres après la virgule (et donne un texte)." },
        { t: "code", q: "Affiche 7.8 arrondi au plus proche", attendu: "8", doit: [{ re: "Math\\.round", msg: "Utilise Math.round." }], solution: 'console.log(Math.round(7.8));' }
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
      ] },
    { titre: "Le switch",
      cours: { texte: "<code>switch</code> compare une valeur à plusieurs <code>case</code>.<br>N'oublie pas <code>break</code> à la fin de chaque cas ! Et <code>default</code> sert quand aucun cas ne correspond.", code: 'const jour = "sam";\nswitch (jour) {\n  case "sam":\n  case "dim":\n    console.log("Week-end");\n    break;\n  default:\n    console.log("École");\n}', sortie: "Week-end" },
      exos: [
        { t: "sortie", code: 'const n = 2;\nswitch (n) {\n  case 1:\n    console.log("un");\n    break;\n  case 2:\n    console.log("deux");\n    break;\n}', rep: ["deux"] },
        { t: "sortie", code: 'const c = "vert";\nswitch (c) {\n  case "rouge":\n    console.log("Stop");\n    break;\n  default:\n    console.log("Go");\n}', rep: ["Go"] },
        { t: "qcm", q: "À quoi sert default ?", choix: ["Au cas où aucun autre cas ne correspond", "Au premier cas", "À arrêter le switch"], r: 0 },
        { t: "qcm", q: "Attention, il n'y a pas de break ! Qu'affiche ce code ?", code: 'const x = 1;\nswitch (x) {\n  case 1:\n    console.log("A");\n  case 2:\n    console.log("B");\n}', choix: ["A puis B", "A", "B"], r: 0, expl: "Sans break, JavaScript continue dans le cas suivant !" },
        { t: "trou", q: "Complète pour sortir du switch", code: 'case "nuit":\n  console.log("Dodo");\n  ___;', choix: ["break", "stop", "exit"], rep: ["break"] },
        { t: "code", q: "note vaut \"A\". Avec un switch, affiche Super si note vaut \"A\", sinon Continue", depart: 'const note = "A";\n', attendu: "Super", doit: [{ re: "switch", msg: "Utilise un switch." }], solution: 'const note = "A";\nswitch (note) {\n  case "A":\n    console.log("Super");\n    break;\n  default:\n    console.log("Continue");\n}' }
      ] },
    { titre: "La condition en une ligne",
      cours: { texte: "L'opérateur <b>ternaire</b> fait un if/else en une seule ligne :<br><code>condition ? siVrai : siFaux</code>", code: 'const age = 15;\nconst texte = age >= 18 ? "Majeur" : "Mineur";\nconsole.log(texte);', sortie: "Mineur" },
      exos: [
        { t: "sortie", code: 'const x = 10;\nconsole.log(x > 5 ? "grand" : "petit");', rep: ["grand"] },
        { t: "sortie", code: 'const pv = 0;\nconsole.log(pv > 0 ? "Vivant" : "KO");', rep: ["KO"] },
        { t: "qcm", q: "Laquelle est une condition ternaire ?", choix: ["a > b ? a : b", "a > b : a ? b", "if a > b ? a"], r: 0, mono: true },
        { t: "sortie", code: 'const n = 7;\nconsole.log(n % 2 === 0 ? "pair" : "impair");', rep: ["impair"] },
        { t: "trou", q: "Complète le ternaire", code: 'const msg = score >= 10 ___ "Gagné" : "Perdu";', choix: ["?", ":", "&&"], rep: ["?"] },
        { t: "code", q: "vies vaut 2. Avec un ternaire, affiche Encore en vie si vies > 0, sinon Game over", depart: 'const vies = 2;\n', attendu: "Encore en vie", doit: [{ re: "\\?", msg: "Utilise l'opérateur ternaire ? :" }], solution: 'const vies = 2;\nconsole.log(vies > 0 ? "Encore en vie" : "Game over");' }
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
      ] },
    { titre: "Méthodes des tableaux",
      cours: { texte: "<code>.includes(x)</code> : le tableau contient-il x ?<br><code>.indexOf(x)</code> : à quelle position est x ?<br><code>.join(\" + \")</code> : colle tout en un seul texte. <code>.pop()</code> retire le dernier.", code: 'const sac = ["épée", "arc"];\nconsole.log(sac.includes("arc"));\nconsole.log(sac.indexOf("épée"));\nconsole.log(sac.join(" + "));', sortie: "true\n0\népée + arc" },
      exos: [
        { t: "sortie", code: 'console.log([1, 2, 3].includes(5));', rep: ["false"] },
        { t: "sortie", code: 'console.log(["a", "b", "c"].indexOf("c"));', rep: ["2"] },
        { t: "sortie", code: 'console.log(["x", "y"].join("-"));', rep: ["x-y"] },
        { t: "sortie", code: 'const t = [4, 5, 6];\nt.pop();\nconsole.log(t.length);', rep: ["2"] },
        { t: "paires", paires: [[".includes(x)", "contient x ?"], [".indexOf(x)", "position de x"], [".join(\"-\")", "colle en un texte"], [".pop()", "retire le dernier"]] },
        { t: "code", q: "Le tableau amis est déjà créé. Affiche true s'il contient \"Bip\" (avec includes)", depart: 'const amis = ["Zoé", "Bip", "Max"];\n', attendu: "true", doit: [{ re: "includes", msg: "Utilise .includes()." }], solution: 'const amis = ["Zoé", "Bip", "Max"];\nconsole.log(amis.includes("Bip"));' }
      ] },
    { titre: "Parcourir avec les positions",
      cours: { texte: "Pour parcourir un tableau avec les positions : <code>for (let i = 0; i &lt; t.length; i++)</code>.<br><code>t[i]</code> est l'élément à la position i.", code: 'const t = ["a", "b", "c"];\nfor (let i = 0; i < t.length; i++) {\n  console.log(i, t[i]);\n}', sortie: "0 a\n1 b\n2 c" },
      exos: [
        { t: "sortie", code: 'const n = [2, 4, 6];\nfor (let i = 0; i < n.length; i++) {\n  console.log(n[i] / 2);\n}', rep: ["1\n2\n3"] },
        { t: "sortie", code: 'const t = [3, 8, 1];\nlet max = t[0];\nfor (const x of t) {\n  if (x > max) max = x;\n}\nconsole.log(max);', rep: ["8"] },
        { t: "qcm", q: "Pourquoi i < t.length et pas i <= t.length ?", choix: ["La dernière position est length - 1", "Pour aller plus vite", "C'est pareil"], r: 0 },
        { t: "sortie", code: 'const mots = ["chat", "ours"];\nfor (const m of mots) {\n  console.log(m.length);\n}', rep: ["4\n4"] },
        { t: "trou", q: "Parcours tout le tableau", code: 'for (let i = 0; i < notes.___; i++) {\n  console.log(notes[i]);\n}', choix: ["length", "size", "count"], rep: ["length"] },
        { t: "code", q: "Le tableau nombres est déjà créé. Affiche chaque nombre multiplié par 10 (un par ligne)", depart: 'const nombres = [1, 2, 3];\n', attendu: "10\n20\n30", doit: [{ re: "for|forEach|map", msg: "Utilise une boucle." }], solution: 'const nombres = [1, 2, 3];\nfor (const n of nombres) {\n  console.log(n * 10);\n}' }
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
      ] },
    { titre: "Des fonctions qui s'entraident",
      cours: { texte: "Une fonction peut en <b>appeler une autre</b> : on découpe un gros problème en petits morceaux faciles !", code: 'function carre(n) {\n  return n * n;\n}\nfunction somme2Carres(a, b) {\n  return carre(a) + carre(b);\n}\nconsole.log(somme2Carres(3, 4));', sortie: "25" },
      exos: [
        { t: "sortie", code: 'function double(x) {\n  return x * 2;\n}\nfunction quadruple(x) {\n  return double(double(x));\n}\nconsole.log(quadruple(5));', rep: ["20"] },
        { t: "sortie", code: 'const plus = (a, b) => a + b;\nconst fois = (a, b) => a * b;\nconsole.log(fois(plus(1, 2), 4));', rep: ["12"] },
        { t: "qcm", q: "Pourquoi découper en petites fonctions ?", choix: ["Le code est plus facile à lire et à réutiliser", "Le code va forcément plus vite", "C'est obligatoire"], r: 0 },
        { t: "sortie", code: 'function salut(nom) {\n  return "Salut " + nom;\n}\nfunction crier(texte) {\n  return texte.toUpperCase() + " !";\n}\nconsole.log(crier(salut("bip")));', rep: ["SALUT BIP !"] },
        { t: "qcm", q: "Que renvoie une fonction sans return ?", code: 'function f() {\n  const x = 5;\n}\nconsole.log(f());', choix: ["undefined", "5", "0"], r: 0, mono: true },
        { t: "code", q: "Crée une fonction moyenne(a, b) qui renvoie (a + b) / 2, puis affiche moyenne(12, 18)", attendu: "15", doit: [{ re: "moyenne", msg: "Crée une fonction qui s'appelle moyenne." }, { re: "return|=>", msg: "La fonction doit renvoyer le résultat." }], solution: 'function moyenne(a, b) {\n  return (a + b) / 2;\n}\nconsole.log(moyenne(12, 18));' }
      ] }
  ] },
  // ───────────── UNITÉ 6 ─────────────
  { titre: "Les textes", desc: "Couper, chercher, transformer", lecons: [
    { titre: "Méthodes des textes",
      cours: { texte: "<code>.toUpperCase()</code> / <code>.toLowerCase()</code> : majuscules / minuscules.<br><code>.includes(x)</code> : le texte contient-il x ? <code>.length</code> : nombre de caractères.<br><code>texte[0]</code> : la 1re lettre.", code: 'const mot = "Robot";\nconsole.log(mot.toLowerCase());\nconsole.log(mot.includes("bot"));\nconsole.log(mot[0]);', sortie: "robot\ntrue\nR" },
      exos: [
        { t: "sortie", code: 'console.log("js".toUpperCase());', rep: ["JS"] },
        { t: "sortie", code: 'console.log("bonjour".includes("jour"));', rep: ["true"] },
        { t: "sortie", code: 'console.log("Natx"[3]);', rep: ["x"] },
        { t: "sortie", code: 'console.log("Hello".length);', rep: ["5"] },
        { t: "trou", q: "Mets le texte en minuscules", code: 'console.log("SALUT".___());', choix: ["toLowerCase", "lower", "small"], rep: ["toLowerCase"] },
        { t: "code", q: "pseudo vaut \"bip\". Affiche-le en majuscules", depart: 'const pseudo = "bip";\n', attendu: "BIP", doit: [{ re: "toUpperCase", msg: "Utilise .toUpperCase()." }], solution: 'const pseudo = "bip";\nconsole.log(pseudo.toUpperCase());' }
      ] },
    { titre: "Découper et assembler",
      cours: { texte: "<code>.split(\" \")</code> coupe un texte en tableau, <code>.join(\" \")</code> fait l'inverse.<br><code>.slice(a, b)</code> prend un morceau (de a à b, b exclu), <code>.replace(a, b)</code> remplace.", code: 'const phrase = "le robot code";\nconsole.log(phrase.split(" ").length);\nconsole.log(phrase.slice(3, 8));\nconsole.log(phrase.replace("code", "danse"));', sortie: "3\nrobot\nle robot danse" },
      exos: [
        { t: "sortie", code: 'console.log("a,b,c".split(",").length);', rep: ["3"] },
        { t: "sortie", code: 'console.log("Bonjour".slice(0, 3));', rep: ["Bon"] },
        { t: "sortie", code: 'console.log("chat".replace("ch", "r"));', rep: ["rat"] },
        { t: "sortie", code: 'console.log(["J", "S"].join(""));', rep: ["JS"] },
        { t: "qcm", q: "Que donne \"salut\".split(\"\") ?", choix: ["Un tableau de 5 lettres", "Le texte salut", "Le nombre 5"], r: 0 },
        { t: "code", q: "Affiche le mot \"robot\" à l'envers (indice : split(\"\"), reverse(), join(\"\"))", attendu: "tobor", doit: [{ re: "reverse", msg: "Utilise .reverse() sur le tableau de lettres." }], solution: 'console.log("robot".split("").reverse().join(""));' }
      ] },
    { titre: "Nettoyer les textes",
      cours: { texte: "<code>.trim()</code> enlève les espaces au début et à la fin.<br><code>.startsWith(x)</code> / <code>.endsWith(x)</code> : commence / finit par x ?<br><code>.repeat(n)</code> répète le texte n fois.", code: 'console.log("  bip  ".trim());\nconsole.log("natx.fun".endsWith(".fun"));\nconsole.log("ha".repeat(3));', sortie: "bip\ntrue\nhahaha" },
      exos: [
        { t: "sortie", code: 'console.log("abc".repeat(2));', rep: ["abcabc"] },
        { t: "sortie", code: 'console.log("Bonjour".startsWith("Bon"));', rep: ["true"] },
        { t: "sortie", code: 'console.log("  x  ".trim().length);', rep: ["1"] },
        { t: "paires", paires: [[".trim()", "enlève les espaces autour"], [".startsWith(x)", "commence par x ?"], [".endsWith(x)", "finit par x ?"], [".repeat(n)", "répète n fois"]] },
        { t: "trou", q: "Vérifie que le fichier est une image .png", code: 'if (fichier.___(".png")) {\n  console.log("Image !");\n}', choix: ["endsWith", "startsWith", "trim"], rep: ["endsWith"] },
        { t: "code", q: "Affiche une ligne de 10 tirets (-) avec repeat", attendu: "----------", doit: [{ re: "repeat", msg: "Utilise .repeat()." }], solution: 'console.log("-".repeat(10));' }
      ] }
  ] },
  // ───────────── UNITÉ 7 ─────────────
  { titre: "Les objets", desc: "Ranger des infos avec des noms", lecons: [
    { titre: "Créer un objet",
      cours: { texte: "Un <b>objet</b> range des infos avec des <b>propriétés</b> : <code>{ nom: \"Bip\", niveau: 3 }</code>.<br>On lit une propriété avec un point : <code>perso.nom</code>.", code: 'const perso = { nom: "Bip", niveau: 3, robot: true };\nconsole.log(perso.nom);\nconsole.log(perso.niveau + 1);', sortie: "Bip\n4" },
      exos: [
        { t: "sortie", code: 'const chat = { nom: "Moka", age: 2 };\nconsole.log(chat.age);', rep: ["2"] },
        { t: "qcm", q: "Lequel est un objet JavaScript ?", choix: ["{ pv: 100 }", "[100]", '"pv: 100"'], r: 0, mono: true },
        { t: "sortie", code: 'const o = { a: 5, b: 7 };\nconsole.log(o.a + o.b);', rep: ["12"] },
        { t: "sortie", code: 'const voiture = { marque: "Kart" };\nconsole.log(voiture["marque"]);', rep: ["Kart"], expl: "On peut aussi lire une propriété avec des crochets et son nom entre guillemets." },
        { t: "trou", q: "Lis le score du joueur", code: 'const joueur = { pseudo: "Neo", score: 42 };\nconsole.log(joueur___score);', choix: [".", ":", "->"], rep: ["."] },
        { t: "code", q: "Crée un objet livre avec titre \"Le robot\" et pages 120, puis affiche son titre", attendu: "Le robot", doit: [{ re: "\\{", msg: "Crée un objet avec { }." }, { re: "\\.titre|\\[\"titre\"\\]", msg: "Affiche livre.titre." }], solution: 'const livre = { titre: "Le robot", pages: 120 };\nconsole.log(livre.titre);' }
      ] },
    { titre: "Modifier un objet",
      cours: { texte: "On change une propriété avec <code>objet.prop = valeur</code>, et on en ajoute une nouvelle de la même façon.<br><code>Object.keys(objet)</code> donne la liste des noms de propriétés.", code: 'const hero = { pv: 10 };\nhero.pv -= 3;\nhero.arme = "épée";\nconsole.log(hero.pv, hero.arme);\nconsole.log(Object.keys(hero).length);', sortie: "7 épée\n2" },
      exos: [
        { t: "sortie", code: 'const o = { x: 1 };\no.x = 9;\nconsole.log(o.x);', rep: ["9"] },
        { t: "sortie", code: 'const o = {};\no.nom = "Bip";\nconsole.log(o.nom);', rep: ["Bip"] },
        { t: "sortie", code: 'const o = { a: 1, b: 2, c: 3 };\nconsole.log(Object.keys(o).length);', rep: ["3"] },
        { t: "qcm", q: "Même avec const, peut-on changer une propriété d'un objet ?", choix: ["Oui : const empêche seulement de remplacer tout l'objet", "Non, jamais", "Seulement les nombres"], r: 0 },
        { t: "sortie", code: 'const p = { niveau: 1 };\np.niveau++;\np.niveau++;\nconsole.log(p.niveau);', rep: ["3"] },
        { t: "code", q: "L'objet perso est déjà créé. Ajoute-lui 50 pièces puis affiche perso.pieces", depart: 'const perso = { pieces: 100 };\n', attendu: "150", doit: [{ re: "pieces\\s*(\\+=|=\\s*perso\\.pieces\\s*\\+)", msg: "Ajoute 50 à perso.pieces." }], solution: 'const perso = { pieces: 100 };\nperso.pieces += 50;\nconsole.log(perso.pieces);' }
      ] },
    { titre: "Tableaux d'objets",
      cours: { texte: "On peut ranger des objets <b>dans un tableau</b> : parfait pour une liste de joueurs, de films, de produits…", code: 'const joueurs = [\n  { nom: "Léa", score: 12 },\n  { nom: "Tom", score: 9 }\n];\nfor (const j of joueurs) {\n  console.log(j.nom, j.score);\n}', sortie: "Léa 12\nTom 9" },
      exos: [
        { t: "sortie", code: 'const t = [{ n: 1 }, { n: 2 }];\nconsole.log(t[1].n);', rep: ["2"] },
        { t: "sortie", code: 'const items = [{ prix: 3 }, { prix: 5 }];\nlet total = 0;\nfor (const i of items) total += i.prix;\nconsole.log(total);', rep: ["8"] },
        { t: "qcm", q: "Comment lire le nom du premier joueur ?", choix: ["joueurs[0].nom", "joueurs.nom[0]", "joueurs(0).nom"], r: 0, mono: true },
        { t: "sortie", code: 'const amis = [{ nom: "Zoé" }, { nom: "Max" }];\nconsole.log(amis.length);', rep: ["2"] },
        { t: "trou", q: "Affiche le nom de chaque animal", code: 'for (const a of animaux) {\n  console.log(a___nom);\n}', choix: [".", "[", "->"], rep: ["."] },
        { t: "code", q: "Le tableau films est déjà créé. Affiche le titre de chaque film (un par ligne)", depart: 'const films = [{ titre: "A" }, { titre: "B" }];\n', attendu: "A\nB", doit: [{ re: "for|forEach|map", msg: "Utilise une boucle." }], solution: 'const films = [{ titre: "A" }, { titre: "B" }];\nfor (const f of films) {\n  console.log(f.titre);\n}' }
      ] }
  ] },
  // ───────────── UNITÉ 8 ─────────────
  { titre: "Tableaux pro", desc: "map, filter, find et reduce", lecons: [
    { titre: "map : tout transformer",
      cours: { texte: "<code>.map(fonction)</code> crée un <b>nouveau tableau</b> en transformant chaque élément.", code: 'const n = [1, 2, 3];\nconst doubles = n.map((x) => x * 2);\nconsole.log(doubles.join(", "));', sortie: "2, 4, 6" },
      exos: [
        { t: "sortie", code: 'console.log([1, 2, 3].map((x) => x + 10).join(" "));', rep: ["11 12 13"] },
        { t: "sortie", code: 'console.log(["a", "b"].map((l) => l.toUpperCase()).join(""));', rep: ["AB"] },
        { t: "qcm", q: "Que renvoie map ?", choix: ["Un nouveau tableau de même taille", "Un seul nombre", "true ou false"], r: 0 },
        { t: "sortie", code: 'const prix = [10, 20];\nconst promo = prix.map((p) => p / 2);\nconsole.log(promo[1]);', rep: ["10"] },
        { t: "trou", q: "Mets tous les nombres au carré", code: 'const carres = n.___((x) => x * x);', choix: ["map", "filter", "find"], rep: ["map"] },
        { t: "code", q: "Avec map, fais le tableau des longueurs des mots, puis affiche-le avec .join(\",\")", depart: 'const mots = ["chat", "ours", "papillon"];\n', attendu: "4,4,8", doit: [{ re: "\\.map", msg: "Utilise .map()." }], solution: 'const mots = ["chat", "ours", "papillon"];\nconsole.log(mots.map((m) => m.length).join(","));' }
      ] },
    { titre: "filter : trier",
      cours: { texte: "<code>.filter(fonction)</code> garde seulement les éléments pour lesquels la fonction renvoie <code>true</code>.", code: 'const notes = [8, 15, 11, 6];\nconst bonnes = notes.filter((n) => n >= 10);\nconsole.log(bonnes.join(" "));', sortie: "15 11" },
      exos: [
        { t: "sortie", code: 'console.log([1, 2, 3, 4].filter((x) => x % 2 === 0).join(","));', rep: ["2,4"] },
        { t: "sortie", code: 'console.log(["ok", "non", "oui"].filter((m) => m.length === 3).length);', rep: ["2"] },
        { t: "qcm", q: "Que renvoie filter ?", choix: ["Un tableau avec seulement les éléments gardés", "Le premier élément trouvé", "Un nombre"], r: 0 },
        { t: "sortie", code: 'const ages = [10, 14, 18, 21];\nconsole.log(ages.filter((a) => a >= 18).length);', rep: ["2"] },
        { t: "trou", q: "Garde seulement les nombres positifs", code: 'const positifs = t.___((x) => x > 0);', choix: ["filter", "map", "join"], rep: ["filter"] },
        { t: "code", q: "Avec filter, garde les mots qui contiennent la lettre \"a\" et affiche-les avec .join(\" \")", depart: 'const mots = ["chat", "ours", "lapin", "loup"];\n', attendu: "chat lapin", doit: [{ re: "\\.filter", msg: "Utilise .filter()." }], solution: 'const mots = ["chat", "ours", "lapin", "loup"];\nconsole.log(mots.filter((m) => m.includes("a")).join(" "));' }
      ] },
    { titre: "find, some et every",
      cours: { texte: "<code>.find()</code> renvoie le <b>premier</b> élément qui correspond.<br><code>.some()</code> : au moins un correspond ? <code>.every()</code> : tous correspondent ?", code: 'const t = [3, 8, 12];\nconsole.log(t.find((x) => x > 5));\nconsole.log(t.some((x) => x > 10));\nconsole.log(t.every((x) => x > 5));', sortie: "8\ntrue\nfalse" },
      exos: [
        { t: "sortie", code: 'console.log([1, 5, 9].find((x) => x > 4));', rep: ["5"] },
        { t: "sortie", code: 'console.log([2, 4, 6].every((x) => x % 2 === 0));', rep: ["true"] },
        { t: "sortie", code: 'console.log([1, 3, 5].some((x) => x > 10));', rep: ["false"] },
        { t: "paires", paires: [[".find()", "le premier qui correspond"], [".some()", "au moins un ?"], [".every()", "tous ?"], [".filter()", "tous ceux qui correspondent"]] },
        { t: "sortie", code: 'const joueurs = [{ n: "A", pv: 0 }, { n: "B", pv: 5 }];\nconsole.log(joueurs.find((j) => j.pv > 0).n);', rep: ["B"] },
        { t: "qcm", q: "Que renvoie find si rien ne correspond ?", code: 'console.log([1, 2].find((x) => x > 5));', choix: ["undefined", "0", "false"], r: 0, mono: true }
      ] },
    { titre: "reduce : tout combiner",
      cours: { texte: "<code>.reduce((total, x) => total + x, 0)</code> parcourt le tableau en gardant un <b>total</b> qui commence à 0 (le dernier argument).", code: 'const pieces = [5, 10, 20];\nconst somme = pieces.reduce((total, p) => total + p, 0);\nconsole.log(somme);', sortie: "35" },
      exos: [
        { t: "sortie", code: 'console.log([1, 2, 3, 4].reduce((t, x) => t + x, 0));', rep: ["10"] },
        { t: "sortie", code: 'console.log([2, 3, 4].reduce((t, x) => t * x, 1));', rep: ["24"] },
        { t: "qcm", q: "À quoi sert le 0 à la fin de reduce(…, 0) ?", choix: ["C'est la valeur de départ du total", "C'est la position de départ", "Ça ne sert à rien"], r: 0 },
        { t: "sortie", code: 'console.log(["a", "b", "c"].reduce((t, l) => t + l, ""));', rep: ["abc"] },
        { t: "trou", q: "Additionne tous les scores", code: 'const total = scores.___((t, s) => t + s, 0);', choix: ["reduce", "map", "find"], rep: ["reduce"] },
        { t: "code", q: "Avec reduce, calcule la somme du tableau notes et affiche-la", depart: 'const notes = [12, 8, 15, 5];\n', attendu: "40", doit: [{ re: "\\.reduce", msg: "Utilise .reduce()." }], solution: 'const notes = [12, 8, 15, 5];\nconsole.log(notes.reduce((t, n) => t + n, 0));' }
      ] }
  ] },
  // ───────────── UNITÉ 9 ─────────────
  { titre: "Le hasard", desc: "Math.random et mini-projets", lecons: [
    { titre: "Math.random",
      cours: { texte: "<code>Math.random()</code> donne un nombre au hasard entre 0 et 1 (1 exclu).<br>Pour un dé à 6 faces : <code>Math.floor(Math.random() * 6) + 1</code>.", code: 'const de = Math.floor(Math.random() * 6) + 1;\nconsole.log("Tu as fait " + de);' },
      exos: [
        { t: "qcm", q: "Que peut renvoyer Math.random() ?", choix: ["Un nombre entre 0 et 1 (1 exclu)", "Un entier entre 1 et 6", "Toujours 0.5"], r: 0 },
        { t: "qcm", q: "Que peut donner Math.floor(Math.random() * 3) ?", choix: ["0, 1 ou 2", "1, 2 ou 3", "0, 1, 2 ou 3"], r: 0, expl: "Math.random() * 3 va de 0 à 2,999… et floor arrondit en dessous." },
        { t: "trou", q: "Simule un dé à 6 faces", code: 'const de = Math.floor(Math.random() * 6) ___ 1;', choix: ["+", "-", "*"], rep: ["+"] },
        { t: "qcm", q: "Comment choisir un élément au hasard dans le tableau t ?", choix: ["t[Math.floor(Math.random() * t.length)]", "t[Math.random()]", "t.random()"], r: 0, mono: true },
        { t: "sortie", code: 'console.log(Math.floor(0.99 * 10));', rep: ["9"] },
        { t: "code", q: "Écris une fonction de(n) qui renvoie Math.floor(Math.random() * n) + 1, puis affiche de(1)", attendu: "1", doit: [{ re: "Math\\.random", msg: "Utilise Math.random()." }, { re: "Math\\.floor", msg: "Utilise Math.floor()." }], solution: 'function de(n) {\n  return Math.floor(Math.random() * n) + 1;\n}\nconsole.log(de(1));' }
      ] },
    { titre: "Projet : générateur de pseudos",
      cours: { texte: "On combine tout : deux tableaux de mots, un tirage au hasard dans chacun, et on colle le tout !", code: 'const debuts = ["Super", "Turbo", "Méga"];\nconst fins = ["Robot", "Ninja", "Pixel"];\nconst hasard = (t) => t[Math.floor(Math.random() * t.length)];\nconsole.log(hasard(debuts) + hasard(fins));' },
      exos: [
        { t: "qcm", q: "Combien de pseudos différents ce générateur peut-il donner (3 débuts × 3 fins) ?", choix: ["9", "6", "3"], r: 0 },
        { t: "sortie", code: 'const hasard = (t) => t[Math.floor(Math.random() * t.length)];\nconsole.log(hasard(["Bip"]));', rep: ["Bip"], expl: "Avec un seul élément, le hasard n'a pas le choix !" },
        { t: "trou", q: "Ajoute un nombre au hasard de 0 à 99 au pseudo", code: 'const pseudo = mot + Math.floor(Math.random() * ___);', choix: ["100", "99", "10"], rep: ["100"] },
        { t: "qcm", q: "Que fait cette fonction ?", code: 'const hasard = (t) => t[Math.floor(Math.random() * t.length)];', choix: ["Elle renvoie un élément au hasard du tableau t", "Elle mélange le tableau", "Elle renvoie la taille du tableau"], r: 0 },
        { t: "sortie", code: 'const a = ["Turbo"];\nconst b = ["Ninja"];\nconsole.log(`${a[0]}${b[0]}`);', rep: ["TurboNinja"] },
        { t: "code", q: "Crée une fonction pseudo(debut, fin) qui renvoie debut + fin, puis affiche pseudo(\"Mega\", \"Bip\")", attendu: "MegaBip", doit: [{ re: "pseudo", msg: "Crée une fonction qui s'appelle pseudo." }], solution: 'const pseudo = (debut, fin) => debut + fin;\nconsole.log(pseudo("Mega", "Bip"));' }
      ] },
    { titre: "Projet : le plus ou moins",
      cours: { texte: "Le cœur du jeu du plus ou moins : une fonction <code>verifier(essai, secret)</code> qui renvoie un indice.<br>(Dans une vraie page, l'essai viendrait d'un champ <code>&lt;input&gt;</code>.)", code: 'function verifier(essai, secret) {\n  if (essai < secret) return "Plus grand !";\n  if (essai > secret) return "Plus petit !";\n  return "Gagné !";\n}\nconsole.log(verifier(5, 8));', sortie: "Plus grand !" },
      exos: [
        { t: "sortie", code: 'function verifier(essai, secret) {\n  if (essai < secret) return "Plus grand !";\n  if (essai > secret) return "Plus petit !";\n  return "Gagné !";\n}\nconsole.log(verifier(9, 8));', rep: ["Plus petit !"] },
        { t: "sortie", code: 'function verifier(essai, secret) {\n  if (essai < secret) return "Plus grand !";\n  if (essai > secret) return "Plus petit !";\n  return "Gagné !";\n}\nconsole.log(verifier(8, 8));', rep: ["Gagné !"] },
        { t: "qcm", q: "Pourquoi n'y a-t-il pas de else après les return ?", choix: ["return arrête déjà la fonction", "C'est une erreur", "Pour aller plus vite"], r: 0 },
        { t: "trou", q: "Compte les essais", code: 'let essais = 0;\nfunction jouer(n) {\n  essais___;\n}', choix: ["++", "--", "=="], rep: ["++"] },
        { t: "qcm", q: "Quelle stratégie trouve un nombre entre 1 et 100 le plus vite ?", choix: ["Toujours proposer le milieu de ce qui reste", "Proposer 1, puis 2, puis 3…", "Proposer au hasard"], r: 0, expl: "C'est la recherche par dichotomie : 7 essais maximum entre 1 et 100 !" },
        { t: "code", q: "Écris la fonction verifier(essai, secret) (Plus grand ! / Plus petit ! / Gagné !) puis affiche verifier(3, 3)", attendu: "Gagné !", doit: [{ re: "function\\s+verifier|verifier\\s*=", msg: "Crée la fonction verifier." }], solution: 'function verifier(essai, secret) {\n  if (essai < secret) return "Plus grand !";\n  if (essai > secret) return "Plus petit !";\n  return "Gagné !";\n}\nconsole.log(verifier(3, 3));' }
      ] }
  ] }
  ]
});
