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
      ] },
    { titre: "Puissances et divisions",
      cours: { texte: "Encore plus de calculs :<br><code>**</code> = puissance (2 ** 3 = 2 × 2 × 2),<br><code>//</code> = division entière (sans virgule),<br><code>%</code> = reste de la division.", code: 'print(2 ** 3)\nprint(17 // 5)\nprint(17 % 5)', sortie: "8\n3\n2" },
      exos: [
        { t: "sortie", code: 'print(3 ** 2)', rep: ["9"] },
        { t: "sortie", code: 'print(20 // 6)', rep: ["3"] },
        { t: "sortie", code: 'print(20 % 6)', rep: ["2"], expl: "20 = 3 × 6 + 2 : le reste est 2." },
        { t: "qcm", q: "Quel calcul dit si un nombre n est pair ?", choix: ["n % 2 == 0", "n // 2 == 0", "n ** 2 == 0"], r: 0, mono: true, expl: "Un nombre est pair si le reste de sa division par 2 vaut 0." },
        { t: "paires", paires: [["**", "puissance"], ["//", "division entière"], ["%", "reste"], ["/", "division à virgule"]] },
        { t: "trou", q: "Complète pour afficher 1000 (10 puissance 3)", code: 'print(10 ___ 3)', choix: ["**", "*", "//"], rep: ["**"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'print(7 / 2)\nprint(7 // 2)', choix: ["3.5 puis 3", "3 puis 3.5", "3.5 puis 3.5"], r: 0 }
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
      ] },
    { titre: "Plusieurs variables d'un coup",
      cours: { texte: "On peut créer plusieurs variables sur une seule ligne : <code>a, b = 1, 2</code>.<br>Et pour <b>échanger</b> deux variables : <code>a, b = b, a</code>. Pratique !", code: 'x, y = 5, 9\nx, y = y, x\nprint(x, y)', sortie: "9 5" },
      exos: [
        { t: "sortie", code: 'a, b = 3, 4\nprint(a + b)', rep: ["7"] },
        { t: "sortie", code: 'nom, age = "Bip", 3\nprint(nom)', rep: ["Bip"] },
        { t: "sortie", code: 'a, b = 1, 2\na, b = b, a\nprint(a)', rep: ["2"] },
        { t: "qcm", q: "Que fait a, b = b, a ?", choix: ["Échange les valeurs de a et b", "Met a et b à zéro", "Une erreur"], r: 0 },
        { t: "sortie", code: 'x = y = 0\nx += 5\nprint(x, y)', rep: ["5 0"], expl: "x = y = 0 donne 0 aux deux ; ensuite, seul x change." },
        { t: "ordre", q: "Crée vies = 3 et pieces = 10 en une seule ligne", rep: ["vies", ",", "pieces", "=", "3", ",", "10"], alt: [["pieces", ",", "vies", "=", "10", ",", "3"]], pieges: ["=="] }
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
      ] },
    { titre: "Conditions imbriquées",
      cours: { texte: "On peut mettre un <code>if</code> <b>dans</b> un autre <code>if</code>.<br>Chaque niveau ajoute un décalage de 4 espaces.", code: 'age = 15\nbillet = True\nif age >= 12:\n    if billet:\n        print("Entre !")\n    else:\n        print("Il faut un billet")', sortie: "Entre !" },
      exos: [
        { t: "sortie", code: 'x = 8\nif x > 5:\n    if x > 10:\n        print("Énorme")\n    else:\n        print("Moyen")', rep: ["Moyen"] },
        { t: "sortie", code: 'n = 0\nif n >= 0:\n    if n == 0:\n        print("Zéro")\n    else:\n        print("Positif")\nelse:\n    print("Négatif")', rep: ["Zéro"] },
        { t: "qcm", q: "Combien d'espaces devant print ?", code: 'if a:\n    if b:\n        print("ok")', choix: ["8", "4", "2"], r: 0, expl: "4 espaces par niveau : 2 niveaux = 8 espaces." },
        { t: "qcm", q: "Quelle ligne fait la même chose que ces deux if ?", code: 'if a > 0:\n    if b > 0:\n        print("Les deux")', choix: ["if a > 0 and b > 0:", "if a > 0 or b > 0:", "if not a > 0:"], r: 0, mono: true },
        { t: "ordre", q: "Si score > 50 : affiche Champion au-dessus de 90, sinon Bien", lignes: true, rep: ["if score > 50:", "    if score > 90:", '        print("Champion")', "    else:", '        print("Bien")'] },
        { t: "sortie", code: 'temp = 30\npluie = False\nif temp > 25:\n    if not pluie:\n        print("Plage !")', rep: ["Plage !"] }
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
      ] },
    { titre: "break et continue",
      cours: { texte: "<code>break</code> <b>arrête</b> la boucle tout de suite.<br><code>continue</code> <b>saute</b> directement au tour suivant.", code: 'for i in range(10):\n    if i == 3:\n        break\n    print(i)', sortie: "0\n1\n2" },
      exos: [
        { t: "sortie", code: 'for i in range(5):\n    if i == 2:\n        continue\n    print(i)', rep: ["0\n1\n3\n4"] },
        { t: "sortie", code: 'for i in range(100):\n    if i == 4:\n        break\nprint(i)', rep: ["4"] },
        { t: "qcm", q: "Que fait break ?", choix: ["Il arrête complètement la boucle", "Il passe au tour suivant", "Il recommence la boucle"], r: 0 },
        { t: "paires", paires: [["break", "arrêter la boucle"], ["continue", "passer au tour suivant"], ["for", "répéter un nombre de fois"], ["while", "répéter tant que"]] },
        { t: "trou", q: "Arrête la boucle quand on trouve le trésor", code: 'for case in cases:\n    if case == "trésor":\n        ___', choix: ["break", "continue", "print"], rep: ["break"] },
        { t: "sortie", code: 'n = 0\nwhile True:\n    n += 1\n    if n == 3:\n        break\nprint(n)', rep: ["3"], expl: "while True tourne sans fin… sauf si un break l'arrête." }
      ] },
    { titre: "Boucles imbriquées",
      cours: { texte: "Une boucle <b>dans</b> une boucle : pour chaque tour de la première, la deuxième fait <b>tous</b> ses tours.", code: 'for x in range(2):\n    for y in range(3):\n        print(x, y)', sortie: "0 0\n0 1\n0 2\n1 0\n1 1\n1 2" },
      exos: [
        { t: "qcm", q: "Combien de fois s'affiche Bip ?", code: 'for i in range(3):\n    for j in range(4):\n        print("Bip")', choix: ["12", "7", "4"], r: 0, expl: "3 × 4 = 12" },
        { t: "sortie", code: 'for i in range(2):\n    for j in range(2):\n        print(i + j)', rep: ["0\n1\n1\n2"] },
        { t: "sortie", code: 'for ligne in range(3):\n    print("*" * (ligne + 1))', rep: ["*\n**\n***"] },
        { t: "sortie", code: 'total = 0\nfor a in range(3):\n    for b in range(3):\n        total += 1\nprint(total)', rep: ["9"] },
        { t: "trou", q: "Complète la 2e boucle", code: 'for x in range(3):\n    ___ y in range(3):\n        print(x * y)', choix: ["for", "if", "while"], rep: ["for"] },
        { t: "qcm", q: "Quelle est la dernière ligne affichée ?", code: 'for i in range(1, 4):\n    print(i, "x 2 =", i * 2)', choix: ["3 x 2 = 6", "4 x 2 = 8", "2 x 2 = 4"], r: 0 }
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
      ] },
    { titre: "Valeurs par défaut",
      cours: { texte: "Un paramètre peut avoir une <b>valeur par défaut</b> : si on ne le donne pas, Python utilise celle-là.<br>Et une variable créée <b>dans</b> une fonction n'existe que dedans (variable <b>locale</b>).", code: 'def saluer(nom="champion"):\n    print("Salut", nom)\n\nsaluer("Bip")\nsaluer()', sortie: "Salut Bip\nSalut champion" },
      exos: [
        { t: "sortie", code: 'def puissance(x, n=2):\n    return x ** n\n\nprint(puissance(3))', rep: ["9"] },
        { t: "sortie", code: 'def puissance(x, n=2):\n    return x ** n\n\nprint(puissance(2, 5))', rep: ["32"] },
        { t: "qcm", q: "Que vaut b si on appelle f(1) ?", code: 'def f(a, b=10):\n    return a + b', choix: ["10", "1", "Une erreur"], r: 0 },
        { t: "sortie", code: 'def compte(n=3):\n    for i in range(n):\n        print("tic")\n\ncompte(2)', rep: ["tic\ntic"] },
        { t: "trou", q: "Donne la valeur par défaut 1 au paramètre pas", code: 'def avancer(pas___1):\n    print("Avance de", pas)', choix: ["=", "==", ":"], rep: ["="] },
        { t: "qcm", q: "Une variable créée DANS une fonction…", choix: ["n'existe que dans la fonction", "existe partout dans le programme", "est effacée de l'ordinateur"], r: 0, expl: "C'est une variable locale : en dehors de la fonction, Python ne la connaît pas." }
      ] }
  ] },
  // ───────────── UNITÉ 6 ─────────────
  { titre: "Les textes", desc: "Majuscules, morceaux et recherches", lecons: [
    { titre: "Majuscules et minuscules",
      cours: { texte: "Un texte a des <b>méthodes</b> (des outils qu'on appelle avec un point) :<br><code>.upper()</code> met tout en MAJUSCULES, <code>.lower()</code> en minuscules, <code>.capitalize()</code> seulement la 1re lettre en majuscule.", code: 'nom = "bip le robot"\nprint(nom.upper())\nprint(nom.capitalize())', sortie: "BIP LE ROBOT\nBip le robot" },
      exos: [
        { t: "sortie", code: 'print("Salut".upper())', rep: ["SALUT"] },
        { t: "sortie", code: 'print("BONJOUR".lower())', rep: ["bonjour"] },
        { t: "sortie", code: 'print("python".capitalize())', rep: ["Python"] },
        { t: "qcm", q: "Que fait .upper() ?", choix: ["Met le texte en majuscules", "Agrandit la police", "Met le texte en haut de l'écran"], r: 0 },
        { t: "trou", q: "Mets le pseudo en minuscules", code: 'pseudo = "NeO"\nprint(pseudo.___())', choix: ["lower", "upper", "small"], rep: ["lower"] },
        { t: "sortie", code: 'r = "Oui"\nprint(r.lower() == "oui")', rep: ["True"], expl: "Pratique pour comparer une réponse sans s'occuper des majuscules." }
      ] },
    { titre: "Découper un texte",
      cours: { texte: "Chaque lettre a une position qui commence à <b>0</b>.<br><code>mot[0]</code> = 1re lettre, <code>mot[-1]</code> = dernière, <code>mot[1:3]</code> = positions 1 et 2 (la fin n'est pas incluse).<br><code>len(mot)</code> donne la longueur.", code: 'mot = "robot"\nprint(mot[0])\nprint(mot[-1])\nprint(mot[1:3])\nprint(len(mot))', sortie: "r\nt\nob\n5" },
      exos: [
        { t: "sortie", code: 'print("Natx"[0])', rep: ["N"] },
        { t: "sortie", code: 'print("code"[-1])', rep: ["e"] },
        { t: "sortie", code: 'print(len("Bonjour"))', rep: ["7"] },
        { t: "sortie", code: 'print("Python"[0:3])', rep: ["Pyt"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'mot = "salut"\nprint(mot[1])', choix: ["a", "s", "l"], r: 0, mono: true },
        { t: "sortie", code: 'm = "banane"\nprint(m[2:])', rep: ["nane"], expl: "Rien après les deux-points = jusqu'à la fin." }
      ] },
    { titre: "Chercher et remplacer",
      cours: { texte: "<code>in</code> vérifie si un texte en contient un autre.<br><code>.replace(a, b)</code> remplace a par b, <code>.count(x)</code> compte les x,<br><code>.split()</code> coupe le texte en une liste de mots.", code: 'phrase = "le chat et le chien"\nprint("chat" in phrase)\nprint(phrase.replace("chat", "robot"))\nprint(phrase.count("le"))', sortie: "True\nle robot et le chien\n2" },
      exos: [
        { t: "sortie", code: 'print("a" in "chat")', rep: ["True"] },
        { t: "sortie", code: 'print("bonjour".replace("o", "0"))', rep: ["b0nj0ur"] },
        { t: "sortie", code: 'print("ananas".count("a"))', rep: ["3"] },
        { t: "sortie", code: 'mots = "un deux trois".split()\nprint(len(mots))', rep: ["3"] },
        { t: "trou", q: "Remplace pomme par fraise", code: 'texte = "tarte aux pommes"\nprint(texte.___("pomme", "fraise"))', choix: ["replace", "change", "swap"], rep: ["replace"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'print("Z" in "pizza")', choix: ["False", "True", "Une erreur"], r: 0, mono: true, expl: "Le Z majuscule n'est pas le z minuscule !" }
      ] }
  ] },
  // ───────────── UNITÉ 7 ─────────────
  { titre: "Listes avancées", desc: "Trier, retirer, parcourir", lecons: [
    { titre: "Trier et calculer",
      cours: { texte: "<code>sorted(liste)</code> donne la liste triée,<br><code>min()</code> le plus petit, <code>max()</code> le plus grand, <code>sum()</code> la somme.", code: 'notes = [12, 8, 17, 15]\nprint(sorted(notes))\nprint(max(notes))\nprint(sum(notes))', sortie: "[8, 12, 15, 17]\n17\n52" },
      exos: [
        { t: "sortie", code: 'print(min([4, 2, 9]))', rep: ["2"] },
        { t: "sortie", code: 'print(sum([1, 2, 3, 4]))', rep: ["10"] },
        { t: "sortie", code: 'print(sorted([3, 1, 2]))', rep: ["[1, 2, 3]"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'print(sorted(["kiwi", "abricot", "melon"]))', choix: ["['abricot', 'kiwi', 'melon']", "['kiwi', 'abricot', 'melon']", "['melon', 'kiwi', 'abricot']"], r: 0, mono: true, expl: "Les textes sont triés par ordre alphabétique." },
        { t: "paires", paires: [["min()", "le plus petit"], ["max()", "le plus grand"], ["sum()", "la somme"], ["sorted()", "la liste triée"]] },
        { t: "sortie", code: 'n = [10, 20, 30]\nprint(sum(n) / len(n))', rep: ["20.0"], expl: "La moyenne = somme ÷ nombre d'éléments. Et / donne toujours un nombre à virgule." }
      ] },
    { titre: "Ajouter et retirer",
      cours: { texte: "<code>.append(x)</code> ajoute à la fin, <code>.insert(i, x)</code> ajoute à la position i,<br><code>.remove(x)</code> retire la valeur x, <code>.pop()</code> retire (et renvoie) le dernier.", code: 'sac = ["épée", "potion"]\nsac.insert(0, "carte")\nsac.remove("potion")\nprint(sac)', sortie: "['carte', 'épée']" },
      exos: [
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'l = [1, 2, 3]\nl.pop()\nprint(l)', choix: ["[1, 2]", "[2, 3]", "[1, 2, 3]"], r: 0, mono: true },
        { t: "sortie", code: 'l = [5, 6, 7]\nprint(l.pop())', rep: ["7"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'l = ["a", "b", "c"]\nl.remove("b")\nprint(len(l))', choix: ["2", "3", "1"], r: 0 },
        { t: "trou", q: "Ajoute 0 au début de la liste", code: 'l = [1, 2]\nl.___(0, 0)', choix: ["insert", "append", "add"], rep: ["insert"] },
        { t: "paires", paires: [[".append(x)", "ajoute à la fin"], [".insert(i, x)", "ajoute à la position i"], [".remove(x)", "retire la valeur x"], [".pop()", "retire le dernier"]] },
        { t: "sortie", code: 'l = [3, 1, 2]\nl.sort()\nprint(l[0])', rep: ["1"], expl: ".sort() trie la liste elle-même (sorted() en fabrique une nouvelle)." }
      ] },
    { titre: "Parcourir avec les positions",
      cours: { texte: "<code>enumerate()</code> donne la <b>position</b> et la <b>valeur</b> de chaque élément en même temps.", code: 'couleurs = ["rouge", "vert"]\nfor i, c in enumerate(couleurs):\n    print(i, c)', sortie: "0 rouge\n1 vert" },
      exos: [
        { t: "sortie", code: 'for i, c in enumerate(["a", "b", "c"]):\n    print(i)', rep: ["0\n1\n2"] },
        { t: "sortie", code: 'l = ["x", "y"]\nfor i in range(len(l)):\n    print(l[i])', rep: ["x\ny"] },
        { t: "qcm", q: "Que donne enumerate ?", choix: ["La position et la valeur de chaque élément", "Seulement les valeurs", "Le nombre d'éléments"], r: 0 },
        { t: "sortie", code: 'scores = [5, 9, 3]\nmeilleur = 0\nfor s in scores:\n    if s > meilleur:\n        meilleur = s\nprint(meilleur)', rep: ["9"] },
        { t: "sortie", code: 'mots = ["chat", "ours", "loup"]\nfor m in mots:\n    if "o" in m:\n        print(m)', rep: ["ours\nloup"] },
        { t: "ordre", q: "Affiche chaque nom avec sa position", lignes: true, rep: ['noms = ["Léa", "Tom"]', "for i, nom in enumerate(noms):", "    print(i, nom)"] }
      ] }
  ] },
  // ───────────── UNITÉ 8 ─────────────
  { titre: "Les dictionnaires", desc: "Ranger des infos avec des étiquettes", lecons: [
    { titre: "Créer un dictionnaire",
      cours: { texte: "Un <b>dictionnaire</b> range des valeurs avec des <b>clés</b> (des étiquettes), entre accolades : <code>{\"clé\": valeur}</code>.<br>On lit une valeur avec <code>d[\"clé\"]</code>.", code: 'perso = {"nom": "Bip", "niveau": 3}\nprint(perso["nom"])\nprint(perso["niveau"])', sortie: "Bip\n3" },
      exos: [
        { t: "sortie", code: 'd = {"a": 1, "b": 2}\nprint(d["b"])', rep: ["2"] },
        { t: "qcm", q: "Lequel est un dictionnaire ?", choix: ['{"pv": 100}', '["pv", 100]', '("pv", 100)'], r: 0, mono: true },
        { t: "trou", q: "Lis la couleur du chat", code: 'chat = {"nom": "Moka", "couleur": "gris"}\nprint(chat[___])', choix: ['"couleur"', '"gris"', "couleur"], rep: ['"couleur"'] },
        { t: "sortie", code: 'stock = {"pommes": 5, "poires": 2}\nprint(stock["pommes"] + stock["poires"])', rep: ["7"] },
        { t: "qcm", q: "Que se passe-t-il ?", code: 'd = {"x": 1}\nprint(d["y"])', choix: ["Une erreur : la clé y n'existe pas", "None", "0"], r: 0, expl: "Python affiche une KeyError : cette clé n'existe pas." },
        { t: "paires", paires: [["{ }", "dictionnaire"], ["[ ]", "liste"], ['"nom"', "une clé"], ['d["nom"]', "lire une valeur"]] }
      ] },
    { titre: "Modifier un dictionnaire",
      cours: { texte: "<code>d[\"clé\"] = valeur</code> ajoute <b>ou</b> modifie,<br><code>del d[\"clé\"]</code> supprime,<br><code>\"clé\" in d</code> vérifie si la clé existe.", code: 'sac = {"or": 10}\nsac["or"] += 5\nsac["clé"] = 1\nprint(sac)', sortie: "{'or': 15, 'clé': 1}" },
      exos: [
        { t: "sortie", code: 'd = {"pv": 10}\nd["pv"] = 50\nprint(d["pv"])', rep: ["50"] },
        { t: "sortie", code: 'd = {}\nd["x"] = 3\nprint(len(d))', rep: ["1"] },
        { t: "sortie", code: 'd = {"a": 1}\nprint("a" in d)', rep: ["True"] },
        { t: "trou", q: "Supprime la clé bonus", code: 'd = {"bonus": 5, "vies": 3}\n___ d["bonus"]', choix: ["del", "remove", "pop"], rep: ["del"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'score = {"Léa": 3}\nscore["Léa"] += 2\nprint(score["Léa"])', choix: ["5", "3", "2"], r: 0 },
        { t: "ecrire", q: "Ajoute la clé \"vitesse\" avec la valeur 10 dans le dictionnaire voiture", rep: ['voiture["vitesse"] = 10'] }
      ] },
    { titre: "Parcourir un dictionnaire",
      cours: { texte: "<code>for cle in d:</code> parcourt les clés.<br><code>for cle, valeur in d.items():</code> donne les deux en même temps.<br><code>d.values()</code> donne seulement les valeurs.", code: 'notes = {"maths": 15, "anglais": 12}\nfor matiere, note in notes.items():\n    print(matiere, note)', sortie: "maths 15\nanglais 12" },
      exos: [
        { t: "sortie", code: 'd = {"a": 1, "b": 2}\nfor k in d:\n    print(k)', rep: ["a\nb"] },
        { t: "sortie", code: 'prix = {"pain": 1, "jus": 3}\ntotal = 0\nfor v in prix.values():\n    total += v\nprint(total)', rep: ["4"] },
        { t: "qcm", q: "Que donne .items() ?", choix: ["Les paires clé + valeur", "Seulement les clés", "Le nombre d'éléments"], r: 0 },
        { t: "sortie", code: 'd = {"x": 2, "y": 5}\nfor k, v in d.items():\n    print(k, v * 10)', rep: ["x 20\ny 50"] },
        { t: "trou", q: "Parcours les noms et les âges", code: 'for nom, age in amis.___():\n    print(nom, age)', choix: ["items", "keys", "all"], rep: ["items"] },
        { t: "sortie", code: 'd = {"a": 1, "b": 2, "c": 3}\nprint(len(d))', rep: ["3"] }
      ] }
  ] },
  // ───────────── UNITÉ 9 ─────────────
  { titre: "Le hasard et les modules", desc: "import, random et math", lecons: [
    { titre: "Importer un module",
      cours: { texte: "Un <b>module</b> est une boîte d'outils déjà écrits. On l'ajoute avec <code>import</code>.<br>Par exemple <code>math</code> : <code>math.sqrt()</code> (racine carrée), <code>math.pi</code>.<br>Et <code>round()</code> arrondit (sans module).", code: 'import math\nprint(math.sqrt(16))\nprint(round(math.pi, 2))', sortie: "4.0\n3.14" },
      exos: [
        { t: "qcm", q: "Quel mot ajoute un module ?", choix: ["import", "include", "use"], r: 0, mono: true },
        { t: "sortie", code: 'import math\nprint(math.sqrt(25))', rep: ["5.0"] },
        { t: "sortie", code: 'print(round(3.7))', rep: ["4"], expl: "round() arrondit au plus proche." },
        { t: "sortie", code: 'print(round(7.89, 1))', rep: ["7.9"] },
        { t: "trou", q: "Complète pour utiliser le module math", code: '___ math\nprint(math.pi)', choix: ["import", "from", "def"], rep: ["import"] },
        { t: "qcm", q: "Que vaut math.pi environ ?", choix: ["3.14", "2.71", "1.41"], r: 0, mono: true }
      ] },
    { titre: "Le hasard",
      cours: { texte: "Le module <code>random</code> fait des tirages au hasard :<br><code>random.randint(1, 6)</code> donne un entier entre 1 et 6 (les deux inclus),<br><code>random.choice(liste)</code> choisit un élément au hasard.", code: 'import random\nde = random.randint(1, 6)\nprint("Tu as fait", de)\nprint(random.choice(["pile", "face"]))' },
      exos: [
        { t: "qcm", q: "Que peut afficher ce code ?", code: 'import random\nprint(random.randint(1, 3))', choix: ["1, 2 ou 3", "1 ou 2 seulement", "N'importe quel nombre"], r: 0, expl: "Avec randint, les deux bornes sont incluses." },
        { t: "trou", q: "Tire une carte au hasard", code: 'import random\ncarte = random.___(["roi", "dame", "valet"])', choix: ["choice", "randint", "pick"], rep: ["choice"] },
        { t: "qcm", q: "Pourquoi ce code plante-t-il ?", code: 'n = random.randint(1, 10)', choix: ["Il manque import random au début", "randint s'écrit RandInt", "Il faut des guillemets"], r: 0 },
        { t: "ordre", q: "Simule un dé à 6 faces", rep: ["random", ".", "randint", "(", "1", ",", "6", ")"], pieges: ["choice"] },
        { t: "paires", paires: [["random.randint(1, 6)", "un nombre de 1 à 6"], ["random.choice(l)", "un élément au hasard"], ["import random", "charger le module"], ["math.sqrt(9)", "racine carrée"]] },
        { t: "qcm", q: "Si on lance ce programme 2 fois, affiche-t-il forcément la même chose ?", code: 'import random\nprint(random.randint(1, 100))', choix: ["Non, c'est au hasard à chaque fois", "Oui, toujours", "Oui, toujours 1"], r: 0 }
      ] },
    { titre: "Projet : devine le nombre",
      cours: { texte: "On assemble tout ! L'ordinateur choisit un nombre au hasard, et on devine jusqu'à trouver grâce à une boucle <code>while</code>.", code: 'import random\nsecret = random.randint(1, 20)\nessai = 0\nwhile essai != secret:\n    essai = int(input("Ton nombre ? "))\n    if essai < secret:\n        print("Plus grand !")\n    elif essai > secret:\n        print("Plus petit !")\nprint("Gagné !")' },
      exos: [
        { t: "qcm", q: "Pourquoi mettre int() autour de input() ?", choix: ["Pour transformer la réponse en nombre", "Pour afficher un nombre", "Pour tirer au hasard"], r: 0 },
        { t: "qcm", q: "Quand la boucle while s'arrête-t-elle ?", choix: ["Quand essai est égal à secret", "Après 20 essais", "Jamais"], r: 0 },
        { t: "ordre", q: "Remets le début du jeu dans l'ordre", lignes: true, rep: ["import random", "secret = random.randint(1, 20)", "essai = 0", "while essai != secret:"] },
        { t: "trou", q: "Complète la comparaison", code: 'if essai ___ secret:\n    print("Plus grand !")', choix: ["<", ">", "=="], rep: ["<"], expl: "« Plus grand ! » veut dire que le secret est plus grand que l'essai." },
        { t: "qcm", q: "secret vaut 12 et le joueur tape 15. Qu'affiche le jeu ?", choix: ["Plus petit !", "Plus grand !", "Gagné !"], r: 0 },
        { t: "qcm", q: "Comment compter le nombre d'essais ?", choix: ["Une variable coups += 1 dans la boucle", "Avec random.choice", "C'est impossible"], r: 0 }
      ] }
  ] },
  // ───────────── UNITÉ 10 ─────────────
  { titre: "Mini-projets", desc: "Assemble tout ce que tu sais", lecons: [
    { titre: "Projet : la calculatrice",
      cours: { texte: "Une petite calculatrice : on demande deux nombres et une opération, puis on choisit le bon calcul avec <code>if</code> / <code>elif</code>.", code: 'a = float(input("Nombre 1 : "))\nop = input("Opération (+ - * /) : ")\nb = float(input("Nombre 2 : "))\nif op == "+":\n    print(a + b)\nelif op == "-":\n    print(a - b)\nelif op == "*":\n    print(a * b)\nelif op == "/":\n    print(a / b)' },
      exos: [
        { t: "qcm", q: "Pourquoi float() plutôt que int() ?", choix: ["Pour accepter les nombres à virgule", "Pour que ce soit plus rapide", "Pour arrondir"], r: 0 },
        { t: "qcm", q: "On tape 6, puis *, puis 7. Qu'affiche la calculatrice ?", choix: ["42.0", "42", "13.0"], r: 0, mono: true, expl: "Avec float, le résultat est un nombre à virgule : 42.0." },
        { t: "qcm", q: "Que se passe-t-il si on divise par 0 ?", choix: ["Une erreur ZeroDivisionError", "Le programme affiche 0", "Le programme affiche l'infini"], r: 0 },
        { t: "trou", q: "Évite la division par zéro", code: 'elif op == "/":\n    if b == 0:\n        print("Impossible !")\n    ___:\n        print(a / b)', choix: ["else", "elif", "if"], rep: ["else"] },
        { t: "sortie", code: 'def calcule(a, op, b):\n    if op == "+":\n        return a + b\n    return a - b\n\nprint(calcule(10, "-", 4))', rep: ["6"] },
        { t: "qcm", q: "Quel symbole ajouter pour calculer des puissances ?", choix: ["**", "^^", "%%"], r: 0, mono: true }
      ] },
    { titre: "Projet : le compteur de points",
      cours: { texte: "Un compteur de points pour un jeu : un <b>dictionnaire</b> pour les scores, une <b>fonction</b> pour ajouter des points, et une <b>boucle</b> pour afficher le classement.", code: 'scores = {"Léa": 0, "Tom": 0}\n\ndef marquer(nom, points):\n    scores[nom] += points\n\nmarquer("Léa", 3)\nmarquer("Tom", 5)\nmarquer("Léa", 4)\nfor nom, pts in scores.items():\n    print(nom, pts)', sortie: "Léa 7\nTom 5" },
      exos: [
        { t: "sortie", code: 'scores = {"A": 0}\nscores["A"] += 10\nscores["A"] -= 3\nprint(scores["A"])', rep: ["7"] },
        { t: "qcm", q: "Qu'affiche ce code ?", code: 'scores = {"Léa": 7, "Tom": 9}\nprint(max(scores, key=scores.get))', choix: ["Tom", "Léa", "9"], r: 0, expl: "max avec key=scores.get cherche la clé qui a la plus grande valeur." },
        { t: "trou", q: "Complète la fonction qui ajoute des points", code: 'def marquer(nom, points):\n    scores[nom] ___ points', choix: ["+=", "=", "=="], rep: ["+="] },
        { t: "sortie", code: 'scores = {"A": 2, "B": 5}\nprint(sum(scores.values()))', rep: ["7"] },
        { t: "ordre", q: "Affiche chaque joueur et son score", lignes: true, rep: ["for nom, pts in scores.items():", "    print(nom, pts)"], pieges: ["for nom in scores.items()"] },
        { t: "qcm", q: "Comment ajouter une nouvelle joueuse, Zoé, avec 0 point ?", choix: ['scores["Zoé"] = 0', 'scores.append("Zoé")', 'scores + "Zoé"'], r: 0, mono: true }
      ] }
  ] }
  ]
});
