/* Natx Code — cours Python 🐍
   Types d'exercices : qcm, ordre, trou, paires, ecrire, sortie (voir app.js) */
window.NATX_COURS = window.NATX_COURS || [];
window.NATX_COURS.push({
  id: "python", nom: "Python", emoji: "🐍", couleur: "#3b82f6", lang: "python",
  desc: "Le langage idéal pour débuter : simple à lire, utilisé pour l'IA, les jeux et les robots.",
  unites: [
  // ───────────── UNITÉ 1 ─────────────
  { titre: "Premiers pas", desc: "Afficher du texte et faire des calculs", lecons: [
    { titre: "Ton premier programme",
      cours: { texte: "En Python, <code>print()</code> affiche quelque chose à l'écran.<br>Le texte se met toujours <b>entre guillemets</b>.", code: 'print("Bonjour !")', sortie: "Bonjour !" },
      exos: [
        { t: "qcm", q: "Quelle instruction affiche du texte à l'écran ?", choix: ["print()", "input()", "show()"], r: 0, mono: true },
        { t: "sortie", code: 'print("Salut")', rep: ["Salut"] },
        { t: "ordre", q: "Écris le code qui affiche Coucou", rep: ["print", "(", '"Coucou"', ")"], pieges: ["input", "Coucou"] },
        { t: "trou", q: "Complète pour afficher J'aime coder", code: '___("J\'aime coder")', choix: ["print", "write", "say"], rep: ["print"] },
        { t: "qcm", q: "Pourquoi ce code ne marche pas ?", code: 'print(Bonjour)', choix: ["Il manque les guillemets autour de Bonjour", "print doit avoir une majuscule", "Il faut un point à la fin"], r: 0, expl: "Sans guillemets, Python croit que Bonjour est une variable… qui n'existe pas !" },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'print("2 + 2")', choix: ["2 + 2", "4", '"2 + 2"'], r: 0, mono: true, expl: "Entre guillemets, c'est du texte : Python ne calcule pas, il recopie." },
        { t: "ecrire", q: "Écris le code qui affiche : Hello", rep: ['print("Hello")'] }
      ] },
    { titre: "Les calculs",
      cours: { texte: "Python est une super calculatrice ! Sans guillemets, il <b>calcule</b> :<br><code>+</code> plus, <code>-</code> moins, <code>*</code> fois, <code>/</code> divisé.", code: 'print(3 + 4)\nprint(10 * 2)', sortie: "7\n20" },
      exos: [
        { t: "sortie", code: 'print(5 + 3)', rep: ["8"] },
        { t: "qcm", q: "Quel symbole sert à multiplier en Python ?", choix: ["*", "x", "×"], r: 0, mono: true },
        { t: "sortie", code: 'print(10 - 4)', rep: ["6"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'print(7 / 2)', choix: ["3.5", "3", "3,5"], r: 0, mono: true, expl: "Python utilise un point (pas une virgule) pour les nombres à virgule." },
        { t: "trou", q: "Complète pour afficher 42", code: 'print(6 ___ 7)', choix: ["*", "+", "-"], rep: ["*"] },
        { t: "paires", paires: [["+", "addition"], ["-", "soustraction"], ["*", "multiplication"], ["/", "division"]] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'print(2 + 3 * 4)', choix: ["14", "20", "9"], r: 0, mono: true, expl: "Comme en maths : la multiplication passe avant l'addition. 3 × 4 = 12, puis 2 + 12 = 14." },
        { t: "ecrire", q: "Écris le code qui affiche le résultat de 12 + 30 (laisse Python calculer !)", rep: ['print(12 + 30)', 'print(30 + 12)'] }
      ] },
    { titre: "Commentaires et virgules",
      cours: { texte: "Un <code>#</code> crée un <b>commentaire</b> : Python l'ignore, c'est une note pour les humains.<br><code>print()</code> peut afficher plusieurs choses séparées par des <b>virgules</b> : il met un espace entre elles.", code: '# Ceci est un commentaire\nprint("J\'ai", 13, "ans")', sortie: "J'ai 13 ans" },
      exos: [
        { t: "sortie", code: 'print("Score :", 100)', rep: ["Score : 100"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: '# print("Caché")\nprint("Visible")', choix: ["Visible", "Caché puis Visible", "Rien du tout"], r: 0 },
        { t: "qcm", q: "À quoi sert un commentaire ?", choix: ["À expliquer le code aux humains", "À afficher un message", "À faire planter le programme"], r: 0 },
        { t: "ordre", q: "Écris le code qui affiche : Niveau 5", rep: ["print", "(", '"Niveau"', ",", "5", ")"], pieges: ["+", "#"] },
        { t: "sortie", code: 'print("A", "B", "C")', rep: ["A B C"] },
        { t: "trou", q: "Transforme cette ligne en commentaire", code: '___ Ce programme dit bonjour', choix: ["#", "//", "print"], rep: ["#"] },
        { t: "qcm", q: "Combien de lignes affiche ce programme ?", code: 'print("Un")\nprint("Deux")\n# print("Trois")', choix: ["2", "3", "1"], r: 0 }
      ] }
  ] },
  // ───────────── UNITÉ 2 ─────────────
  { titre: "Les variables", desc: "Ranger des valeurs et les faire évoluer", lecons: [
    { titre: "Ranger dans une boîte",
      cours: { texte: "Une <b>variable</b>, c'est une boîte avec un nom, dans laquelle on range une valeur.<br>On la remplit avec <code>=</code>.", code: 'pseudo = "Bip"\nage = 3\nprint(pseudo)\nprint(age)', sortie: "Bip\n3" },
      exos: [
        { t: "sortie", code: 'x = 7\nprint(x)', rep: ["7"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'nom = "Léo"\nprint("nom")', choix: ["nom", "Léo", "Une erreur"], r: 0, expl: "Avec des guillemets, c'est le texte « nom », pas la variable nom." },
        { t: "ordre", q: "Range 10 dans une variable qui s'appelle vies", rep: ["vies", "=", "10"], pieges: ["==", '"vies"'] },
        { t: "sortie", code: 'a = 4\nb = 5\nprint(a + b)', rep: ["9"] },
        { t: "qcm", q: "Quel nom de variable est valide ?", choix: ["mon_score", "mon score", "2score"], r: 0, mono: true, expl: "Pas d'espace dans un nom de variable, et il ne doit pas commencer par un chiffre." },
        { t: "trou", q: "Complète pour ranger \"bleu\" dans couleur", code: 'couleur ___ "bleu"\nprint(couleur)', choix: ["=", "==", ":"], rep: ["="] },
        { t: "ecrire", q: "Crée une variable niveau qui vaut 1", rep: ["niveau = 1"] }
      ] },
    { titre: "Changer une variable",
      cours: { texte: "Une variable peut <b>changer</b> ! On peut la remplacer, ou calculer sa nouvelle valeur à partir de l'ancienne.<br><code>score += 5</code> veut dire « ajoute 5 à score ».", code: 'score = 0\nscore = score + 10\nscore += 5\nprint(score)', sortie: "15" },
      exos: [
        { t: "sortie", code: 'x = 3\nx = 8\nprint(x)', rep: ["8"] },
        { t: "sortie", code: 'pts = 10\npts = pts + 5\nprint(pts)', rep: ["15"] },
        { t: "qcm", q: "Que fait score += 2 ?", choix: ["Ajoute 2 à score", "Met score à 2", "Compare score et 2"], r: 0 },
        { t: "sortie", code: 'vies = 3\nvies -= 1\nprint(vies)', rep: ["2"] },
        { t: "trou", q: "Complète pour doubler les pièces", code: 'pieces = 5\npieces ___ 2\nprint(pieces)  # affiche 10', choix: ["*=", "+=", "="], rep: ["*="] },
        { t: "paires", paires: [["x += 1", "ajoute 1"], ["x -= 1", "enlève 1"], ["x *= 2", "double"], ["x = 0", "remet à zéro"]] },
        { t: "sortie", code: 'a = 2\nb = a\na = 9\nprint(b)', rep: ["2"], expl: "b a reçu la valeur 2. Changer a ensuite ne change pas b." }
      ] },
    { titre: "Texte et nombres",
      cours: { texte: "Il existe plusieurs <b>types</b> : le texte (<code>str</code>), les entiers (<code>int</code>) et les nombres à virgule (<code>float</code>).<br>Pour mélanger texte et variables, le plus simple est la <b>f-string</b> : un <code>f</code> devant les guillemets, et la variable entre accolades <code>{ }</code>.", code: 'nom = "Bip"\nniveau = 4\nprint(f"{nom} est niveau {niveau}")', sortie: "Bip est niveau 4" },
      exos: [
        { t: "sortie", code: 'print("Ha" + "ha")', rep: ["Haha"], expl: "+ colle deux textes l'un après l'autre." },
        { t: "sortie", code: 'print("Ho" * 3)', rep: ["HoHoHo"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'print("5" + "5")', choix: ["55", "10", "Une erreur"], r: 0, mono: true, expl: "\"5\" est du texte : + les colle, ça donne 55." },
        { t: "qcm", q: "Que se passe-t-il ?", code: 'print("Âge : " + 13)', choix: ["Une erreur", "Âge : 13", "Âge : 1 3"], r: 0, expl: "On ne peut pas coller du texte et un nombre avec +. Il faut str(13) ou une f-string." },
        { t: "trou", q: "Complète pour faire une f-string", code: 'pseudo = "Neo"\nprint(___"Salut {pseudo} !")', choix: ["f", "s", "str"], rep: ["f"] },
        { t: "sortie", code: 'n = 3\nprint(f"Il reste {n} vies")', rep: ["Il reste 3 vies"] },
        { t: "paires", paires: [['"Bonjour"', "texte (str)"], ["42", "entier (int)"], ["3.14", "à virgule (float)"], ["str(5)", "transforme en texte"]] }
      ] },
    { titre: "Parler à l'utilisateur",
      cours: { texte: "<code>input()</code> pose une question et attend que l'utilisateur tape quelque chose.<br>Attention : ce qu'il tape est toujours du <b>texte</b>. Pour en faire un nombre, on utilise <code>int()</code>.", code: 'nom = input("Ton pseudo ? ")\nprint(f"Salut {nom} !")\nage = int(input("Ton âge ? "))\nprint(age + 1)' },
      exos: [
        { t: "qcm", q: "Quelle instruction demande quelque chose à l'utilisateur ?", choix: ["input()", "print()", "ask()"], r: 0, mono: true },
        { t: "qcm", q: "L'utilisateur tape 12. Que contient rep ?", code: 'rep = input("Un nombre ? ")', choix: ["Le texte \"12\"", "Le nombre 12", "Rien"], r: 0 },
        { t: "ordre", q: "Demande le prénom et range-le dans prenom", rep: ["prenom", "=", "input", "(", '"Prénom ? "', ")"], pieges: ["print"] },
        { t: "trou", q: "Complète pour transformer la réponse en nombre", code: 'age = ___(input("Âge ? "))\nprint(age + 1)', choix: ["int", "str", "print"], rep: ["int"] },
        { t: "qcm", q: "L'utilisateur tape 5. Qu'affiche ce code ?", code: 'n = input()\nprint(n + n)', choix: ["55", "10", "Une erreur"], r: 0, mono: true, expl: "input() renvoie du texte : \"5\" + \"5\" = \"55\"." },
        { t: "qcm", q: "Et maintenant, s'il tape 5 ?", code: 'n = int(input())\nprint(n + n)', choix: ["10", "55", "Une erreur"], r: 0, mono: true },
        { t: "ecrire", q: "Demande « Ta couleur ? » et range la réponse dans couleur", rep: ['couleur = input("Ta couleur ? ")', 'couleur = input("Ta couleur ?")'] }
      ] }
  ] },
  // ───────────── UNITÉ 3 ─────────────
  { titre: "Les conditions", desc: "Faire des choix avec if, elif et else", lecons: [
    { titre: "Si… alors",
      cours: { texte: "<code>if</code> fait quelque chose <b>seulement si</b> une condition est vraie.<br>N'oublie pas les <b>deux-points</b> <code>:</code> et le <b>décalage</b> (4 espaces) des lignes à l'intérieur.<br>Pour comparer : <code>==</code> égal, <code>!=</code> différent, <code>&gt;</code> <code>&lt;</code> <code>&gt;=</code> <code>&lt;=</code>.", code: 'vies = 0\nif vies == 0:\n    print("Game over")', sortie: "Game over" },
      exos: [
        { t: "paires", paires: [["==", "égal à"], ["!=", "différent de"], [">", "plus grand que"], ["<=", "plus petit ou égal"]] },
        { t: "sortie", code: 'x = 10\nif x > 5:\n    print("Grand")', rep: ["Grand"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'x = 3\nif x > 5:\n    print("Grand")\nprint("Fin")', choix: ["Fin", "Grand puis Fin", "Rien"], r: 0, expl: "3 n'est pas plus grand que 5 : la ligne décalée est sautée. Mais print(\"Fin\") n'est pas décalé, il s'exécute toujours." },
        { t: "qcm", q: "Quelle est la différence entre = et == ?", choix: ["= range une valeur, == compare", "Aucune", "== range une valeur, = compare"], r: 0 },
        { t: "trou", q: "Affiche Record si score vaut exactement 100", code: 'if score ___ 100:\n    print("Record !")', choix: ["==", "=", "!="], rep: ["=="] },
        { t: "ordre", q: "Remets les lignes dans l'ordre", lignes: true, rep: ["age = 15", "if age >= 13:", '    print("Accès autorisé")'] },
        { t: "qcm", q: "Qu'est-ce qui manque ?", code: 'if pieces > 10\n    print("Riche !")', choix: ["Les deux-points après 10", "Des parenthèses", "Un point-virgule"], r: 0 }
      ] },
    { titre: "Sinon",
      cours: { texte: "<code>else</code> (sinon) s'exécute quand la condition est <b>fausse</b>.<br><code>elif</code> (sinon si) teste une autre condition.", code: 'note = 14\nif note >= 16:\n    print("Excellent")\nelif note >= 10:\n    print("Bien")\nelse:\n    print("Courage")', sortie: "Bien" },
      exos: [
        { t: "sortie", code: 'x = 2\nif x > 5:\n    print("A")\nelse:\n    print("B")', rep: ["B"] },
        { t: "sortie", code: 't = 30\nif t > 25:\n    print("Chaud")\nelif t > 15:\n    print("Doux")\nelse:\n    print("Froid")', rep: ["Chaud"] },
        { t: "sortie", code: 't = 18\nif t > 25:\n    print("Chaud")\nelif t > 15:\n    print("Doux")\nelse:\n    print("Froid")', rep: ["Doux"] },
        { t: "trou", q: "Complète le programme", code: 'if vies > 0:\n    print("Continue")\n___:\n    print("Perdu")', choix: ["else", "elif", "if"], rep: ["else"] },
        { t: "qcm", q: "Dans un if / elif / else, combien de blocs peuvent s'exécuter ?", choix: ["Un seul", "Tous ceux qui sont vrais", "Toujours deux"], r: 0 },
        { t: "ordre", q: "Remets les lignes dans l'ordre", lignes: true, rep: ["if pluie:", '    print("Parapluie")', "else:", '    print("Lunettes de soleil")'] },
        { t: "qcm", q: "Qu'affiche ce code ? (% donne le reste de la division)", code: 'n = 7\nif n % 2 == 0:\n    print("Pair")\nelse:\n    print("Impair")', choix: ["Impair", "Pair", "7"], r: 0 }
      ] },
    { titre: "Et, ou, non",
      cours: { texte: "<code>and</code> : les deux conditions doivent être vraies.<br><code>or</code> : au moins une des deux.<br><code>not</code> : inverse vrai et faux.<br><code>True</code> (vrai) et <code>False</code> (faux) sont des <b>booléens</b>.", code: 'age = 14\ntaille = 150\nif age >= 12 and taille >= 140:\n    print("Tu peux monter !")', sortie: "Tu peux monter !" },
      exos: [
        { t: "qcm", q: "Que vaut True and False ?", choix: ["False", "True"], r: 0, mono: true },
        { t: "qcm", q: "Que vaut True or False ?", choix: ["True", "False"], r: 0, mono: true },
        { t: "sortie", code: 'print(not True)', rep: ["False"] },
        { t: "sortie", code: 'a = 5\nif a > 0 and a < 10:\n    print("Chiffre")', rep: ["Chiffre"] },
        { t: "trou", q: "Affiche Week-end ! le samedi ou le dimanche", code: 'if jour == "samedi" ___ jour == "dimanche":\n    print("Week-end !")', choix: ["or", "and", "not"], rep: ["or"] },
        { t: "paires", paires: [["and", "les deux"], ["or", "au moins un"], ["not", "l'inverse"], ["True", "vrai"]] },
        { t: "sortie", code: 'print(3 > 2 and 2 > 5)', rep: ["False"], expl: "3 > 2 est vrai, mais 2 > 5 est faux. Avec and, il faut que les deux soient vrais." }
      ] }
  ] },
  // ───────────── UNITÉ 4 ─────────────
  { titre: "Les boucles", desc: "Répéter sans recopier, et les listes", lecons: [
    { titre: "Répéter avec for",
      cours: { texte: "<code>for i in range(n):</code> répète un bloc <b>n fois</b>.<br>Attention : <code>i</code> commence à <b>0</b> et s'arrête juste <b>avant</b> n.", code: 'for i in range(3):\n    print(i)', sortie: "0\n1\n2" },
      exos: [
        { t: "qcm", q: "Combien de fois s'affiche Hop ?", code: 'for i in range(5):\n    print("Hop")', choix: ["5", "4", "6"], r: 0 },
        { t: "sortie", code: 'for i in range(4):\n    print(i)', rep: ["0\n1\n2\n3"] },
        { t: "qcm", q: "Quels nombres donne range(2, 5) ?", choix: ["2, 3, 4", "2, 3, 4, 5", "3, 4, 5"], r: 0, expl: "range(début, fin) : la fin n'est jamais incluse." },
        { t: "trou", q: "Complète la boucle", code: 'for i in ___(10):\n    print("Ligne", i)', choix: ["range", "len", "input"], rep: ["range"] },
        { t: "ordre", q: "Affiche 3 fois Bravo", lignes: true, rep: ["for i in range(3):", '    print("Bravo")'], pieges: ["for i in range(3)"] },
        { t: "sortie", code: 'total = 0\nfor i in range(4):\n    total += i\nprint(total)', rep: ["6"], expl: "0 + 1 + 2 + 3 = 6" },
        { t: "ecrire", q: "Écris la 1re ligne d'une boucle qui tourne 10 fois (avec i)", rep: ["for i in range(10):"] }
      ] },
    { titre: "Tant que",
      cours: { texte: "<code>while</code> répète <b>tant que</b> la condition est vraie.<br>Attention à la <b>boucle infinie</b> : la condition doit finir par devenir fausse !", code: 'n = 3\nwhile n > 0:\n    print(n)\n    n -= 1\nprint("Décollage !")', sortie: "3\n2\n1\nDécollage !" },
      exos: [
        { t: "sortie", code: 'x = 1\nwhile x < 4:\n    print(x)\n    x += 1', rep: ["1\n2\n3"] },
        { t: "qcm", q: "Que se passe-t-il ?", code: 'x = 1\nwhile x > 0:\n    print(x)', choix: ["Boucle infinie : ça ne s'arrête jamais", "Affiche 1 une seule fois", "Rien"], r: 0, expl: "x vaut toujours 1, donc x > 0 reste vrai pour toujours." },
        { t: "trou", q: "Complète la boucle", code: 'vies = 3\n___ vies > 0:\n    vies -= 1', choix: ["while", "for", "if"], rep: ["while"] },
        { t: "qcm", q: "Quand utiliser while plutôt que for ?", choix: ["Quand on ne sait pas à l'avance combien de tours faire", "Toujours", "Jamais"], r: 0 },
        { t: "sortie", code: 'n = 1\nwhile n < 50:\n    n *= 2\nprint(n)', rep: ["64"], expl: "1 → 2 → 4 → 8 → 16 → 32 → 64. Et 64 n'est plus < 50, donc on s'arrête." },
        { t: "ordre", q: "Remets les lignes dans l'ordre", lignes: true, rep: ["n = 5", "while n > 0:", "    n -= 1", 'print("Fini")'] }
      ] },
    { titre: "Les listes",
      cours: { texte: "Une <b>liste</b> range plusieurs valeurs dans une seule variable, entre crochets <code>[ ]</code>.<br>Le premier élément est à la position <b>0</b>.<br><code>len()</code> donne la taille, <code>.append()</code> ajoute à la fin.", code: 'fruits = ["pomme", "banane", "kiwi"]\nprint(fruits[0])\nfruits.append("mangue")\nprint(len(fruits))', sortie: "pomme\n4" },
      exos: [
        { t: "sortie", code: 'l = ["a", "b", "c"]\nprint(l[1])', rep: ["b"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'nombres = [4, 8, 15]\nprint(len(nombres))', choix: ["3", "2", "15"], r: 0, mono: true },
        { t: "trou", q: "Ajoute un bouclier dans le sac", code: 'sac = ["épée"]\nsac.___("bouclier")', choix: ["append", "add", "push"], rep: ["append"] },
        { t: "sortie", code: 'for f in ["pomme", "kiwi"]:\n    print(f)', rep: ["pomme\nkiwi"] },
        { t: "qcm", q: "Que se passe-t-il ?", code: 'l = [10, 20, 30]\nprint(l[3])', choix: ["Une erreur : la position 3 n'existe pas", "30", "20"], r: 0, expl: "Les positions sont 0, 1 et 2. La position 3 n'existe pas !" },
        { t: "sortie", code: 'l = [1, 2, 3]\nl.append(4)\nprint(l)', rep: ["[1, 2, 3, 4]"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'l = [5, 6, 7]\nprint(l[-1])', choix: ["7", "5", "Une erreur"], r: 0, mono: true, expl: "-1 veut dire « le dernier élément »." }
      ] }
  ] },
  // ───────────── UNITÉ 5 ─────────────
  { titre: "Les fonctions", desc: "Créer tes propres instructions", lecons: [
    { titre: "Créer une fonction",
      cours: { texte: "Une <b>fonction</b> est un morceau de code rangé sous un nom, pour le réutiliser.<br>On la crée avec <code>def</code>, puis on l'<b>appelle</b> avec son nom et des parenthèses.", code: 'def saluer():\n    print("Salut !")\n\nsaluer()\nsaluer()', sortie: "Salut !\nSalut !" },
      exos: [
        { t: "qcm", q: "Quel mot sert à créer une fonction ?", choix: ["def", "function", "func"], r: 0, mono: true },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'def cri():\n    print("Ahh")', choix: ["Rien : la fonction n'est jamais appelée", "Ahh", "Une erreur"], r: 0 },
        { t: "sortie", code: 'def bip():\n    print("bip")\n\nbip()\nbip()\nbip()', rep: ["bip\nbip\nbip"] },
        { t: "ordre", q: "Crée la fonction hello puis appelle-la", lignes: true, rep: ["def hello():", '    print("Hello")', "hello()"] },
        { t: "trou", q: "Appelle la fonction", code: 'def danse():\n    print("💃")\n\n___', choix: ["danse()", "danse", "def danse()"], rep: ["danse()"] },
        { t: "qcm", q: "Pourquoi utiliser des fonctions ?", choix: ["Pour réutiliser du code sans le recopier", "Pour ralentir le programme", "Ça ne sert à rien"], r: 0 }
      ] },
    { titre: "Paramètres et return",
      cours: { texte: "Une fonction peut recevoir des <b>paramètres</b> (entre les parenthèses) et <b>renvoyer</b> un résultat avec <code>return</code>.", code: 'def double(n):\n    return n * 2\n\nprint(double(5))\nprint(double(21))', sortie: "10\n42" },
      exos: [
        { t: "sortie", code: 'def carre(x):\n    return x * x\n\nprint(carre(4))', rep: ["16"] },
        { t: "sortie", code: 'def salut(nom):\n    print("Salut " + nom)\n\nsalut("Bip")', rep: ["Salut Bip"] },
        { t: "trou", q: "Complète pour renvoyer la somme", code: 'def somme(a, b):\n    ___ a + b', choix: ["return", "print", "def"], rep: ["return"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'def f(x):\n    return x + 1\n\nprint(f(f(1)))', choix: ["3", "2", "Une erreur"], r: 0, mono: true, expl: "f(1) = 2, puis f(2) = 3." },
        { t: "ecrire", q: "Appelle la fonction double avec 7 et affiche le résultat", rep: ["print(double(7))"] },
        { t: "paires", paires: [["def", "crée une fonction"], ["return", "renvoie un résultat"], ["(n)", "un paramètre"], ["f(3)", "appelle la fonction"]] },
        { t: "qcm", q: "Dans une fonction, quelle est la différence entre print et return ?", choix: ["print affiche, return renvoie la valeur au programme", "C'est pareil", "return affiche en plus gros"], r: 0 }
      ] }
  ] }
  ]
});
