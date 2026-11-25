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
  ] },
  // ───────────── UNITÉ 11 ─────────────
  { titre: "Textes avancés", desc: "Formater, nettoyer, vérifier", lecons: [
    { titre: "Formater les nombres",
      cours: { texte: "Dans une f-string, on peut <b>formater</b> un nombre : <code>{x:.2f}</code> garde 2 chiffres après la virgule,<br><code>{n:03}</code> complète avec des zéros jusqu'à 3 chiffres.", code: 'prix = 3.14159\nprint(f"{prix:.2f} €")\nprint(f"Joueur {7:03}")', sortie: "3.14 €\nJoueur 007" },
      exos: [
        { t: "sortie", code: 'x = 2.71828\nprint(f"{x:.1f}")', rep: ["2.7"] },
        { t: "sortie", code: 'print(f"{5:03}")', rep: ["005"] },
        { t: "sortie", code: 'moyenne = 31 / 3\nprint(f"Moyenne : {moyenne:.2f}")', rep: ["Moyenne : 10.33"] },
        { t: "trou", q: "Affiche le prix avec 2 chiffres après la virgule", code: 'print(f"{prix:___}")', choix: [".2f", "2", ".2"], rep: [".2f"] },
        { t: "qcm", q: "Que fait {x:.0f} ?", choix: ["Arrondit x sans chiffre après la virgule", "Met x à zéro", "Une erreur"], r: 0 },
        { t: "sortie", code: 'a, b = 3, 4\nprint(f"{a} + {b} = {a + b}")', rep: ["3 + 4 = 7"], expl: "On peut même faire un calcul entre les accolades !" }
      ] },
    { titre: "Nettoyer un texte",
      cours: { texte: "<code>.strip()</code> enlève les espaces au début et à la fin.<br><code>.startswith(x)</code> et <code>.endswith(x)</code> vérifient le début ou la fin d'un texte.", code: 'r = "  oui  "\nprint(r.strip())\nprint("photo.png".endswith(".png"))', sortie: "oui\nTrue" },
      exos: [
        { t: "sortie", code: 'print("  Bip  ".strip())', rep: ["Bip"] },
        { t: "sortie", code: 'print("Bonjour".startswith("Bon"))', rep: ["True"] },
        { t: "sortie", code: 'print(len("  ab  ".strip()))', rep: ["2"] },
        { t: "trou", q: "Vérifie que le fichier finit par .py", code: 'if nom.___(".py"):\n    print("Programme Python")', choix: ["endswith", "startswith", "strip"], rep: ["endswith"] },
        { t: "qcm", q: "Pourquoi utiliser .strip() sur une réponse tapée par l'utilisateur ?", choix: ["Pour enlever les espaces tapés par erreur", "Pour la mettre en majuscules", "Pour la couper en mots"], r: 0 },
        { t: "sortie", code: 'r = " NON "\nprint(r.strip().lower())', rep: ["non"] }
      ] },
    { titre: "Assembler des mots",
      cours: { texte: "<code>\" \".join(liste)</code> colle les mots d'une liste avec un espace entre eux.<br>C'est l'inverse de <code>.split()</code>.", code: 'mots = ["Python", "c\'est", "génial"]\nprint(" ".join(mots))\nprint("-".join(["a", "b", "c"]))', sortie: "Python c'est génial\na-b-c" },
      exos: [
        { t: "sortie", code: 'print("".join(["B", "i", "p"]))', rep: ["Bip"] },
        { t: "sortie", code: 'print(", ".join(["rouge", "vert"]))', rep: ["rouge, vert"] },
        { t: "sortie", code: 'phrase = "un deux trois"\nprint("_".join(phrase.split()))', rep: ["un_deux_trois"] },
        { t: "trou", q: "Colle les lettres sans rien entre elles", code: 'print(___.join(lettres))', choix: ['""', '" "', "join"], rep: ['""'] },
        { t: "qcm", q: "Quelle est l'inverse de split() ?", choix: ["join()", "strip()", "replace()"], r: 0, mono: true }
      ] },
    { titre: "Vérifier ce qu'on a tapé",
      cours: { texte: "<code>.isdigit()</code> : le texte ne contient que des chiffres ?<br><code>.isalpha()</code> : que des lettres ? Pratique avant de faire <code>int()</code> !", code: 'r = "42"\nif r.isdigit():\n    print(int(r) + 1)\nprint("abc".isalpha())', sortie: "43\nTrue" },
      exos: [
        { t: "sortie", code: 'print("123".isdigit())', rep: ["True"] },
        { t: "sortie", code: 'print("12a".isdigit())', rep: ["False"] },
        { t: "sortie", code: 'print("Bip".isalpha())', rep: ["True"] },
        { t: "qcm", q: "Pourquoi tester .isdigit() avant int() ?", choix: ["Pour éviter une erreur si ce n'est pas un nombre", "Pour aller plus vite", "Ça ne sert à rien"], r: 0 },
        { t: "trou", q: "Complète la vérification", code: 'age = input("Âge ? ")\nif age.___():\n    print("Merci !")', choix: ["isdigit", "isalpha", "upper"], rep: ["isdigit"] },
        { t: "sortie", code: 'print("Bip 2".isalpha())', rep: ["False"], expl: "L'espace et le chiffre ne sont pas des lettres." }
      ] },
    { titre: "Parcourir les lettres",
      cours: { texte: "Un texte se parcourt comme une liste : <code>for lettre in mot:</code> donne chaque lettre, une par une.", code: 'for lettre in "Bip":\n    print(lettre)', sortie: "B\ni\np" },
      exos: [
        { t: "sortie", code: 'for c in "ok":\n    print(c.upper())', rep: ["O\nK"] },
        { t: "sortie", code: 'n = 0\nfor c in "banane":\n    if c == "a":\n        n += 1\nprint(n)', rep: ["2"] },
        { t: "sortie", code: 'mot = ""\nfor c in "abc":\n    mot = c + mot\nprint(mot)', rep: ["cba"], expl: "Chaque lettre est ajoutée DEVANT : le mot se retrouve à l'envers." },
        { t: "qcm", q: "Que fait ce code ?", code: 'for c in "salut":\n    print(c)', choix: ["Il affiche chaque lettre sur une ligne", "Il affiche salut une fois", "Une erreur"], r: 0 },
        { t: "sortie", code: 'voyelles = 0\nfor c in "python":\n    if c in "aeiouy":\n        voyelles += 1\nprint(voyelles)', rep: ["2"] }
      ] }
  ] },
  // ───────────── UNITÉ 12 ─────────────
  { titre: "Listes malignes", desc: "Découper, fabriquer, imbriquer", lecons: [
    { titre: "Découper une liste",
      cours: { texte: "Comme les textes, les listes se découpent : <code>l[1:3]</code> = éléments 1 et 2,<br><code>l[:2]</code> = les 2 premiers, <code>l[-2:]</code> = les 2 derniers, <code>l[::-1]</code> = à l'envers.", code: 'l = [10, 20, 30, 40]\nprint(l[1:3])\nprint(l[:2])\nprint(l[::-1])', sortie: "[20, 30]\n[10, 20]\n[40, 30, 20, 10]" },
      exos: [
        { t: "sortie", code: 'l = [1, 2, 3, 4, 5]\nprint(l[:3])', rep: ["[1, 2, 3]"] },
        { t: "sortie", code: 'l = [1, 2, 3, 4, 5]\nprint(l[-2:])', rep: ["[4, 5]"] },
        { t: "sortie", code: 'print([1, 2, 3][::-1])', rep: ["[3, 2, 1]"] },
        { t: "qcm", q: "Que donne l[1:2] si l = [7, 8, 9] ?", choix: ["[8]", "[8, 9]", "8"], r: 0, mono: true },
        { t: "sortie", code: 'print("Python"[::-1])', rep: ["nohtyP"], expl: "Ça marche aussi avec les textes !" }
      ] },
    { titre: "Fabriquer une liste en une ligne",
      cours: { texte: "Une <b>liste en compréhension</b> fabrique une liste en une seule ligne :<br><code>[x * 2 for x in range(4)]</code> → <code>[0, 2, 4, 6]</code>.<br>On peut aussi filtrer : <code>[x for x in l if x > 0]</code>.", code: 'carres = [x * x for x in range(5)]\nprint(carres)\npairs = [x for x in range(10) if x % 2 == 0]\nprint(pairs)', sortie: "[0, 1, 4, 9, 16]\n[0, 2, 4, 6, 8]" },
      exos: [
        { t: "sortie", code: 'print([x + 1 for x in range(3)])', rep: ["[1, 2, 3]"] },
        { t: "sortie", code: 'print([x for x in [5, -2, 8, -1] if x > 0])', rep: ["[5, 8]"] },
        { t: "sortie", code: 'print([m.upper() for m in ["a", "b"]])', rep: ["['A', 'B']"] },
        { t: "trou", q: "Fais la liste des doubles", code: 'doubles = [x * 2 ___ x in nombres]', choix: ["for", "if", "in"], rep: ["for"] },
        { t: "sortie", code: 'print(len([c for c in "banane" if c == "n"]))', rep: ["2"] }
      ] },
    { titre: "Chercher dans une liste",
      cours: { texte: "<code>x in liste</code> : la liste contient-elle x ? <code>not in</code> : l'inverse.<br><code>liste.index(x)</code> : position de x. <code>liste.count(x)</code> : combien de fois x.", code: 'l = ["a", "b", "a"]\nprint("b" in l)\nprint(l.index("b"))\nprint(l.count("a"))', sortie: "True\n1\n2" },
      exos: [
        { t: "sortie", code: 'print(5 in [1, 2, 3])', rep: ["False"] },
        { t: "sortie", code: 'print("z" not in ["x", "y"])', rep: ["True"] },
        { t: "sortie", code: 'print([4, 7, 9].index(9))', rep: ["2"] },
        { t: "sortie", code: 'print([1, 1, 2, 1].count(1))', rep: ["3"] },
        { t: "trou", q: "Ajoute le pseudo seulement s'il n'est pas déjà dans la liste", code: 'if pseudo ___ joueurs:\n    joueurs.append(pseudo)', choix: ["not in", "in", "=="], rep: ["not in"] }
      ] },
    { titre: "Listes de listes",
      cours: { texte: "Une liste peut contenir des listes : parfait pour une <b>grille</b> (morpion, plateau…).<br><code>grille[1][2]</code> = ligne 1, colonne 2.", code: 'grille = [\n    ["X", "O", "X"],\n    ["O", "X", "O"]\n]\nprint(grille[0][1])\nprint(len(grille))', sortie: "O\n2" },
      exos: [
        { t: "sortie", code: 'g = [[1, 2], [3, 4]]\nprint(g[1][0])', rep: ["3"] },
        { t: "sortie", code: 'g = [[1, 2], [3, 4]]\nprint(g[0])', rep: ["[1, 2]"] },
        { t: "sortie", code: 'g = [[1, 2], [3, 4]]\nprint(len(g[0]))', rep: ["2"] },
        { t: "qcm", q: "Dans une grille, que désigne grille[2][0] ?", choix: ["Ligne 2, colonne 0", "Ligne 0, colonne 2", "Une erreur toujours"], r: 0 },
        { t: "sortie", code: 'g = [[1, 2], [3, 4]]\ntotal = 0\nfor ligne in g:\n    for x in ligne:\n        total += x\nprint(total)', rep: ["10"] }
      ] },
    { titre: "Copier une liste",
      cours: { texte: "Attention : <code>b = a</code> ne copie PAS la liste, les deux noms désignent <b>la même</b> liste !<br>Pour une vraie copie : <code>b = a.copy()</code> ou <code>b = a[:]</code>.", code: 'a = [1, 2]\nb = a\nb.append(3)\nprint(a)\nc = a.copy()\nc.append(4)\nprint(a)', sortie: "[1, 2, 3]\n[1, 2, 3]" },
      exos: [
        { t: "sortie", code: 'a = [1]\nb = a\nb.append(2)\nprint(a)', rep: ["[1, 2]"] },
        { t: "sortie", code: 'a = [1]\nb = a.copy()\nb.append(2)\nprint(a)', rep: ["[1]"] },
        { t: "qcm", q: "Après b = a, si on change b…", choix: ["a change aussi (c'est la même liste)", "a ne change pas", "Une erreur"], r: 0 },
        { t: "trou", q: "Fais une vraie copie de la liste", code: 'sauvegarde = inventaire.___()', choix: ["copy", "clone", "save"], rep: ["copy"] },
        { t: "sortie", code: 'a = [5, 6]\nb = a[:]\nb[0] = 9\nprint(a[0])', rep: ["5"] }
      ] }
  ] },
  // ───────────── UNITÉ 13 ─────────────
  { titre: "Tuples et ensembles", desc: "Des collections spéciales", lecons: [
    { titre: "Les tuples",
      cours: { texte: "Un <b>tuple</b> ressemble à une liste, mais entre parenthèses, et on ne peut <b>pas le modifier</b> : <code>pos = (3, 5)</code>.<br>Parfait pour des coordonnées ou une date.", code: 'pos = (3, 5)\nprint(pos[0])\nprint(len(pos))', sortie: "3\n2" },
      exos: [
        { t: "sortie", code: 't = (4, 8, 15)\nprint(t[2])', rep: ["15"] },
        { t: "qcm", q: "Que se passe-t-il ?", code: 't = (1, 2)\nt[0] = 9', choix: ["Une erreur : on ne peut pas modifier un tuple", "t devient (9, 2)", "Rien"], r: 0 },
        { t: "qcm", q: "Lequel est un tuple ?", choix: ["(1, 2, 3)", "[1, 2, 3]", "{1, 2, 3}"], r: 0, mono: true },
        { t: "sortie", code: 'couleur = (255, 0, 0)\nprint(sum(couleur))', rep: ["255"] },
        { t: "paires", paires: [["(1, 2)", "tuple"], ["[1, 2]", "liste"], ["{1, 2}", "ensemble"], ['{"a": 1}', "dictionnaire"]] }
      ] },
    { titre: "Déballer des valeurs",
      cours: { texte: "On peut <b>déballer</b> un tuple (ou une liste) dans plusieurs variables d'un coup : <code>x, y = (3, 5)</code>.", code: 'pos = (3, 5)\nx, y = pos\nprint(x)\nprint(y)', sortie: "3\n5" },
      exos: [
        { t: "sortie", code: 'a, b = (10, 20)\nprint(b)', rep: ["20"] },
        { t: "sortie", code: 'nom, age = ["Bip", 3]\nprint(nom, age)', rep: ["Bip 3"] },
        { t: "qcm", q: "Que se passe-t-il ?", code: 'a, b = (1, 2, 3)', choix: ["Une erreur : 3 valeurs pour 2 variables", "a = 1, b = 2", "a = 1, b = (2, 3)"], r: 0 },
        { t: "sortie", code: 'for x, y in [(1, 2), (3, 4)]:\n    print(x + y)', rep: ["3\n7"] },
        { t: "trou", q: "Déballe la position", code: 'x, y ___ position', choix: ["=", "==", "in"], rep: ["="] }
      ] },
    { titre: "Les ensembles",
      cours: { texte: "Un <b>ensemble</b> (<code>set</code>) range des valeurs <b>sans doublons</b> et sans ordre : <code>{1, 2, 3}</code>.<br><code>set(liste)</code> enlève les doublons d'une liste. <code>.add(x)</code> ajoute.", code: 'l = [1, 2, 2, 3, 3, 3]\ns = set(l)\nprint(len(s))\ns.add(4)\nprint(4 in s)', sortie: "3\nTrue" },
      exos: [
        { t: "sortie", code: 'print(len(set([5, 5, 5])))', rep: ["1"] },
        { t: "sortie", code: 's = {1, 2}\ns.add(2)\nprint(len(s))', rep: ["2"], expl: "2 y était déjà : un ensemble n'a jamais de doublons." },
        { t: "sortie", code: 'print(len(set("banane")))', rep: ["4"], expl: "Les lettres différentes : b, a, n, e." },
        { t: "qcm", q: "À quoi sert set(liste) ?", choix: ["À enlever les doublons", "À trier la liste", "À vider la liste"], r: 0 },
        { t: "trou", q: "Ajoute la couleur à l'ensemble", code: 'couleurs = {"rouge"}\ncouleurs.___("vert")', choix: ["add", "append", "insert"], rep: ["add"] }
      ] },
    { titre: "Combiner des ensembles",
      cours: { texte: "<code>a | b</code> : l'<b>union</b> (tout). <code>a &amp; b</code> : l'<b>intersection</b> (ce qui est dans les deux).<br><code>a - b</code> : ce qui est dans a mais pas dans b.", code: 'a = {1, 2, 3}\nb = {2, 3, 4}\nprint(len(a | b))\nprint(sorted(a & b))\nprint(sorted(a - b))', sortie: "4\n[2, 3]\n[1]" },
      exos: [
        { t: "sortie", code: 'print(sorted({1, 2} | {2, 3}))', rep: ["[1, 2, 3]"] },
        { t: "sortie", code: 'print(sorted({1, 2, 3} & {3, 4}))', rep: ["[3]"] },
        { t: "sortie", code: 'print(sorted({1, 2, 3} - {2}))', rep: ["[1, 3]"] },
        { t: "paires", paires: [["a | b", "union : tout"], ["a & b", "dans les deux"], ["a - b", "dans a, pas dans b"], ["set(l)", "sans doublons"]] },
        { t: "qcm", q: "Léa aime {pizza, frites}, Tom aime {frites, pâtes}. Que donne leurs goûts en commun ?", choix: ["{frites}", "{pizza, frites, pâtes}", "{pizza, pâtes}"], r: 0 }
      ] }
  ] },
  // ───────────── UNITÉ 14 ─────────────
  { titre: "Fonctions pro", desc: "Plusieurs résultats, récursivité, lambda", lecons: [
    { titre: "Renvoyer plusieurs valeurs",
      cours: { texte: "Une fonction peut renvoyer <b>plusieurs valeurs</b> d'un coup (en fait un tuple), qu'on déballe ensuite.", code: 'def min_max(l):\n    return min(l), max(l)\n\npetit, grand = min_max([4, 9, 1])\nprint(petit, grand)', sortie: "1 9" },
      exos: [
        { t: "sortie", code: 'def f():\n    return 1, 2\n\na, b = f()\nprint(a + b)', rep: ["3"] },
        { t: "sortie", code: 'def division(a, b):\n    return a // b, a % b\n\nq, r = division(17, 5)\nprint(q, r)', rep: ["3 2"] },
        { t: "qcm", q: "Que renvoie return 1, 2 ?", choix: ["Un tuple (1, 2)", "Seulement 1", "Une erreur"], r: 0 },
        { t: "trou", q: "Déballe le résultat", code: 'mini, maxi ___ min_max(notes)', choix: ["=", "==", "return"], rep: ["="] },
        { t: "sortie", code: 'def stats(l):\n    return sum(l), len(l)\n\ns, n = stats([2, 4, 6])\nprint(s / n)', rep: ["4.0"] }
      ] },
    { titre: "La récursivité",
      cours: { texte: "Une fonction <b>récursive</b> s'appelle elle-même ! Il faut toujours un <b>cas d'arrêt</b>, sinon elle ne s'arrête jamais.", code: 'def compte(n):\n    if n == 0:\n        print("Go !")\n    else:\n        print(n)\n        compte(n - 1)\n\ncompte(3)', sortie: "3\n2\n1\nGo !" },
      exos: [
        { t: "sortie", code: 'def fact(n):\n    if n == 1:\n        return 1\n    return n * fact(n - 1)\n\nprint(fact(4))', rep: ["24"], expl: "4 × 3 × 2 × 1 = 24" },
        { t: "sortie", code: 'def somme(n):\n    if n == 0:\n        return 0\n    return n + somme(n - 1)\n\nprint(somme(4))', rep: ["10"] },
        { t: "qcm", q: "Qu'est-ce que le « cas d'arrêt » ?", choix: ["Le moment où la fonction ne s'appelle plus", "Une erreur", "Le premier appel"], r: 0 },
        { t: "qcm", q: "Que se passe-t-il sans cas d'arrêt ?", code: 'def f(n):\n    return f(n + 1)', choix: ["Une erreur : trop d'appels (RecursionError)", "Elle renvoie 0", "Rien"], r: 0 },
        { t: "sortie", code: 'def puissance(x, n):\n    if n == 0:\n        return 1\n    return x * puissance(x, n - 1)\n\nprint(puissance(2, 3))', rep: ["8"] }
      ] },
    { titre: "Les fonctions lambda",
      cours: { texte: "Une <b>lambda</b> est une petite fonction en une ligne : <code>double = lambda x: x * 2</code>.<br>Très pratique avec <code>sorted(…, key=…)</code> pour choisir comment trier.", code: 'double = lambda x: x * 2\nprint(double(5))\nmots = ["kiwi", "abricot", "pomme"]\nprint(sorted(mots, key=lambda m: len(m)))', sortie: "10\n['kiwi', 'pomme', 'abricot']" },
      exos: [
        { t: "sortie", code: 'plus = lambda a, b: a + b\nprint(plus(3, 4))', rep: ["7"] },
        { t: "sortie", code: 'carre = lambda x: x * x\nprint(carre(6))', rep: ["36"] },
        { t: "sortie", code: 'print(sorted([3, -5, 1], key=lambda x: abs(x)))', rep: ["[1, 3, -5]"], expl: "abs enlève le signe : on trie selon 3, 5 et 1." },
        { t: "qcm", q: "Laquelle est une lambda ?", choix: ["lambda x: x + 1", "def lambda(x):", "x => x + 1"], r: 0, mono: true },
        { t: "trou", q: "Trie les joueurs du plus petit score au plus grand", code: 'sorted(joueurs, key=___ j: j["score"])', choix: ["lambda", "def", "return"], rep: ["lambda"] }
      ] },
    { titre: "Fonctions et paramètres nommés",
      cours: { texte: "On peut donner les paramètres par leur <b>nom</b> : <code>salut(nom=\"Bip\", fois=2)</code>.<br>L'ordre n'a alors plus d'importance !", code: 'def salut(nom, fois=1):\n    print(("Salut " + nom + " ! ") * fois)\n\nsalut(fois=2, nom="Bip")', sortie: "Salut Bip ! Salut Bip !" },
      exos: [
        { t: "sortie", code: 'def f(a, b):\n    return a - b\n\nprint(f(b=1, a=10))', rep: ["9"] },
        { t: "sortie", code: 'print("a", "b", sep="-")', rep: ["a-b"], expl: "sep est un paramètre nommé de print : ce qu'on met entre les valeurs." },
        { t: "sortie", code: 'print("Bip", end="!")', rep: ["Bip!"], expl: "end remplace le retour à la ligne de la fin." },
        { t: "qcm", q: "Avec des paramètres nommés, l'ordre compte-t-il ?", choix: ["Non", "Oui, toujours", "Seulement pour les nombres"], r: 0 },
        { t: "trou", q: "Affiche 1/2/3", code: 'print(1, 2, 3, ___="/")', choix: ["sep", "end", "join"], rep: ["sep"] }
      ] },
    { titre: "Fonctions qui en utilisent d'autres",
      cours: { texte: "Une fonction est une <b>valeur</b> comme une autre : on peut la passer à une autre fonction !<br><code>map(f, liste)</code> applique f à chaque élément, <code>filter(f, liste)</code> garde ceux où f renvoie True.", code: 'def double(x):\n    return x * 2\n\nprint(list(map(double, [1, 2, 3])))\nprint(list(filter(lambda x: x > 1, [1, 2, 3])))', sortie: "[2, 4, 6]\n[2, 3]" },
      exos: [
        { t: "sortie", code: 'print(list(map(str.upper, ["a", "b"])))', rep: ["['A', 'B']"] },
        { t: "sortie", code: 'print(list(filter(lambda x: x % 2 == 0, [1, 2, 3, 4])))', rep: ["[2, 4]"] },
        { t: "sortie", code: 'def appliquer(f, x):\n    return f(x)\n\nprint(appliquer(len, "robot"))', rep: ["5"] },
        { t: "qcm", q: "Que fait map(f, liste) ?", choix: ["Applique f à chaque élément", "Dessine une carte", "Trie la liste"], r: 0 },
        { t: "paires", paires: [["map", "transformer chaque élément"], ["filter", "garder certains éléments"], ["sorted", "trier"], ["lambda", "petite fonction"]] }
      ] }
  ] },
  // ───────────── UNITÉ 15 ─────────────
  { titre: "Les erreurs", desc: "Les comprendre et les rattraper", lecons: [
    { titre: "Lire un message d'erreur",
      cours: { texte: "Quand Python plante, il affiche le <b>type d'erreur</b> et la ligne. Les plus courantes :<br><code>NameError</code> (variable inconnue), <code>TypeError</code> (mauvais type), <code>ValueError</code> (mauvaise valeur), <code>IndexError</code> (position qui n'existe pas), <code>SyntaxError</code> (faute d'écriture).", code: 'print(score)  # NameError : score n\'existe pas' },
      exos: [
        { t: "paires", paires: [["NameError", "variable inconnue"], ["IndexError", "position qui n'existe pas"], ["TypeError", "mauvais type"], ["SyntaxError", "faute d'écriture"]] },
        { t: "qcm", q: "Quelle erreur donne ce code ?", code: 'l = [1, 2]\nprint(l[5])', choix: ["IndexError", "NameError", "SyntaxError"], r: 0 },
        { t: "qcm", q: "Quelle erreur donne ce code ?", code: 'print("Âge : " + 13)', choix: ["TypeError", "IndexError", "ValueError"], r: 0 },
        { t: "qcm", q: "Quelle erreur donne ce code ?", code: 'n = int("douze")', choix: ["ValueError", "NameError", "IndexError"], r: 0 },
        { t: "qcm", q: "Quelle erreur donne ce code ?", code: 'if x > 3\n    print(x)', choix: ["SyntaxError", "TypeError", "ValueError"], r: 0, expl: "Il manque les deux-points après la condition." }
      ] },
    { titre: "try et except",
      cours: { texte: "<code>try:</code> essaie un code. S'il plante, Python va dans <code>except:</code> au lieu de s'arrêter.", code: 'try:\n    n = int("abc")\n    print("Nombre :", n)\nexcept ValueError:\n    print("Ce n\'est pas un nombre !")', sortie: "Ce n'est pas un nombre !" },
      exos: [
        { t: "sortie", code: 'try:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print("Division par zéro !")', rep: ["Division par zéro !"] },
        { t: "sortie", code: 'try:\n    print(int("7") + 1)\nexcept ValueError:\n    print("Raté")', rep: ["8"] },
        { t: "sortie", code: 'l = [1, 2]\ntry:\n    print(l[9])\nexcept IndexError:\n    print("Trop loin")', rep: ["Trop loin"] },
        { t: "trou", q: "Rattrape l'erreur", code: 'try:\n    age = int(input())\n___ ValueError:\n    print("Tape un nombre !")', choix: ["except", "else", "catch"], rep: ["except"] },
        { t: "qcm", q: "À quoi sert try / except ?", choix: ["À éviter que le programme plante", "À aller plus vite", "À créer une erreur"], r: 0 }
      ] },
    { titre: "else et finally",
      cours: { texte: "Après <code>try</code> / <code>except</code> : <code>else:</code> s'exécute s'il n'y a <b>pas</b> eu d'erreur, <code>finally:</code> s'exécute <b>toujours</b>.", code: 'try:\n    n = int("5")\nexcept ValueError:\n    print("Erreur")\nelse:\n    print("OK", n)\nfinally:\n    print("Fini")', sortie: "OK 5\nFini" },
      exos: [
        { t: "sortie", code: 'try:\n    x = 1 / 0\nexcept ZeroDivisionError:\n    print("A")\nfinally:\n    print("B")', rep: ["A\nB"] },
        { t: "sortie", code: 'try:\n    x = 2\nexcept ValueError:\n    print("A")\nelse:\n    print("C")', rep: ["C"] },
        { t: "qcm", q: "Quand s'exécute finally ?", choix: ["Toujours, erreur ou pas", "Seulement s'il y a une erreur", "Jamais"], r: 0 },
        { t: "paires", paires: [["try", "essayer"], ["except", "si ça plante"], ["else", "si tout va bien"], ["finally", "dans tous les cas"]] },
        { t: "sortie", code: 'for t in ["3", "x"]:\n    try:\n        print(int(t) * 2)\n    except ValueError:\n        print("?")', rep: ["6\n?"] }
      ] },
    { titre: "Créer ses propres erreurs",
      cours: { texte: "<code>raise</code> déclenche une erreur exprès, avec un message. Pratique pour refuser une mauvaise valeur.", code: 'def age_valide(a):\n    if a < 0:\n        raise ValueError("Un âge ne peut pas être négatif")\n    return a\n\ntry:\n    age_valide(-3)\nexcept ValueError as e:\n    print(e)', sortie: "Un âge ne peut pas être négatif" },
      exos: [
        { t: "qcm", q: "Que fait raise ?", choix: ["Déclenche une erreur exprès", "Rattrape une erreur", "Arrondit un nombre"], r: 0 },
        { t: "sortie", code: 'try:\n    raise ValueError("Oups")\nexcept ValueError as e:\n    print(e)', rep: ["Oups"] },
        { t: "trou", q: "Déclenche une erreur si les vies sont négatives", code: 'if vies < 0:\n    ___ ValueError("Vies négatives")', choix: ["raise", "return", "except"], rep: ["raise"] },
        { t: "sortie", code: 'def verifier(n):\n    if n > 10:\n        raise ValueError("Trop grand")\n    return "OK"\n\nprint(verifier(4))', rep: ["OK"] },
        { t: "qcm", q: "Que contient e dans except ValueError as e ?", choix: ["L'erreur, avec son message", "Le nombre d'erreurs", "Rien"], r: 0 }
      ] }
  ] },
  // ───────────── UNITÉ 16 ─────────────
  { titre: "Boucles pro", desc: "Pas, envers, zip et compteurs", lecons: [
    { titre: "range avec un pas",
      cours: { texte: "<code>range(début, fin, pas)</code> : le 3e nombre est le <b>pas</b>.<br><code>range(0, 10, 2)</code> → 0, 2, 4, 6, 8. Avec un pas négatif, on compte à rebours.", code: 'for i in range(0, 10, 3):\n    print(i)', sortie: "0\n3\n6\n9" },
      exos: [
        { t: "sortie", code: 'print(list(range(1, 10, 4)))', rep: ["[1, 5, 9]"] },
        { t: "sortie", code: 'print(list(range(5, 0, -1)))', rep: ["[5, 4, 3, 2, 1]"] },
        { t: "sortie", code: 'print(list(range(10, 0, -3)))', rep: ["[10, 7, 4, 1]"] },
        { t: "trou", q: "Compte de 2 en 2 jusqu'à 10", code: 'for i in range(0, 11, ___):\n    print(i)', choix: ["2", "11", "1"], rep: ["2"] },
        { t: "qcm", q: "Que donne range(0, 6, 2) ?", choix: ["0, 2, 4", "0, 2, 4, 6", "2, 4, 6"], r: 0 }
      ] },
    { titre: "À l'envers et ensemble",
      cours: { texte: "<code>reversed(liste)</code> parcourt à l'envers.<br><code>zip(a, b)</code> parcourt <b>deux listes en même temps</b>, élément par élément.", code: 'noms = ["Léa", "Tom"]\nscores = [12, 9]\nfor n, s in zip(noms, scores):\n    print(n, s)', sortie: "Léa 12\nTom 9" },
      exos: [
        { t: "sortie", code: 'for x in reversed([1, 2, 3]):\n    print(x)', rep: ["3\n2\n1"] },
        { t: "sortie", code: 'for a, b in zip([1, 2], [10, 20]):\n    print(a + b)', rep: ["11\n22"] },
        { t: "sortie", code: 'print(list(zip("ab", [1, 2])))', rep: ["[('a', 1), ('b', 2)]"] },
        { t: "qcm", q: "Que fait zip(a, b) si a a 3 éléments et b en a 2 ?", choix: ["Il s'arrête après 2", "Une erreur", "Il ajoute None"], r: 0 },
        { t: "trou", q: "Parcours la liste à l'envers", code: 'for x in ___(liste):\n    print(x)', choix: ["reversed", "sorted", "zip"], rep: ["reversed"] }
      ] },
    { titre: "Compteurs et accumulateurs",
      cours: { texte: "Un <b>compteur</b> compte (<code>n += 1</code>), un <b>accumulateur</b> additionne (<code>total += x</code>).<br>On les met à 0 <b>avant</b> la boucle !", code: 'notes = [12, 8, 15]\ntotal = 0\nnb = 0\nfor n in notes:\n    total += n\n    nb += 1\nprint(total / nb)', sortie: "11.666666666666666" },
      exos: [
        { t: "sortie", code: 'n = 0\nfor x in [3, 7, 2, 9]:\n    if x > 5:\n        n += 1\nprint(n)', rep: ["2"] },
        { t: "sortie", code: 'p = 1\nfor x in [2, 3, 4]:\n    p *= x\nprint(p)', rep: ["24"] },
        { t: "qcm", q: "Pourquoi total = 0 AVANT la boucle et pas dedans ?", choix: ["Sinon il repartirait à 0 à chaque tour", "C'est pareil", "Pour aller plus vite"], r: 0 },
        { t: "sortie", code: 'mot = ""\nfor x in ["ha", "ha", "ha"]:\n    mot += x\nprint(mot)', rep: ["hahaha"] },
        { t: "sortie", code: 'pairs = 0\nfor i in range(10):\n    if i % 2 == 0:\n        pairs += 1\nprint(pairs)', rep: ["5"] }
      ] },
    { titre: "Tables de multiplication",
      cours: { texte: "On combine les boucles pour faire une table de multiplication, ligne par ligne.", code: 'n = 3\nfor i in range(1, 4):\n    print(n, "x", i, "=", n * i)', sortie: "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9" },
      exos: [
        { t: "sortie", code: 'for i in range(1, 4):\n    print(5 * i)', rep: ["5\n10\n15"] },
        { t: "sortie", code: 'for i in range(1, 3):\n    print(f"{i} x 7 = {i * 7}")', rep: ["1 x 7 = 7\n2 x 7 = 14"] },
        { t: "sortie", code: 'for a in range(1, 3):\n    ligne = ""\n    for b in range(1, 4):\n        ligne += str(a * b) + " "\n    print(ligne)', rep: ["1 2 3\n2 4 6"] },
        { t: "qcm", q: "Combien de lignes affiche une table complète de 1 à 10 ?", code: 'for i in range(1, 11):\n    print(9 * i)', choix: ["10", "11", "9"], r: 0 },
        { t: "ordre", q: "Remets la table de 4 dans l'ordre", lignes: true, rep: ["for i in range(1, 11):", '    print(4, "x", i, "=", 4 * i)'], pieges: ["for i in range(10)"] }
      ] },
    { titre: "Boucles while malines",
      cours: { texte: "Un <code>while</code> est parfait quand on ne sait pas combien de tours faire : par exemple, compter combien de fois on peut diviser un nombre par 2.", code: 'n = 100\ntours = 0\nwhile n > 1:\n    n = n // 2\n    tours += 1\nprint(tours)', sortie: "6" },
      exos: [
        { t: "sortie", code: 'n = 1\nwhile n * n < 30:\n    n += 1\nprint(n)', rep: ["6"], expl: "5 × 5 = 25 < 30, mais 6 × 6 = 36 : on s'arrête à 6." },
        { t: "sortie", code: 'argent = 10\nmois = 0\nwhile argent < 40:\n    argent *= 2\n    mois += 1\nprint(mois)', rep: ["2"] },
        { t: "sortie", code: 'n = 1234\nchiffres = 0\nwhile n > 0:\n    n = n // 10\n    chiffres += 1\nprint(chiffres)', rep: ["4"] },
        { t: "qcm", q: "Dans quel cas while est-il plus adapté que for ?", choix: ["Quand on ne sait pas combien de tours il faudra", "Pour parcourir une liste", "Jamais"], r: 0 },
        { t: "trou", q: "Continue tant que le joueur a des vies", code: '___ vies > 0:\n    jouer_un_tour()', choix: ["while", "for", "if"], rep: ["while"] }
      ] }
  ] },
  // ───────────── UNITÉ 17 ─────────────
  { titre: "Algorithmes", desc: "Les recettes des pros", lecons: [
    { titre: "Le maximum à la main",
      cours: { texte: "Un <b>algorithme</b> est une recette pas à pas. Pour trouver le plus grand sans <code>max()</code> : on garde le meilleur vu jusqu'ici, et on le remplace si on trouve plus grand.", code: 'l = [4, 11, 7, 2]\nmeilleur = l[0]\nfor x in l:\n    if x > meilleur:\n        meilleur = x\nprint(meilleur)', sortie: "11" },
      exos: [
        { t: "sortie", code: 'l = [3, 9, 1]\nm = l[0]\nfor x in l:\n    if x > m:\n        m = x\nprint(m)', rep: ["9"] },
        { t: "sortie", code: 'l = [5, 2, 8, 1]\nm = l[0]\nfor x in l:\n    if x < m:\n        m = x\nprint(m)', rep: ["1"] },
        { t: "qcm", q: "Pourquoi commencer avec meilleur = l[0] plutôt que 0 ?", choix: ["Si tous les nombres sont négatifs, 0 serait faux", "C'est plus rapide", "C'est obligatoire en Python"], r: 0 },
        { t: "trou", q: "Complète pour garder le plus grand", code: 'for x in l:\n    if x ___ meilleur:\n        meilleur = x', choix: [">", "<", "=="], rep: [">"] },
        { t: "sortie", code: 'mots = ["chat", "hippopotame", "ours"]\nlong = mots[0]\nfor m in mots:\n    if len(m) > len(long):\n        long = m\nprint(long)', rep: ["hippopotame"] }
      ] },
    { titre: "Rechercher un élément",
      cours: { texte: "La <b>recherche linéaire</b> : on regarde chaque élément un par un jusqu'à trouver. On peut s'arrêter dès qu'on trouve avec <code>break</code>.", code: 'l = [7, 3, 9, 3]\ntrouve = -1\nfor i in range(len(l)):\n    if l[i] == 9:\n        trouve = i\n        break\nprint(trouve)', sortie: "2" },
      exos: [
        { t: "sortie", code: 'l = ["a", "b", "c"]\npos = -1\nfor i in range(len(l)):\n    if l[i] == "c":\n        pos = i\nprint(pos)', rep: ["2"] },
        { t: "sortie", code: 'l = [1, 2, 3]\npos = -1\nfor i in range(len(l)):\n    if l[i] == 8:\n        pos = i\nprint(pos)', rep: ["-1"], expl: "-1 veut dire « pas trouvé »." },
        { t: "qcm", q: "Dans le pire des cas, combien d'éléments regarde la recherche linéaire dans une liste de 100 ?", choix: ["100", "10", "1"], r: 0 },
        { t: "sortie", code: 'def contient(l, x):\n    for e in l:\n        if e == x:\n            return True\n    return False\n\nprint(contient([4, 5], 5))', rep: ["True"] },
        { t: "trou", q: "Arrête de chercher dès qu'on a trouvé", code: 'if l[i] == cible:\n    pos = i\n    ___', choix: ["break", "continue", "pass"], rep: ["break"] }
      ] },
    { titre: "Compter les apparitions",
      cours: { texte: "Pour compter combien de fois apparaît chaque chose, on utilise un <b>dictionnaire</b> : la clé = la chose, la valeur = le compteur.", code: 'compte = {}\nfor c in "abaca":\n    compte[c] = compte.get(c, 0) + 1\nprint(compte)', sortie: "{'a': 3, 'b': 1, 'c': 1}" },
      exos: [
        { t: "sortie", code: 'd = {}\nfor x in [1, 2, 1, 1]:\n    d[x] = d.get(x, 0) + 1\nprint(d[1])', rep: ["3"] },
        { t: "sortie", code: 'd = {"a": 2}\nprint(d.get("z", 0))', rep: ["0"], expl: "get renvoie la valeur par défaut (ici 0) si la clé n'existe pas." },
        { t: "qcm", q: "Pourquoi d.get(c, 0) plutôt que d[c] ?", choix: ["Pour ne pas avoir d'erreur si la clé n'existe pas encore", "Pour aller plus vite", "C'est pareil"], r: 0 },
        { t: "sortie", code: 'votes = ["chat", "chien", "chat"]\nd = {}\nfor v in votes:\n    d[v] = d.get(v, 0) + 1\nprint(max(d, key=d.get))', rep: ["chat"] },
        { t: "trou", q: "Ajoute 1 au compteur du mot", code: 'compte[mot] = compte.___(mot, 0) + 1', choix: ["get", "add", "count"], rep: ["get"] }
      ] },
    { titre: "Inverser une liste à la main",
      cours: { texte: "Pour inverser une liste sans <code>reverse()</code> : on <b>échange</b> le premier et le dernier, puis le 2e et l'avant-dernier… jusqu'au milieu.", code: 'l = [1, 2, 3, 4]\nfor i in range(len(l) // 2):\n    l[i], l[-1 - i] = l[-1 - i], l[i]\nprint(l)', sortie: "[4, 3, 2, 1]" },
      exos: [
        { t: "sortie", code: 'l = ["a", "b", "c"]\nl[0], l[2] = l[2], l[0]\nprint(l)', rep: ["['c', 'b', 'a']"] },
        { t: "sortie", code: 'l = [1, 2, 3, 4, 5]\nfor i in range(len(l) // 2):\n    l[i], l[-1 - i] = l[-1 - i], l[i]\nprint(l)', rep: ["[5, 4, 3, 2, 1]"] },
        { t: "qcm", q: "Pourquoi s'arrêter au milieu (len(l) // 2) ?", choix: ["Sinon on ré-échangerait tout et la liste redeviendrait comme avant", "Pour aller plus vite seulement", "Une erreur sinon"], r: 0 },
        { t: "sortie", code: 'print(len([1, 2, 3, 4, 5]) // 2)', rep: ["2"] },
        { t: "qcm", q: "Que vaut l[-1 - 0] ?", choix: ["Le dernier élément", "Le premier", "Une erreur"], r: 0 }
      ] },
    { titre: "Le tri à bulles",
      cours: { texte: "Le <b>tri à bulles</b> : on compare les voisins deux par deux et on les échange s'ils sont dans le mauvais ordre. On recommence jusqu'à ce que tout soit trié : les grands « remontent » comme des bulles !", code: 'l = [5, 1, 4, 2]\nfor tour in range(len(l)):\n    for i in range(len(l) - 1):\n        if l[i] > l[i + 1]:\n            l[i], l[i + 1] = l[i + 1], l[i]\nprint(l)', sortie: "[1, 2, 4, 5]" },
      exos: [
        { t: "sortie", code: 'l = [3, 1]\nif l[0] > l[1]:\n    l[0], l[1] = l[1], l[0]\nprint(l)', rep: ["[1, 3]"] },
        { t: "sortie", code: 'l = [4, 3, 2, 1]\nfor i in range(len(l) - 1):\n    if l[i] > l[i + 1]:\n        l[i], l[i + 1] = l[i + 1], l[i]\nprint(l)', rep: ["[3, 2, 1, 4]"], expl: "Après UN seul passage, le plus grand (4) est arrivé au bout." },
        { t: "qcm", q: "Que compare le tri à bulles ?", choix: ["Deux voisins à la fois", "Le premier et le dernier", "Tous les éléments d'un coup"], r: 0 },
        { t: "trou", q: "Échange si les voisins sont dans le mauvais ordre", code: 'if l[i] ___ l[i + 1]:\n    l[i], l[i + 1] = l[i + 1], l[i]', choix: [">", "<", "=="], rep: [">"] },
        { t: "qcm", q: "Pour trier vite en vrai, on utilise plutôt…", choix: ["sorted() ou .sort()", "Toujours le tri à bulles", "random.shuffle()"], r: 0 }
      ] },
    { titre: "La recherche dichotomique",
      cours: { texte: "Dans une liste <b>triée</b>, on regarde le milieu : si la cible est plus petite, on garde la moitié gauche, sinon la droite. À chaque étape, on élimine la moitié !", code: 'l = [2, 5, 8, 12, 16, 23]\ncible = 16\ngauche, droite = 0, len(l) - 1\nwhile gauche <= droite:\n    milieu = (gauche + droite) // 2\n    if l[milieu] == cible:\n        print("Trouvé en", milieu)\n        break\n    elif l[milieu] < cible:\n        gauche = milieu + 1\n    else:\n        droite = milieu - 1', sortie: "Trouvé en 4" },
      exos: [
        { t: "qcm", q: "Quelle condition faut-il pour la recherche dichotomique ?", choix: ["La liste doit être triée", "La liste doit être petite", "Aucune"], r: 0 },
        { t: "sortie", code: 'print((0 + 9) // 2)', rep: ["4"] },
        { t: "qcm", q: "Liste de 1 000 éléments triés : combien d'étapes au maximum environ ?", choix: ["10", "500", "1000"], r: 0, expl: "1000 → 500 → 250 → … → 1 : environ 10 divisions par 2." },
        { t: "trou", q: "La cible est plus grande que le milieu : on garde la droite", code: 'elif l[milieu] < cible:\n    gauche = milieu ___ 1', choix: ["+", "-", "*"], rep: ["+"] },
        { t: "qcm", q: "Avec quel jeu c'est la même stratégie ?", choix: ["Le jeu du plus ou moins", "Pierre-feuille-ciseaux", "Le morpion"], r: 0 }
      ] }
  ] },
  // ───────────── UNITÉ 18 ─────────────
  { titre: "Modules utiles", desc: "math, random, time et compagnie", lecons: [
    { titre: "Arrondir avec math",
      cours: { texte: "<code>math.floor(x)</code> arrondit en dessous, <code>math.ceil(x)</code> au-dessus,<br><code>math.pow(x, n)</code> = puissance (en nombre à virgule), <code>abs(x)</code> enlève le signe moins.", code: 'import math\nprint(math.floor(3.7))\nprint(math.ceil(3.2))\nprint(abs(-5))', sortie: "3\n4\n5" },
      exos: [
        { t: "sortie", code: 'import math\nprint(math.floor(9.99))', rep: ["9"] },
        { t: "sortie", code: 'import math\nprint(math.ceil(2.01))', rep: ["3"] },
        { t: "sortie", code: 'import math\nprint(math.pow(2, 3))', rep: ["8.0"] },
        { t: "paires", paires: [["math.floor", "arrondi en dessous"], ["math.ceil", "arrondi au-dessus"], ["round", "au plus proche"], ["abs", "sans le signe moins"]] },
        { t: "qcm", q: "Il faut 23 élèves par car, et il y a 50 élèves. Combien de cars ?", code: 'import math\nprint(math.ceil(50 / 23))', choix: ["3", "2", "2.17"], r: 0 }
      ] },
    { titre: "Importer juste ce qu'il faut",
      cours: { texte: "<code>from math import sqrt</code> importe seulement <code>sqrt</code> : on l'écrit alors sans <code>math.</code> devant.<br><code>import random as rd</code> donne un surnom au module.", code: 'from math import sqrt, pi\nprint(sqrt(9))\nprint(round(pi, 1))', sortie: "3.0\n3.1" },
      exos: [
        { t: "sortie", code: 'from math import sqrt\nprint(sqrt(49))', rep: ["7.0"] },
        { t: "qcm", q: "Après from math import sqrt, comment l'utiliser ?", choix: ["sqrt(16)", "math.sqrt(16)", "import.sqrt(16)"], r: 0, mono: true },
        { t: "trou", q: "Importe seulement randint", code: '___ random import randint', choix: ["from", "import", "use"], rep: ["from"] },
        { t: "sortie", code: 'import math as m\nprint(m.floor(4.5))', rep: ["4"] },
        { t: "qcm", q: "Que fait import random as rd ?", choix: ["Donne le surnom rd au module random", "Supprime random", "Une erreur"], r: 0 }
      ] },
    { titre: "Mélanger et tirer au sort",
      cours: { texte: "<code>random.shuffle(liste)</code> mélange la liste elle-même.<br><code>random.sample(liste, k)</code> tire k éléments différents.", code: 'import random\ncartes = ["roi", "dame", "valet", "as"]\nrandom.shuffle(cartes)\nprint(cartes)\nprint(random.sample(cartes, 2))' },
      exos: [
        { t: "qcm", q: "Que fait random.shuffle(l) ?", choix: ["Mélange la liste l", "Tire un élément", "Trie la liste"], r: 0 },
        { t: "qcm", q: "random.sample([1, 2, 3, 4], 2) peut-il donner [3, 3] ?", choix: ["Non, les éléments tirés sont différents", "Oui", "Seulement parfois"], r: 0 },
        { t: "sortie", code: 'import random\nl = [1, 2, 3]\nrandom.shuffle(l)\nprint(len(l))', rep: ["3"], expl: "Mélanger ne change pas le nombre d'éléments." },
        { t: "sortie", code: 'import random\nl = [5, 6, 7]\nrandom.shuffle(l)\nprint(sorted(l))', rep: ["[5, 6, 7]"] },
        { t: "paires", paires: [["random.randint(1, 6)", "un entier de 1 à 6"], ["random.choice(l)", "un élément"], ["random.shuffle(l)", "mélanger"], ["random.sample(l, 2)", "2 éléments différents"]] }
      ] },
    { titre: "Le temps qui passe",
      cours: { texte: "Le module <code>time</code> : <code>time.sleep(2)</code> fait une pause de 2 secondes,<br><code>time.time()</code> donne le nombre de secondes écoulées depuis 1970 (pratique pour chronométrer).", code: 'import time\ndebut = time.time()\ntime.sleep(1)\nprint("Écoulé :", round(time.time() - debut), "s")', sortie: "Écoulé : 1 s" },
      exos: [
        { t: "qcm", q: "Que fait time.sleep(3) ?", choix: ["Met le programme en pause 3 secondes", "Éteint l'ordinateur", "Affiche l'heure"], r: 0 },
        { t: "qcm", q: "Comment chronométrer un morceau de code ?", choix: ["time.time() avant et après, puis on soustrait", "time.sleep() deux fois", "C'est impossible"], r: 0 },
        { t: "trou", q: "Fais une pause d'une demi-seconde", code: 'import time\ntime.___(0.5)', choix: ["sleep", "wait", "pause"], rep: ["sleep"] },
        { t: "ordre", q: "Remets le compte à rebours dans l'ordre", lignes: true, rep: ["import time", "for i in range(3, 0, -1):", "    print(i)", "    time.sleep(1)", 'print("Partez !")'] },
        { t: "qcm", q: "Pourquoi le module time est-il utile dans un jeu ?", choix: ["Pour faire des pauses et mesurer des durées", "Pour dessiner", "Pour lire des fichiers"], r: 0 }
      ] }
  ] },
  // ───────────── UNITÉ 19 ─────────────
  { titre: "Les fichiers", desc: "Écrire et lire pour de vrai", lecons: [
    { titre: "Écrire dans un fichier",
      cours: { texte: "<code>open(\"notes.txt\", \"w\")</code> ouvre un fichier en <b>écriture</b> (w = write) : il est créé, ou vidé s'il existait.<br><code>.write(texte)</code> écrit, <code>.close()</code> ferme. <code>\\n</code> = retour à la ligne.", code: 'f = open("notes.txt", "w")\nf.write("Bonjour\\n")\nf.write("Bip\\n")\nf.close()' },
      exos: [
        { t: "qcm", q: "Que veut dire \"w\" dans open(\"a.txt\", \"w\") ?", choix: ["Écriture (write)", "Lecture", "Web"], r: 0 },
        { t: "qcm", q: "Que devient un fichier qu'on ouvre avec \"w\" ?", choix: ["Il est vidé avant d'écrire", "On écrit à la fin", "Rien"], r: 0 },
        { t: "trou", q: "Écris une ligne dans le fichier", code: 'f = open("journal.txt", "w")\nf.___("Jour 1\\n")\nf.close()', choix: ["write", "print", "add"], rep: ["write"] },
        { t: "paires", paires: [['"w"', "écrire (on vide)"], ['"a"', "ajouter à la fin"], ['"r"', "lire"], ["\\n", "retour à la ligne"]] },
        { t: "qcm", q: "Pourquoi fermer le fichier avec .close() ?", choix: ["Pour être sûr que tout est bien enregistré", "Pour le supprimer", "Ça ne sert à rien"], r: 0 }
      ] },
    { titre: "Lire un fichier",
      cours: { texte: "<code>open(\"notes.txt\", \"r\")</code> ouvre en <b>lecture</b>. <code>.read()</code> lit tout le texte d'un coup.", code: 'f = open("notes.txt", "r")\ntexte = f.read()\nf.close()\nprint(texte)' },
      exos: [
        { t: "qcm", q: "Quelle lettre ouvre un fichier en lecture ?", choix: ['"r"', '"w"', '"l"'], r: 0, mono: true },
        { t: "qcm", q: "Que renvoie .read() ?", choix: ["Tout le texte du fichier", "La première lettre", "Le nom du fichier"], r: 0 },
        { t: "qcm", q: "Que se passe-t-il si le fichier n'existe pas ?", code: 'f = open("fantome.txt", "r")', choix: ["Une erreur FileNotFoundError", "Il est créé vide", "Rien"], r: 0 },
        { t: "trou", q: "Lis tout le contenu", code: 'f = open("score.txt", "r")\ncontenu = f.___()\nf.close()', choix: ["read", "write", "open"], rep: ["read"] },
        { t: "ordre", q: "Remets les lignes dans l'ordre pour lire un fichier", lignes: true, rep: ['f = open("notes.txt", "r")', "texte = f.read()", "f.close()", "print(texte)"] }
      ] },
    { titre: "with : ouvrir proprement",
      cours: { texte: "<code>with open(…) as f:</code> ouvre le fichier et le <b>ferme tout seul</b> à la fin du bloc, même en cas d'erreur. C'est la bonne façon de faire !", code: 'with open("notes.txt", "a") as f:\n    f.write("Nouvelle ligne\\n")' },
      exos: [
        { t: "qcm", q: "Quel est l'avantage de with ?", choix: ["Le fichier se ferme tout seul", "Le fichier se lit plus vite", "On n'a pas besoin de nom de fichier"], r: 0 },
        { t: "trou", q: "Complète l'ouverture", code: '___ open("data.txt", "r") as f:\n    print(f.read())', choix: ["with", "for", "if"], rep: ["with"] },
        { t: "qcm", q: "Que fait le mode \"a\" ?", choix: ["Ajoute à la fin sans effacer", "Efface tout", "Lit le fichier"], r: 0 },
        { t: "ordre", q: "Ajoute ton score au fichier des scores", lignes: true, rep: ['with open("scores.txt", "a") as f:', '    f.write("Bip 42\\n")'] },
        { t: "qcm", q: "Faut-il appeler f.close() avec with ?", choix: ["Non, c'est automatique", "Oui, toujours", "Seulement en mode lecture"], r: 0 }
      ] },
    { titre: "Lire ligne par ligne",
      cours: { texte: "On peut parcourir un fichier <b>ligne par ligne</b> avec <code>for ligne in f:</code>. Chaque ligne finit par <code>\\n</code> : <code>.strip()</code> l'enlève.", code: 'with open("scores.txt") as f:\n    for ligne in f:\n        nom, score = ligne.strip().split()\n        print(nom, "a", score, "points")' },
      exos: [
        { t: "qcm", q: "Pourquoi .strip() sur chaque ligne ?", choix: ["Pour enlever le \\n de la fin", "Pour mettre en majuscules", "Pour la couper en mots"], r: 0 },
        { t: "sortie", code: 'ligne = "Bip 42\\n"\nnom, score = ligne.strip().split()\nprint(int(score) + 8)', rep: ["50"] },
        { t: "sortie", code: 'lignes = "a\\nb\\nc".split("\\n")\nprint(len(lignes))', rep: ["3"] },
        { t: "trou", q: "Parcours chaque ligne du fichier", code: 'with open("liste.txt") as f:\n    ___ ligne in f:\n        print(ligne.strip())', choix: ["for", "while", "with"], rep: ["for"] },
        { t: "qcm", q: "Sans mode, open(\"a.txt\") ouvre en…", choix: ["Lecture", "Écriture", "Ajout"], r: 0 }
      ] }
  ] },
  // ───────────── UNITÉ 20 ─────────────
  { titre: "Les objets (classes)", desc: "Fabriquer tes propres types", lecons: [
    { titre: "Créer une classe",
      cours: { texte: "Une <b>classe</b> est un <b>moule</b> pour fabriquer des objets. <code>class Robot:</code> crée le moule, <code>Robot()</code> fabrique un objet.", code: 'class Robot:\n    nom = "Bip"\n\nr = Robot()\nprint(r.nom)', sortie: "Bip" },
      exos: [
        { t: "qcm", q: "Quel mot crée une classe ?", choix: ["class", "def", "object"], r: 0, mono: true },
        { t: "sortie", code: 'class Chat:\n    cri = "Miaou"\n\nc = Chat()\nprint(c.cri)', rep: ["Miaou"] },
        { t: "qcm", q: "Une classe, c'est comme…", choix: ["Un moule pour fabriquer des objets", "Une liste", "Une boucle"], r: 0 },
        { t: "trou", q: "Fabrique un objet Robot", code: 'r = ___()', choix: ["Robot", "class", "new"], rep: ["Robot"] },
        { t: "qcm", q: "Par convention, comment écrit-on le nom d'une classe ?", choix: ["Avec une majuscule : Robot", "Tout en minuscules : robot", "En chiffres"], r: 0 }
      ] },
    { titre: "__init__ et self",
      cours: { texte: "<code>__init__</code> est appelé quand on fabrique l'objet : il remplit ses <b>attributs</b>.<br><code>self</code> désigne l'objet lui-même.", code: 'class Joueur:\n    def __init__(self, nom, vies):\n        self.nom = nom\n        self.vies = vies\n\nj = Joueur("Neo", 3)\nprint(j.nom, j.vies)', sortie: "Neo 3" },
      exos: [
        { t: "sortie", code: 'class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\np = Point(2, 5)\nprint(p.x + p.y)', rep: ["7"] },
        { t: "qcm", q: "Quand __init__ est-il appelé ?", choix: ["Quand on fabrique l'objet", "Quand on le supprime", "Jamais tout seul"], r: 0 },
        { t: "qcm", q: "Que désigne self ?", choix: ["L'objet lui-même", "La classe", "Le programme"], r: 0 },
        { t: "trou", q: "Range le nom dans l'objet", code: 'def __init__(self, nom):\n    ___.nom = nom', choix: ["self", "this", "objet"], rep: ["self"] },
        { t: "sortie", code: 'class Boite:\n    def __init__(self, contenu):\n        self.contenu = contenu\n\nb = Boite(["épée", "potion"])\nprint(len(b.contenu))', rep: ["2"] }
      ] },
    { titre: "Les méthodes",
      cours: { texte: "Une <b>méthode</b> est une fonction rangée dans la classe. Elle reçoit toujours <code>self</code> en premier.", code: 'class Compteur:\n    def __init__(self):\n        self.n = 0\n    def ajouter(self):\n        self.n += 1\n\nc = Compteur()\nc.ajouter()\nc.ajouter()\nprint(c.n)', sortie: "2" },
      exos: [
        { t: "sortie", code: 'class Robot:\n    def parler(self):\n        return "Bip bip"\n\nprint(Robot().parler())', rep: ["Bip bip"] },
        { t: "sortie", code: 'class Heros:\n    def __init__(self):\n        self.pv = 10\n    def blesser(self, d):\n        self.pv -= d\n\nh = Heros()\nh.blesser(3)\nprint(h.pv)', rep: ["7"] },
        { t: "qcm", q: "Quel est toujours le premier paramètre d'une méthode ?", choix: ["self", "this", "objet"], r: 0, mono: true },
        { t: "trou", q: "Appelle la méthode sauter", code: 'lapin = Lapin()\nlapin___sauter()', choix: [".", ":", "->"], rep: ["."] },
        { t: "sortie", code: 'class Rect:\n    def __init__(self, l, h):\n        self.l = l\n        self.h = h\n    def aire(self):\n        return self.l * self.h\n\nprint(Rect(3, 4).aire())', rep: ["12"] }
      ] },
    { titre: "Plusieurs objets",
      cours: { texte: "Avec un seul moule, on fabrique autant d'objets qu'on veut, chacun avec <b>ses propres</b> valeurs.", code: 'class Chien:\n    def __init__(self, nom):\n        self.nom = nom\n\nmeute = [Chien("Rex"), Chien("Pif")]\nfor c in meute:\n    print(c.nom)', sortie: "Rex\nPif" },
      exos: [
        { t: "sortie", code: 'class A:\n    def __init__(self, v):\n        self.v = v\n\na = A(1)\nb = A(2)\nb.v = 9\nprint(a.v)', rep: ["1"], expl: "Chaque objet a ses propres valeurs : changer b ne change pas a." },
        { t: "sortie", code: 'class Carte:\n    def __init__(self, valeur):\n        self.valeur = valeur\n\nmain = [Carte(3), Carte(7), Carte(5)]\nprint(sum(c.valeur for c in main))', rep: ["15"] },
        { t: "qcm", q: "Combien d'objets peut-on fabriquer avec une classe ?", choix: ["Autant qu'on veut", "Un seul", "Dix au maximum"], r: 0 },
        { t: "sortie", code: 'class E:\n    def __init__(self, n, note):\n        self.n = n\n        self.note = note\n\nclasse = [E("A", 12), E("B", 17)]\nmeilleur = max(classe, key=lambda e: e.note)\nprint(meilleur.n)', rep: ["B"] },
        { t: "qcm", q: "Dans un jeu, à quoi peut servir une classe Ennemi ?", choix: ["À créer plein d'ennemis avec chacun ses points de vie", "À créer un seul ennemi", "À rien"], r: 0 }
      ] },
    { titre: "Afficher un objet",
      cours: { texte: "La méthode spéciale <code>__str__</code> dit comment <b>afficher</b> l'objet avec <code>print()</code>.", code: 'class Robot:\n    def __init__(self, nom):\n        self.nom = nom\n    def __str__(self):\n        return "Robot " + self.nom\n\nprint(Robot("Bip"))', sortie: "Robot Bip" },
      exos: [
        { t: "sortie", code: 'class P:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n    def __str__(self):\n        return f"({self.x}, {self.y})"\n\nprint(P(1, 2))', rep: ["(1, 2)"] },
        { t: "qcm", q: "À quoi sert __str__ ?", choix: ["À choisir ce qu'affiche print(objet)", "À créer l'objet", "À supprimer l'objet"], r: 0 },
        { t: "trou", q: "__str__ doit renvoyer un texte", code: 'def __str__(self):\n    ___ "Chat " + self.nom', choix: ["return", "print", "self"], rep: ["return"] },
        { t: "sortie", code: 'class Score:\n    def __init__(self, n):\n        self.n = n\n    def __str__(self):\n        return str(self.n) + " pts"\n\nprint(Score(30))', rep: ["30 pts"] },
        { t: "qcm", q: "Sans __str__, print(objet) affiche…", choix: ["Un texte bizarre du genre <__main__.Robot object at 0x…>", "Rien", "Une erreur"], r: 0 }
      ] },
    { titre: "L'héritage",
      cours: { texte: "Une classe peut <b>hériter</b> d'une autre : elle récupère tout, et peut ajouter ou changer des choses.<br><code>class Chien(Animal):</code> → un Chien est un Animal.", code: 'class Animal:\n    def __init__(self, nom):\n        self.nom = nom\n    def cri(self):\n        return "..."\n\nclass Chien(Animal):\n    def cri(self):\n        return "Wouf"\n\nc = Chien("Rex")\nprint(c.nom, c.cri())', sortie: "Rex Wouf" },
      exos: [
        { t: "sortie", code: 'class A:\n    def bonjour(self):\n        return "Salut"\n\nclass B(A):\n    pass\n\nprint(B().bonjour())', rep: ["Salut"], expl: "B hérite de A : il a la méthode bonjour sans la réécrire." },
        { t: "sortie", code: 'class Vehicule:\n    roues = 4\n\nclass Moto(Vehicule):\n    roues = 2\n\nprint(Moto().roues)', rep: ["2"] },
        { t: "qcm", q: "Que veut dire class Chat(Animal) ?", choix: ["Chat hérite d'Animal", "Animal hérite de Chat", "Chat contient un Animal"], r: 0 },
        { t: "trou", q: "Fais hériter Boss de Ennemi", code: 'class Boss(___):\n    pass', choix: ["Ennemi", "self", "class"], rep: ["Ennemi"] },
        { t: "qcm", q: "À quoi sert l'héritage ?", choix: ["Réutiliser une classe sans tout recopier", "Supprimer une classe", "Aller plus vite"], r: 0 }
      ] }
  ] },
  // ───────────── UNITÉ 21 ─────────────
  { titre: "Projets jeux", desc: "Des vrais petits jeux en Python", lecons: [
    { titre: "Pierre-feuille-ciseaux",
      cours: { texte: "Le joueur choisit, l'ordinateur tire au hasard, et une fonction décide qui gagne. Un <b>dictionnaire</b> dit qui bat qui !", code: 'import random\nbat = {"pierre": "ciseaux", "feuille": "pierre", "ciseaux": "feuille"}\nmoi = "pierre"\nordi = random.choice(list(bat))\nif moi == ordi:\n    print("Égalité")\nelif bat[moi] == ordi:\n    print("Gagné !")\nelse:\n    print("Perdu…")' },
      exos: [
        { t: "sortie", code: 'bat = {"pierre": "ciseaux", "feuille": "pierre", "ciseaux": "feuille"}\nprint(bat["feuille"])', rep: ["pierre"] },
        { t: "sortie", code: 'bat = {"pierre": "ciseaux", "feuille": "pierre", "ciseaux": "feuille"}\nmoi, ordi = "ciseaux", "feuille"\nprint("Gagné" if bat[moi] == ordi else "Perdu")', rep: ["Gagné"], expl: "« A if condition else B » : un if en une ligne." },
        { t: "qcm", q: "Que donne list(bat) pour ce dictionnaire ?", code: 'bat = {"pierre": "ciseaux", "feuille": "pierre", "ciseaux": "feuille"}', choix: ["La liste des clés : pierre, feuille, ciseaux", "La liste des valeurs", "Une erreur"], r: 0 },
        { t: "trou", q: "L'ordinateur choisit au hasard", code: 'ordi = random.___(["pierre", "feuille", "ciseaux"])', choix: ["choice", "randint", "shuffle"], rep: ["choice"] },
        { t: "sortie", code: 'x = 7\nprint("pair" if x % 2 == 0 else "impair")', rep: ["impair"] }
      ] },
    { titre: "Le code de César",
      cours: { texte: "Le <b>code de César</b> décale chaque lettre : avec un décalage de 3, A devient D.<br><code>ord(\"a\")</code> donne le numéro d'une lettre, <code>chr(n)</code> la lettre d'un numéro.", code: 'def cesar(texte, d):\n    res = ""\n    for c in texte:\n        res += chr((ord(c) - 97 + d) % 26 + 97)\n    return res\n\nprint(cesar("abc", 3))\nprint(cesar("zut", 1))', sortie: "def\navu" },
      exos: [
        { t: "sortie", code: 'print(ord("a"))', rep: ["97"] },
        { t: "sortie", code: 'print(chr(98))', rep: ["b"] },
        { t: "sortie", code: 'print(chr(ord("c") + 1))', rep: ["d"] },
        { t: "qcm", q: "Pourquoi % 26 dans le code de César ?", choix: ["Pour revenir à a après z", "Pour mettre en majuscules", "Pour aller plus vite"], r: 0 },
        { t: "sortie", code: 'def cesar(t, d):\n    return "".join(chr((ord(c) - 97 + d) % 26 + 97) for c in t)\n\nprint(cesar("bip", 1))', rep: ["cjq"] }
      ] },
    { titre: "Le pendu",
      cours: { texte: "Au pendu, on affiche le mot avec des tirets à la place des lettres pas encore trouvées.", code: 'mot = "robot"\ntrouvees = {"o", "t"}\naffiche = ""\nfor c in mot:\n    affiche += c if c in trouvees else "_"\nprint(affiche)', sortie: "_o_ot" },
      exos: [
        { t: "sortie", code: 'mot = "chat"\ntrouvees = {"a"}\nprint("".join(c if c in trouvees else "_" for c in mot))', rep: ["__a_"] },
        { t: "sortie", code: 'mot = "code"\ntrouvees = {"c", "o", "d", "e"}\nprint(all(c in trouvees for c in mot))', rep: ["True"], expl: "all() vérifie que TOUTES les lettres sont trouvées : gagné !" },
        { t: "qcm", q: "Pourquoi un ensemble (set) pour les lettres trouvées ?", choix: ["Pas de doublons et on teste vite avec in", "Pour trier les lettres", "C'est obligatoire"], r: 0 },
        { t: "trou", q: "Ajoute la lettre proposée aux lettres trouvées", code: 'if lettre in mot:\n    trouvees.___(lettre)', choix: ["add", "append", "insert"], rep: ["add"] },
        { t: "sortie", code: 'erreurs = 0\nfor l in ["x", "o", "z"]:\n    if l not in "robot":\n        erreurs += 1\nprint(erreurs)', rep: ["2"] }
      ] },
    { titre: "Le quiz",
      cours: { texte: "Un quiz : une liste de questions (chaque question = un tuple question / réponse), une boucle, et un score.", code: 'questions = [("2 + 2 ?", "4"), ("Capitale de la France ?", "paris")]\nscore = 0\nfor q, rep in questions:\n    r = input(q + " ")\n    if r.strip().lower() == rep:\n        score += 1\nprint("Score :", score, "/", len(questions))' },
      exos: [
        { t: "qcm", q: "Pourquoi r.strip().lower() ?", choix: ["Pour accepter « Paris », « PARIS » ou « paris »", "Pour effacer la réponse", "Pour compter les lettres"], r: 0 },
        { t: "sortie", code: 'questions = [("a", "1"), ("b", "2"), ("c", "3")]\nprint(len(questions))', rep: ["3"] },
        { t: "sortie", code: 'reponses = ["4", "lyon"]\nbonnes = ["4", "paris"]\nscore = 0\nfor r, b in zip(reponses, bonnes):\n    if r == b:\n        score += 1\nprint(score)', rep: ["1"] },
        { t: "sortie", code: 'score, total = 3, 4\nprint(f"{score * 100 // total} %")', rep: ["75 %"] },
        { t: "trou", q: "Déballe chaque question et sa réponse", code: 'for question, reponse ___ questions:\n    print(question)', choix: ["in", "=", "of"], rep: ["in"] }
      ] },
    { titre: "Le mot de passe solide",
      cours: { texte: "Un programme qui vérifie un mot de passe : au moins 8 caractères, un chiffre et une majuscule. <code>any()</code> vérifie qu'<b>au moins un</b> élément est vrai.", code: 'def solide(mdp):\n    return (len(mdp) >= 8\n            and any(c.isdigit() for c in mdp)\n            and any(c.isupper() for c in mdp))\n\nprint(solide("bonjour"))\nprint(solide("Robot2026"))', sortie: "False\nTrue" },
      exos: [
        { t: "sortie", code: 'print(any(c.isdigit() for c in "abc1"))', rep: ["True"] },
        { t: "sortie", code: 'print(any(c.isupper() for c in "robot"))', rep: ["False"] },
        { t: "sortie", code: 'print(len("Bip2026!") >= 8)', rep: ["True"] },
        { t: "paires", paires: [["any()", "au moins un"], ["all()", "tous"], [".isupper()", "majuscule ?"], [".isdigit()", "chiffre ?"]] },
        { t: "qcm", q: "Quel mot de passe est le plus solide ?", choix: ["M0nR0b0t!Vert", "123456", "motdepasse"], r: 0 }
      ] },
    { titre: "L'inventaire RPG",
      cours: { texte: "Un inventaire de jeu : un <b>dictionnaire</b> objet → quantité, et des fonctions pour ramasser et utiliser.", code: 'sac = {}\n\ndef ramasser(objet, n=1):\n    sac[objet] = sac.get(objet, 0) + n\n\ndef utiliser(objet):\n    if sac.get(objet, 0) > 0:\n        sac[objet] -= 1\n        return True\n    return False\n\nramasser("potion", 2)\nutiliser("potion")\nprint(sac)', sortie: "{'potion': 1}" },
      exos: [
        { t: "sortie", code: 'sac = {"or": 5}\nsac["or"] = sac.get("or", 0) + 10\nprint(sac["or"])', rep: ["15"] },
        { t: "sortie", code: 'sac = {"clé": 0}\nprint(sac.get("clé", 0) > 0)', rep: ["False"] },
        { t: "sortie", code: 'sac = {"potion": 2, "flèche": 10}\nprint(sum(sac.values()))', rep: ["12"] },
        { t: "trou", q: "Retire l'objet s'il n'en reste plus", code: 'if sac["potion"] == 0:\n    ___ sac["potion"]', choix: ["del", "remove", "pop"], rep: ["del"] },
        { t: "sortie", code: 'sac = {"épée": 1, "bouclier": 1}\nfor objet in sorted(sac):\n    print(objet)', rep: ["bouclier\népée"] }
      ] }
  ] },
  // ───────────── UNITÉ 22 ─────────────
  { titre: "Dessiner avec turtle", desc: "Une tortue qui dessine", lecons: [
    { titre: "Avancer et tourner",
      cours: { texte: "Le module <code>turtle</code> fait dessiner une tortue à l'écran (sur ton ordinateur, avec Python installé).<br><code>forward(100)</code> avance de 100 pixels, <code>left(90)</code> tourne à gauche de 90°, <code>right(90)</code> à droite.", code: 'from turtle import *\nforward(100)\nleft(90)\nforward(50)\ndone()' },
      exos: [
        { t: "qcm", q: "Que fait forward(50) ?", choix: ["La tortue avance de 50 pixels", "Elle tourne de 50°", "Elle recule"], r: 0 },
        { t: "qcm", q: "Que fait left(90) ?", choix: ["La tortue tourne à gauche d'un quart de tour", "Elle va à gauche de 90 pixels", "Elle s'arrête"], r: 0 },
        { t: "paires", paires: [["forward(n)", "avancer"], ["backward(n)", "reculer"], ["left(a)", "tourner à gauche"], ["right(a)", "tourner à droite"]] },
        { t: "trou", q: "Tourne à droite d'un demi-tour", code: 'right(___)', choix: ["180", "90", "360"], rep: ["180"] },
        { t: "qcm", q: "Combien de degrés fait un tour complet ?", choix: ["360", "100", "180"], r: 0 }
      ] },
    { titre: "Un carré avec une boucle",
      cours: { texte: "Un carré, c'est 4 fois : avancer puis tourner de 90°. Une boucle <code>for</code> évite de tout recopier !", code: 'from turtle import *\nfor i in range(4):\n    forward(100)\n    left(90)\ndone()' },
      exos: [
        { t: "qcm", q: "Combien de fois faut-il répéter pour un carré ?", choix: ["4", "3", "6"], r: 0 },
        { t: "trou", q: "Complète l'angle du carré", code: 'for i in range(4):\n    forward(80)\n    left(___)', choix: ["90", "60", "120"], rep: ["90"] },
        { t: "ordre", q: "Remets le carré dans l'ordre", lignes: true, rep: ["for i in range(4):", "    forward(100)", "    left(90)"] },
        { t: "qcm", q: "Et pour un triangle (3 côtés égaux) ?", choix: ["3 fois, en tournant de 120°", "3 fois, en tournant de 90°", "4 fois, en tournant de 60°"], r: 0, expl: "360 ÷ 3 = 120°." },
        { t: "sortie", code: 'print(360 / 6)', rep: ["60.0"], expl: "Pour un hexagone, la tortue tourne de 60° à chaque côté." }
      ] },
    { titre: "Polygones et étoiles",
      cours: { texte: "Pour un polygone à n côtés, la tortue tourne de <code>360 / n</code>. Pour une étoile à 5 branches, on tourne de 144° !", code: 'from turtle import *\nfor i in range(5):\n    forward(150)\n    right(144)\ndone()' },
      exos: [
        { t: "sortie", code: 'n = 8\nprint(360 / n)', rep: ["45.0"] },
        { t: "qcm", q: "Combien de côtés si la tortue tourne de 72° à chaque fois (et fait un tour complet) ?", choix: ["5", "6", "4"], r: 0 },
        { t: "trou", q: "Dessine un polygone à n côtés", code: 'for i in range(n):\n    forward(60)\n    left(360 / ___)', choix: ["n", "60", "i"], rep: ["n"] },
        { t: "sortie", code: 'print(5 * 144)', rep: ["720"], expl: "L'étoile fait 2 tours complets (720°) en 5 traits." },
        { t: "qcm", q: "Que faut-il changer pour dessiner un polygone plus grand ?", choix: ["Le nombre dans forward()", "L'angle", "Le nombre de tours"], r: 0 }
      ] },
    { titre: "Couleurs et stylo",
      cours: { texte: "<code>color(\"red\")</code> change la couleur, <code>width(5)</code> l'épaisseur.<br><code>penup()</code> lève le stylo (on bouge sans dessiner), <code>pendown()</code> le repose.<br><code>begin_fill()</code> / <code>end_fill()</code> remplissent la forme.", code: 'from turtle import *\ncolor("purple")\nwidth(4)\nbegin_fill()\nfor i in range(4):\n    forward(80)\n    left(90)\nend_fill()\ndone()' },
      exos: [
        { t: "qcm", q: "Que fait penup() ?", choix: ["Lève le stylo : la tortue bouge sans dessiner", "Efface tout", "Change la couleur"], r: 0 },
        { t: "paires", paires: [["color(\"red\")", "couleur rouge"], ["width(5)", "trait épais"], ["penup()", "lever le stylo"], ["begin_fill()", "commencer à remplir"]] },
        { t: "trou", q: "Repose le stylo pour dessiner", code: 'penup()\nforward(50)\n___()', choix: ["pendown", "penup", "draw"], rep: ["pendown"] },
        { t: "qcm", q: "Où mettre end_fill() ?", choix: ["Après avoir dessiné la forme", "Avant begin_fill()", "Au tout début"], r: 0 },
        { t: "ordre", q: "Dessine un carré rempli de bleu", lignes: true, rep: ['color("blue")', "begin_fill()", "for i in range(4):", "    forward(50)", "    left(90)", "end_fill()"] }
      ] }
  ] },
  // ───────────── UNITÉ 23 ─────────────
  { titre: "Grands défis", desc: "Les classiques des codeurs", lecons: [
    { titre: "FizzBuzz",
      cours: { texte: "Le grand classique : de 1 à 15, on affiche « Fizz » pour les multiples de 3, « Buzz » pour les multiples de 5, « FizzBuzz » pour les deux, sinon le nombre.", code: 'for i in range(1, 16):\n    if i % 15 == 0:\n        print("FizzBuzz")\n    elif i % 3 == 0:\n        print("Fizz")\n    elif i % 5 == 0:\n        print("Buzz")\n    else:\n        print(i)' },
      exos: [
        { t: "sortie", code: 'i = 9\nif i % 15 == 0:\n    print("FizzBuzz")\nelif i % 3 == 0:\n    print("Fizz")\nelif i % 5 == 0:\n    print("Buzz")\nelse:\n    print(i)', rep: ["Fizz"] },
        { t: "sortie", code: 'for i in range(4, 7):\n    if i % 3 == 0:\n        print("Fizz")\n    elif i % 5 == 0:\n        print("Buzz")\n    else:\n        print(i)', rep: ["4\nBuzz\nFizz"] },
        { t: "qcm", q: "Pourquoi tester i % 15 EN PREMIER ?", choix: ["Sinon 15 afficherait seulement Fizz", "Pour aller plus vite", "C'est pareil"], r: 0 },
        { t: "qcm", q: "Qu'affiche FizzBuzz pour 30 ?", choix: ["FizzBuzz", "Fizz", "30"], r: 0 },
        { t: "sortie", code: 'print(len([i for i in range(1, 16) if i % 3 == 0]))', rep: ["5"] }
      ] },
    { titre: "Les palindromes",
      cours: { texte: "Un <b>palindrome</b> se lit pareil dans les deux sens : « kayak », « radar ». En Python : on compare le mot avec le mot à l'envers <code>mot[::-1]</code>.", code: 'def palindrome(mot):\n    return mot == mot[::-1]\n\nprint(palindrome("kayak"))\nprint(palindrome("robot"))', sortie: "True\nFalse" },
      exos: [
        { t: "sortie", code: 'print("radar" == "radar"[::-1])', rep: ["True"] },
        { t: "sortie", code: 'print("Bob".lower() == "Bob".lower()[::-1])', rep: ["True"] },
        { t: "sortie", code: 'phrase = "esope reste ici et se repose"\nsans = phrase.replace(" ", "")\nprint(sans == sans[::-1])', rep: ["True"] },
        { t: "qcm", q: "Lequel est un palindrome ?", choix: ["ressasser", "robot", "python"], r: 0 },
        { t: "trou", q: "Retourne le mot", code: 'envers = mot[___]', choix: ["::-1", "-1", "0:"], rep: ["::-1"] }
      ] },
    { titre: "Les nombres premiers",
      cours: { texte: "Un nombre <b>premier</b> n'est divisible que par 1 et par lui-même (2, 3, 5, 7, 11…). Pour tester, on cherche un diviseur entre 2 et n - 1.", code: 'def premier(n):\n    if n < 2:\n        return False\n    for d in range(2, n):\n        if n % d == 0:\n            return False\n    return True\n\nprint([n for n in range(2, 20) if premier(n)])', sortie: "[2, 3, 5, 7, 11, 13, 17, 19]" },
      exos: [
        { t: "sortie", code: 'print(9 % 3 == 0)', rep: ["True"], expl: "9 est divisible par 3 : 9 n'est pas premier." },
        { t: "qcm", q: "Lequel est premier ?", choix: ["13", "15", "21"], r: 0 },
        { t: "sortie", code: 'n = 7\nprint(all(n % d != 0 for d in range(2, n)))', rep: ["True"] },
        { t: "qcm", q: "1 est-il un nombre premier ?", choix: ["Non", "Oui"], r: 0 },
        { t: "sortie", code: 'print(len([d for d in range(1, 13) if 12 % d == 0]))', rep: ["6"], expl: "Les diviseurs de 12 : 1, 2, 3, 4, 6, 12." }
      ] },
    { titre: "La suite de Fibonacci",
      cours: { texte: "Dans la suite de <b>Fibonacci</b>, chaque nombre est la somme des deux précédents : 0, 1, 1, 2, 3, 5, 8, 13…", code: 'a, b = 0, 1\nfor i in range(8):\n    print(a, end=" ")\n    a, b = b, a + b', sortie: "0 1 1 2 3 5 8 13" },
      exos: [
        { t: "qcm", q: "Quel nombre vient après 8 et 13 ?", choix: ["21", "18", "26"], r: 0 },
        { t: "sortie", code: 'a, b = 0, 1\nfor i in range(5):\n    a, b = b, a + b\nprint(a)', rep: ["5"] },
        { t: "sortie", code: 'f = [0, 1]\nwhile len(f) < 7:\n    f.append(f[-1] + f[-2])\nprint(f[-1])', rep: ["8"] },
        { t: "trou", q: "Complète la mise à jour", code: 'a, b = b, ___', choix: ["a + b", "a * b", "b - a"], rep: ["a + b"] },
        { t: "sortie", code: 'def fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nprint(fib(7))', rep: ["13"] }
      ] },
    { titre: "Convertir en binaire",
      cours: { texte: "Les ordinateurs comptent en <b>binaire</b> (0 et 1). <code>bin(5)</code> donne <code>'0b101'</code>, <code>int(\"101\", 2)</code> fait l'inverse.<br>À la main : on divise par 2 et on garde les restes.", code: 'print(bin(5))\nprint(int("101", 2))\nn, b = 6, ""\nwhile n > 0:\n    b = str(n % 2) + b\n    n //= 2\nprint(b)', sortie: "0b101\n5\n110" },
      exos: [
        { t: "sortie", code: 'print(bin(3))', rep: ["0b11"] },
        { t: "sortie", code: 'print(int("1000", 2))', rep: ["8"] },
        { t: "sortie", code: 'print(bin(10)[2:])', rep: ["1010"], expl: "[2:] enlève le « 0b » du début." },
        { t: "qcm", q: "Que vaut 111 en binaire ?", choix: ["7", "111", "3"], r: 0 },
        { t: "sortie", code: 'n, b = 4, ""\nwhile n > 0:\n    b = str(n % 2) + b\n    n //= 2\nprint(b)', rep: ["100"] }
      ] },
    { titre: "La somme des chiffres",
      cours: { texte: "Pour additionner les chiffres d'un nombre : soit on le transforme en texte et on parcourt les caractères, soit on utilise <code>% 10</code> (dernier chiffre) et <code>// 10</code> (enlever le dernier chiffre).", code: 'n = 2026\nprint(sum(int(c) for c in str(n)))\ns = 0\nwhile n > 0:\n    s += n % 10\n    n //= 10\nprint(s)', sortie: "10\n10" },
      exos: [
        { t: "sortie", code: 'print(123 % 10)', rep: ["3"] },
        { t: "sortie", code: 'print(123 // 10)', rep: ["12"] },
        { t: "sortie", code: 'print(sum(int(c) for c in "999"))', rep: ["27"] },
        { t: "sortie", code: 'n = 405\ns = 0\nwhile n > 0:\n    s += n % 10\n    n //= 10\nprint(s)', rep: ["9"] },
        { t: "qcm", q: "Que donne n % 10 ?", choix: ["Le dernier chiffre de n", "Le premier chiffre", "Le nombre de chiffres"], r: 0 }
      ] },
    { titre: "Le grand quiz final",
      cours: { texte: "Bravo, tu es arrivé au bout du cours Python ! Ce dernier quiz mélange un peu tout : variables, conditions, boucles, listes, dictionnaires, fonctions et classes. À toi de jouer !", code: 'print("Je sais coder en Python !")', sortie: "Je sais coder en Python !" },
      exos: [
        { t: "sortie", code: 'notes = {"maths": 14, "art": 18}\nprint(max(notes, key=notes.get))', rep: ["art"] },
        { t: "sortie", code: 'print(sum(x for x in range(1, 5)))', rep: ["10"] },
        { t: "sortie", code: 'def f(l):\n    return [x * 2 for x in l if x > 1]\n\nprint(f([1, 2, 3]))', rep: ["[4, 6]"] },
        { t: "sortie", code: 'class C:\n    def __init__(self):\n        self.v = 1\n    def plus(self):\n        self.v *= 3\n        return self\n\nprint(C().plus().plus().v)', rep: ["9"] },
        { t: "paires", paires: [["def", "fonction"], ["class", "classe"], ["for", "boucle"], ["try", "rattraper une erreur"]] },
        { t: "qcm", q: "Et maintenant ?", choix: ["Je continue à coder mes propres projets !", "J'arrête tout", "Je ne sais pas"], r: 0, expl: "Le meilleur moyen de progresser : inventer tes propres petits programmes. 🐍" }
      ] }
  ] }
  ]
});
