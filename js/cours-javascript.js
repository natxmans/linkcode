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
  ] },
  // ───────────── UNITÉ 10 ─────────────
  { titre: "Le DOM", desc: "JavaScript change la page", lecons: [
    { titre: "Sélectionner un élément",
      cours: { texte: "Le <b>DOM</b>, c'est la page vue par JavaScript. <code>document.querySelector(\"h1\")</code> attrape le premier h1,<br><code>document.querySelector(\"#score\")</code> l'élément qui a l'id score, <code>\".carte\"</code> la classe carte.", code: 'const titre = document.querySelector("h1");\nconst score = document.querySelector("#score");\nconst cartes = document.querySelectorAll(".carte");' },
      exos: [
        { t: "qcm", q: "Que renvoie document.querySelector(\"#menu\") ?", choix: ["L'élément qui a l'id menu", "Tous les éléments de classe menu", "Le texte menu"], r: 0 },
        { t: "paires", paires: [['querySelector("p")', "le premier paragraphe"], ['querySelector(".a")', "le premier de classe a"], ['querySelector("#b")', "l'élément d'id b"], ['querySelectorAll("li")', "tous les li"]] },
        { t: "trou", q: "Attrape le bouton qui a l'id jouer", code: 'const btn = document.querySelector("___jouer");', choix: ["#", ".", "@"], rep: ["#"] },
        { t: "qcm", q: "Que renvoie querySelectorAll ?", choix: ["Une liste de tous les éléments trouvés", "Seulement le premier", "Le nombre d'éléments"], r: 0 },
        { t: "ordre", q: "Attrape l'élément de classe carte", rep: ["document", ".", "querySelector", "(", '".carte"', ")"], pieges: ['"#carte"'] }
      ] },
    { titre: "Changer le texte",
      cours: { texte: "<code>element.textContent = \"…\"</code> change le texte d'un élément.<br><code>element.innerHTML</code> change aussi les balises (à utiliser avec prudence).", code: 'const score = document.querySelector("#score");\nscore.textContent = "Score : 42";' },
      exos: [
        { t: "qcm", q: "Que fait titre.textContent = \"Salut\" ?", choix: ["Remplace le texte du titre par Salut", "Ajoute un nouveau titre", "Supprime le titre"], r: 0 },
        { t: "trou", q: "Affiche le nombre de vies dans la page", code: 'document.querySelector("#vies").___ = "❤️ 3";', choix: ["textContent", "value", "style"], rep: ["textContent"] },
        { t: "qcm", q: "Pourquoi préférer textContent à innerHTML pour un texte tapé par un joueur ?", choix: ["innerHTML pourrait exécuter des balises dangereuses", "textContent est plus joli", "C'est pareil"], r: 0 },
        { t: "ordre", q: "Écris Gagné ! dans l'élément #message", rep: ["document", ".", "querySelector", "(", '"#message"', ")", ".", "textContent", "=", '"Gagné !"'], pieges: [".value"] },
        { t: "qcm", q: "Que lit msg.textContent (sans =) ?", choix: ["Le texte actuel de l'élément", "Rien", "Une erreur"], r: 0 }
      ] },
    { titre: "Changer le style",
      cours: { texte: "<code>element.style.color = \"red\"</code> change le style directement.<br>Attention : en JavaScript, <code>background-color</code> s'écrit <code>backgroundColor</code> (en camelCase).", code: 'const titre = document.querySelector("h1");\ntitre.style.color = "purple";\ntitre.style.backgroundColor = "gold";\ntitre.style.fontSize = "40px";' },
      exos: [
        { t: "qcm", q: "Comment s'écrit font-size en JavaScript ?", choix: ["fontSize", "font-size", "FontSize"], r: 0, mono: true },
        { t: "trou", q: "Mets le fond en noir", code: 'document.body.style.___ = "black";', choix: ["backgroundColor", "background-color", "fond"], rep: ["backgroundColor"] },
        { t: "paires", paires: [["style.color", "couleur du texte"], ["style.fontSize", "taille du texte"], ["style.display", "afficher ou cacher"], ["style.backgroundColor", "couleur du fond"]] },
        { t: "qcm", q: "Que fait element.style.display = \"none\" ?", choix: ["Cache l'élément", "Le supprime pour toujours", "Le met en gras"], r: 0 },
        { t: "ordre", q: "Mets le titre en rouge", rep: ["titre", ".", "style", ".", "color", "=", '"red"'], pieges: ["-"] }
      ] },
    { titre: "Ajouter et retirer des classes",
      cours: { texte: "Mieux que de changer le style un par un : on prépare une classe en CSS, et JavaScript l'ajoute ou la retire.<br><code>classList.add()</code>, <code>.remove()</code>, <code>.toggle()</code> (ajoute si absente, retire si présente).", code: 'const carte = document.querySelector(".carte");\ncarte.classList.add("active");\ncarte.classList.toggle("sombre");' },
      exos: [
        { t: "qcm", q: "Que fait classList.toggle(\"nuit\") ?", choix: ["Ajoute nuit si elle n'y est pas, l'enlève sinon", "Ajoute toujours nuit", "Supprime l'élément"], r: 0 },
        { t: "paires", paires: [["classList.add", "ajouter une classe"], ["classList.remove", "retirer une classe"], ["classList.toggle", "inverser"], ["classList.contains", "a-t-il la classe ?"]] },
        { t: "trou", q: "Retire la classe cache", code: 'menu.classList.___("cache");', choix: ["remove", "delete", "pop"], rep: ["remove"] },
        { t: "qcm", q: "Pourquoi utiliser des classes plutôt que style ?", choix: ["Le style reste dans le CSS, le code JS est plus simple", "Les classes sont plus rapides à taper", "C'est obligatoire"], r: 0 },
        { t: "trou", q: "Vérifie si le bouton est actif", code: 'if (btn.classList.___("actif")) {\n  console.log("Déjà actif");\n}', choix: ["contains", "includes", "has"], rep: ["contains"] }
      ] },
    { titre: "Créer des éléments",
      cours: { texte: "<code>document.createElement(\"li\")</code> fabrique un nouvel élément.<br>On le remplit, puis on l'ajoute dans la page avec <code>parent.appendChild(element)</code>. <code>element.remove()</code> le supprime.", code: 'const li = document.createElement("li");\nli.textContent = "Nouvelle tâche";\ndocument.querySelector("ul").appendChild(li);' },
      exos: [
        { t: "qcm", q: "Que fait document.createElement(\"p\") ?", choix: ["Fabrique un paragraphe (pas encore dans la page)", "Affiche un paragraphe", "Supprime les paragraphes"], r: 0 },
        { t: "trou", q: "Ajoute l'élément dans la liste", code: 'liste.___(nouveau);', choix: ["appendChild", "push", "add"], rep: ["appendChild"] },
        { t: "ordre", q: "Remets dans l'ordre pour ajouter un élément", lignes: true, rep: ['const li = document.createElement("li");', 'li.textContent = "Pizza";', "liste.appendChild(li);"] },
        { t: "qcm", q: "Comment supprimer un élément de la page ?", choix: ["element.remove()", "element.delete()", "element = null"], r: 0, mono: true },
        { t: "qcm", q: "Un élément créé avec createElement apparaît-il tout de suite ?", choix: ["Non, il faut l'ajouter avec appendChild", "Oui, tout de suite", "Seulement s'il a un id"], r: 0 }
      ] }
  ] },
  // ───────────── UNITÉ 11 ─────────────
  { titre: "Les événements", desc: "Réagir aux clics et aux touches", lecons: [
    { titre: "Réagir à un clic",
      cours: { texte: "<code>element.addEventListener(\"click\", fonction)</code> lance la fonction à chaque clic sur l'élément.", code: 'let clics = 0;\nconst btn = document.querySelector("#btn");\nbtn.addEventListener("click", () => {\n  clics++;\n  btn.textContent = "Clics : " + clics;\n});' },
      exos: [
        { t: "qcm", q: "Quand la fonction donnée à addEventListener(\"click\", …) s'exécute-t-elle ?", choix: ["À chaque clic sur l'élément", "Une seule fois, au chargement", "Jamais"], r: 0 },
        { t: "trou", q: "Écoute les clics", code: 'btn.addEventListener("___", () => {\n  console.log("Clic !");\n});', choix: ["click", "clic", "press"], rep: ["click"] },
        { t: "ordre", q: "Remets le compteur de clics dans l'ordre", lignes: true, rep: ["let n = 0;", 'btn.addEventListener("click", () => {', "  n++;", "  btn.textContent = n;", "});"] },
        { t: "qcm", q: "Où met-on le code à exécuter au clic ?", choix: ["Dans la fonction passée à addEventListener", "Avant addEventListener", "Dans le HTML seulement"], r: 0 },
        { t: "qcm", q: "Que se passe-t-il si on clique 3 fois ?", code: 'btn.addEventListener("click", () => console.log("Bip"));', choix: ["Bip s'affiche 3 fois", "Bip s'affiche 1 fois", "Rien"], r: 0 }
      ] },
    { titre: "Les types d'événements",
      cours: { texte: "Il existe plein d'événements : <code>click</code>, <code>dblclick</code> (double clic), <code>mouseover</code> (souris dessus), <code>input</code> (on tape dans un champ), <code>keydown</code> (touche du clavier), <code>submit</code> (envoi d'un formulaire)…", code: 'champ.addEventListener("input", () => {\n  apercu.textContent = champ.value;\n});' },
      exos: [
        { t: "paires", paires: [["click", "un clic"], ["dblclick", "un double clic"], ["mouseover", "souris dessus"], ["keydown", "touche appuyée"]] },
        { t: "qcm", q: "Quel événement se déclenche à chaque lettre tapée dans un champ ?", choix: ["input", "click", "submit"], r: 0, mono: true },
        { t: "trou", q: "Réagis quand la souris passe dessus", code: 'image.addEventListener("___", zoomer);', choix: ["mouseover", "click", "keydown"], rep: ["mouseover"] },
        { t: "qcm", q: "Que contient champ.value ?", choix: ["Le texte tapé dans le champ", "Le nom du champ", "Toujours un nombre"], r: 0 },
        { t: "qcm", q: "Quel événement pour un formulaire envoyé ?", choix: ["submit", "send", "post"], r: 0, mono: true }
      ] },
    { titre: "L'objet événement",
      cours: { texte: "La fonction reçoit un objet <b>événement</b> (souvent appelé <code>e</code>) avec des infos : <code>e.target</code> = l'élément touché, <code>e.key</code> = la touche appuyée.", code: 'document.addEventListener("keydown", (e) => {\n  if (e.key === "ArrowUp") {\n    console.log("Saute !");\n  }\n});' },
      exos: [
        { t: "qcm", q: "Que contient e.key dans un keydown ?", choix: ["La touche appuyée", "Le nombre de touches", "L'élément cliqué"], r: 0 },
        { t: "qcm", q: "Que désigne e.target ?", choix: ["L'élément sur lequel l'événement a eu lieu", "La page entière", "La souris"], r: 0 },
        { t: "trou", q: "Réagis à la touche Entrée", code: 'champ.addEventListener("keydown", (e) => {\n  if (e.___ === "Enter") envoyer();\n});', choix: ["key", "target", "type"], rep: ["key"] },
        { t: "paires", paires: [['"ArrowLeft"', "flèche gauche"], ['"Enter"', "touche Entrée"], ['" "', "barre d'espace"], ['"Escape"', "touche Échap"]] },
        { t: "ordre", q: "Fais sauter le perso avec la barre d'espace", lignes: true, rep: ['document.addEventListener("keydown", (e) => {', '  if (e.key === " ") sauter();', "});"] }
      ] },
    { titre: "Les formulaires",
      cours: { texte: "Quand un formulaire est envoyé, la page se recharge… sauf si on appelle <code>e.preventDefault()</code>. On lit alors les champs avec <code>.value</code>.", code: 'form.addEventListener("submit", (e) => {\n  e.preventDefault();\n  const pseudo = document.querySelector("#pseudo").value;\n  message.textContent = "Bienvenue " + pseudo;\n});' },
      exos: [
        { t: "qcm", q: "À quoi sert e.preventDefault() dans un submit ?", choix: ["Empêcher la page de se recharger", "Envoyer le formulaire", "Vider les champs"], r: 0 },
        { t: "trou", q: "Lis ce qui est tapé dans le champ", code: 'const age = document.querySelector("#age").___;', choix: ["value", "textContent", "key"], rep: ["value"] },
        { t: "qcm", q: "Le champ contient « 12 ». Que vaut champ.value + 1 ?", choix: ['"121" (c\'est un texte)', "13", "Une erreur"], r: 0 },
        { t: "trou", q: "Transforme la valeur en nombre", code: 'const n = ___(champ.value);', choix: ["Number", "String", "text"], rep: ["Number"] },
        { t: "ordre", q: "Remets le gestionnaire de formulaire dans l'ordre", lignes: true, rep: ['form.addEventListener("submit", (e) => {', "  e.preventDefault();", "  envoyer();", "});"] }
      ] },
    { titre: "Projet : le compteur de clics",
      cours: { texte: "On assemble tout : un bouton, un compteur, et un message qui change selon le score.", code: 'let score = 0;\nconst btn = document.querySelector("#btn");\nconst msg = document.querySelector("#msg");\nbtn.addEventListener("click", () => {\n  score++;\n  msg.textContent = score >= 10 ? "Champion !" : "Score : " + score;\n});' },
      exos: [
        { t: "sortie", code: 'let score = 9;\nscore++;\nconsole.log(score >= 10 ? "Champion !" : "Score : " + score);', rep: ["Champion !"] },
        { t: "sortie", code: 'let score = 3;\nscore++;\nconsole.log(score >= 10 ? "Champion !" : "Score : " + score);', rep: ["Score : 4"] },
        { t: "qcm", q: "Pourquoi let score et pas const score ?", choix: ["Parce que le score change", "Parce que c'est un nombre", "C'est pareil"], r: 0 },
        { t: "code", q: "Écris une fonction clic() qui ajoute 1 à score et renvoie score. score vaut 0 au départ. Appelle-la 3 fois et affiche le dernier résultat", depart: 'let score = 0;\n', attendu: "3", doit: [{ re: "function\\s+clic|clic\\s*=", msg: "Crée la fonction clic." }], solution: 'let score = 0;\nfunction clic() {\n  score++;\n  return score;\n}\nclic();\nclic();\nconsole.log(clic());' },
        { t: "qcm", q: "Où faut-il mettre let score = 0 ?", choix: ["En dehors de la fonction du clic", "Dans la fonction du clic", "N'importe où"], r: 0, expl: "Dans la fonction, il repartirait à 0 à chaque clic !" }
      ] }
  ] },
  // ───────────── UNITÉ 12 ─────────────
  { titre: "Textes pro", desc: "Compléter, comparer, coder", lecons: [
    { titre: "Compléter un texte",
      cours: { texte: "<code>\"7\".padStart(3, \"0\")</code> → <code>\"007\"</code> : complète au début jusqu'à 3 caractères. <code>padEnd</code> complète à la fin.", code: 'console.log("7".padStart(3, "0"));\nconsole.log("Bip".padEnd(6, "."));', sortie: "007\nBip..." },
      exos: [
        { t: "sortie", code: 'console.log("5".padStart(2, "0"));', rep: ["05"] },
        { t: "sortie", code: 'console.log("ab".padEnd(5, "*"));', rep: ["ab***"] },
        { t: "sortie", code: 'const m = 3, s = 7;\nconsole.log(`${m}:${String(s).padStart(2, "0")}`);', rep: ["3:07"] },
        { t: "qcm", q: "À quoi sert padStart pour un chrono ?", choix: ["Afficher 05 au lieu de 5", "Compter plus vite", "Arrondir"], r: 0 },
        { t: "code", q: "Affiche le numéro 42 sur 5 chiffres (00042) avec padStart", attendu: "00042", doit: [{ re: "padStart", msg: "Utilise padStart." }], solution: 'console.log("42".padStart(5, "0"));' }
      ] },
    { titre: "Codes des lettres",
      cours: { texte: "Chaque caractère a un numéro : <code>\"A\".charCodeAt(0)</code> → 65. <code>String.fromCharCode(66)</code> → \"B\".<br><code>texte.at(-1)</code> donne le dernier caractère.", code: 'console.log("A".charCodeAt(0));\nconsole.log(String.fromCharCode(66));\nconsole.log("robot".at(-1));', sortie: "65\nB\nt" },
      exos: [
        { t: "sortie", code: 'console.log("a".charCodeAt(0));', rep: ["97"] },
        { t: "sortie", code: 'console.log(String.fromCharCode(67));', rep: ["C"] },
        { t: "sortie", code: 'console.log("JS".at(-1));', rep: ["S"] },
        { t: "sortie", code: 'const c = "b".charCodeAt(0) + 1;\nconsole.log(String.fromCharCode(c));', rep: ["c"] },
        { t: "qcm", q: "À quoi peuvent servir ces codes ?", choix: ["À faire un code secret (décaler les lettres)", "À changer la police", "À rien"], r: 0 }
      ] },
    { titre: "Comparer des textes",
      cours: { texte: "On compare deux textes avec <code>===</code>. Pour ignorer les majuscules : on compare les versions en minuscules.<br><code>\"a\" &lt; \"b\"</code> compare dans l'ordre alphabétique.", code: 'const rep = "PARIS";\nconsole.log(rep.toLowerCase() === "paris");\nconsole.log("chat" < "chien");', sortie: "true\ntrue" },
      exos: [
        { t: "sortie", code: 'console.log("Oui" === "oui");', rep: ["false"] },
        { t: "sortie", code: 'console.log("Oui".toLowerCase() === "oui");', rep: ["true"] },
        { t: "sortie", code: 'console.log("abricot" < "banane");', rep: ["true"] },
        { t: "sortie", code: 'console.log(["poire", "kiwi", "abricot"].sort().join(", "));', rep: ["abricot, kiwi, poire"] },
        { t: "code", q: "rep vaut \"  OUI \". Affiche true si, une fois nettoyée (trim) et en minuscules, elle vaut \"oui\"", depart: 'const rep = "  OUI ";\n', attendu: "true", doit: [{ re: "trim", msg: "Utilise .trim()." }, { re: "toLowerCase", msg: "Utilise .toLowerCase()." }], solution: 'const rep = "  OUI ";\nconsole.log(rep.trim().toLowerCase() === "oui");' }
      ] },
    { titre: "Textes sur plusieurs lignes",
      cours: { texte: "<code>\\n</code> dans un texte = retour à la ligne. Avec les backticks <code>`…`</code>, on peut aussi écrire sur plusieurs lignes directement.", code: 'console.log("Ligne 1\\nLigne 2");\nconst menu = `1. Jouer\n2. Quitter`;\nconsole.log(menu);', sortie: "Ligne 1\nLigne 2\n1. Jouer\n2. Quitter" },
      exos: [
        { t: "sortie", code: 'console.log("A\\nB");', rep: ["A\nB"] },
        { t: "sortie", code: 'console.log("a-b-c".split("-").join("\\n"));', rep: ["a\nb\nc"] },
        { t: "sortie", code: 'console.log("ligne\\nligne\\nligne".split("\\n").length);', rep: ["3"] },
        { t: "qcm", q: "Que veut dire \\n dans un texte ?", choix: ["Retour à la ligne", "La lettre n", "Un nombre"], r: 0 },
        { t: "code", q: "Affiche en UN SEUL console.log le texte « Bip » puis « Bop » sur deux lignes", attendu: "Bip\nBop", doit: [{ re: "\\\\n|`", msg: "Utilise \\n ou un texte entre backticks." }], solution: 'console.log("Bip\\nBop");' }
      ] }
  ] },
  // ───────────── UNITÉ 13 ─────────────
  { titre: "Tableaux pro", desc: "Trier, découper, étaler", lecons: [
    { titre: "Trier des nombres",
      cours: { texte: "Attention : <code>.sort()</code> trie comme des textes ! <code>[10, 9, 1].sort()</code> donne <code>[1, 10, 9]</code>.<br>Pour des nombres : <code>.sort((a, b) =&gt; a - b)</code>.", code: 'const n = [10, 9, 1];\nconsole.log(n.sort().join(" "));\nconsole.log(n.sort((a, b) => a - b).join(" "));', sortie: "1 10 9\n1 9 10" },
      exos: [
        { t: "sortie", code: 'console.log([3, 1, 2].sort((a, b) => a - b).join(","));', rep: ["1,2,3"] },
        { t: "sortie", code: 'console.log([3, 1, 2].sort((a, b) => b - a).join(","));', rep: ["3,2,1"] },
        { t: "sortie", code: 'console.log([5, 25, 100].sort().join(","));', rep: ["100,25,5"], expl: "Trié comme des textes : « 1 » vient avant « 2 », qui vient avant « 5 »." },
        { t: "qcm", q: "Comment trier du plus grand au plus petit ?", choix: [".sort((a, b) => b - a)", ".sort()", ".reverse()"], r: 0, mono: true },
        { t: "code", q: "Trie le tableau scores du plus petit au plus grand et affiche-le avec .join(\" \")", depart: 'const scores = [40, 7, 100, 23];\n', attendu: "7 23 40 100", doit: [{ re: "sort", msg: "Utilise .sort()." }], solution: 'const scores = [40, 7, 100, 23];\nconsole.log(scores.sort((a, b) => a - b).join(" "));' }
      ] },
    { titre: "slice et splice",
      cours: { texte: "<code>.slice(a, b)</code> copie un morceau (sans toucher au tableau).<br><code>.splice(i, n)</code> <b>retire</b> n éléments à partir de la position i (le tableau change).", code: 'const t = ["a", "b", "c", "d"];\nconsole.log(t.slice(1, 3).join(""));\nt.splice(1, 2);\nconsole.log(t.join(""));', sortie: "bc\nad" },
      exos: [
        { t: "sortie", code: 'console.log([1, 2, 3, 4].slice(2).join(","));', rep: ["3,4"] },
        { t: "sortie", code: 'const t = [1, 2, 3, 4];\nt.splice(0, 1);\nconsole.log(t.join(","));', rep: ["2,3,4"] },
        { t: "sortie", code: 'const t = ["x", "y", "z"];\nconst copie = t.slice();\ncopie.pop();\nconsole.log(t.length);', rep: ["3"] },
        { t: "paires", paires: [[".slice(a, b)", "copie un morceau"], [".splice(i, n)", "retire n éléments"], [".pop()", "retire le dernier"], [".shift()", "retire le premier"]] },
        { t: "qcm", q: "Lequel MODIFIE le tableau ?", choix: ["splice", "slice", "les deux"], r: 0 }
      ] },
    { titre: "L'opérateur ...",
      cours: { texte: "<code>...tableau</code> <b>étale</b> les éléments : pour copier, fusionner, ou donner un tableau à une fonction.", code: 'const a = [1, 2];\nconst b = [3, 4];\nconst tout = [...a, ...b, 5];\nconsole.log(tout.join(" "));\nconsole.log(Math.max(...tout));', sortie: "1 2 3 4 5\n5" },
      exos: [
        { t: "sortie", code: 'console.log([...[1, 2], 3].length);', rep: ["3"] },
        { t: "sortie", code: 'console.log(Math.min(...[8, 3, 9]));', rep: ["3"] },
        { t: "sortie", code: 'console.log([..."bip"].join("-"));', rep: ["b-i-p"], expl: "... sur un texte donne ses lettres." },
        { t: "sortie", code: 'const a = [1];\nconst b = [...a];\nb.push(2);\nconsole.log(a.length);', rep: ["1"] },
        { t: "code", q: "Fusionne les tableaux equipe1 et equipe2 avec ... puis affiche le nombre total de joueurs", depart: 'const equipe1 = ["Léa", "Tom"];\nconst equipe2 = ["Zoé", "Max", "Nina"];\n', attendu: "5", doit: [{ re: "\\.\\.\\.", msg: "Utilise l'opérateur ..." }], solution: 'const equipe1 = ["Léa", "Tom"];\nconst equipe2 = ["Zoé", "Max", "Nina"];\nconsole.log([...equipe1, ...equipe2].length);' }
      ] },
    { titre: "Déstructurer",
      cours: { texte: "La <b>déstructuration</b> range les éléments d'un tableau dans des variables : <code>const [a, b] = [1, 2];</code>.<br>Pratique pour échanger : <code>[a, b] = [b, a];</code>.", code: 'const [premier, second] = ["or", "argent", "bronze"];\nconsole.log(premier, second);\nlet x = 1, y = 2;\n[x, y] = [y, x];\nconsole.log(x, y);', sortie: "or argent\n2 1" },
      exos: [
        { t: "sortie", code: 'const [a, b] = [10, 20];\nconsole.log(a + b);', rep: ["30"] },
        { t: "sortie", code: 'const [x, , z] = [1, 2, 3];\nconsole.log(z);', rep: ["3"], expl: "La virgule vide saute un élément." },
        { t: "sortie", code: 'const [tete, ...reste] = [1, 2, 3];\nconsole.log(reste.length);', rep: ["2"] },
        { t: "sortie", code: 'let a = "A", b = "B";\n[a, b] = [b, a];\nconsole.log(a);', rep: ["B"] },
        { t: "qcm", q: "Que vaut nom après const [nom] = [\"Bip\", 3] ?", choix: ['"Bip"', "3", '["Bip", 3]'], r: 0, mono: true }
      ] },
    { titre: "Fabriquer des tableaux",
      cours: { texte: "<code>Array(3).fill(0)</code> → <code>[0, 0, 0]</code>. <code>Array.from({ length: 4 }, (_, i) =&gt; i * 2)</code> → <code>[0, 2, 4, 6]</code>.", code: 'console.log(Array(3).fill("⭐").join(""));\nconsole.log(Array.from({ length: 4 }, (_, i) => i * 2).join(","));', sortie: "⭐⭐⭐\n0,2,4,6" },
      exos: [
        { t: "sortie", code: 'console.log(Array(4).fill(1).length);', rep: ["4"] },
        { t: "sortie", code: 'console.log(Array.from({ length: 3 }, (_, i) => i + 1).join(" "));', rep: ["1 2 3"] },
        { t: "sortie", code: 'console.log(Array(2).fill("ha").join(""));', rep: ["haha"] },
        { t: "qcm", q: "À quoi peut servir Array(10).fill(0) dans un jeu ?", choix: ["Créer 10 cases vides (à 0) pour un plateau", "Effacer le jeu", "Compter jusqu'à 10"], r: 0 },
        { t: "code", q: "Avec Array.from, fabrique le tableau des carrés [1, 4, 9, 16, 25] et affiche-le avec .join(\",\")", attendu: "1,4,9,16,25", doit: [{ re: "Array\\.from", msg: "Utilise Array.from." }], solution: 'console.log(Array.from({ length: 5 }, (_, i) => (i + 1) ** 2).join(","));' }
      ] }
  ] },
  // ───────────── UNITÉ 14 ─────────────
  { titre: "Objets pro", desc: "Méthodes, JSON et compagnie", lecons: [
    { titre: "Des fonctions dans les objets",
      cours: { texte: "Un objet peut contenir des fonctions : des <b>méthodes</b>. Dedans, <code>this</code> désigne l'objet lui-même.", code: 'const robot = {\n  nom: "Bip",\n  energie: 3,\n  parler() {\n    return this.nom + " dit bip !";\n  }\n};\nconsole.log(robot.parler());', sortie: "Bip dit bip !" },
      exos: [
        { t: "sortie", code: 'const c = {\n  n: 0,\n  plus() {\n    this.n++;\n  }\n};\nc.plus();\nc.plus();\nconsole.log(c.n);', rep: ["2"] },
        { t: "sortie", code: 'const chat = {\n  nom: "Moka",\n  cri() {\n    return this.nom + " : miaou";\n  }\n};\nconsole.log(chat.cri());', rep: ["Moka : miaou"] },
        { t: "qcm", q: "Que désigne this dans une méthode ?", choix: ["L'objet qui contient la méthode", "La page", "La fonction"], r: 0 },
        { t: "trou", q: "Utilise la propriété de l'objet", code: 'const hero = {\n  pv: 10,\n  soigner() {\n    ___.pv += 5;\n  }\n};', choix: ["this", "self", "hero.this"], rep: ["this"] },
        { t: "code", q: "Crée un objet compte avec solde: 100 et une méthode retirer(n) qui enlève n au solde. Retire 30 puis affiche compte.solde", attendu: "70", doit: [{ re: "retirer", msg: "Crée la méthode retirer." }, { re: "this", msg: "Utilise this.solde dans la méthode." }], solution: 'const compte = {\n  solde: 100,\n  retirer(n) {\n    this.solde -= n;\n  }\n};\ncompte.retirer(30);\nconsole.log(compte.solde);' }
      ] },
    { titre: "Parcourir un objet",
      cours: { texte: "<code>Object.keys(o)</code> donne les noms, <code>Object.values(o)</code> les valeurs, <code>Object.entries(o)</code> les paires [nom, valeur].", code: 'const notes = { maths: 15, art: 18 };\nfor (const [matiere, note] of Object.entries(notes)) {\n  console.log(matiere, note);\n}', sortie: "maths 15\nart 18" },
      exos: [
        { t: "sortie", code: 'console.log(Object.keys({ a: 1, b: 2 }).join(","));', rep: ["a,b"] },
        { t: "sortie", code: 'const prix = { pain: 1, jus: 3 };\nconsole.log(Object.values(prix).reduce((t, x) => t + x, 0));', rep: ["4"] },
        { t: "sortie", code: 'for (const [k, v] of Object.entries({ x: 2, y: 5 })) {\n  console.log(k + "=" + v);\n}', rep: ["x=2\ny=5"] },
        { t: "paires", paires: [["Object.keys", "les noms"], ["Object.values", "les valeurs"], ["Object.entries", "les paires nom/valeur"], ["for…of", "parcourir"]] },
        { t: "qcm", q: "Combien d'éléments dans Object.entries({ a: 1, b: 2, c: 3 }) ?", choix: ["3", "6", "1"], r: 0 }
      ] },
    { titre: "Le format JSON",
      cours: { texte: "<b>JSON</b> est un format de texte pour sauvegarder ou envoyer des données. <code>JSON.stringify(objet)</code> transforme en texte, <code>JSON.parse(texte)</code> fait l'inverse.", code: 'const joueur = { nom: "Bip", score: 42 };\nconst texte = JSON.stringify(joueur);\nconsole.log(texte);\nconsole.log(JSON.parse(texte).score);', sortie: "{\"nom\":\"Bip\",\"score\":42}\n42" },
      exos: [
        { t: "sortie", code: 'console.log(JSON.stringify({ a: 1 }));', rep: ['{"a":1}'] },
        { t: "sortie", code: 'console.log(JSON.parse(\'{"vies": 3}\').vies);', rep: ["3"] },
        { t: "sortie", code: 'console.log(typeof JSON.stringify([1, 2]));', rep: ["string"] },
        { t: "qcm", q: "À quoi sert JSON.stringify ?", choix: ["Transformer un objet en texte", "Trier un tableau", "Afficher une alerte"], r: 0 },
        { t: "code", q: "Le texte sauvegarde contient un joueur en JSON. Transforme-le en objet et affiche son niveau", depart: 'const sauvegarde = \'{"pseudo":"Neo","niveau":7}\';\n', attendu: "7", doit: [{ re: "JSON\\.parse", msg: "Utilise JSON.parse." }], solution: 'const sauvegarde = \'{"pseudo":"Neo","niveau":7}\';\nconsole.log(JSON.parse(sauvegarde).niveau);' }
      ] },
    { titre: "Copier et fusionner des objets",
      cours: { texte: "<code>{ ...objet }</code> copie un objet. <code>{ ...a, ...b }</code> fusionne : en cas de doublon, c'est la dernière valeur qui gagne.", code: 'const base = { pv: 10, vitesse: 2 };\nconst boss = { ...base, pv: 50 };\nconsole.log(boss.pv, boss.vitesse);', sortie: "50 2" },
      exos: [
        { t: "sortie", code: 'const a = { x: 1 };\nconst b = { ...a, y: 2 };\nconsole.log(Object.keys(b).length);', rep: ["2"] },
        { t: "sortie", code: 'const o = { ...{ c: "rouge" }, ...{ c: "bleu" } };\nconsole.log(o.c);', rep: ["bleu"] },
        { t: "sortie", code: 'const a = { n: 1 };\nconst copie = { ...a };\ncopie.n = 9;\nconsole.log(a.n);', rep: ["1"] },
        { t: "qcm", q: "Que fait { ...reglages, son: false } ?", choix: ["Copie reglages en mettant son à false", "Supprime son", "Une erreur"], r: 0 },
        { t: "qcm", q: "Pourquoi copier un objet avant de le modifier ?", choix: ["Pour garder l'original intact", "Pour aller plus vite", "C'est obligatoire"], r: 0 }
      ] },
    { titre: "Déstructurer un objet",
      cours: { texte: "On peut sortir les propriétés d'un objet dans des variables : <code>const { nom, score } = joueur;</code>.", code: 'const joueur = { nom: "Neo", score: 12, ligue: "Or" };\nconst { nom, ligue } = joueur;\nconsole.log(nom, ligue);', sortie: "Neo Or" },
      exos: [
        { t: "sortie", code: 'const { a, b } = { a: 3, b: 4 };\nconsole.log(a * b);', rep: ["12"] },
        { t: "sortie", code: 'const { x = 5 } = {};\nconsole.log(x);', rep: ["5"], expl: "= 5 donne une valeur par défaut si la propriété n'existe pas." },
        { t: "sortie", code: 'function aire({ l, h }) {\n  return l * h;\n}\nconsole.log(aire({ l: 3, h: 7 }));', rep: ["21"] },
        { t: "trou", q: "Sors le pseudo de l'objet", code: 'const ___ = profil;', choix: ["{ pseudo }", "[ pseudo ]", "pseudo."], rep: ["{ pseudo }"] },
        { t: "sortie", code: 'const { nom: surnom } = { nom: "Bip" };\nconsole.log(surnom);', rep: ["Bip"] }
      ] }
  ] },
  // ───────────── UNITÉ 15 ─────────────
  { titre: "Fonctions pro", desc: "Callbacks, closures, récursivité", lecons: [
    { titre: "Les callbacks",
      cours: { texte: "Un <b>callback</b> est une fonction qu'on donne à une autre fonction, pour qu'elle l'appelle plus tard (comme avec <code>addEventListener</code> ou <code>map</code>).", code: 'function deuxFois(f) {\n  f();\n  f();\n}\ndeuxFois(() => console.log("Bip"));', sortie: "Bip\nBip" },
      exos: [
        { t: "sortie", code: 'function appliquer(f, x) {\n  return f(x);\n}\nconsole.log(appliquer((n) => n * 10, 4));', rep: ["40"] },
        { t: "sortie", code: 'function repeter(n, f) {\n  for (let i = 0; i < n; i++) f(i);\n}\nrepeter(3, (i) => console.log(i));', rep: ["0\n1\n2"] },
        { t: "qcm", q: "Dans [1, 2].forEach(f), qui appelle f ?", choix: ["forEach, une fois par élément", "Personne", "Le navigateur au clic"], r: 0 },
        { t: "trou", q: "Donne la fonction en callback (sans l'appeler)", code: 'btn.addEventListener("click", ___);', choix: ["jouer", "jouer()", "function"], rep: ["jouer"] },
        { t: "code", q: "Écris une fonction calculer(a, b, operation) qui renvoie operation(a, b). Affiche calculer(6, 7, (x, y) => x * y)", attendu: "42", doit: [{ re: "calculer", msg: "Crée la fonction calculer." }], solution: 'function calculer(a, b, operation) {\n  return operation(a, b);\n}\nconsole.log(calculer(6, 7, (x, y) => x * y));' }
      ] },
    { titre: "Des fonctions qui fabriquent des fonctions",
      cours: { texte: "Une fonction peut <b>renvoyer une fonction</b>. Celle-ci se souvient des variables d'où elle vient : c'est une <b>closure</b>.", code: 'function multiplicateur(n) {\n  return (x) => x * n;\n}\nconst triple = multiplicateur(3);\nconsole.log(triple(5));', sortie: "15" },
      exos: [
        { t: "sortie", code: 'const ajouter = (a) => (b) => a + b;\nconsole.log(ajouter(2)(5));', rep: ["7"] },
        { t: "sortie", code: 'function compteur() {\n  let n = 0;\n  return () => ++n;\n}\nconst c = compteur();\nc();\nc();\nconsole.log(c());', rep: ["3"] },
        { t: "sortie", code: 'function salueur(mot) {\n  return (nom) => mot + " " + nom;\n}\nconsole.log(salueur("Coucou")("Bip"));', rep: ["Coucou Bip"] },
        { t: "qcm", q: "Qu'est-ce qu'une closure ?", choix: ["Une fonction qui se souvient des variables de l'endroit où elle a été créée", "Une fonction fermée", "Une erreur"], r: 0 },
        { t: "sortie", code: 'const double = ((n) => (x) => x * n)(2);\nconsole.log(double(21));', rep: ["42"] }
      ] },
    { titre: "Paramètres par défaut et reste",
      cours: { texte: "<code>function f(x = 1)</code> : valeur par défaut. <code>function f(...nombres)</code> : récupère <b>tous</b> les arguments dans un tableau.", code: 'function somme(...nombres) {\n  return nombres.reduce((t, n) => t + n, 0);\n}\nconsole.log(somme(1, 2, 3, 4));\nconst saluer = (nom = "toi") => "Salut " + nom;\nconsole.log(saluer());', sortie: "10\nSalut toi" },
      exos: [
        { t: "sortie", code: 'const f = (a, b = 10) => a + b;\nconsole.log(f(5));', rep: ["15"] },
        { t: "sortie", code: 'const f = (a, b = 10) => a + b;\nconsole.log(f(5, 1));', rep: ["6"] },
        { t: "sortie", code: 'function compte(...t) {\n  return t.length;\n}\nconsole.log(compte("a", "b", "c"));', rep: ["3"] },
        { t: "trou", q: "Récupère tous les scores dans un tableau", code: 'function meilleur(___scores) {\n  return Math.max(...scores);\n}', choix: ["...", "[]", "*"], rep: ["..."] },
        { t: "code", q: "Écris une fonction moyenne(...notes) qui renvoie la moyenne, puis affiche moyenne(10, 14, 18)", attendu: "14", doit: [{ re: "\\.\\.\\.", msg: "Utilise ...notes." }], solution: 'function moyenne(...notes) {\n  return notes.reduce((t, n) => t + n, 0) / notes.length;\n}\nconsole.log(moyenne(10, 14, 18));' }
      ] },
    { titre: "La récursivité",
      cours: { texte: "Une fonction <b>récursive</b> s'appelle elle-même, avec un <b>cas d'arrêt</b> pour finir.", code: 'function factorielle(n) {\n  if (n <= 1) return 1;\n  return n * factorielle(n - 1);\n}\nconsole.log(factorielle(5));', sortie: "120" },
      exos: [
        { t: "sortie", code: 'function somme(n) {\n  if (n === 0) return 0;\n  return n + somme(n - 1);\n}\nconsole.log(somme(5));', rep: ["15"] },
        { t: "sortie", code: 'function rebours(n) {\n  if (n === 0) return;\n  console.log(n);\n  rebours(n - 1);\n}\nrebours(3);', rep: ["3\n2\n1"] },
        { t: "qcm", q: "Que se passe-t-il sans cas d'arrêt ?", choix: ["Une erreur : trop d'appels (Maximum call stack)", "La fonction renvoie 0", "Rien"], r: 0 },
        { t: "sortie", code: 'const fib = (n) => (n < 2 ? n : fib(n - 1) + fib(n - 2));\nconsole.log(fib(6));', rep: ["8"] },
        { t: "code", q: "Écris une fonction récursive puissance(x, n) (x multiplié n fois) puis affiche puissance(3, 4)", attendu: "81", doit: [{ re: "puissance\\s*\\(\\s*x\\s*,\\s*n\\s*-\\s*1|puissance\\(.*n\\s*-\\s*1", msg: "La fonction doit s'appeler elle-même avec n - 1." }], solution: 'function puissance(x, n) {\n  if (n === 0) return 1;\n  return x * puissance(x, n - 1);\n}\nconsole.log(puissance(3, 4));' }
      ] },
    { titre: "La portée des variables",
      cours: { texte: "Une variable <code>let</code> ou <code>const</code> n'existe que dans son <b>bloc</b> <code>{ … }</code>. Dehors, JavaScript ne la connaît pas.", code: 'let x = "dehors";\n{\n  let x = "dedans";\n  console.log(x);\n}\nconsole.log(x);', sortie: "dedans\ndehors" },
      exos: [
        { t: "sortie", code: 'let a = 1;\nif (true) {\n  let a = 2;\n}\nconsole.log(a);', rep: ["1"] },
        { t: "sortie", code: 'let total = 0;\nfor (let i = 0; i < 3; i++) {\n  total += i;\n}\nconsole.log(total);', rep: ["3"] },
        { t: "qcm", q: "Que se passe-t-il ?", code: 'function f() {\n  const secret = 42;\n}\nf();\nconsole.log(secret);', choix: ["Une erreur : secret n'existe pas ici", "42", "undefined"], r: 0 },
        { t: "sortie", code: 'let n = 5;\nfunction changer() {\n  n = 9;\n}\nchanger();\nconsole.log(n);', rep: ["9"], expl: "La fonction n'a pas déclaré de nouveau n : elle modifie celui de dehors." },
        { t: "qcm", q: "Pourquoi limiter la portée des variables ?", choix: ["Pour éviter que des parties du code se mélangent", "Pour aller plus vite", "C'est interdit sinon"], r: 0 }
      ] }
  ] },
  // ───────────── UNITÉ 16 ─────────────
  { titre: "Les erreurs", desc: "Les comprendre et les rattraper", lecons: [
    { titre: "Les types d'erreurs",
      cours: { texte: "Les erreurs les plus courantes : <code>ReferenceError</code> (variable inconnue), <code>TypeError</code> (mauvais usage, ex. appeler un nombre), <code>SyntaxError</code> (faute d'écriture), <code>RangeError</code> (valeur hors limites).", code: 'console.log(scrore); // ReferenceError : faute de frappe !' },
      exos: [
        { t: "paires", paires: [["ReferenceError", "variable inconnue"], ["TypeError", "mauvais usage d'une valeur"], ["SyntaxError", "faute d'écriture"], ["RangeError", "valeur hors limites"]] },
        { t: "qcm", q: "Quelle erreur donne ce code ?", code: 'const n = 5;\nn();', choix: ["TypeError", "ReferenceError", "SyntaxError"], r: 0 },
        { t: "qcm", q: "Quelle erreur donne ce code ?", code: 'console.log(vitesse);', choix: ["ReferenceError", "TypeError", "RangeError"], r: 0 },
        { t: "qcm", q: "Quelle erreur donne ce code ?", code: 'if (x > 3 {\n  console.log(x);\n}', choix: ["SyntaxError", "TypeError", "RangeError"], r: 0 },
        { t: "qcm", q: "Où regarder pour voir les erreurs dans le navigateur ?", choix: ["Dans la console (touche F12)", "Dans la barre d'adresse", "Nulle part"], r: 0 }
      ] },
    { titre: "try et catch",
      cours: { texte: "<code>try { … }</code> essaie un code ; s'il plante, on va dans <code>catch (e) { … }</code> au lieu de tout arrêter. <code>e.message</code> contient le message.", code: 'try {\n  const data = JSON.parse("pas du json");\n} catch (e) {\n  console.log("Sauvegarde abîmée !");\n}', sortie: "Sauvegarde abîmée !" },
      exos: [
        { t: "sortie", code: 'try {\n  inconnu();\n} catch (e) {\n  console.log("Oups");\n}', rep: ["Oups"] },
        { t: "sortie", code: 'try {\n  console.log("A");\n} catch (e) {\n  console.log("B");\n}', rep: ["A"] },
        { t: "sortie", code: 'try {\n  null.x;\n} catch (e) {\n  console.log(e.name);\n}', rep: ["TypeError"] },
        { t: "trou", q: "Rattrape l'erreur", code: 'try {\n  charger();\n} ___ (e) {\n  console.log("Erreur");\n}', choix: ["catch", "except", "else"], rep: ["catch"] },
        { t: "code", q: "Avec try/catch, essaie JSON.parse(\"{oups\") et affiche Erreur ! si ça plante", attendu: "Erreur !", doit: [{ re: "try", msg: "Utilise try." }, { re: "catch", msg: "Utilise catch." }], solution: 'try {\n  JSON.parse("{oups");\n} catch (e) {\n  console.log("Erreur !");\n}' }
      ] },
    { titre: "Lancer une erreur",
      cours: { texte: "<code>throw new Error(\"message\")</code> déclenche une erreur exprès, par exemple pour refuser une mauvaise valeur.", code: 'function retirer(argent, n) {\n  if (n > argent) throw new Error("Pas assez d\'argent");\n  return argent - n;\n}\ntry {\n  retirer(10, 50);\n} catch (e) {\n  console.log(e.message);\n}', sortie: "Pas assez d'argent" },
      exos: [
        { t: "sortie", code: 'try {\n  throw new Error("Boum");\n} catch (e) {\n  console.log(e.message);\n}', rep: ["Boum"] },
        { t: "qcm", q: "Que fait throw ?", choix: ["Déclenche une erreur", "Rattrape une erreur", "Lance une balle"], r: 0 },
        { t: "trou", q: "Refuse un âge négatif", code: 'if (age < 0) ___ new Error("Âge impossible");', choix: ["throw", "return", "catch"], rep: ["throw"] },
        { t: "sortie", code: 'function verifier(n) {\n  if (n > 10) throw new Error("Trop");\n  return "OK";\n}\nconsole.log(verifier(3));', rep: ["OK"] },
        { t: "sortie", code: 'function verifier(n) {\n  if (n > 10) throw new Error("Trop");\n  return "OK";\n}\ntry {\n  console.log(verifier(30));\n} catch (e) {\n  console.log(e.message);\n}', rep: ["Trop"] }
      ] },
    { titre: "finally",
      cours: { texte: "<code>finally { … }</code> s'exécute <b>toujours</b>, qu'il y ait une erreur ou non. Parfait pour « ranger » à la fin.", code: 'try {\n  console.log("Chargement…");\n  throw new Error("raté");\n} catch (e) {\n  console.log("Erreur");\n} finally {\n  console.log("Fini");\n}', sortie: "Chargement…\nErreur\nFini" },
      exos: [
        { t: "sortie", code: 'try {\n  console.log("A");\n} finally {\n  console.log("B");\n}', rep: ["A\nB"] },
        { t: "sortie", code: 'try {\n  throw new Error();\n} catch (e) {\n  console.log("X");\n} finally {\n  console.log("Y");\n}', rep: ["X\nY"] },
        { t: "paires", paires: [["try", "essayer"], ["catch", "si ça plante"], ["finally", "dans tous les cas"], ["throw", "déclencher une erreur"]] },
        { t: "qcm", q: "Quand s'exécute finally ?", choix: ["Toujours", "Seulement s'il y a une erreur", "Seulement s'il n'y en a pas"], r: 0 },
        { t: "ordre", q: "Remets le bloc dans l'ordre", lignes: true, rep: ["try {", "  jouer();", "} catch (e) {", '  console.log("Erreur");', "} finally {", '  console.log("Fin");', "}"] }
      ] }
  ] },
  // ───────────── UNITÉ 17 ─────────────
  { titre: "Le temps", desc: "Minuteurs, chronos et dates", lecons: [
    { titre: "setTimeout",
      cours: { texte: "<code>setTimeout(fonction, 1000)</code> lance la fonction <b>plus tard</b> (après 1000 millisecondes = 1 seconde). Le reste du code continue sans attendre !", code: 'console.log("A");\nsetTimeout(() => console.log("C"), 1000);\nconsole.log("B");\n// affiche A, B, puis C une seconde après' },
      exos: [
        { t: "qcm", q: "Combien de millisecondes dans 2 secondes ?", choix: ["2000", "200", "20"], r: 0 },
        { t: "qcm", q: "Dans quel ordre s'affichent les lettres ?", code: 'console.log("1");\nsetTimeout(() => console.log("2"), 0);\nconsole.log("3");', choix: ["1, 3, puis 2", "1, 2, 3", "2, 1, 3"], r: 0, expl: "Même avec 0 ms, le setTimeout passe après le code en cours." },
        { t: "trou", q: "Affiche Boum dans 3 secondes", code: 'setTimeout(() => console.log("Boum"), ___);', choix: ["3000", "3", "300"], rep: ["3000"] },
        { t: "qcm", q: "Que fait clearTimeout(id) ?", choix: ["Annule un setTimeout pas encore lancé", "Lance tout de suite", "Rien"], r: 0 },
        { t: "ordre", q: "Affiche Salut après une demi-seconde", rep: ["setTimeout", "(", "()", "=>", "console.log", "(", '"Salut"', ")", ",", "500", ")"], pieges: ["5"], sol: 'setTimeout(() => console.log("Salut"), 500)' }
      ] },
    { titre: "setInterval",
      cours: { texte: "<code>setInterval(fonction, 1000)</code> relance la fonction <b>toutes les</b> secondes, sans fin… jusqu'à <code>clearInterval(id)</code>.", code: 'let n = 3;\nconst id = setInterval(() => {\n  console.log(n);\n  n--;\n  if (n === 0) clearInterval(id);\n}, 1000);' },
      exos: [
        { t: "qcm", q: "Quelle est la différence entre setTimeout et setInterval ?", choix: ["setTimeout une fois, setInterval en boucle", "Aucune", "setInterval une seule fois"], r: 0 },
        { t: "trou", q: "Arrête la répétition", code: '___(minuteur);', choix: ["clearInterval", "stopInterval", "clearTimeout"], rep: ["clearInterval"] },
        { t: "qcm", q: "À quoi sert setInterval dans un jeu ?", choix: ["Faire bouger les ennemis ou décompter le temps régulièrement", "Charger la page", "Afficher une erreur"], r: 0 },
        { t: "paires", paires: [["setTimeout", "une fois, plus tard"], ["setInterval", "en boucle"], ["clearInterval", "arrêter la boucle"], ["1000", "une seconde"]] },
        { t: "qcm", q: "Combien de fois s'affiche Tic en 5 secondes ?", code: 'setInterval(() => console.log("Tic"), 1000);', choix: ["Environ 5 fois", "1 fois", "1000 fois"], r: 0 }
      ] },
    { titre: "Les dates",
      cours: { texte: "<code>new Date()</code> donne la date et l'heure de maintenant. <code>.getFullYear()</code>, <code>.getHours()</code>, <code>.getDay()</code> (0 = dimanche)…<br><code>Date.now()</code> donne le temps en millisecondes depuis 1970.", code: 'const d = new Date(2026, 11, 25);\nconsole.log(d.getFullYear());\nconsole.log(d.getMonth() + 1);\nconsole.log(d.getDate());', sortie: "2026\n12\n25" },
      exos: [
        { t: "sortie", code: 'const d = new Date(2030, 0, 1);\nconsole.log(d.getFullYear());', rep: ["2030"] },
        { t: "sortie", code: 'const d = new Date(2026, 5, 14);\nconsole.log(d.getMonth() + 1);', rep: ["6"], expl: "Les mois commencent à 0 (janvier = 0) : on ajoute 1." },
        { t: "qcm", q: "Que donne getDay() un dimanche ?", choix: ["0", "7", "1"], r: 0 },
        { t: "sortie", code: 'const h = new Date(2026, 0, 1, 20, 30).getHours();\nconsole.log(h >= 18 ? "Bonsoir" : "Bonjour");', rep: ["Bonsoir"] },
        { t: "qcm", q: "À quoi sert Date.now() ?", choix: ["Mesurer une durée (chrono)", "Changer la date de l'ordinateur", "Afficher un calendrier"], r: 0 }
      ] },
    { titre: "Projet : le chronomètre",
      cours: { texte: "Un chrono : on note <code>Date.now()</code> au départ, et toutes les 100 ms on affiche le temps écoulé, joliment formaté.", code: 'function formater(ms) {\n  const s = Math.floor(ms / 1000);\n  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");\n}\nconsole.log(formater(75000));', sortie: "1:15" },
      exos: [
        { t: "sortie", code: 'console.log(Math.floor(4500 / 1000));', rep: ["4"] },
        { t: "sortie", code: 'const s = 125;\nconsole.log(Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"));', rep: ["2:05"] },
        { t: "code", q: "Écris formater(ms) qui renvoie « minutes:secondes » (secondes sur 2 chiffres), puis affiche formater(61000)", attendu: "1:01", doit: [{ re: "padStart", msg: "Utilise padStart pour les secondes." }], solution: 'function formater(ms) {\n  const s = Math.floor(ms / 1000);\n  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");\n}\nconsole.log(formater(61000));' },
        { t: "qcm", q: "Comment calculer le temps écoulé ?", choix: ["Date.now() - depart", "depart - Date.now()", "Date.now() + depart"], r: 0, mono: true },
        { t: "ordre", q: "Remets le chrono dans l'ordre", lignes: true, rep: ["const depart = Date.now();", "setInterval(() => {", "  affichage.textContent = formater(Date.now() - depart);", "}, 100);"] }
      ] }
  ] },
  // ───────────── UNITÉ 18 ─────────────
  { titre: "Les classes", desc: "Fabriquer tes propres objets", lecons: [
    { titre: "Créer une classe",
      cours: { texte: "Une <b>classe</b> est un moule à objets. <code>constructor</code> remplit l'objet à sa création, <code>new</code> fabrique un objet.", code: 'class Robot {\n  constructor(nom) {\n    this.nom = nom;\n  }\n}\nconst r = new Robot("Bip");\nconsole.log(r.nom);', sortie: "Bip" },
      exos: [
        { t: "sortie", code: 'class Point {\n  constructor(x, y) {\n    this.x = x;\n    this.y = y;\n  }\n}\nconst p = new Point(3, 4);\nconsole.log(p.x + p.y);', rep: ["7"] },
        { t: "qcm", q: "Quel mot fabrique un objet à partir d'une classe ?", choix: ["new", "class", "make"], r: 0, mono: true },
        { t: "trou", q: "Complète le constructeur", code: 'class Chat {\n  ___(nom) {\n    this.nom = nom;\n  }\n}', choix: ["constructor", "init", "function"], rep: ["constructor"] },
        { t: "qcm", q: "Que désigne this dans le constructor ?", choix: ["L'objet en train d'être fabriqué", "La classe", "La page"], r: 0 },
        { t: "code", q: "Crée une classe Livre avec un constructor(titre), fabrique new Livre(\"Le robot\") et affiche son titre", attendu: "Le robot", doit: [{ re: "class\\s+Livre", msg: "Crée la classe Livre." }, { re: "new\\s+Livre", msg: "Fabrique un livre avec new." }], solution: 'class Livre {\n  constructor(titre) {\n    this.titre = titre;\n  }\n}\nconsole.log(new Livre("Le robot").titre);' }
      ] },
    { titre: "Les méthodes",
      cours: { texte: "Les <b>méthodes</b> sont les actions de l'objet. On les écrit dans la classe, sans le mot function.", code: 'class Compteur {\n  constructor() {\n    this.n = 0;\n  }\n  ajouter() {\n    this.n++;\n    return this;\n  }\n}\nconst c = new Compteur();\nc.ajouter().ajouter();\nconsole.log(c.n);', sortie: "2" },
      exos: [
        { t: "sortie", code: 'class Heros {\n  constructor() {\n    this.pv = 10;\n  }\n  blesser(d) {\n    this.pv -= d;\n  }\n}\nconst h = new Heros();\nh.blesser(4);\nconsole.log(h.pv);', rep: ["6"] },
        { t: "sortie", code: 'class Rect {\n  constructor(l, h) {\n    this.l = l;\n    this.h = h;\n  }\n  aire() {\n    return this.l * this.h;\n  }\n}\nconsole.log(new Rect(5, 6).aire());', rep: ["30"] },
        { t: "trou", q: "Appelle la méthode sauter", code: 'const lapin = new Lapin();\nlapin___sauter();', choix: [".", ":", "->"], rep: ["."] },
        { t: "qcm", q: "Pourquoi return this à la fin d'une méthode ?", choix: ["Pour pouvoir enchaîner les appels : c.ajouter().ajouter()", "C'est obligatoire", "Pour supprimer l'objet"], r: 0 },
        { t: "code", q: "Crée une classe Tirelire (argent = 0) avec une méthode deposer(n). Dépose 5 puis 7 et affiche l'argent", attendu: "12", doit: [{ re: "class\\s+Tirelire", msg: "Crée la classe Tirelire." }, { re: "deposer", msg: "Crée la méthode deposer." }], solution: 'class Tirelire {\n  constructor() {\n    this.argent = 0;\n  }\n  deposer(n) {\n    this.argent += n;\n  }\n}\nconst t = new Tirelire();\nt.deposer(5);\nt.deposer(7);\nconsole.log(t.argent);' }
      ] },
    { titre: "Plein d'objets",
      cours: { texte: "Avec une classe, on fabrique autant d'objets qu'on veut : une armée d'ennemis, un paquet de cartes…", code: 'class Ennemi {\n  constructor(pv) {\n    this.pv = pv;\n  }\n}\nconst vague = [new Ennemi(5), new Ennemi(8), new Ennemi(3)];\nconsole.log(vague.reduce((t, e) => t + e.pv, 0));', sortie: "16" },
      exos: [
        { t: "sortie", code: 'class A {\n  constructor(v) {\n    this.v = v;\n  }\n}\nconst a = new A(1), b = new A(2);\nb.v = 9;\nconsole.log(a.v);', rep: ["1"] },
        { t: "sortie", code: 'class Carte {\n  constructor(n) {\n    this.n = n;\n  }\n}\nconst main = [1, 2, 3].map((n) => new Carte(n * 10));\nconsole.log(main[2].n);', rep: ["30"] },
        { t: "sortie", code: 'class E {\n  constructor(nom, note) {\n    this.nom = nom;\n    this.note = note;\n  }\n}\nconst classe = [new E("A", 12), new E("B", 17)];\nconsole.log(classe.filter((e) => e.note > 15).length);', rep: ["1"] },
        { t: "qcm", q: "Changer un objet change-t-il les autres objets de la même classe ?", choix: ["Non, chacun a ses propres valeurs", "Oui, tous", "Seulement le premier"], r: 0 },
        { t: "qcm", q: "Quelle méthode de tableau fabrique plein d'objets à partir d'une liste de valeurs ?", choix: ["map", "find", "join"], r: 0, mono: true }
      ] },
    { titre: "L'héritage (extends)",
      cours: { texte: "<code>class Chien extends Animal</code> : Chien récupère tout ce qu'a Animal. <code>super(…)</code> appelle le constructeur du parent.", code: 'class Animal {\n  constructor(nom) {\n    this.nom = nom;\n  }\n  cri() {\n    return "...";\n  }\n}\nclass Chien extends Animal {\n  cri() {\n    return "Wouf";\n  }\n}\nconst c = new Chien("Rex");\nconsole.log(c.nom, c.cri());', sortie: "Rex Wouf" },
      exos: [
        { t: "sortie", code: 'class A {\n  salut() {\n    return "Salut";\n  }\n}\nclass B extends A {}\nconsole.log(new B().salut());', rep: ["Salut"] },
        { t: "sortie", code: 'class Vehicule {\n  constructor() {\n    this.roues = 4;\n  }\n}\nclass Moto extends Vehicule {\n  constructor() {\n    super();\n    this.roues = 2;\n  }\n}\nconsole.log(new Moto().roues);', rep: ["2"] },
        { t: "qcm", q: "À quoi sert super() dans le constructor ?", choix: ["Appeler le constructeur de la classe parente", "Rendre l'objet plus fort", "Supprimer le parent"], r: 0 },
        { t: "trou", q: "Fais hériter Boss de Ennemi", code: 'class Boss ___ Ennemi {}', choix: ["extends", "inherits", "from"], rep: ["extends"] },
        { t: "qcm", q: "Que donne new Chien(\"Rex\") instanceof Animal ?", choix: ["true", "false", "Une erreur"], r: 0, mono: true }
      ] },
    { titre: "Projet : un mini-RPG",
      cours: { texte: "Une classe Combattant avec des points de vie et une attaque : on fait se battre deux combattants tour par tour.", code: 'class Combattant {\n  constructor(nom, pv, force) {\n    Object.assign(this, { nom, pv, force });\n  }\n  attaquer(cible) {\n    cible.pv -= this.force;\n  }\n}\nconst a = new Combattant("Bip", 20, 6);\nconst b = new Combattant("Glitch", 15, 4);\nwhile (a.pv > 0 && b.pv > 0) {\n  a.attaquer(b);\n  if (b.pv > 0) b.attaquer(a);\n}\nconsole.log(a.pv > 0 ? a.nom : b.nom, "gagne !");', sortie: "Bip gagne !" },
      exos: [
        { t: "sortie", code: 'const b = { pv: 15 };\nfor (let i = 0; i < 3; i++) b.pv -= 6;\nconsole.log(b.pv);', rep: ["-3"] },
        { t: "qcm", q: "Combien d'attaques de 6 faut-il pour battre 15 PV ?", choix: ["3", "2", "15"], r: 0 },
        { t: "sortie", code: 'const o = {};\nObject.assign(o, { nom: "Bip", pv: 20 });\nconsole.log(o.pv);', rep: ["20"] },
        { t: "trou", q: "Le combat continue tant que les deux sont en vie", code: 'while (a.pv > 0 ___ b.pv > 0) {\n  tour();\n}', choix: ["&&", "||", "!"], rep: ["&&"] },
        { t: "code", q: "Crée une classe Monstre(pv) avec une méthode subir(d) qui enlève d PV. Crée un monstre de 30 PV, inflige 12 puis 9 et affiche ses PV", attendu: "9", doit: [{ re: "class\\s+Monstre", msg: "Crée la classe Monstre." }, { re: "subir", msg: "Crée la méthode subir." }], solution: 'class Monstre {\n  constructor(pv) {\n    this.pv = pv;\n  }\n  subir(d) {\n    this.pv -= d;\n  }\n}\nconst m = new Monstre(30);\nm.subir(12);\nm.subir(9);\nconsole.log(m.pv);' }
      ] }
  ] },
  // ───────────── UNITÉ 19 ─────────────
  { titre: "Algorithmes", desc: "Les recettes des pros", lecons: [
    { titre: "Le maximum à la main",
      cours: { texte: "Pour trouver le plus grand sans <code>Math.max</code> : on garde le meilleur vu jusqu'ici, et on le remplace si on trouve mieux.", code: 'const t = [4, 11, 7, 2];\nlet meilleur = t[0];\nfor (const x of t) {\n  if (x > meilleur) meilleur = x;\n}\nconsole.log(meilleur);', sortie: "11" },
      exos: [
        { t: "sortie", code: 'const t = [5, 2, 8, 1];\nlet m = t[0];\nfor (const x of t) if (x < m) m = x;\nconsole.log(m);', rep: ["1"] },
        { t: "sortie", code: 'const mots = ["chat", "hippopotame", "ours"];\nlet long = mots[0];\nfor (const m of mots) if (m.length > long.length) long = m;\nconsole.log(long);', rep: ["hippopotame"] },
        { t: "qcm", q: "Pourquoi commencer avec t[0] plutôt que 0 ?", choix: ["Si tous les nombres sont négatifs, 0 serait faux", "C'est plus rapide", "C'est obligatoire"], r: 0 },
        { t: "trou", q: "Garde le plus grand", code: 'if (x ___ meilleur) meilleur = x;', choix: [">", "<", "==="], rep: [">"] },
        { t: "code", q: "Sans Math.max, trouve le plus grand nombre du tableau notes avec une boucle et affiche-le", depart: 'const notes = [12, 19, 7, 15];\n', attendu: "19", doit: [{ re: "for|while|forEach|reduce", msg: "Utilise une boucle." }], solution: 'const notes = [12, 19, 7, 15];\nlet max = notes[0];\nfor (const n of notes) {\n  if (n > max) max = n;\n}\nconsole.log(max);' }
      ] },
    { titre: "Compter les apparitions",
      cours: { texte: "Pour compter combien de fois apparaît chaque chose : un objet compteur. <code>(compte[x] || 0) + 1</code> évite le problème de la première fois.", code: 'const compte = {};\nfor (const c of "abaca") {\n  compte[c] = (compte[c] || 0) + 1;\n}\nconsole.log(compte.a, compte.b);', sortie: "3 1" },
      exos: [
        { t: "sortie", code: 'const c = {};\nfor (const x of [1, 2, 1, 1]) c[x] = (c[x] || 0) + 1;\nconsole.log(c[1]);', rep: ["3"] },
        { t: "sortie", code: 'const c = {};\nconsole.log(c.z || 0);', rep: ["0"] },
        { t: "qcm", q: "Pourquoi (compte[x] || 0) ?", choix: ["La première fois compte[x] n'existe pas (undefined) : on part de 0", "Pour aller plus vite", "C'est pareil sans"], r: 0 },
        { t: "sortie", code: 'const votes = ["chat", "chien", "chat"];\nconst c = {};\nfor (const v of votes) c[v] = (c[v] || 0) + 1;\nconsole.log(Object.entries(c).sort((a, b) => b[1] - a[1])[0][0]);', rep: ["chat"] },
        { t: "code", q: "Compte combien de fois la lettre « e » apparaît dans phrase et affiche le résultat", depart: 'const phrase = "les elephants restent ensemble";\n', attendu: "8", doit: [{ re: "for|filter|split|reduce|match", msg: "Parcours la phrase pour compter." }], solution: 'const phrase = "les elephants restent ensemble";\nlet n = 0;\nfor (const c of phrase) {\n  if (c === "e") n++;\n}\nconsole.log(n);' }
      ] },
    { titre: "Le tri à bulles",
      cours: { texte: "Le <b>tri à bulles</b> : on compare les voisins deux par deux et on les échange s'ils sont dans le mauvais ordre, encore et encore.", code: 'const t = [5, 1, 4, 2];\nfor (let tour = 0; tour < t.length; tour++) {\n  for (let i = 0; i < t.length - 1; i++) {\n    if (t[i] > t[i + 1]) [t[i], t[i + 1]] = [t[i + 1], t[i]];\n  }\n}\nconsole.log(t.join(" "));', sortie: "1 2 4 5" },
      exos: [
        { t: "sortie", code: 'const t = [3, 1];\nif (t[0] > t[1]) [t[0], t[1]] = [t[1], t[0]];\nconsole.log(t.join(","));', rep: ["1,3"] },
        { t: "sortie", code: 'const t = [4, 3, 2, 1];\nfor (let i = 0; i < t.length - 1; i++) {\n  if (t[i] > t[i + 1]) [t[i], t[i + 1]] = [t[i + 1], t[i]];\n}\nconsole.log(t.join(","));', rep: ["3,2,1,4"], expl: "Après UN passage, le plus grand est arrivé au bout." },
        { t: "qcm", q: "Que compare le tri à bulles ?", choix: ["Deux voisins à la fois", "Le premier et le dernier", "Tout d'un coup"], r: 0 },
        { t: "trou", q: "Échange les voisins mal rangés", code: 'if (t[i] ___ t[i + 1]) {\n  [t[i], t[i + 1]] = [t[i + 1], t[i]];\n}', choix: [">", "<", "==="], rep: [">"] },
        { t: "qcm", q: "En vrai, pour trier vite, on utilise…", choix: [".sort((a, b) => a - b)", "Toujours le tri à bulles", "Math.random()"], r: 0 }
      ] },
    { titre: "Recherche dichotomique",
      cours: { texte: "Dans un tableau <b>trié</b>, on regarde le milieu et on garde la bonne moitié : à chaque étape, on élimine la moitié des cases !", code: 'function chercher(t, cible) {\n  let g = 0, d = t.length - 1;\n  while (g <= d) {\n    const m = Math.floor((g + d) / 2);\n    if (t[m] === cible) return m;\n    if (t[m] < cible) g = m + 1;\n    else d = m - 1;\n  }\n  return -1;\n}\nconsole.log(chercher([2, 5, 8, 12, 16, 23], 16));', sortie: "4" },
      exos: [
        { t: "sortie", code: 'console.log(Math.floor((0 + 9) / 2));', rep: ["4"] },
        { t: "qcm", q: "Quelle condition faut-il ?", choix: ["Le tableau doit être trié", "Le tableau doit être petit", "Aucune"], r: 0 },
        { t: "qcm", q: "Que renvoie la fonction si la cible n'est pas là ?", choix: ["-1", "0", "undefined"], r: 0, mono: true },
        { t: "trou", q: "La cible est plus grande : on garde la droite", code: 'if (t[m] < cible) g = m ___ 1;', choix: ["+", "-", "*"], rep: ["+"] },
        { t: "qcm", q: "Pour 1 000 000 de cases triées, combien d'étapes au maximum environ ?", choix: ["20", "1000", "500 000"], r: 0, expl: "On divise par 2 environ 20 fois pour passer d'un million à 1." }
      ] },
    { titre: "Inverser et vérifier",
      cours: { texte: "Inverser un texte : <code>[...mot].reverse().join(\"\")</code>. Un <b>palindrome</b> se lit pareil dans les deux sens (kayak, radar).", code: 'const envers = (m) => [...m].reverse().join("");\nconsole.log(envers("robot"));\nconst palindrome = (m) => m === envers(m);\nconsole.log(palindrome("kayak"));', sortie: "tobor\ntrue" },
      exos: [
        { t: "sortie", code: 'console.log([..."abc"].reverse().join(""));', rep: ["cba"] },
        { t: "sortie", code: 'const m = "radar";\nconsole.log(m === [...m].reverse().join(""));', rep: ["true"] },
        { t: "sortie", code: 'console.log([1, 2, 3].reverse().join(" "));', rep: ["3 2 1"] },
        { t: "qcm", q: "Lequel est un palindrome ?", choix: ["ressasser", "robot", "script"], r: 0 },
        { t: "code", q: "Écris une fonction palindrome(mot) qui renvoie true ou false, puis affiche palindrome(\"elle\")", attendu: "true", doit: [{ re: "palindrome", msg: "Crée la fonction palindrome." }, { re: "reverse", msg: "Utilise reverse()." }], solution: 'function palindrome(mot) {\n  return mot === [...mot].reverse().join("");\n}\nconsole.log(palindrome("elle"));' }
      ] }
  ] },
  // ───────────── UNITÉ 20 ─────────────
  { titre: "Internet et promesses", desc: "Attendre des réponses", lecons: [
    { titre: "Les promesses",
      cours: { texte: "Une <b>promesse</b> (Promise) représente un résultat qui arrivera <b>plus tard</b> (une réponse d'internet par exemple).<br><code>.then(fonction)</code> dit quoi faire quand le résultat arrive.", code: 'const attendre = (ms) => new Promise((ok) => setTimeout(ok, ms));\nattendre(1000).then(() => console.log("Une seconde plus tard"));' },
      exos: [
        { t: "qcm", q: "Qu'est-ce qu'une promesse ?", choix: ["Un résultat qui arrivera plus tard", "Une variable qui ne change jamais", "Une erreur"], r: 0 },
        { t: "trou", q: "Dis quoi faire quand ça arrive", code: 'charger().___((donnees) => afficher(donnees));', choix: ["then", "after", "wait"], rep: ["then"] },
        { t: "qcm", q: "Que fait .catch() sur une promesse ?", choix: ["Gère le cas où ça échoue", "Attrape la souris", "Annule la promesse"], r: 0 },
        { t: "paires", paires: [["Promise", "résultat qui arrivera plus tard"], [".then()", "quand ça réussit"], [".catch()", "quand ça échoue"], ["setTimeout", "attendre un peu"]] },
        { t: "qcm", q: "Pourquoi internet a-t-il besoin de promesses ?", choix: ["Les réponses mettent du temps à arriver", "Internet est trop rapide", "Pour la sécurité"], r: 0 }
      ] },
    { titre: "async et await",
      cours: { texte: "<code>await</code> attend qu'une promesse soit finie, comme si le code faisait une pause. On ne peut l'utiliser que dans une fonction <code>async</code>.", code: 'async function demarrer() {\n  console.log("Chargement…");\n  await attendre(1000);\n  console.log("Prêt !");\n}\ndemarrer();' },
      exos: [
        { t: "qcm", q: "Où peut-on utiliser await ?", choix: ["Dans une fonction async", "Partout", "Seulement dans une boucle"], r: 0 },
        { t: "trou", q: "Rends la fonction asynchrone", code: '___ function charger() {\n  const r = await fetch("data.json");\n}', choix: ["async", "await", "promise"], rep: ["async"] },
        { t: "ordre", q: "Remets la fonction dans l'ordre", lignes: true, rep: ["async function jouer() {", '  console.log("3, 2, 1…");', "  await attendre(3000);", '  console.log("Go !");', "}"] },
        { t: "qcm", q: "Que fait await attendre(2000) ?", choix: ["Attend 2 secondes avant de continuer la fonction", "Bloque l'ordinateur 2 secondes", "Rien"], r: 0 },
        { t: "qcm", q: "Comment gérer une erreur avec await ?", choix: ["Avec try / catch autour", "Avec .then", "Impossible"], r: 0 }
      ] },
    { titre: "Demander des données (fetch)",
      cours: { texte: "<code>fetch(adresse)</code> demande des données à un serveur. La réponse arrive avec une promesse ; <code>.json()</code> la transforme en objet.", code: 'async function blague() {\n  const reponse = await fetch("https://exemple.fr/api/blague");\n  const donnees = await reponse.json();\n  console.log(donnees.texte);\n}' },
      exos: [
        { t: "qcm", q: "À quoi sert fetch ?", choix: ["Demander des données à un serveur", "Dessiner", "Trier un tableau"], r: 0 },
        { t: "trou", q: "Transforme la réponse en objet", code: 'const donnees = await reponse.___();', choix: ["json", "parse", "text2"], rep: ["json"] },
        { t: "qcm", q: "Pourquoi deux await (fetch puis .json()) ?", choix: ["Les deux prennent du temps", "C'est une faute", "Pour aller plus vite"], r: 0 },
        { t: "ordre", q: "Remets la demande dans l'ordre", lignes: true, rep: ["async function meteo() {", '  const r = await fetch("/api/meteo");', "  const d = await r.json();", "  console.log(d.temperature);", "}"] },
        { t: "qcm", q: "Que se passe-t-il si internet est coupé ?", choix: ["fetch échoue : il faut un try / catch", "fetch attend pour toujours", "Rien"], r: 0 }
      ] },
    { titre: "Ordre d'exécution",
      cours: { texte: "Le code « normal » s'exécute d'abord, puis les promesses, puis les minuteurs. Comprendre l'ordre évite plein de bugs !", code: 'console.log("1");\nsetTimeout(() => console.log("4"), 0);\nPromise.resolve().then(() => console.log("3"));\nconsole.log("2");\n// affiche 1, 2, 3, 4' },
      exos: [
        { t: "qcm", q: "Qu'est-ce qui s'exécute en premier ?", choix: ["Le code normal, ligne par ligne", "Les setTimeout", "Les promesses"], r: 0 },
        { t: "qcm", q: "Dans quel ordre ?", code: 'console.log("A");\nPromise.resolve().then(() => console.log("B"));\nconsole.log("C");', choix: ["A, C, B", "A, B, C", "B, A, C"], r: 0 },
        { t: "qcm", q: "Entre une promesse déjà résolue et un setTimeout de 0 ms, qui passe en premier ?", choix: ["La promesse", "Le setTimeout", "Au hasard"], r: 0 },
        { t: "sortie", code: 'let x = 1;\nx += 1;\nconsole.log(x);', rep: ["2"] },
        { t: "qcm", q: "Pourquoi ce code affiche-t-il undefined ?", code: 'let d;\nfetch("/api").then((r) => (d = r));\nconsole.log(d);', choix: ["console.log passe avant que la réponse arrive", "fetch ne marche pas", "d est une constante"], r: 0 }
      ] }
  ] },
  // ───────────── UNITÉ 21 ─────────────
  { titre: "Sauvegarder", desc: "Garder des infos dans le navigateur", lecons: [
    { titre: "localStorage",
      cours: { texte: "<code>localStorage</code> garde des infos dans le navigateur, même après avoir fermé la page !<br><code>setItem(clé, valeur)</code> enregistre, <code>getItem(clé)</code> relit.", code: 'localStorage.setItem("record", "42");\nconst record = localStorage.getItem("record");' },
      exos: [
        { t: "qcm", q: "Que devient une info de localStorage quand on ferme la page ?", choix: ["Elle reste enregistrée", "Elle est effacée", "Elle part sur internet"], r: 0 },
        { t: "trou", q: "Relis le pseudo enregistré", code: 'const p = localStorage.___("pseudo");', choix: ["getItem", "setItem", "read"], rep: ["getItem"] },
        { t: "paires", paires: [["setItem", "enregistrer"], ["getItem", "relire"], ["removeItem", "effacer une info"], ["clear", "tout effacer"]] },
        { t: "qcm", q: "Que renvoie getItem pour une clé qui n'existe pas ?", choix: ["null", "0", "Une erreur"], r: 0, mono: true },
        { t: "qcm", q: "Quel type de valeur garde localStorage ?", choix: ["Seulement du texte", "N'importe quoi", "Seulement des nombres"], r: 0 }
      ] },
    { titre: "Sauvegarder un objet",
      cours: { texte: "localStorage ne garde que du texte : pour un objet, on le transforme en JSON avant, et on le relit avec JSON.parse.", code: 'const partie = { niveau: 3, vies: 2 };\nlocalStorage.setItem("partie", JSON.stringify(partie));\nconst relue = JSON.parse(localStorage.getItem("partie"));' },
      exos: [
        { t: "sortie", code: 'const texte = JSON.stringify({ niveau: 3 });\nconsole.log(JSON.parse(texte).niveau + 1);', rep: ["4"] },
        { t: "qcm", q: "Pourquoi JSON.stringify avant setItem ?", choix: ["localStorage ne garde que du texte", "Pour chiffrer", "Pour aller plus vite"], r: 0 },
        { t: "trou", q: "Relis la partie sous forme d'objet", code: 'const partie = JSON.___(localStorage.getItem("partie"));', choix: ["parse", "stringify", "read"], rep: ["parse"] },
        { t: "sortie", code: 'const brut = null;\nconst partie = JSON.parse(brut) || { niveau: 1 };\nconsole.log(partie.niveau);', rep: ["1"], expl: "Pas de sauvegarde (null) : on prend une partie neuve." },
        { t: "ordre", q: "Enregistre les réglages", lignes: true, rep: ["const reglages = { son: true };", 'localStorage.setItem("reglages", JSON.stringify(reglages));'] }
      ] },
    { titre: "Une sauvegarde solide",
      cours: { texte: "Une sauvegarde peut être absente ou abîmée : on protège la lecture avec <code>try / catch</code>, et on garde des valeurs par défaut.", code: 'function charger() {\n  try {\n    return JSON.parse(localStorage.getItem("partie")) || { niveau: 1 };\n  } catch (e) {\n    return { niveau: 1 };\n  }\n}' },
      exos: [
        { t: "sortie", code: 'function lire(texte) {\n  try {\n    return JSON.parse(texte);\n  } catch (e) {\n    return "abîmée";\n  }\n}\nconsole.log(lire("{oups"));', rep: ["abîmée"] },
        { t: "sortie", code: 'const defaut = { son: true, niveau: 1 };\nconst lu = { niveau: 4 };\nconst partie = { ...defaut, ...lu };\nconsole.log(partie.son, partie.niveau);', rep: ["true 4"] },
        { t: "qcm", q: "Pourquoi fusionner avec des valeurs par défaut ?", choix: ["Une vieille sauvegarde n'a peut-être pas toutes les nouvelles infos", "Pour effacer la sauvegarde", "Pour la rendre secrète"], r: 0 },
        { t: "qcm", q: "Est-ce que localStorage est un bon endroit pour un mot de passe ?", choix: ["Non, ce n'est pas sécurisé", "Oui, c'est parfait", "Seulement s'il est court"], r: 0 },
        { t: "qcm", q: "C'est comme ça que Natx Code garde ta progression !", choix: ["Vrai : dans le localStorage de ton navigateur", "Faux"], r: 0 }
      ] }
  ] },
  // ───────────── UNITÉ 22 ─────────────
  { titre: "Projets", desc: "De vrais petits programmes", lecons: [
    { titre: "FizzBuzz",
      cours: { texte: "Le classique : de 1 à 15, « Fizz » pour les multiples de 3, « Buzz » pour ceux de 5, « FizzBuzz » pour les deux, sinon le nombre.", code: 'for (let i = 1; i <= 15; i++) {\n  if (i % 15 === 0) console.log("FizzBuzz");\n  else if (i % 3 === 0) console.log("Fizz");\n  else if (i % 5 === 0) console.log("Buzz");\n  else console.log(i);\n}' },
      exos: [
        { t: "sortie", code: 'const i = 10;\nconsole.log(i % 15 === 0 ? "FizzBuzz" : i % 3 === 0 ? "Fizz" : i % 5 === 0 ? "Buzz" : i);', rep: ["Buzz"] },
        { t: "qcm", q: "Pourquoi tester % 15 en premier ?", choix: ["Sinon 15 donnerait seulement Fizz", "C'est plus joli", "Pour aller plus vite"], r: 0 },
        { t: "qcm", q: "Que donne FizzBuzz pour 9 ?", choix: ["Fizz", "Buzz", "9"], r: 0 },
        { t: "code", q: "Écris FizzBuzz de 1 à 5 (un résultat par ligne)", attendu: "1\n2\nFizz\n4\nBuzz", doit: [{ re: "for|while", msg: "Utilise une boucle." }, { re: "%", msg: "Utilise % pour les multiples." }], solution: 'for (let i = 1; i <= 5; i++) {\n  if (i % 15 === 0) console.log("FizzBuzz");\n  else if (i % 3 === 0) console.log("Fizz");\n  else if (i % 5 === 0) console.log("Buzz");\n  else console.log(i);\n}' },
        { t: "sortie", code: 'let n = 0;\nfor (let i = 1; i <= 15; i++) if (i % 3 === 0) n++;\nconsole.log(n);', rep: ["5"] }
      ] },
    { titre: "La liste de tâches",
      cours: { texte: "Une <b>todo list</b> : un tableau d'objets { texte, fait }. On ajoute, on coche, on compte ce qu'il reste.", code: 'const taches = [];\nconst ajouter = (texte) => taches.push({ texte, fait: false });\najouter("Coder");\najouter("Dormir");\ntaches[0].fait = true;\nconsole.log(taches.filter((t) => !t.fait).length, "tâche(s) restante(s)");', sortie: "1 tâche(s) restante(s)" },
      exos: [
        { t: "sortie", code: 'const t = [{ fait: true }, { fait: false }, { fait: true }];\nconsole.log(t.filter((x) => x.fait).length);', rep: ["2"] },
        { t: "sortie", code: 'const t = [{ texte: "A" }, { texte: "B" }];\nconsole.log(t.map((x) => "- " + x.texte).join("\\n"));', rep: ["- A\n- B"] },
        { t: "trou", q: "Retire les tâches faites", code: 'taches = taches.___((t) => !t.fait);', choix: ["filter", "map", "find"], rep: ["filter"] },
        { t: "qcm", q: "Comment cocher la 2e tâche ?", choix: ["taches[1].fait = true", "taches[2].fait = true", "taches.fait = 2"], r: 0, mono: true },
        { t: "code", q: "Le tableau taches est déjà créé. Affiche le texte de la première tâche PAS faite", depart: 'const taches = [{ texte: "Lire", fait: true }, { texte: "Coder", fait: false }, { texte: "Ranger", fait: false }];\n', attendu: "Coder", doit: [{ re: "find|filter|for", msg: "Cherche la première tâche pas faite." }], solution: 'const taches = [{ texte: "Lire", fait: true }, { texte: "Coder", fait: false }, { texte: "Ranger", fait: false }];\nconsole.log(taches.find((t) => !t.fait).texte);' }
      ] },
    { titre: "Le morpion : qui a gagné ?",
      cours: { texte: "Le plateau est un tableau de 9 cases. On liste les 8 lignes gagnantes et on vérifie si l'une d'elles a 3 fois le même symbole.", code: 'const lignes = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];\nfunction gagnant(p) {\n  for (const [a, b, c] of lignes) {\n    if (p[a] && p[a] === p[b] && p[a] === p[c]) return p[a];\n  }\n  return null;\n}\nconsole.log(gagnant(["X","X","X","","O","O","","",""]));', sortie: "X" },
      exos: [
        { t: "qcm", q: "Combien de lignes gagnantes au morpion ?", choix: ["8", "3", "9"], r: 0, expl: "3 lignes + 3 colonnes + 2 diagonales." },
        { t: "sortie", code: 'const p = ["O", "", "", "", "O", "", "", "", "O"];\nconsole.log(p[0] === p[4] && p[4] === p[8]);', rep: ["true"] },
        { t: "sortie", code: 'const p = Array(9).fill("");\np[4] = "X";\nconsole.log(p.filter((c) => c === "").length);', rep: ["8"] },
        { t: "qcm", q: "Pourquoi vérifier p[a] && … au début ?", choix: ["Pour que 3 cases vides ne comptent pas comme gagnantes", "Pour aller plus vite", "C'est inutile"], r: 0 },
        { t: "code", q: "Écris une fonction plein(p) qui renvoie true si aucune case n'est vide (\"\"), puis affiche plein([\"X\",\"O\",\"X\"])", attendu: "true", doit: [{ re: "plein", msg: "Crée la fonction plein." }], solution: 'function plein(p) {\n  return p.every((c) => c !== "");\n}\nconsole.log(plein(["X", "O", "X"]));' }
      ] },
    { titre: "Le convertisseur",
      cours: { texte: "Un convertisseur de températures : °C → °F avec <code>c * 9 / 5 + 32</code>, et l'inverse.", code: 'const versF = (c) => c * 9 / 5 + 32;\nconst versC = (f) => (f - 32) * 5 / 9;\nconsole.log(versF(100));\nconsole.log(versC(32));', sortie: "212\n0" },
      exos: [
        { t: "sortie", code: 'console.log(0 * 9 / 5 + 32);', rep: ["32"] },
        { t: "sortie", code: 'const versF = (c) => c * 9 / 5 + 32;\nconsole.log(versF(20));', rep: ["68"] },
        { t: "sortie", code: 'console.log((212 - 32) * 5 / 9);', rep: ["100"] },
        { t: "code", q: "Écris une fonction kmEnMiles(km) (1 km = 0.621 miles) et affiche kmEnMiles(100) arrondi avec Math.round", attendu: "62", doit: [{ re: "Math\\.round", msg: "Arrondis avec Math.round." }], solution: 'const kmEnMiles = (km) => km * 0.621;\nconsole.log(Math.round(kmEnMiles(100)));' },
        { t: "qcm", q: "Pourquoi arrondir le résultat ?", choix: ["Pour éviter des nombres comme 62.1000001", "Pour qu'il soit faux", "C'est obligatoire"], r: 0 }
      ] },
    { titre: "Le générateur de mots de passe",
      cours: { texte: "On tire des caractères au hasard dans une liste, autant de fois que la longueur voulue.", code: 'function motDePasse(n) {\n  const lettres = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!?";\n  let mdp = "";\n  for (let i = 0; i < n; i++) {\n    mdp += lettres[Math.floor(Math.random() * lettres.length)];\n  }\n  return mdp;\n}\nconsole.log(motDePasse(12));' },
      exos: [
        { t: "sortie", code: 'function mdp(n) {\n  let r = "";\n  for (let i = 0; i < n; i++) r += "a";\n  return r;\n}\nconsole.log(mdp(4).length);', rep: ["4"] },
        { t: "qcm", q: "Pourquoi enlever 0, O, 1, l et I de la liste ?", choix: ["Ils se ressemblent trop quand on recopie", "Ils sont interdits", "Pour aller plus vite"], r: 0 },
        { t: "trou", q: "Tire une position au hasard", code: 'const i = Math.floor(Math.random() * lettres.___);', choix: ["length", "size", "max"], rep: ["length"] },
        { t: "sortie", code: 'console.log("abc"[Math.floor(0.5 * 3)]);', rep: ["b"] },
        { t: "qcm", q: "Quel mot de passe est le plus solide ?", choix: ["K7!pQ2vX9?mR", "123456", "azerty"], r: 0 }
      ] },
    { titre: "Le quiz",
      cours: { texte: "Un quiz : un tableau de questions (objets avec la question, les choix et la bonne réponse), et un score.", code: 'const quiz = [\n  { q: "2 + 2 ?", choix: ["3", "4"], bonne: 1 },\n  { q: "Couleur du ciel ?", choix: ["bleu", "vert"], bonne: 0 }\n];\nconst reponses = [1, 1];\nconst score = quiz.filter((x, i) => reponses[i] === x.bonne).length;\nconsole.log(`Score : ${score}/${quiz.length}`);', sortie: "Score : 1/2" },
      exos: [
        { t: "sortie", code: 'const q = { choix: ["Paris", "Lyon"], bonne: 0 };\nconsole.log(q.choix[q.bonne]);', rep: ["Paris"] },
        { t: "sortie", code: 'const bonnes = [0, 2, 1];\nconst rep = [0, 1, 1];\nconsole.log(bonnes.filter((b, i) => b === rep[i]).length);', rep: ["2"] },
        { t: "sortie", code: 'const score = 3, total = 4;\nconsole.log(Math.round(100 * score / total) + " %");', rep: ["75 %"] },
        { t: "qcm", q: "Pourquoi ranger chaque question dans un objet ?", choix: ["Pour garder ensemble la question, les choix et la réponse", "Pour que ce soit plus lent", "C'est obligatoire"], r: 0 },
        { t: "code", q: "Avec le tableau quiz, affiche chaque question suivie de sa bonne réponse (« question → réponse », une par ligne)", depart: 'const quiz = [{ q: "2+2", choix: ["3", "4"], bonne: 1 }, { q: "Ciel", choix: ["bleu", "vert"], bonne: 0 }];\n', attendu: "2+2 → 4\nCiel → bleu", doit: [{ re: "for|forEach|map", msg: "Parcours le tableau quiz." }], solution: 'const quiz = [{ q: "2+2", choix: ["3", "4"], bonne: 1 }, { q: "Ciel", choix: ["bleu", "vert"], bonne: 0 }];\nfor (const x of quiz) {\n  console.log(x.q + " → " + x.choix[x.bonne]);\n}' }
      ] }
  ] },
  // ───────────── UNITÉ 23 ─────────────
  { titre: "Grands défis", desc: "Les classiques des codeurs", lecons: [
    { titre: "Les nombres premiers",
      cours: { texte: "Un nombre <b>premier</b> n'a que deux diviseurs : 1 et lui-même (2, 3, 5, 7, 11…).", code: 'function premier(n) {\n  if (n < 2) return false;\n  for (let d = 2; d * d <= n; d++) {\n    if (n % d === 0) return false;\n  }\n  return true;\n}\nconsole.log([...Array(20).keys()].filter(premier).join(" "));', sortie: "2 3 5 7 11 13 17 19" },
      exos: [
        { t: "sortie", code: 'console.log(21 % 7 === 0);', rep: ["true"] },
        { t: "qcm", q: "Lequel est premier ?", choix: ["17", "21", "25"], r: 0 },
        { t: "qcm", q: "Pourquoi s'arrêter quand d * d > n ?", choix: ["Un diviseur plus grand aurait un partenaire plus petit déjà testé", "Pour faire joli", "C'est faux"], r: 0 },
        { t: "sortie", code: 'console.log([...Array(5).keys()].join(","));', rep: ["0,1,2,3,4"] },
        { t: "code", q: "Écris premier(n) et affiche premier(29)", attendu: "true", doit: [{ re: "premier", msg: "Crée la fonction premier." }, { re: "%", msg: "Utilise % pour tester les diviseurs." }], solution: 'function premier(n) {\n  if (n < 2) return false;\n  for (let d = 2; d * d <= n; d++) {\n    if (n % d === 0) return false;\n  }\n  return true;\n}\nconsole.log(premier(29));' }
      ] },
    { titre: "La suite de Fibonacci",
      cours: { texte: "Chaque nombre est la somme des deux précédents : 0, 1, 1, 2, 3, 5, 8, 13…", code: 'const f = [0, 1];\nwhile (f.length < 10) f.push(f.at(-1) + f.at(-2));\nconsole.log(f.join(", "));', sortie: "0, 1, 1, 2, 3, 5, 8, 13, 21, 34" },
      exos: [
        { t: "qcm", q: "Après 21 et 34, quel nombre ?", choix: ["55", "45", "68"], r: 0 },
        { t: "sortie", code: 'let a = 0, b = 1;\nfor (let i = 0; i < 6; i++) [a, b] = [b, a + b];\nconsole.log(a);', rep: ["8"] },
        { t: "sortie", code: 'const f = [0, 1];\nwhile (f.length < 6) f.push(f.at(-1) + f.at(-2));\nconsole.log(f.at(-1));', rep: ["5"] },
        { t: "trou", q: "Ajoute la somme des deux derniers", code: 'f.push(f.at(-1) ___ f.at(-2));', choix: ["+", "*", "-"], rep: ["+"] },
        { t: "code", q: "Affiche le 12e nombre de Fibonacci (en commençant par 0, 1 : 0, 1, 1, 2, 3…)", attendu: "89", doit: [{ re: "for|while|function", msg: "Calcule-le avec une boucle ou une fonction." }], solution: 'const f = [0, 1];\nwhile (f.length < 12) f.push(f.at(-1) + f.at(-2));\nconsole.log(f[11]);' }
      ] },
    { titre: "Le binaire",
      cours: { texte: "Les ordinateurs comptent en <b>binaire</b> (0 et 1). <code>(5).toString(2)</code> donne <code>\"101\"</code>, <code>parseInt(\"101\", 2)</code> fait l'inverse.", code: 'console.log((5).toString(2));\nconsole.log(parseInt("1010", 2));\nconsole.log((255).toString(16));', sortie: "101\n10\nff" },
      exos: [
        { t: "sortie", code: 'console.log((6).toString(2));', rep: ["110"] },
        { t: "sortie", code: 'console.log(parseInt("111", 2));', rep: ["7"] },
        { t: "sortie", code: 'console.log((16).toString(16));', rep: ["10"], expl: "En base 16, « 10 » vaut seize." },
        { t: "qcm", q: "Combien de valeurs différentes avec 8 bits (8 chiffres binaires) ?", choix: ["256", "8", "16"], r: 0 },
        { t: "code", q: "Affiche 42 en binaire", attendu: "101010", doit: [{ re: "toString\\(\\s*2\\s*\\)", msg: "Utilise .toString(2)." }], solution: 'console.log((42).toString(2));' }
      ] },
    { titre: "La somme des chiffres",
      cours: { texte: "Pour additionner les chiffres d'un nombre : on le transforme en texte, on sépare les chiffres, et on additionne.", code: 'const n = 2026;\nconst somme = [...String(n)].reduce((t, c) => t + Number(c), 0);\nconsole.log(somme);', sortie: "10" },
      exos: [
        { t: "sortie", code: 'console.log(123 % 10);', rep: ["3"] },
        { t: "sortie", code: 'console.log(Math.floor(123 / 10));', rep: ["12"] },
        { t: "sortie", code: 'console.log([..."999"].reduce((t, c) => t + Number(c), 0));', rep: ["27"] },
        { t: "qcm", q: "Pourquoi Number(c) ?", choix: ["Chaque chiffre est un texte : sans Number, on collerait les chiffres", "Pour arrondir", "C'est inutile"], r: 0 },
        { t: "code", q: "Affiche la somme des chiffres de 405 (avec une boucle ou reduce)", attendu: "9", doit: [{ re: "for|while|reduce", msg: "Utilise une boucle ou reduce." }], solution: 'console.log([..."405"].reduce((t, c) => t + Number(c), 0));' }
      ] },
    { titre: "Les anagrammes",
      cours: { texte: "Deux mots sont des <b>anagrammes</b> s'ils ont les mêmes lettres (« chien » et « niche »). Astuce : on trie les lettres et on compare.", code: 'const trier = (m) => [...m].sort().join("");\nconst anagramme = (a, b) => trier(a) === trier(b);\nconsole.log(anagramme("chien", "niche"));', sortie: "true" },
      exos: [
        { t: "sortie", code: 'console.log([..."cba"].sort().join(""));', rep: ["abc"] },
        { t: "sortie", code: 'const trier = (m) => [...m].sort().join("");\nconsole.log(trier("ironique") === trier("onirique"));', rep: ["true"] },
        { t: "sortie", code: 'const trier = (m) => [...m].sort().join("");\nconsole.log(trier("robot") === trier("bob"));', rep: ["false"] },
        { t: "qcm", q: "Lesquels sont des anagrammes ?", choix: ["marie et aimer", "chat et chien", "bip et bop"], r: 0 },
        { t: "code", q: "Écris anagramme(a, b) et affiche anagramme(\"parisien\", \"aspirine\")", attendu: "true", doit: [{ re: "anagramme", msg: "Crée la fonction anagramme." }, { re: "sort", msg: "Trie les lettres avec sort()." }], solution: 'function anagramme(a, b) {\n  return [...a].sort().join("") === [...b].sort().join("");\n}\nconsole.log(anagramme("parisien", "aspirine"));' }
      ] },
    { titre: "Le chiffre de César",
      cours: { texte: "Le <b>code de César</b> décale chaque lettre : avec un décalage de 1, a devient b. On utilise les codes des lettres et <code>% 26</code> pour revenir à a après z.", code: 'function cesar(texte, d) {\n  return [...texte].map((c) => String.fromCharCode((c.charCodeAt(0) - 97 + d) % 26 + 97)).join("");\n}\nconsole.log(cesar("abc", 3));\nconsole.log(cesar("zut", 1));', sortie: "def\navu" },
      exos: [
        { t: "sortie", code: 'console.log("a".charCodeAt(0) - 97);', rep: ["0"] },
        { t: "sortie", code: 'console.log((25 + 1) % 26);', rep: ["0"], expl: "Après z (25), on revient à a (0)." },
        { t: "sortie", code: 'const c = (t, d) => [...t].map((x) => String.fromCharCode((x.charCodeAt(0) - 97 + d) % 26 + 97)).join("");\nconsole.log(c("bip", 1));', rep: ["cjq"] },
        { t: "qcm", q: "Comment décoder un message chiffré avec un décalage de 3 ?", choix: ["Décaler de 23 (ou de -3)", "Décaler encore de 3", "Impossible"], r: 0 },
        { t: "code", q: "Écris cesar(texte, d) pour les minuscules et affiche cesar(\"natx\", 2)", attendu: "pcvz", doit: [{ re: "charCodeAt", msg: "Utilise charCodeAt." }, { re: "fromCharCode", msg: "Utilise String.fromCharCode." }], solution: 'function cesar(texte, d) {\n  return [...texte].map((c) => String.fromCharCode((c.charCodeAt(0) - 97 + d) % 26 + 97)).join("");\n}\nconsole.log(cesar("natx", 2));' }
      ] },
    { titre: "Le grand quiz final",
      cours: { texte: "Bravo, tu es au bout du cours JavaScript ! Ce dernier quiz mélange tout : variables, conditions, boucles, tableaux, objets, fonctions et classes.", code: 'console.log("Je sais coder en JavaScript !");', sortie: "Je sais coder en JavaScript !" },
      exos: [
        { t: "sortie", code: 'const t = [1, 2, 3, 4];\nconsole.log(t.filter((x) => x % 2 === 0).map((x) => x * 10).join(" "));', rep: ["20 40"] },
        { t: "sortie", code: 'const o = { a: 1, b: 2 };\nconsole.log(Object.values(o).reduce((s, x) => s + x, 0));', rep: ["3"] },
        { t: "sortie", code: 'class C {\n  constructor() {\n    this.v = 2;\n  }\n  fois(n) {\n    this.v *= n;\n    return this;\n  }\n}\nconsole.log(new C().fois(3).fois(5).v);', rep: ["30"] },
        { t: "sortie", code: 'const [a, ...b] = "code";\nconsole.log(a + b.length);', rep: ["c3"] },
        { t: "paires", paires: [["const", "variable fixe"], ["=>", "fonction fléchée"], ["class", "moule à objets"], ["try", "rattraper une erreur"]] },
        { t: "qcm", q: "Et maintenant ?", choix: ["Je code mes propres jeux et pages !", "J'arrête tout", "Je ne sais pas"], r: 0, expl: "Le meilleur moyen de progresser : inventer tes propres projets. ⚡" }
      ] }
  ] }
  ]
});
