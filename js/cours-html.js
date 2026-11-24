/* Natx Code — cours HTML & CSS 🎨
   Les exercices « html » affichent un aperçu en direct, puis verif(doc, o) contrôle la page :
   o.css(élément) = styles calculés, o.rgb(texte) = [r, g, b]. Renvoie true ou un message d'aide. */
window.NATX_COURS = window.NATX_COURS || [];
window.NATX_COURS.push({
  id: "html", nom: "HTML & CSS", emoji: "🎨", couleur: "#f97316", lang: "html",
  desc: "Construis et décore tes propres pages web. Tu vois le résultat en direct pendant que tu tapes !",
  unites: [
  // ───────────── UNITÉ 1 ─────────────
  { titre: "Les balises", desc: "Les briques de toute page web", lecons: [
    { titre: "Ta première page",
      cours: { texte: "Une page web est faite de <b>balises</b>. Une balise s'ouvre <code>&lt;p&gt;</code> et se ferme <code>&lt;/p&gt;</code> (avec un <b>/</b>).<br><code>&lt;h1&gt;</code> = grand titre, <code>&lt;p&gt;</code> = paragraphe.", code: '<h1>Mon site</h1>\n<p>Bienvenue !</p>' },
      exos: [
        { t: "qcm", q: "Quelle balise crée le grand titre de la page ?", choix: ["<h1>", "<p>", "<titre>"], r: 0, mono: true },
        { t: "qcm", q: "Comment ferme-t-on la balise <p> ?", choix: ["</p>", "<p/>", "<\\p>"], r: 0, mono: true },
        { t: "ordre", q: "Crée un paragraphe qui dit Salut", rep: ["<p>", "Salut", "</p>"], pieges: ["<h1>", "<p/>"], sol: "<p>Salut</p>" },
        { t: "trou", q: "Ferme correctement le titre", code: '<h1>Mon blog___', choix: ["</h1>", "<h1>", "</p>"], rep: ["</h1>"] },
        { t: "paires", paires: [["<h1>", "grand titre"], ["<p>", "paragraphe"], ["</p>", "fermeture"], ["<h2>", "sous-titre"]] },
        { t: "html", q: "Écris un grand titre <h1> qui dit : Ma page", depart: "", solution: "<h1>Ma page</h1>",
          verif: (doc) => {
            const h = doc.querySelector("h1");
            if (!h) return "Il faut une balise <h1> … </h1>.";
            if (h.textContent.trim().toLowerCase() !== "ma page") return "Le titre doit dire exactement « Ma page ».";
            return true;
          } }
      ] },
    { titre: "Mettre en forme le texte",
      cours: { texte: "<code>&lt;strong&gt;</code> met en <b>gras</b> (important), <code>&lt;em&gt;</code> en <i>italique</i>.<br><code>&lt;br&gt;</code> va à la ligne (pas besoin de la fermer).<br>Les titres vont de <code>&lt;h1&gt;</code> (le plus gros) à <code>&lt;h6&gt;</code> (le plus petit).", code: '<p>C\'est <strong>très</strong> important.<br>\nEt ça, c\'est <em>penché</em>.</p>' },
      exos: [
        { t: "qcm", q: "Quelle balise met un mot en gras ?", choix: ["<strong>", "<big>", "<gras>"], r: 0, mono: true },
        { t: "qcm", q: "Quel titre est le plus gros ?", choix: ["<h1>", "<h3>", "<h6>"], r: 0, mono: true },
        { t: "trou", q: "Mets « très » en italique", code: '<p>C\'est ___très</em> beau</p>', choix: ["<em>", "<strong>", "</em>"], rep: ["<em>"] },
        { t: "qcm", q: "Laquelle de ces balises n'a pas besoin d'être fermée ?", choix: ["<br>", "<p>", "<strong>"], r: 0, mono: true },
        { t: "ordre", q: "Écris le paragraphe « Je code vite » avec « vite » en italique", rep: ["<p>", "Je code", "<em>", "vite", "</em>", "</p>"], sol: "<p>Je code <em>vite</em></p>" },
        { t: "html", q: "Écris un paragraphe <p> qui contient le mot important en gras avec <strong>", depart: "<p>C'est </p>", solution: "<p>C'est <strong>important</strong></p>",
          verif: (doc) => {
            const s = doc.querySelector("p strong");
            if (!doc.querySelector("p")) return "Il faut un paragraphe <p>.";
            if (!s) return "Mets une balise <strong> … </strong> dans le paragraphe.";
            if (s.textContent.trim().toLowerCase() !== "important") return "Le mot en gras doit être « important ».";
            return true;
          } }
      ] },
    { titre: "Structure d'une page",
      cours: { texte: "Une vraie page a toujours la même structure :<br><code>&lt;html&gt;</code> contient <code>&lt;head&gt;</code> (des infos invisibles, comme le <code>&lt;title&gt;</code> de l'onglet) et <code>&lt;body&gt;</code> (tout ce qu'on voit).<br>Les balises s'emboîtent comme des <b>poupées russes</b>.", code: '<!DOCTYPE html>\n<html>\n  <head>\n    <title>Mon site</title>\n  </head>\n  <body>\n    <h1>Coucou !</h1>\n  </body>\n</html>' },
      exos: [
        { t: "qcm", q: "Où met-on le contenu visible de la page ?", choix: ["Dans <body>", "Dans <head>", "Dans <title>"], r: 0 },
        { t: "qcm", q: "À quoi sert <title> ?", choix: ["Au texte affiché dans l'onglet du navigateur", "Au plus gros titre de la page", "À rien"], r: 0 },
        { t: "paires", paires: [["<head>", "infos invisibles"], ["<body>", "contenu visible"], ["<title>", "nom de l'onglet"], ["<!DOCTYPE html>", "« ceci est du HTML »"]] },
        { t: "trou", q: "Complète le titre de l'onglet", code: '<head>\n  <___>Mon site</title>\n</head>', choix: ["title", "h1", "body"], rep: ["title"] },
        { t: "ordre", q: "Remets la page dans l'ordre", lignes: true, rep: ["<html>", "  <head>", "    <title>Jeu</title>", "  </head>", "  <body>", "    <h1>Jouer</h1>", "  </body>", "</html>"] },
        { t: "qcm", q: "Lequel est bien emboîté ?", choix: ["<p><strong>Oui</strong></p>", "<p><strong>Oui</p></strong>", "<strong><p>Oui</strong></p>"], r: 0, mono: true, expl: "La dernière balise ouverte doit être la première fermée." }
      ] },
    { titre: "Sous-titres et séparations",
      cours: { texte: "<code>&lt;h2&gt;</code>, <code>&lt;h3&gt;</code> = sous-titres pour organiser la page.<br><code>&lt;hr&gt;</code> = une ligne de séparation (elle ne se ferme pas).<br><code>&lt;!-- … --&gt;</code> = un commentaire invisible.", code: '<h1>Mon blog</h1>\n<!-- un commentaire invisible -->\n<h2>Article 1</h2>\n<p>Bonjour !</p>\n<hr>\n<h2>Article 2</h2>' },
      exos: [
        { t: "qcm", q: "Lequel est un commentaire HTML ?", choix: ["<!-- note -->", "// note", "# note"], r: 0, mono: true },
        { t: "qcm", q: "Que fait <hr> ?", choix: ["Trace une ligne de séparation", "Met le texte en gras", "Crée un lien"], r: 0 },
        { t: "trou", q: "Transforme cette ligne en commentaire", code: '___ à faire : ajouter une image -->', choix: ["<!--", "//", "/*"], rep: ["<!--"] },
        { t: "qcm", q: "Quel ordre de titres est logique ?", choix: ["h1, puis h2, puis h3", "h3, puis h1, puis h2", "Que des h6"], r: 0 },
        { t: "ordre", q: "Écris un sous-titre h2 qui dit Mes jeux", rep: ["<h2>", "Mes jeux", "</h2>"], pieges: ["<h1>", "</h3>"], sol: "<h2>Mes jeux</h2>" },
        { t: "html", q: "Écris un titre <h1>, puis une ligne <hr>, puis un sous-titre <h2>", depart: "", solution: "<h1>Mon site</h1>\n<hr>\n<h2>Bienvenue</h2>",
          verif: (doc) => {
            const h1 = doc.querySelector("h1"), hr = doc.querySelector("hr"), h2 = doc.querySelector("h2");
            if (!h1) return "Il faut un titre <h1>.";
            if (!hr) return "Il faut une ligne <hr>.";
            if (!h2) return "Il faut un sous-titre <h2>.";
            const avant = (a, b) => !!(a.compareDocumentPosition(b) & 4);
            if (!avant(h1, hr) || !avant(hr, h2)) return "Mets-les dans l'ordre : <h1>, puis <hr>, puis <h2>.";
            return true;
          } }
      ] }
  ] },
  // ───────────── UNITÉ 2 ─────────────
  { titre: "Liens, images, listes", desc: "Relier tes pages et les illustrer", lecons: [
    { titre: "Les liens",
      cours: { texte: "<code>&lt;a&gt;</code> crée un lien. L'adresse va dans l'<b>attribut</b> <code>href</code>.<br>Avec <code>target=\"_blank\"</code>, le lien s'ouvre dans un nouvel onglet.", code: '<a href="https://fr.wikipedia.org">Wikipédia</a>' },
      exos: [
        { t: "qcm", q: "Quel attribut contient l'adresse du lien ?", choix: ["href", "src", "link"], r: 0, mono: true },
        { t: "ordre", q: "Crée un lien vers jeux.html qui dit Mes jeux", rep: ["<a", 'href="jeux.html"', ">", "Mes jeux", "</a>"], pieges: ['src="jeux.html"'], sol: '<a href="jeux.html">Mes jeux</a>' },
        { t: "trou", q: "Complète le lien", code: '<a ___="contact.html">Contact</a>', choix: ["href", "src", "alt"], rep: ["href"] },
        { t: "qcm", q: "Que fait target=\"_blank\" sur un lien ?", choix: ["Ouvre le lien dans un nouvel onglet", "Rend le lien invisible", "Colore le lien en noir"], r: 0 },
        { t: "paires", paires: [["<a>", "lien"], ["href", "adresse du lien"], ["_blank", "nouvel onglet"], ["</a>", "fin du lien"]] },
        { t: "html", q: "Crée un lien vers https://fr.wikipedia.org qui dit Wikipédia", depart: "", solution: '<a href="https://fr.wikipedia.org">Wikipédia</a>',
          verif: (doc) => {
            const a = doc.querySelector("a");
            if (!a) return "Il faut une balise <a> … </a>.";
            if (!(a.getAttribute("href") || "").includes("wikipedia.org")) return "L'attribut href doit contenir l'adresse https://fr.wikipedia.org";
            if (!/wikip[ée]dia/i.test(a.textContent)) return "Le texte du lien doit être « Wikipédia ».";
            return true;
          } }
      ] },
    { titre: "Les images",
      cours: { texte: "<code>&lt;img&gt;</code> affiche une image. Elle ne se ferme pas !<br><code>src</code> = l'adresse de l'image, <code>alt</code> = une description (pour ceux qui ne peuvent pas la voir).", code: '<img src="chat.png" alt="Un chat qui dort">' },
      exos: [
        { t: "qcm", q: "Quel attribut donne l'adresse de l'image ?", choix: ["src", "href", "alt"], r: 0, mono: true },
        { t: "qcm", q: "À quoi sert alt ?", choix: ["À décrire l'image si on ne peut pas la voir", "À changer sa taille", "À la faire tourner"], r: 0 },
        { t: "trou", q: "Complète l'image", code: '<img ___="logo.png" alt="Logo">', choix: ["src", "href", "link"], rep: ["src"] },
        { t: "qcm", q: "Laquelle est correcte ?", choix: ['<img src="a.png" alt="A">', "<img>a.png</img>", '<image href="a.png">'], r: 0, mono: true },
        { t: "ordre", q: "Affiche pizza.jpg avec la description « Une pizza »", rep: ["<img", 'src="pizza.jpg"', 'alt="Une pizza"', ">"], alt: [["<img", 'alt="Une pizza"', 'src="pizza.jpg"', ">"]], pieges: ['href="pizza.jpg"'], sol: '<img src="pizza.jpg" alt="Une pizza">' },
        { t: "html", q: "Ajoute une image robot.png avec la description « Mon robot »", depart: "", solution: '<img src="robot.png" alt="Mon robot">',
          verif: (doc) => {
            const i = doc.querySelector("img");
            if (!i) return "Il faut une balise <img>.";
            if (!(i.getAttribute("src") || "").includes("robot.png")) return "L'attribut src doit valoir robot.png";
            if (!(i.getAttribute("alt") || "").trim()) return "Ajoute une description avec alt=\"Mon robot\".";
            return true;
          } }
      ] },
    { titre: "Les listes",
      cours: { texte: "<code>&lt;ul&gt;</code> = liste à puces, <code>&lt;ol&gt;</code> = liste numérotée.<br>Chaque élément de la liste est dans un <code>&lt;li&gt;</code>.", code: '<ul>\n  <li>Pizza</li>\n  <li>Frites</li>\n</ul>' },
      exos: [
        { t: "qcm", q: "Quelle balise crée une liste numérotée (1, 2, 3…) ?", choix: ["<ol>", "<ul>", "<li>"], r: 0, mono: true },
        { t: "qcm", q: "Que met-on à l'intérieur d'un <ul> ?", choix: ["Des <li>", "Des <ul>", "Seulement des <a>"], r: 0, mono: true },
        { t: "trou", q: "Complète l'élément de liste", code: '<ul>\n  <___>Lundi</li>\n</ul>', choix: ["li", "ul", "p"], rep: ["li"] },
        { t: "ordre", q: "Une liste numérotée : 1. Se lever, 2. Coder", lignes: true, rep: ["<ol>", "  <li>Se lever</li>", "  <li>Coder</li>", "</ol>"], pieges: ["<ul>"] },
        { t: "paires", paires: [["<ul>", "liste à puces"], ["<ol>", "liste numérotée"], ["<li>", "élément de liste"], ["<img>", "image"]] },
        { t: "html", q: "Crée une liste à puces <ul> avec au moins 3 éléments <li>", depart: "<ul>\n  \n</ul>", solution: "<ul>\n  <li>Python</li>\n  <li>JavaScript</li>\n  <li>HTML</li>\n</ul>",
          verif: (doc) => {
            const ul = doc.querySelector("ul");
            if (!ul) return "Il faut une liste <ul> … </ul>.";
            const n = ul.querySelectorAll("li").length;
            if (n < 3) return "Ta liste a " + n + " élément(s) <li>. Il en faut au moins 3.";
            return true;
          } }
      ] },
    { titre: "Les tableaux",
      cours: { texte: "<code>&lt;table&gt;</code> crée un tableau. Chaque ligne est un <code>&lt;tr&gt;</code>,<br>chaque case un <code>&lt;td&gt;</code>, et les cases de titre des <code>&lt;th&gt;</code>.", code: '<table>\n  <tr><th>Jeu</th><th>Score</th></tr>\n  <tr><td>Quiz</td><td>12</td></tr>\n</table>' },
      exos: [
        { t: "qcm", q: "Quelle balise crée une ligne de tableau ?", choix: ["<tr>", "<td>", "<line>"], r: 0, mono: true },
        { t: "paires", paires: [["<table>", "le tableau"], ["<tr>", "une ligne"], ["<td>", "une case"], ["<th>", "une case de titre"]] },
        { t: "trou", q: "Complète la case", code: '<tr>\n  <___>Bip</td>\n</tr>', choix: ["td", "tr", "th"], rep: ["td"] },
        { t: "qcm", q: "Combien de cases a ce tableau ?", code: '<table>\n  <tr><td>A</td><td>B</td></tr>\n  <tr><td>C</td><td>D</td></tr>\n</table>', choix: ["4", "2", "6"], r: 0 },
        { t: "ordre", q: "Une ligne avec deux cases : Nom puis Âge", lignes: true, rep: ["<tr>", "  <td>Nom</td>", "  <td>Âge</td>", "</tr>"] },
        { t: "html", q: "Crée un tableau <table> avec au moins 2 lignes <tr>, et 2 cases par ligne", depart: "<table>\n  \n</table>", solution: "<table>\n  <tr><td>A</td><td>B</td></tr>\n  <tr><td>C</td><td>D</td></tr>\n</table>",
          verif: (doc) => {
            const t = doc.querySelector("table");
            if (!t) return "Il faut un tableau <table>.";
            const lignes = t.querySelectorAll("tr");
            if (lignes.length < 2) return "Il faut au moins 2 lignes <tr>.";
            if ([...lignes].some(l => l.querySelectorAll("td, th").length < 2)) return "Chaque ligne doit avoir au moins 2 cases <td>.";
            return true;
          } }
      ] }
  ] },
  // ───────────── UNITÉ 3 ─────────────
  { titre: "Le CSS", desc: "Couleurs, textes et classes", lecons: [
    { titre: "Les couleurs",
      cours: { texte: "Le <b>CSS</b> décore la page. On choisit un <b>sélecteur</b> (quoi ?), puis des <b>propriétés</b> entre accolades. Chaque ligne finit par <code>;</code>.<br>Le CSS se met dans une balise <code>&lt;style&gt;</code>.", code: '<style>\n  h1 {\n    color: red;\n    background-color: yellow;\n  }\n</style>' },
      exos: [
        { t: "qcm", q: "Quelle propriété change la couleur du texte ?", choix: ["color", "text-color", "font-color"], r: 0, mono: true },
        { t: "qcm", q: "Et la couleur du fond ?", choix: ["background-color", "back-color", "fond"], r: 0, mono: true },
        { t: "trou", q: "Mets le texte des paragraphes en bleu", lang: "css", code: 'p {\n  ___: blue;\n}', choix: ["color", "colour", "paint"], rep: ["color"] },
        { t: "ordre", q: "Écris la règle CSS qui met les h1 en vert", lang: "css", rep: ["h1", "{", "color", ":", "green", ";", "}"], pieges: ["="], sol: "h1 { color: green; }" },
        { t: "qcm", q: "Que fait ce CSS ?", lang: "css", code: 'body {\n  background-color: black;\n}', choix: ["Met le fond de toute la page en noir", "Met le texte en noir", "Rien"], r: 0 },
        { t: "html", q: "Dans la balise <style>, mets le texte du <h1> en rouge (red)", depart: "<style>\n  \n</style>\n<h1>Je suis rouge ?</h1>", solution: "<style>\n  h1 {\n    color: red;\n  }\n</style>\n<h1>Je suis rouge ?</h1>",
          verif: (doc, o) => {
            const h = doc.querySelector("h1");
            if (!h) return "Garde la balise <h1>.";
            const [r, g, b] = o.rgb(o.css(h).color);
            if (r > 150 && g < 110 && b < 110) return true;
            return "Le titre n'est pas encore rouge. Écris h1 { color: red; } dans <style>.";
          } }
      ] },
    { titre: "Le texte",
      cours: { texte: "<code>font-size</code> = taille (en <code>px</code>), <code>font-family</code> = police,<br><code>text-align: center</code> = centrer, <code>font-weight: bold</code> = gras.", code: 'h1 {\n  font-size: 40px;\n  font-family: Arial;\n  text-align: center;\n}', lang: "css" },
      exos: [
        { t: "paires", paires: [["font-size", "taille du texte"], ["text-align", "alignement"], ["font-family", "police"], ["font-weight", "épaisseur (gras)"]] },
        { t: "trou", q: "Centre le titre", lang: "css", code: 'h1 {\n  text-align: ___;\n}', choix: ["center", "middle", "centre"], rep: ["center"] },
        { t: "qcm", q: "Lequel met le texte en taille 30 pixels ?", choix: ["font-size: 30px;", "size: 30;", "font-size = 30px"], r: 0, mono: true },
        { t: "qcm", q: "Que manque-t-il ?", lang: "css", code: 'p {\n  color: blue\n  font-size: 20px;\n}', choix: ["Un ; après blue", "Un : après p", "Des guillemets autour de blue"], r: 0 },
        { t: "html", q: "Centre le paragraphe avec text-align", depart: "<style>\n  p {\n    \n  }\n</style>\n<p>Au milieu !</p>", solution: "<style>\n  p {\n    text-align: center;\n  }\n</style>\n<p>Au milieu !</p>",
          verif: (doc, o) => {
            const p = doc.querySelector("p");
            if (!p) return "Garde le paragraphe <p>.";
            return o.css(p).textAlign === "center" ? true : "Le texte n'est pas centré. Ajoute text-align: center; dans p { }.";
          } },
        { t: "html", q: "Mets le titre h1 en taille 50px", depart: "<style>\n  \n</style>\n<h1>Gros titre</h1>", solution: "<style>\n  h1 {\n    font-size: 50px;\n  }\n</style>\n<h1>Gros titre</h1>",
          verif: (doc, o) => {
            const h = doc.querySelector("h1");
            if (!h) return "Garde la balise <h1>.";
            return o.css(h).fontSize === "50px" ? true : "La taille du titre n'est pas 50px. Utilise font-size: 50px;";
          } }
      ] },
    { titre: "Classes et id",
      cours: { texte: "Pour viser un élément précis, donne-lui une <b>classe</b> : <code>class=\"alerte\"</code> en HTML, et <code>.alerte</code> en CSS (avec un point).<br>Un <b>id</b> est unique : <code>id=\"menu\"</code> → <code>#menu</code>.", code: '<style>\n  .alerte { color: red; }\n</style>\n<p class="alerte">Attention !</p>\n<p>Normal</p>' },
      exos: [
        { t: "qcm", q: "En CSS, comment vise-t-on la classe titre ?", choix: [".titre", "#titre", "titre"], r: 0, mono: true },
        { t: "qcm", q: "Et l'id menu ?", choix: ["#menu", ".menu", "@menu"], r: 0, mono: true },
        { t: "trou", q: "Donne une classe au paragraphe", code: '<p ___="important">Lis-moi</p>', choix: ["class", "style", "href"], rep: ["class"] },
        { t: "paires", paires: [[".carte", "la classe carte"], ["#logo", "l'id logo"], ["p", "tous les paragraphes"], ["h1", "tous les grands titres"]] },
        { t: "qcm", q: "Une même classe peut-elle être utilisée sur plusieurs éléments ?", choix: ["Oui, autant qu'on veut", "Non, une seule fois", "Seulement sur les titres"], r: 0 },
        { t: "html", q: "Donne la classe vert au 2e paragraphe pour qu'il devienne vert", depart: '<style>\n  .vert { color: green; }\n</style>\n<p>Moi je reste noir</p>\n<p>Moi je veux être vert</p>', solution: '<style>\n  .vert { color: green; }\n</style>\n<p>Moi je reste noir</p>\n<p class="vert">Moi je veux être vert</p>',
          verif: (doc) => {
            const ps = doc.querySelectorAll("p");
            if (ps.length < 2) return "Garde les deux paragraphes.";
            if (ps[0].classList.contains("vert")) return "Le 1er paragraphe doit rester noir : enlève-lui la classe.";
            if (!ps[1].classList.contains("vert")) return "Ajoute class=\"vert\" dans la balise du 2e paragraphe.";
            return true;
          } }
      ] },
    { titre: "Les couleurs en code",
      cours: { texte: "En CSS, une couleur peut s'écrire avec un nom (<code>red</code>), en <b>hexadécimal</b> (<code>#ff0000</code> : rouge, vert, bleu de 00 à ff),<br>ou en <code>rgb(255, 0, 0)</code> (rouge, vert, bleu de 0 à 255).", code: 'h1 { color: #7c4dff; }\np { color: rgb(0, 128, 0); }\nbody { background-color: #000000; }', lang: "css" },
      exos: [
        { t: "qcm", q: "Quelle couleur est #ffffff ?", choix: ["Blanc", "Noir", "Rouge"], r: 0 },
        { t: "qcm", q: "Et #000000 ?", choix: ["Noir", "Blanc", "Gris"], r: 0 },
        { t: "paires", paires: [["#ff0000", "rouge"], ["#00ff00", "vert"], ["#0000ff", "bleu"], ["#ffffff", "blanc"]] },
        { t: "qcm", q: "Dans rgb(255, 0, 0), que veut dire 255 ?", choix: ["Le maximum de rouge", "255 pixels", "La transparence"], r: 0 },
        { t: "trou", q: "Complète la couleur bleue en rgb", lang: "css", code: 'p {\n  color: ___(0, 0, 255);\n}', choix: ["rgb", "color", "hex"], rep: ["rgb"] },
        { t: "html", q: "Mets le fond de la page (body) en noir avec le code #000000", depart: "<style>\n  \n</style>\n<p>La nuit</p>", solution: "<style>\n  body {\n    background-color: #000000;\n  }\n</style>\n<p>La nuit</p>",
          verif: (doc, o) => o.css(doc.body).backgroundColor === "rgb(0, 0, 0)" ? true : "Le fond n'est pas noir. Écris body { background-color: #000000; }" }
      ] },
    { titre: "Ombres et transparence",
      cours: { texte: "<code>box-shadow</code> ajoute une ombre à une boîte, <code>text-shadow</code> une ombre au texte,<br><code>opacity</code> rend transparent (de 0 = invisible à 1 = normal).", code: '.carte {\n  box-shadow: 0 4px 10px gray;\n}\nh1 {\n  text-shadow: 2px 2px 0 pink;\n}\n.fantome {\n  opacity: 0.5;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Quelle propriété met une ombre sous une boîte ?", choix: ["box-shadow", "shadow", "text-shadow"], r: 0, mono: true },
        { t: "qcm", q: "opacity: 0 rend l'élément…", choix: ["Invisible", "Tout noir", "Deux fois plus gros"], r: 0 },
        { t: "paires", paires: [["box-shadow", "ombre d'une boîte"], ["text-shadow", "ombre du texte"], ["opacity", "transparence"], ["border-radius", "coins arrondis"]] },
        { t: "trou", q: "Rends l'image à moitié transparente", lang: "css", code: 'img {\n  opacity: ___;\n}', choix: ["0.5", "50px", "half"], rep: ["0.5"] },
        { t: "qcm", q: "Que fait opacity: 1 ?", choix: ["L'élément est complètement visible", "Il est invisible", "Il devient gris"], r: 0 },
        { t: "html", q: "Ajoute une ombre (box-shadow) à la .carte", depart: '<style>\n  .carte {\n    padding: 20px;\n    \n  }\n</style>\n<div class="carte">Je flotte !</div>', solution: '<style>\n  .carte {\n    padding: 20px;\n    box-shadow: 0 4px 12px gray;\n  }\n</style>\n<div class="carte">Je flotte !</div>',
          verif: (doc, o) => {
            const c = doc.querySelector(".carte");
            if (!c) return "Garde la div .carte.";
            return o.css(c).boxShadow !== "none" ? true : "Pas encore d'ombre. Essaie box-shadow: 0 4px 12px gray;";
          } }
      ] }
  ] },
  // ───────────── UNITÉ 4 ─────────────
  { titre: "La mise en page", desc: "Boîtes, bordures et flexbox", lecons: [
    { titre: "Les boîtes",
      cours: { texte: "Chaque élément est une <b>boîte</b>.<br><code>padding</code> = espace à l'intérieur, <code>margin</code> = espace à l'extérieur,<br><code>border</code> = la bordure, <code>border-radius</code> = coins arrondis.", code: '.carte {\n  padding: 20px;\n  margin: 10px;\n  border: 2px solid black;\n  border-radius: 12px;\n}', lang: "css" },
      exos: [
        { t: "paires", paires: [["padding", "espace intérieur"], ["margin", "espace extérieur"], ["border", "bordure"], ["border-radius", "coins arrondis"]] },
        { t: "qcm", q: "Quelle propriété arrondit les coins ?", choix: ["border-radius", "corner", "round"], r: 0, mono: true },
        { t: "trou", q: "Complète la bordure (trait plein)", lang: "css", code: '.bouton {\n  border: 3px ___ blue;\n}', choix: ["solid", "line", "full"], rep: ["solid"] },
        { t: "qcm", q: "Pour éloigner deux boîtes l'une de l'autre, on utilise…", choix: ["margin", "padding", "color"], r: 0, mono: true },
        { t: "html", q: "Ajoute une bordure à la .carte (celle que tu veux)", depart: '<style>\n  .carte {\n    padding: 20px;\n    \n  }\n</style>\n<div class="carte">Ma carte</div>', solution: '<style>\n  .carte {\n    padding: 20px;\n    border: 3px solid purple;\n  }\n</style>\n<div class="carte">Ma carte</div>',
          verif: (doc, o) => {
            const c = doc.querySelector(".carte");
            if (!c) return "Garde la div avec class=\"carte\".";
            const s = o.css(c);
            return (s.borderTopStyle !== "none" && parseFloat(s.borderTopWidth) > 0) ? true : "Pas encore de bordure. Essaie border: 3px solid purple;";
          } },
        { t: "html", q: "Arrondis les coins du bouton avec border-radius", depart: '<style>\n  button {\n    padding: 10px 20px;\n    \n  }\n</style>\n<button>Clique</button>', solution: '<style>\n  button {\n    padding: 10px 20px;\n    border-radius: 12px;\n  }\n</style>\n<button>Clique</button>',
          verif: (doc, o) => {
            const b = doc.querySelector("button");
            if (!b) return "Garde le bouton.";
            return parseFloat(o.css(b).borderTopLeftRadius) > 0 ? true : "Les coins ne sont pas arrondis. Ajoute border-radius: 12px;";
          } }
      ] },
    { titre: "Flexbox",
      cours: { texte: "<code>display: flex</code> met les enfants d'une boîte <b>côte à côte</b>.<br><code>justify-content</code> les répartit (<code>center</code> pour centrer), <code>gap</code> ajoute de l'espace entre eux.", code: '.menu {\n  display: flex;\n  justify-content: center;\n  gap: 10px;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Que fait display: flex ?", choix: ["Met les enfants côte à côte", "Cache l'élément", "Agrandit le texte"], r: 0 },
        { t: "trou", q: "Complète pour aligner les éléments", lang: "css", code: '.ligne {\n  display: ___;\n}', choix: ["flex", "row", "line"], rep: ["flex"] },
        { t: "qcm", q: "Quelle propriété ajoute de l'espace entre les éléments d'un flex ?", choix: ["gap", "space", "between"], r: 0, mono: true },
        { t: "paires", paires: [["display: flex", "côte à côte"], ["justify-content: center", "au centre"], ["gap: 20px", "espace entre eux"], ["flex-direction: column", "les uns sous les autres"]] },
        { t: "html", q: "Mets les 3 boîtes côte à côte avec display: flex sur .rangee", depart: '<style>\n  .rangee {\n    \n  }\n  .boite { background: violet; padding: 20px; margin: 5px; }\n</style>\n<div class="rangee">\n  <div class="boite">1</div>\n  <div class="boite">2</div>\n  <div class="boite">3</div>\n</div>', solution: '<style>\n  .rangee {\n    display: flex;\n  }\n  .boite { background: violet; padding: 20px; margin: 5px; }\n</style>\n<div class="rangee">\n  <div class="boite">1</div>\n  <div class="boite">2</div>\n  <div class="boite">3</div>\n</div>',
          verif: (doc, o) => {
            const r = doc.querySelector(".rangee");
            if (!r) return "Garde la div .rangee.";
            return o.css(r).display === "flex" ? true : "Les boîtes ne sont pas côte à côte. Ajoute display: flex; dans .rangee { }.";
          } },
        { t: "html", q: "Centre les boutons avec justify-content", depart: '<style>\n  .barre {\n    display: flex;\n    \n  }\n</style>\n<div class="barre">\n  <button>A</button>\n  <button>B</button>\n</div>', solution: '<style>\n  .barre {\n    display: flex;\n    justify-content: center;\n  }\n</style>\n<div class="barre">\n  <button>A</button>\n  <button>B</button>\n</div>',
          verif: (doc, o) => {
            const b = doc.querySelector(".barre");
            if (!b) return "Garde la div .barre.";
            return o.css(b).justifyContent === "center" ? true : "Les boutons ne sont pas centrés. Ajoute justify-content: center;";
          } }
      ] },
    { titre: "Boutons et champs",
      cours: { texte: "<code>&lt;button&gt;</code> crée un bouton.<br><code>&lt;input&gt;</code> crée un champ où l'on peut écrire (il ne se ferme pas).<br><code>placeholder</code> = le texte gris d'exemple, <code>&lt;label&gt;</code> = l'étiquette du champ.", code: '<label>Ton pseudo :</label>\n<input type="text" placeholder="Bip">\n<button>Envoyer</button>' },
      exos: [
        { t: "qcm", q: "Quelle balise crée un bouton ?", choix: ["<button>", "<btn>", "<click>"], r: 0, mono: true },
        { t: "qcm", q: "Que fait l'attribut placeholder ?", choix: ["Affiche un texte d'exemple en gris dans le champ", "Rend le champ obligatoire", "Colore le champ"], r: 0 },
        { t: "trou", q: "Ajoute un texte d'exemple dans le champ", code: '<input type="text" ___="Ton message">', choix: ["placeholder", "alt", "href"], rep: ["placeholder"] },
        { t: "qcm", q: "Laquelle de ces balises ne se ferme pas ?", choix: ["<input>", "<button>", "<label>"], r: 0, mono: true },
        { t: "ordre", q: "Crée un bouton qui dit Envoyer", rep: ["<button>", "Envoyer", "</button>"], pieges: ["<input>"], sol: "<button>Envoyer</button>" },
        { t: "paires", paires: [["<button>", "bouton"], ["<input>", "champ de saisie"], ["placeholder", "texte d'exemple"], ["<label>", "étiquette"]] },
        { t: "html", q: "Crée un champ <input> avec le placeholder « Ton message », puis un bouton qui dit Signer", depart: "", solution: '<input type="text" placeholder="Ton message">\n<button>Signer</button>',
          verif: (doc) => {
            const i = doc.querySelector("input");
            if (!i) return "Il faut un champ <input>.";
            if (!/message/i.test(i.getAttribute("placeholder") || "")) return "Ajoute placeholder=\"Ton message\" dans le <input>.";
            const b = doc.querySelector("button");
            if (!b) return "Il faut aussi un <button> … </button>.";
            if (!/signer/i.test(b.textContent)) return "Le bouton doit dire « Signer ».";
            return true;
          } }
      ] },
    { titre: "Flexbox avancé",
      cours: { texte: "<code>flex-direction: column</code> empile les éléments.<br><code>align-items: center</code> les centre dans l'autre sens.<br><code>flex-wrap: wrap</code> les fait passer à la ligne quand il n'y a plus de place.", code: '.galerie {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 10px;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Comment empiler les éléments d'un flex les uns sous les autres ?", choix: ["flex-direction: column", "align-items: column", "flex: vertical"], r: 0, mono: true },
        { t: "qcm", q: "Que fait flex-wrap: wrap ?", choix: ["Passe à la ligne s'il n'y a plus de place", "Cache ce qui dépasse", "Retourne les éléments"], r: 0 },
        { t: "trou", q: "Centre les éléments dans l'autre sens", lang: "css", code: '.barre {\n  display: flex;\n  align-items: ___;\n}', choix: ["center", "middle", "top"], rep: ["center"] },
        { t: "paires", paires: [["flex-direction", "la direction"], ["align-items", "l'alignement"], ["flex-wrap", "le retour à la ligne"], ["justify-content", "la répartition"]] },
        { t: "qcm", q: "Pour centrer une boîte au milieu d'une autre, dans les deux sens ?", choix: ["display: flex + justify-content: center + align-items: center", "text-align: middle", "margin: center"], r: 0 },
        { t: "html", q: "Empile les boutons les uns sous les autres avec flex-direction", depart: '<style>\n  .menu {\n    display: flex;\n    \n  }\n</style>\n<div class="menu">\n  <button>Jouer</button>\n  <button>Options</button>\n</div>', solution: '<style>\n  .menu {\n    display: flex;\n    flex-direction: column;\n  }\n</style>\n<div class="menu">\n  <button>Jouer</button>\n  <button>Options</button>\n</div>',
          verif: (doc, o) => {
            const m = doc.querySelector(".menu");
            if (!m) return "Garde la div .menu.";
            return o.css(m).flexDirection === "column" ? true : "Les boutons sont encore côte à côte. Ajoute flex-direction: column;";
          } }
      ] }
  ] },
  // ───────────── UNITÉ 5 ─────────────
  { titre: "Les formulaires", desc: "Champs, cases à cocher et menus", lecons: [
    { titre: "Les types de champs",
      cours: { texte: "<code>&lt;input type=\"…\"&gt;</code> change selon le type : <code>text</code>, <code>number</code> (nombres), <code>email</code>, <code>password</code> (caché),<br><code>checkbox</code> (case à cocher), <code>color</code> (choix de couleur)…", code: '<input type="number" placeholder="Âge">\n<input type="password" placeholder="Mot de passe">\n<input type="checkbox"> J\'accepte\n<input type="color">' },
      exos: [
        { t: "qcm", q: "Quel type cache ce qu'on tape ?", choix: ["password", "hidden", "secret"], r: 0, mono: true },
        { t: "qcm", q: "Quel type crée une case à cocher ?", choix: ["checkbox", "check", "tick"], r: 0, mono: true },
        { t: "paires", paires: [['type="number"', "un nombre"], ['type="email"', "une adresse e-mail"], ['type="checkbox"', "case à cocher"], ['type="color"', "choix de couleur"]] },
        { t: "trou", q: "Crée un champ pour un nombre", code: '<input type="___" placeholder="Ton score">', choix: ["number", "text", "int"], rep: ["number"] },
        { t: "qcm", q: "Que fait type=\"radio\" ?", choix: ["Un bouton rond : un seul choix possible dans le groupe", "Ça joue de la musique", "Une liste de cases à cocher"], r: 0 },
        { t: "html", q: "Crée une case à cocher (checkbox) et un champ de couleur (color)", depart: "", solution: '<input type="checkbox"> Mode sombre\n<input type="color">',
          verif: (doc) => {
            if (!doc.querySelector('input[type="checkbox"]')) return "Il faut un <input type=\"checkbox\">.";
            if (!doc.querySelector('input[type="color"]')) return "Il faut aussi un <input type=\"color\">.";
            return true;
          } }
      ] },
    { titre: "Menus et grandes zones",
      cours: { texte: "<code>&lt;select&gt;</code> crée une liste déroulante ; chaque choix est une <code>&lt;option&gt;</code>.<br><code>&lt;textarea&gt;</code> crée une grande zone de texte.", code: '<select>\n  <option>Python</option>\n  <option>JavaScript</option>\n</select>\n<textarea placeholder="Ton message"></textarea>' },
      exos: [
        { t: "qcm", q: "Quelle balise crée une liste déroulante ?", choix: ["<select>", "<list>", "<menu>"], r: 0, mono: true },
        { t: "qcm", q: "Que met-on dans un <select> ?", choix: ["Des <option>", "Des <li>", "Des <input>"], r: 0, mono: true },
        { t: "trou", q: "Complète le choix", code: '<select>\n  <___>Rouge</option>\n</select>', choix: ["option", "li", "choice"], rep: ["option"] },
        { t: "qcm", q: "Pour écrire un long message, on utilise…", choix: ["<textarea>", '<input type="long">', "<p>"], r: 0, mono: true },
        { t: "ordre", q: "Une liste déroulante avec Chat puis Chien", lignes: true, rep: ["<select>", "  <option>Chat</option>", "  <option>Chien</option>", "</select>"] },
        { t: "html", q: "Crée une liste déroulante <select> avec au moins 3 <option>", depart: "<select>\n  \n</select>", solution: "<select>\n  <option>Python</option>\n  <option>JavaScript</option>\n  <option>HTML</option>\n</select>",
          verif: (doc) => {
            const s = doc.querySelector("select");
            if (!s) return "Il faut une liste <select>.";
            const n = s.querySelectorAll("option").length;
            return n >= 3 ? true : "Ta liste a " + n + " option(s). Il en faut au moins 3.";
          } }
      ] },
    { titre: "Un formulaire complet",
      cours: { texte: "<code>&lt;form&gt;</code> regroupe les champs. <code>&lt;label for=\"id\"&gt;</code> relie une étiquette à un champ (cliquer sur l'étiquette sélectionne le champ).<br><code>required</code> rend un champ obligatoire.", code: '<form>\n  <label for="pseudo">Pseudo</label>\n  <input id="pseudo" required>\n  <button>Envoyer</button>\n</form>' },
      exos: [
        { t: "qcm", q: "Que fait l'attribut required ?", choix: ["Rend le champ obligatoire", "Cache le champ", "Met le champ en gras"], r: 0 },
        { t: "qcm", q: "Comment relier <label for=\"age\"> à un champ ?", choix: ["En donnant id=\"age\" au champ", "Avec name=\"label\"", "C'est impossible"], r: 0 },
        { t: "trou", q: "Relie l'étiquette au champ", code: '<label ___="ville">Ville</label>\n<input id="ville">', choix: ["for", "id", "href"], rep: ["for"] },
        { t: "paires", paires: [["<form>", "le formulaire"], ["<label>", "l'étiquette"], ["required", "obligatoire"], ["<button>", "le bouton d'envoi"]] },
        { t: "qcm", q: "Quelle balise regroupe tous les champs d'un formulaire ?", choix: ["<form>", "<group>", "<fields>"], r: 0, mono: true },
        { t: "html", q: "Crée un <form> avec un <label> relié (for) à un <input> (id) obligatoire (required), et un <button>", depart: "", solution: '<form>\n  <label for="nom">Pseudo</label>\n  <input id="nom" required>\n  <button>Envoyer</button>\n</form>',
          verif: (doc) => {
            const f = doc.querySelector("form");
            if (!f) return "Il faut un <form>.";
            const l = f.querySelector("label[for]");
            if (!l) return "Ajoute un <label for=\"…\"> dans le formulaire.";
            const i = doc.getElementById(l.getAttribute("for"));
            if (!i || i.tagName !== "INPUT") return "Le for du label doit être l'id de ton <input>.";
            if (!i.required) return "Ajoute required dans le <input>.";
            if (!f.querySelector("button")) return "Ajoute un <button> dans le formulaire.";
            return true;
          } }
      ] }
  ] },
  // ───────────── UNITÉ 6 ─────────────
  { titre: "Le CSS qui bouge", desc: "Survol, transitions et animations", lecons: [
    { titre: "Le survol (:hover)",
      cours: { texte: "<code>:hover</code> applique un style <b>quand la souris passe dessus</b>. Parfait pour les boutons !", code: 'button:hover {\n  background-color: gold;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Quand s'applique button:hover ?", choix: ["Quand la souris passe sur le bouton", "Quand on clique deux fois", "Toujours"], r: 0 },
        { t: "trou", q: "Change la couleur des liens au survol", lang: "css", code: 'a___ {\n  color: red;\n}', choix: [":hover", ".hover", "#hover"], rep: [":hover"] },
        { t: "qcm", q: "Lequel est un sélecteur valide ?", choix: ["p:hover", "hover:p", "p::hover::"], r: 0, mono: true },
        { t: "qcm", q: "Que fait ce CSS ?", lang: "css", code: 'img:hover {\n  opacity: 0.5;\n}', choix: ["L'image devient transparente quand la souris est dessus", "L'image disparaît pour toujours", "Rien"], r: 0 },
        { t: "paires", paires: [[":hover", "souris dessus"], [":active", "pendant le clic"], [":focus", "champ sélectionné"], [":first-child", "le premier enfant"]] },
        { t: "html", q: "Ajoute une règle .bouton:hover qui change la couleur de fond (background-color)", depart: '<style>\n  .bouton { background-color: violet; padding: 10px; }\n  \n</style>\n<button class="bouton">Survole-moi</button>', solution: '<style>\n  .bouton { background-color: violet; padding: 10px; }\n  .bouton:hover { background-color: gold; }\n</style>\n<button class="bouton">Survole-moi</button>',
          verif: (doc) => {
            for (const feuille of doc.styleSheets) {
              let regles = [];
              try { regles = [...feuille.cssRules]; } catch (e) { regles = []; }
              if (regles.some(r => r.selectorText && /\.bouton:hover/.test(r.selectorText) && r.style.backgroundColor)) return true;
            }
            return "Écris une règle .bouton:hover { background-color: … } dans <style>.";
          } }
      ] },
    { titre: "Les transitions",
      cours: { texte: "<code>transition</code> rend un changement <b>progressif</b> au lieu d'immédiat : <code>transition: all 0.3s;</code><br>Avec <code>:hover</code>, ça fait des boutons super fluides !", code: 'button {\n  background-color: violet;\n  transition: all 0.3s;\n}\nbutton:hover {\n  background-color: gold;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "À quoi sert transition ?", choix: ["Rendre un changement progressif", "Changer de page", "Ajouter un son"], r: 0 },
        { t: "qcm", q: "Dans transition: all 0.3s, que veut dire 0.3s ?", choix: ["La durée : 0,3 seconde", "3 secondes", "30 images"], r: 0 },
        { t: "trou", q: "Ajoute une transition d'une demi-seconde", lang: "css", code: '.carte {\n  transition: all ___;\n}', choix: ["0.5s", "5px", "50%"], rep: ["0.5s"] },
        { t: "qcm", q: "Sans transition, un changement au survol se fait…", choix: ["D'un coup, sans animation", "Lentement", "Jamais"], r: 0 },
        { t: "paires", paires: [["transition", "changement progressif"], ["0.3s", "la durée"], [":hover", "au survol"], ["all", "toutes les propriétés"]] },
        { t: "html", q: "Ajoute une transition à .carte (par exemple transition: all 0.3s)", depart: '<style>\n  .carte {\n    padding: 20px;\n    background: violet;\n    \n  }\n</style>\n<div class="carte">Carte</div>', solution: '<style>\n  .carte {\n    padding: 20px;\n    background: violet;\n    transition: all 0.3s;\n  }\n</style>\n<div class="carte">Carte</div>',
          verif: (doc, o) => {
            const c = doc.querySelector(".carte");
            if (!c) return "Garde la div .carte.";
            return parseFloat(o.css(c).transitionDuration) > 0 ? true : "Pas encore de transition. Ajoute transition: all 0.3s;";
          } }
      ] },
    { titre: "Transformer (transform)",
      cours: { texte: "<code>transform</code> modifie la forme : <code>rotate(45deg)</code> tourne, <code>scale(1.5)</code> agrandit,<br><code>translate(10px, 20px)</code> déplace.", code: '.etoile {\n  transform: rotate(45deg);\n}\n.zoom {\n  transform: scale(1.5);\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Comment tourner un élément de 90 degrés ?", choix: ["transform: rotate(90deg)", "rotate: 90", "transform: turn(90px)"], r: 0, mono: true },
        { t: "qcm", q: "scale(0.5) rend l'élément…", choix: ["Deux fois plus petit", "Deux fois plus grand", "Invisible"], r: 0 },
        { t: "trou", q: "Agrandis le logo deux fois", lang: "css", code: '.logo {\n  transform: ___(2);\n}', choix: ["scale", "size", "zoom"], rep: ["scale"] },
        { t: "qcm", q: "Que fait translate(0, -10px) ?", choix: ["Monte l'élément de 10 px", "Le descend de 10 px", "Le tourne"], r: 0 },
        { t: "qcm", q: "Peut-on combiner rotate et scale ?", lang: "css", code: '.x {\n  transform: rotate(10deg) scale(1.2);\n}', choix: ["Oui, en les mettant à la suite", "Non, un seul à la fois", "Seulement avec JavaScript"], r: 0 },
        { t: "html", q: "Fais tourner le carré de 45 degrés avec transform: rotate(45deg)", depart: '<style>\n  .carre {\n    width: 80px;\n    height: 80px;\n    background: orange;\n    margin: 30px;\n    \n  }\n</style>\n<div class="carre"></div>', solution: '<style>\n  .carre {\n    width: 80px;\n    height: 80px;\n    background: orange;\n    margin: 30px;\n    transform: rotate(45deg);\n  }\n</style>\n<div class="carre"></div>',
          verif: (doc, o) => {
            const c = doc.querySelector(".carre");
            if (!c) return "Garde la div .carre.";
            const m = /matrix\(([^)]+)\)/.exec(o.css(c).transform);
            if (!m) return "Le carré ne tourne pas encore. Ajoute transform: rotate(45deg);";
            const [a, b] = m[1].split(",").map(Number);
            return Math.abs(Math.atan2(b, a) * 180 / Math.PI - 45) < 1 ? true : "Le carré tourne, mais pas de 45 degrés. Utilise rotate(45deg).";
          } }
      ] },
    { titre: "Les animations",
      cours: { texte: "<code>@keyframes</code> décrit les étapes d'une animation, et <code>animation</code> la lance : nom, durée, répétition.", code: '@keyframes clignote {\n  from { opacity: 1; }\n  to { opacity: 0; }\n}\n.alerte {\n  animation: clignote 1s infinite;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Quel mot décrit les étapes d'une animation ?", choix: ["@keyframes", "@animation", "@steps"], r: 0, mono: true },
        { t: "qcm", q: "Que veut dire infinite ?", choix: ["L'animation se répète sans fin", "Elle dure une seconde", "Elle est très rapide"], r: 0 },
        { t: "trou", q: "Lance l'animation tourner pendant 2 secondes", lang: "css", code: '.roue {\n  animation: tourner ___ infinite;\n}', choix: ["2s", "2px", "2deg"], rep: ["2s"] },
        { t: "paires", paires: [["from", "le début"], ["to", "la fin"], ["50%", "le milieu"], ["infinite", "sans fin"]] },
        { t: "qcm", q: "Que fait cette animation ?", lang: "css", code: '@keyframes saute {\n  50% { transform: translateY(-20px); }\n}', choix: ["L'élément monte puis redescend", "L'élément tourne", "L'élément change de couleur"], r: 0 },
        { t: "html", q: "Applique l'animation clignote (déjà écrite) à .alerte avec animation: clignote 1s infinite", depart: '<style>\n  @keyframes clignote {\n    from { opacity: 1; }\n    to { opacity: 0.2; }\n  }\n  .alerte {\n    \n  }\n</style>\n<p class="alerte">Attention !</p>', solution: '<style>\n  @keyframes clignote {\n    from { opacity: 1; }\n    to { opacity: 0.2; }\n  }\n  .alerte {\n    animation: clignote 1s infinite;\n  }\n</style>\n<p class="alerte">Attention !</p>',
          verif: (doc, o) => {
            const p = doc.querySelector(".alerte");
            if (!p) return "Garde le paragraphe .alerte.";
            const s = o.css(p);
            return s.animationName === "clignote" && parseFloat(s.animationDuration) > 0 ? true : "L'animation ne tourne pas encore. Écris animation: clignote 1s infinite;";
          } }
      ] }
  ] },
  // ───────────── UNITÉ 7 ─────────────
  { titre: "Mise en page pro", desc: "Grilles, positions et téléphones", lecons: [
    { titre: "La grille (CSS Grid)",
      cours: { texte: "<code>display: grid</code> range les éléments en <b>grille</b>.<br><code>grid-template-columns: 1fr 1fr 1fr</code> fait 3 colonnes égales (fr = une part de la place).", code: '.galerie {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 10px;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Combien de colonnes avec grid-template-columns: 1fr 1fr ?", choix: ["2", "1", "4"], r: 0 },
        { t: "qcm", q: "Que veut dire fr ?", choix: ["Une part de la place disponible", "Un pixel", "Français"], r: 0 },
        { t: "trou", q: "Active la grille", lang: "css", code: '.cartes {\n  display: ___;\n}', choix: ["grid", "table", "grille"], rep: ["grid"] },
        { t: "qcm", q: "Et avec grid-template-columns: repeat(4, 1fr) ?", choix: ["4 colonnes égales", "1 colonne de 4 px", "4 lignes"], r: 0 },
        { t: "paires", paires: [["display: grid", "grille"], ["grid-template-columns", "les colonnes"], ["gap", "l'espace entre les cases"], ["1fr", "une part"]] },
        { t: "html", q: "Fais une grille de 2 colonnes égales avec display: grid et grid-template-columns", depart: '<style>\n  .grille {\n    \n  }\n  .case { background: lightblue; padding: 20px; }\n</style>\n<div class="grille">\n  <div class="case">1</div>\n  <div class="case">2</div>\n  <div class="case">3</div>\n  <div class="case">4</div>\n</div>', solution: '<style>\n  .grille {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n  }\n  .case { background: lightblue; padding: 20px; }\n</style>\n<div class="grille">\n  <div class="case">1</div>\n  <div class="case">2</div>\n  <div class="case">3</div>\n  <div class="case">4</div>\n</div>',
          verif: (doc, o) => {
            const g = doc.querySelector(".grille");
            if (!g) return "Garde la div .grille.";
            const s = o.css(g);
            if (s.display !== "grid") return "Ajoute display: grid; dans .grille.";
            return s.gridTemplateColumns.trim().split(/\s+/).length === 2 ? true : "Il faut exactement 2 colonnes : grid-template-columns: 1fr 1fr;";
          } }
      ] },
    { titre: "Le positionnement",
      cours: { texte: "<code>position: relative</code> sur le parent, <code>position: absolute</code> sur l'enfant :<br>l'enfant se place avec <code>top</code>, <code>right</code>, <code>bottom</code>, <code>left</code> par rapport au parent.", code: '.carte {\n  position: relative;\n}\n.badge {\n  position: absolute;\n  top: 5px;\n  right: 5px;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Avec position: absolute, l'élément se place par rapport à…", choix: ["Son parent en position relative", "L'écran seulement", "Rien du tout"], r: 0 },
        { t: "qcm", q: "Que fait position: fixed ?", choix: ["L'élément reste au même endroit même quand on fait défiler", "Il est collé au texte", "Il disparaît"], r: 0 },
        { t: "trou", q: "Colle le badge en haut à droite", lang: "css", code: '.badge {\n  position: absolute;\n  top: 0;\n  ___: 0;\n}', choix: ["right", "left", "bottom"], rep: ["right"] },
        { t: "paires", paires: [["relative", "repère pour les enfants"], ["absolute", "placé précisément"], ["fixed", "ne bouge pas au défilement"], ["z-index", "devant ou derrière"]] },
        { t: "qcm", q: "Avec z-index, quel élément passe devant ?", choix: ["Celui qui a le z-index le plus grand", "Le plus petit", "Le premier écrit"], r: 0 },
        { t: "html", q: "Mets la .carte en position: relative et le .badge en position: absolute", depart: '<style>\n  .carte {\n    background: #eee;\n    height: 120px;\n    \n  }\n  .badge {\n    background: red;\n    color: white;\n    top: 8px;\n    right: 8px;\n    \n  }\n</style>\n<div class="carte">Carte<span class="badge">NEW</span></div>', solution: '<style>\n  .carte {\n    background: #eee;\n    height: 120px;\n    position: relative;\n  }\n  .badge {\n    background: red;\n    color: white;\n    top: 8px;\n    right: 8px;\n    position: absolute;\n  }\n</style>\n<div class="carte">Carte<span class="badge">NEW</span></div>',
          verif: (doc, o) => {
            const c = doc.querySelector(".carte"), b = doc.querySelector(".badge");
            if (!c || !b) return "Garde la .carte et son .badge.";
            if (o.css(c).position !== "relative") return "Ajoute position: relative; dans .carte.";
            return o.css(b).position === "absolute" ? true : "Ajoute position: absolute; dans .badge.";
          } }
      ] },
    { titre: "S'adapter aux téléphones",
      cours: { texte: "<code>@media (max-width: 600px) { … }</code> applique des styles <b>seulement sur les petits écrans</b> (les téléphones).<br>C'est le <b>responsive</b> : la page s'adapte à l'écran.", code: '.menu {\n  display: flex;\n}\n@media (max-width: 600px) {\n  .menu {\n    flex-direction: column;\n  }\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "À quoi sert @media (max-width: 600px) ?", choix: ["Changer le style sur les écrans de 600 px ou moins", "Afficher une vidéo", "Limiter la page à 600 px"], r: 0 },
        { t: "qcm", q: "Que veut dire « responsive » ?", choix: ["La page s'adapte à la taille de l'écran", "La page répond aux questions", "La page est rapide"], r: 0 },
        { t: "trou", q: "Styles pour les écrans de 800 px ou moins", lang: "css", code: '@media (___: 800px) {\n  h1 { font-size: 24px; }\n}', choix: ["max-width", "min-width", "width-max"], rep: ["max-width"] },
        { t: "qcm", q: "Quelle balise du <head> est indispensable pour le responsive sur téléphone ?", choix: ['<meta name="viewport" content="width=device-width, initial-scale=1">', '<meta charset="utf-8">', "<title>"], r: 0, mono: true },
        { t: "qcm", q: "Et @media (min-width: 1000px) ?", choix: ["Seulement sur les écrans de 1000 px ou plus", "Seulement sur les petits écrans", "Jamais"], r: 0 },
        { t: "html", q: "Écris une règle @media (max-width: 600px) qui met le h1 en font-size: 20px", depart: '<style>\n  h1 { font-size: 40px; }\n  \n</style>\n<h1>Titre adaptable</h1>', solution: '<style>\n  h1 { font-size: 40px; }\n  @media (max-width: 600px) {\n    h1 { font-size: 20px; }\n  }\n</style>\n<h1>Titre adaptable</h1>',
          verif: (doc) => {
            for (const feuille of doc.styleSheets) {
              let regles = [];
              try { regles = [...feuille.cssRules]; } catch (e) { regles = []; }
              for (const r of regles) {
                if (r.media && /max-width:\s*600px/.test(r.media.mediaText) && [...r.cssRules].some(x => /h1/.test(x.selectorText || "") && x.style.fontSize === "20px")) return true;
              }
            }
            return "Écris @media (max-width: 600px) { h1 { font-size: 20px; } } dans <style>.";
          } }
      ] },
    { titre: "Les sélecteurs malins",
      cours: { texte: "<code>h1, h2</code> vise les deux. <code>nav a</code> vise les liens <b>dans</b> le nav.<br><code>li:first-child</code> vise le premier élément d'une liste, <code>li:nth-child(2)</code> le 2e.", code: 'h1, h2 { color: purple; }\nnav a { text-decoration: none; }\nli:first-child { font-weight: bold; }', lang: "css" },
      exos: [
        { t: "qcm", q: "Que vise le sélecteur nav a ?", choix: ["Les liens qui sont dans un nav", "Le nav et tous les liens", "Seulement le premier lien"], r: 0 },
        { t: "qcm", q: "Que vise h1, h2 ?", choix: ["Tous les h1 et tous les h2", "Les h2 qui sont dans un h1", "Rien"], r: 0 },
        { t: "trou", q: "Vise le 3e élément de la liste", lang: "css", code: 'li:nth-child(___) {\n  color: red;\n}', choix: ["3", "2", "third"], rep: ["3"] },
        { t: "paires", paires: [["p, h1", "les p ET les h1"], ["div p", "les p dans une div"], ["li:first-child", "le premier li"], ["li:last-child", "le dernier li"]] },
        { t: "qcm", q: "Que vise .carte p ?", choix: ["Les paragraphes dans un élément .carte", "Les éléments qui ont la classe carte et p", "Toutes les cartes"], r: 0 },
        { t: "html", q: "Mets en rouge seulement le premier <li> de la liste avec li:first-child", depart: '<style>\n  \n</style>\n<ul>\n  <li>Or</li>\n  <li>Argent</li>\n  <li>Bronze</li>\n</ul>', solution: '<style>\n  li:first-child { color: red; }\n</style>\n<ul>\n  <li>Or</li>\n  <li>Argent</li>\n  <li>Bronze</li>\n</ul>',
          verif: (doc, o) => {
            const li = doc.querySelectorAll("li");
            if (li.length < 3) return "Garde les 3 éléments de la liste.";
            const rouge = el => { const [r, g, b] = o.rgb(o.css(el).color); return r > 150 && g < 110 && b < 110; };
            if (!rouge(li[0])) return "Le premier élément n'est pas rouge. Écris li:first-child { color: red; }";
            return !rouge(li[1]) && !rouge(li[2]) ? true : "Seul le PREMIER élément doit être rouge.";
          } }
      ] }
  ] },
  // ───────────── UNITÉ 8 ─────────────
  { titre: "Une page bien rangée", desc: "Structure, liens internes et médias", lecons: [
    { titre: "Les balises de structure",
      cours: { texte: "Pour bien organiser une page : <code>&lt;header&gt;</code> (en-tête), <code>&lt;nav&gt;</code> (menu), <code>&lt;main&gt;</code> (contenu principal),<br><code>&lt;section&gt;</code> (une partie), <code>&lt;footer&gt;</code> (pied de page). C'est le HTML <b>sémantique</b> : chaque balise dit à quoi sert sa partie.", code: '<header>\n  <h1>Mon site</h1>\n  <nav>…</nav>\n</header>\n<main>\n  <section>…</section>\n</main>\n<footer>Fait par moi</footer>' },
      exos: [
        { t: "qcm", q: "Dans quelle balise mettre le menu de navigation ?", choix: ["<nav>", "<menu-bar>", "<footer>"], r: 0, mono: true },
        { t: "paires", paires: [["<header>", "en-tête"], ["<nav>", "menu"], ["<main>", "contenu principal"], ["<footer>", "pied de page"]] },
        { t: "qcm", q: "Pourquoi utiliser ces balises plutôt que des <div> partout ?", choix: ["Elles disent à quoi sert chaque partie (lecteurs d'écran, moteurs de recherche)", "Elles sont plus colorées", "Les <div> sont interdites"], r: 0 },
        { t: "trou", q: "Complète le pied de page", code: '<___>Fait par moi</footer>', choix: ["footer", "header", "bottom"], rep: ["footer"] },
        { t: "ordre", q: "Remets la page dans l'ordre", lignes: true, rep: ["<header>Titre</header>", "<main>Contenu</main>", "<footer>Fin</footer>"] },
        { t: "html", q: "Crée une page avec un <header>, un <main> et un <footer> (dans cet ordre)", depart: "", solution: "<header><h1>Mon site</h1></header>\n<main><p>Bienvenue !</p></main>\n<footer>Fait par moi</footer>",
          verif: (doc) => {
            const h = doc.querySelector("header"), m = doc.querySelector("main"), f = doc.querySelector("footer");
            if (!h || !m || !f) return "Il faut un <header>, un <main> et un <footer>.";
            const avant = (a, b) => !!(a.compareDocumentPosition(b) & 4);
            return avant(h, m) && avant(m, f) ? true : "Mets-les dans l'ordre : header, main, puis footer.";
          } }
      ] },
    { titre: "Les liens internes",
      cours: { texte: "Un lien peut emmener <b>plus bas dans la même page</b> : on donne un <code>id</code> à l'endroit voulu, et le lien pointe vers <code>#id</code>.", code: '<a href="#contact">Aller au contact</a>\n…\n<h2 id="contact">Contact</h2>' },
      exos: [
        { t: "qcm", q: "Comment faire un lien vers l'élément qui a id=\"jeux\" ?", choix: ['<a href="#jeux">', '<a href="jeux">', '<a id="#jeux">'], r: 0, mono: true },
        { t: "trou", q: "Complète le lien vers la partie aide", code: '<a href="___">Aide</a>\n<section id="aide">…</section>', choix: ["#aide", "aide", "/aide"], rep: ["#aide"] },
        { t: "qcm", q: "Un même id peut-il être utilisé deux fois dans une page ?", choix: ["Non, un id est unique", "Oui, sans limite", "Seulement sur les titres"], r: 0 },
        { t: "paires", paires: [['href="#haut"', "lien vers l'id haut"], ['id="haut"', "l'endroit visé"], ['href="page.html"', "une autre page"], ['target="_blank"', "nouvel onglet"]] },
        { t: "qcm", q: "À quoi sert un menu avec des liens #… en haut d'une longue page ?", choix: ["À sauter directement à une partie", "À changer de site", "À rien"], r: 0 },
        { t: "html", q: "Crée un lien <a> vers #fin, et un élément qui a id=\"fin\"", depart: "", solution: '<a href="#fin">Aller à la fin</a>\n<p id="fin">La fin !</p>',
          verif: (doc) => {
            if (!doc.querySelector('a[href="#fin"]')) return "Il faut un lien <a href=\"#fin\">.";
            return doc.getElementById("fin") ? true : "Il faut aussi un élément avec id=\"fin\".";
          } }
      ] },
    { titre: "Images, vidéos et sons",
      cours: { texte: "<code>&lt;figure&gt;</code> + <code>&lt;figcaption&gt;</code> = une image avec sa légende.<br><code>&lt;video controls&gt;</code> et <code>&lt;audio controls&gt;</code> ajoutent un lecteur avec les boutons.", code: '<figure>\n  <img src="chat.jpg" alt="Un chat">\n  <figcaption>Mon chat qui dort</figcaption>\n</figure>\n<video src="film.mp4" controls></video>' },
      exos: [
        { t: "qcm", q: "Quelle balise ajoute la légende d'une image ?", choix: ["<figcaption>", "<legend>", "<caption-img>"], r: 0, mono: true },
        { t: "qcm", q: "Que fait l'attribut controls sur <video> ?", choix: ["Affiche les boutons lecture, pause, volume", "Lance la vidéo en boucle", "Cache la vidéo"], r: 0 },
        { t: "trou", q: "Ajoute un lecteur de musique", code: '<___ src="musique.mp3" controls></audio>', choix: ["audio", "sound", "music"], rep: ["audio"] },
        { t: "paires", paires: [["<figure>", "image + légende"], ["<figcaption>", "la légende"], ["<video>", "une vidéo"], ["<audio>", "un son"]] },
        { t: "qcm", q: "Quel attribut fait tourner une vidéo en boucle ?", choix: ["loop", "repeat", "infinite"], r: 0, mono: true },
        { t: "html", q: "Crée une <figure> avec une <img> et une <figcaption>", depart: "", solution: '<figure>\n  <img src="robot.png" alt="Mon robot">\n  <figcaption>Bip, mon robot</figcaption>\n</figure>',
          verif: (doc) => {
            const f = doc.querySelector("figure");
            if (!f) return "Il faut une <figure>.";
            if (!f.querySelector("img")) return "Mets une <img> dans la figure.";
            const c = f.querySelector("figcaption");
            return c && c.textContent.trim() ? true : "Ajoute une légende <figcaption> avec du texte dans la figure.";
          } }
      ] },
    { titre: "Projet : ta carte de visite",
      cours: { texte: "On assemble tout : une boîte arrondie avec une ombre, une image ronde, un titre et un texte, le tout centré avec flexbox.<br>C'est comme ça que commence une vraie page perso !", code: '<style>\n  .carte {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    padding: 20px;\n    border-radius: 16px;\n    box-shadow: 0 4px 12px gray;\n  }\n  .carte img { border-radius: 50%; }\n</style>\n<div class="carte">\n  <img src="avatar.png" alt="Mon avatar" width="80">\n  <h2>Bip</h2>\n  <p>Robot codeur</p>\n</div>' },
      exos: [
        { t: "qcm", q: "Comment rendre une image toute ronde ?", choix: ["border-radius: 50%", "shape: circle", "round: true"], r: 0, mono: true },
        { t: "qcm", q: "Quelles propriétés centrent les éléments d'une colonne flex ?", choix: ["flex-direction: column + align-items: center", "text-align: middle", "float: center"], r: 0 },
        { t: "trou", q: "Ajoute une ombre à la carte", lang: "css", code: '.carte {\n  ___: 0 4px 12px gray;\n}', choix: ["box-shadow", "shadow", "text-shadow"], rep: ["box-shadow"] },
        { t: "ordre", q: "Remets la carte dans l'ordre : image, nom, description", lignes: true, rep: ['<div class="carte">', '  <img src="moi.png" alt="Moi">', "  <h2>Mon pseudo</h2>", "  <p>Ma description</p>", "</div>"] },
        { t: "qcm", q: "Quel attribut est indispensable sur une image, pour ceux qui ne la voient pas ?", choix: ["alt", "title", "width"], r: 0, mono: true },
        { t: "html", q: "Mets un <h2> et un <p> dans la .carte, puis donne-lui des coins arrondis (border-radius) et une ombre (box-shadow)", depart: '<style>\n  .carte {\n    padding: 20px;\n    \n  }\n</style>\n<div class="carte">\n  \n</div>', solution: '<style>\n  .carte {\n    padding: 20px;\n    border-radius: 16px;\n    box-shadow: 0 4px 12px gray;\n  }\n</style>\n<div class="carte">\n  <h2>Bip</h2>\n  <p>Robot codeur</p>\n</div>',
          verif: (doc, o) => {
            const c = doc.querySelector(".carte");
            if (!c) return "Garde la div .carte.";
            if (!c.querySelector("h2") || !c.querySelector("p")) return "Mets un <h2> et un <p> dans la carte.";
            const s = o.css(c);
            if (!(parseFloat(s.borderTopLeftRadius) > 0)) return "Ajoute des coins arrondis : border-radius: 16px;";
            return s.boxShadow !== "none" ? true : "Ajoute une ombre : box-shadow: 0 4px 12px gray;";
          } }
      ] }
  ] }
  ]
});
