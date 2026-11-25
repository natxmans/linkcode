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
  ] },
  // ───────────── UNITÉ 9 ─────────────
  { titre: "Texte avancé", desc: "Citations, code et petites balises", lecons: [
    { titre: "Les citations",
      cours: { texte: "<code>&lt;blockquote&gt;</code> = une grande citation (un paragraphe entier), <code>&lt;q&gt;</code> = une petite citation dans une phrase (le navigateur ajoute les guillemets),<br><code>&lt;cite&gt;</code> = le titre d'une œuvre.", code: '<blockquote>Le code, c\'est de la magie qu\'on comprend.</blockquote>\n<p>Bip a dit <q>bip bip</q> dans <cite>Les aventures de Bip</cite>.</p>' },
      exos: [
        { t: "qcm", q: "Quelle balise pour une longue citation ?", choix: ["<blockquote>", "<q>", "<quote>"], r: 0, mono: true },
        { t: "qcm", q: "Que fait <q> ?", choix: ["Une petite citation, avec des guillemets ajoutés tout seuls", "Une question", "Un titre"], r: 0 },
        { t: "trou", q: "Complète la grande citation", code: '<___>Apprendre, c\'est se tromper souvent.</blockquote>', choix: ["blockquote", "q", "cite"], rep: ["blockquote"] },
        { t: "paires", paires: [["<blockquote>", "grande citation"], ["<q>", "petite citation"], ["<cite>", "titre d'une œuvre"], ["<p>", "paragraphe"]] },
        { t: "html", q: "Écris une citation <blockquote> qui contient du texte", depart: "", solution: "<blockquote>Le code, c'est de la magie qu'on comprend.</blockquote>",
          verif: (doc) => {
            const b = doc.querySelector("blockquote");
            if (!b) return "Il faut une balise <blockquote>.";
            return b.textContent.trim() ? true : "Écris une phrase dans la citation.";
          } }
      ] },
    { titre: "Montrer du code",
      cours: { texte: "<code>&lt;code&gt;</code> = un morceau de code dans une phrase, <code>&lt;pre&gt;</code> = un bloc qui garde les espaces et les retours à la ligne,<br><code>&lt;kbd&gt;</code> = une touche du clavier.", code: '<p>Tape <kbd>Ctrl</kbd> + <kbd>S</kbd> pour enregistrer.</p>\n<p>En Python : <code>print("Salut")</code></p>\n<pre>for i in range(3):\n    print(i)</pre>' },
      exos: [
        { t: "qcm", q: "Quelle balise garde les espaces et les retours à la ligne ?", choix: ["<pre>", "<p>", "<code>"], r: 0, mono: true },
        { t: "qcm", q: "Pour écrire la touche Entrée dans un tutoriel, on utilise…", choix: ["<kbd>Entrée</kbd>", "<key>Entrée</key>", "<b>Entrée</b>"], r: 0, mono: true },
        { t: "paires", paires: [["<code>", "un bout de code"], ["<pre>", "texte qui garde sa mise en forme"], ["<kbd>", "touche du clavier"], ["<b>", "gras"]] },
        { t: "trou", q: "Montre le nom de la fonction comme du code", code: '<p>La fonction <___>print()</code> affiche du texte.</p>', choix: ["code", "pre", "kbd"], rep: ["code"] },
        { t: "html", q: "Écris un paragraphe qui contient une touche <kbd> et un bout de <code>", depart: "", solution: "<p>Appuie sur <kbd>F12</kbd> puis tape <code>console.log(1)</code>.</p>",
          verif: (doc) => {
            if (!doc.querySelector("kbd")) return "Il manque une balise <kbd>.";
            return doc.querySelector("code") ? true : "Il manque une balise <code>.";
          } }
      ] },
    { titre: "Les petites balises",
      cours: { texte: "<code>&lt;mark&gt;</code> surligne, <code>&lt;small&gt;</code> écrit en petit,<br><code>&lt;sub&gt;</code> met en indice (H<sub>2</sub>O), <code>&lt;sup&gt;</code> en exposant (2<sup>3</sup>), <code>&lt;abbr title=\"…\"&gt;</code> explique une abréviation.", code: '<p>L\'eau : H<sub>2</sub>O. Un cube : 2<sup>3</sup> = 8.</p>\n<p><mark>Important</mark> : lis la <abbr title="Foire aux questions">FAQ</abbr>.</p>' },
      exos: [
        { t: "paires", paires: [["<mark>", "surligner"], ["<sub>", "indice (en bas)"], ["<sup>", "exposant (en haut)"], ["<small>", "petit texte"]] },
        { t: "qcm", q: "Comment écrire 10² ?", choix: ["10<sup>2</sup>", "10<sub>2</sub>", "10<small>2</small>"], r: 0, mono: true },
        { t: "qcm", q: "Que montre <abbr title=\"…\"> quand on passe la souris dessus ?", choix: ["Le texte complet de l'abréviation", "Une image", "Rien"], r: 0 },
        { t: "trou", q: "Écris la formule du dioxyde de carbone", code: '<p>CO<___>2</sub></p>', choix: ["sub", "sup", "small"], rep: ["sub"] },
        { t: "html", q: "Surligne le mot « bravo » avec <mark>", depart: "<p>Encore bravo pour ta page !</p>", solution: "<p>Encore <mark>bravo</mark> pour ta page !</p>",
          verif: (doc) => {
            const m = doc.querySelector("mark");
            if (!m) return "Il faut une balise <mark>.";
            return /bravo/i.test(m.textContent) ? true : "Le mot surligné doit être « bravo ».";
          } }
      ] },
    { titre: "Listes imbriquées et définitions",
      cours: { texte: "Une liste peut contenir une autre liste (dans un <code>&lt;li&gt;</code>).<br><code>&lt;dl&gt;</code> = liste de définitions : <code>&lt;dt&gt;</code> le mot, <code>&lt;dd&gt;</code> sa définition.", code: '<ul>\n  <li>Langages\n    <ul>\n      <li>Python</li>\n      <li>JavaScript</li>\n    </ul>\n  </li>\n</ul>\n<dl>\n  <dt>HTML</dt>\n  <dd>Le squelette de la page</dd>\n</dl>' },
      exos: [
        { t: "qcm", q: "Où met-on une sous-liste ?", choix: ["Dans un <li> de la liste principale", "Après le </ul>", "Dans le <head>"], r: 0 },
        { t: "paires", paires: [["<dl>", "liste de définitions"], ["<dt>", "le mot"], ["<dd>", "la définition"], ["<li>", "élément de liste"]] },
        { t: "trou", q: "Complète la définition", code: '<dl>\n  <dt>CSS</dt>\n  <___>Le style de la page</dd>\n</dl>', choix: ["dd", "dt", "li"], rep: ["dd"] },
        { t: "ordre", q: "Une liste avec une sous-liste", lignes: true, rep: ["<ul>", "  <li>Fruits", "    <ul><li>Pomme</li></ul>", "  </li>", "</ul>"] },
        { t: "html", q: "Crée une liste <ul> dont un <li> contient une autre liste <ul>", depart: "", solution: "<ul>\n  <li>Jeux\n    <ul>\n      <li>Course</li>\n      <li>Puzzle</li>\n    </ul>\n  </li>\n</ul>",
          verif: (doc) => doc.querySelector("ul li ul li") ? true : "Mets une liste <ul> (avec des <li>) à l'intérieur d'un <li>." }
      ] }
  ] },
  // ───────────── UNITÉ 10 ─────────────
  { titre: "Formulaires pro", desc: "Choix, curseurs et groupes", lecons: [
    { titre: "Les boutons radio",
      cours: { texte: "Des <code>&lt;input type=\"radio\"&gt;</code> qui ont le <b>même name</b> forment un groupe : on ne peut en choisir qu'un seul.", code: '<label><input type="radio" name="niveau" value="facile"> Facile</label>\n<label><input type="radio" name="niveau" value="dur"> Difficile</label>' },
      exos: [
        { t: "qcm", q: "Qu'est-ce qui relie des boutons radio en un groupe ?", choix: ["Le même attribut name", "Le même id", "Le même texte"], r: 0 },
        { t: "qcm", q: "Combien de boutons radio d'un groupe peut-on cocher ?", choix: ["Un seul", "Tous", "Deux"], r: 0 },
        { t: "trou", q: "Complète le groupe", code: '<input type="radio" ___="couleur" value="rouge">\n<input type="radio" name="couleur" value="bleu">', choix: ["name", "id", "class"], rep: ["name"] },
        { t: "qcm", q: "Quelle est la différence avec une checkbox ?", choix: ["Checkbox : plusieurs choix possibles ; radio : un seul", "Aucune", "La radio est carrée"], r: 0 },
        { t: "html", q: "Crée au moins 2 boutons radio du même groupe (même name)", depart: "", solution: '<label><input type="radio" name="jeu" value="a"> A</label>\n<label><input type="radio" name="jeu" value="b"> B</label>',
          verif: (doc) => {
            const r = [...doc.querySelectorAll('input[type="radio"]')];
            if (r.length < 2) return "Il faut au moins 2 <input type=\"radio\">.";
            const nom = r[0].getAttribute("name");
            return nom && r.every(x => x.getAttribute("name") === nom) ? true : "Donne le même name à tous les boutons radio.";
          } }
      ] },
    { titre: "Regrouper les champs",
      cours: { texte: "<code>&lt;fieldset&gt;</code> regroupe des champs dans un cadre, <code>&lt;legend&gt;</code> lui donne un titre.", code: '<fieldset>\n  <legend>Ton personnage</legend>\n  <label>Nom <input></label>\n  <label>Âge <input type="number"></label>\n</fieldset>' },
      exos: [
        { t: "qcm", q: "Que fait <fieldset> ?", choix: ["Regroupe des champs dans un cadre", "Crée un champ", "Envoie le formulaire"], r: 0 },
        { t: "trou", q: "Donne un titre au groupe", code: '<fieldset>\n  <___>Adresse</legend>\n</fieldset>', choix: ["legend", "title", "label"], rep: ["legend"] },
        { t: "paires", paires: [["<fieldset>", "le cadre"], ["<legend>", "le titre du cadre"], ["<label>", "l'étiquette d'un champ"], ["<form>", "le formulaire"]] },
        { t: "qcm", q: "Où se place <legend> ?", choix: ["Au début du fieldset", "Après le formulaire", "Dans le head"], r: 0 },
        { t: "html", q: "Crée un <fieldset> avec une <legend> et au moins un <input>", depart: "", solution: "<fieldset>\n  <legend>Mon profil</legend>\n  <label>Pseudo <input></label>\n</fieldset>",
          verif: (doc) => {
            const f = doc.querySelector("fieldset");
            if (!f) return "Il faut un <fieldset>.";
            if (!f.querySelector("legend")) return "Ajoute une <legend> dans le fieldset.";
            return f.querySelector("input") ? true : "Ajoute au moins un <input> dans le fieldset.";
          } }
      ] },
    { titre: "Curseurs, dates et limites",
      cours: { texte: "<code>type=\"range\"</code> = un curseur, <code>type=\"date\"</code> = un calendrier.<br><code>min</code>, <code>max</code> et <code>step</code> fixent les limites et le pas.", code: '<label>Volume <input type="range" min="0" max="100" value="50"></label>\n<label>Âge <input type="number" min="8" max="18"></label>\n<label>Date <input type="date"></label>' },
      exos: [
        { t: "qcm", q: "Quel type crée un curseur ?", choix: ["range", "slider", "curseur"], r: 0, mono: true },
        { t: "paires", paires: [['type="range"', "curseur"], ['type="date"', "calendrier"], ["min", "valeur la plus petite"], ["max", "valeur la plus grande"]] },
        { t: "trou", q: "Limite la note à 20 au maximum", code: '<input type="number" min="0" ___="20">', choix: ["max", "limit", "end"], rep: ["max"] },
        { t: "qcm", q: "Que fait step=\"5\" sur un curseur ?", choix: ["Il avance de 5 en 5", "Il a 5 positions en tout", "Il démarre à 5"], r: 0 },
        { t: "html", q: "Crée un curseur (range) qui va de 0 à 10", depart: "", solution: '<input type="range" min="0" max="10">',
          verif: (doc) => {
            const r = doc.querySelector('input[type="range"]');
            if (!r) return "Il faut un <input type=\"range\">.";
            return r.getAttribute("min") === "0" && r.getAttribute("max") === "10" ? true : "Mets min=\"0\" et max=\"10\".";
          } }
      ] },
    { titre: "Boutons et états",
      cours: { texte: "Un <code>&lt;button&gt;</code> dans un formulaire envoie le formulaire. <code>type=\"button\"</code> l'en empêche, <code>type=\"reset\"</code> vide les champs.<br><code>disabled</code> grise un bouton ou un champ.", code: '<button type="submit">Envoyer</button>\n<button type="reset">Effacer</button>\n<button type="button" disabled>Bientôt</button>' },
      exos: [
        { t: "paires", paires: [['type="submit"', "envoie le formulaire"], ['type="reset"', "vide les champs"], ['type="button"', "bouton simple"], ["disabled", "désactivé"]] },
        { t: "qcm", q: "Que fait l'attribut disabled ?", choix: ["Désactive (grise) l'élément", "Le cache", "Le supprime"], r: 0 },
        { t: "trou", q: "Désactive le bouton", code: '<button ___>Indisponible</button>', choix: ["disabled", "hidden", "off"], rep: ["disabled"] },
        { t: "qcm", q: "Dans un formulaire, un <button> sans type…", choix: ["Envoie le formulaire", "Ne fait rien", "Vide le formulaire"], r: 0 },
        { t: "html", q: "Crée un bouton désactivé (disabled) qui dit Bientôt", depart: "", solution: "<button disabled>Bientôt</button>",
          verif: (doc) => {
            const b = doc.querySelector("button");
            if (!b) return "Il faut un <button>.";
            if (!b.disabled) return "Ajoute l'attribut disabled.";
            return /bient/i.test(b.textContent) ? true : "Le bouton doit dire « Bientôt ».";
          } }
      ] }
  ] },
  // ───────────── UNITÉ 11 ─────────────
  { titre: "Couleurs et fonds", desc: "Dégradés, images et transparence", lecons: [
    { titre: "Les dégradés",
      cours: { texte: "<code>background: linear-gradient(couleur1, couleur2)</code> fait un dégradé.<br>On peut choisir la direction : <code>linear-gradient(to right, …)</code> ou un angle <code>45deg</code>.", code: '.banniere {\n  background: linear-gradient(to right, purple, orange);\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Quelle fonction fait un dégradé en ligne droite ?", choix: ["linear-gradient", "gradient-line", "degrade"], r: 0, mono: true },
        { t: "qcm", q: "Que fait to right dans le dégradé ?", choix: ["Le dégradé va de gauche à droite", "Il aligne le texte à droite", "Rien"], r: 0 },
        { t: "trou", q: "Fais un dégradé du bleu au vert", lang: "css", code: 'body {\n  background: ___(blue, green);\n}', choix: ["linear-gradient", "gradient", "mix"], rep: ["linear-gradient"] },
        { t: "qcm", q: "Peut-on mettre plus de 2 couleurs ?", choix: ["Oui, autant qu'on veut", "Non, 2 maximum", "Seulement 3"], r: 0 },
        { t: "html", q: "Donne à .ciel un dégradé linear-gradient (les couleurs que tu veux)", depart: '<style>\n  .ciel {\n    height: 120px;\n    \n  }\n</style>\n<div class="ciel"></div>', solution: '<style>\n  .ciel {\n    height: 120px;\n    background: linear-gradient(skyblue, white);\n  }\n</style>\n<div class="ciel"></div>',
          verif: (doc, o) => {
            const c = doc.querySelector(".ciel");
            if (!c) return "Garde la div .ciel.";
            return /linear-gradient/.test(o.css(c).backgroundImage) ? true : "Ajoute background: linear-gradient(couleur1, couleur2);";
          } }
      ] },
    { titre: "Les dégradés ronds",
      cours: { texte: "<code>radial-gradient(couleur1, couleur2)</code> fait un dégradé <b>rond</b>, du centre vers l'extérieur. Parfait pour un soleil ou un bouton qui brille !", code: '.soleil {\n  width: 100px;\n  height: 100px;\n  border-radius: 50%;\n  background: radial-gradient(yellow, orange);\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "D'où part un radial-gradient ?", choix: ["Du centre vers l'extérieur", "De haut en bas", "De gauche à droite"], r: 0 },
        { t: "trou", q: "Fais un dégradé rond", lang: "css", code: '.bulle {\n  background: ___(white, skyblue);\n}', choix: ["radial-gradient", "linear-gradient", "circle"], rep: ["radial-gradient"] },
        { t: "paires", paires: [["linear-gradient", "dégradé en ligne"], ["radial-gradient", "dégradé rond"], ["border-radius: 50%", "forme ronde"], ["to right", "vers la droite"]] },
        { t: "qcm", q: "Pour un cercle parfait, il faut…", choix: ["width = height et border-radius: 50%", "border-radius: 100px seulement", "display: circle"], r: 0 },
        { t: "html", q: "Donne à .soleil un fond radial-gradient", depart: '<style>\n  .soleil {\n    width: 100px;\n    height: 100px;\n    border-radius: 50%;\n    \n  }\n</style>\n<div class="soleil"></div>', solution: '<style>\n  .soleil {\n    width: 100px;\n    height: 100px;\n    border-radius: 50%;\n    background: radial-gradient(yellow, orange);\n  }\n</style>\n<div class="soleil"></div>',
          verif: (doc, o) => {
            const s = doc.querySelector(".soleil");
            if (!s) return "Garde la div .soleil.";
            return /radial-gradient/.test(o.css(s).backgroundImage) ? true : "Ajoute background: radial-gradient(yellow, orange);";
          } }
      ] },
    { titre: "Les images de fond",
      cours: { texte: "<code>background-image: url(\"fond.jpg\")</code> met une image en fond.<br><code>background-size: cover</code> la fait remplir toute la boîte, <code>background-position: center</code> la centre.", code: '.entete {\n  background-image: url("montagne.jpg");\n  background-size: cover;\n  background-position: center;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Que fait background-size: cover ?", choix: ["L'image remplit toute la boîte", "L'image est cachée", "L'image est répétée en petit"], r: 0 },
        { t: "trou", q: "Mets l'image en fond", lang: "css", code: '.carte {\n  background-image: ___("chat.png");\n}', choix: ["url", "src", "image"], rep: ["url"] },
        { t: "paires", paires: [["background-image", "image de fond"], ["background-size", "taille de l'image"], ["background-position", "position de l'image"], ["background-repeat", "répéter ou non"]] },
        { t: "qcm", q: "Que fait background-repeat: no-repeat ?", choix: ["L'image n'apparaît qu'une fois", "L'image se répète", "L'image disparaît"], r: 0 },
        { t: "html", q: "Mets l'image fond.png en fond de .bloc (background-image)", depart: '<style>\n  .bloc {\n    height: 100px;\n    \n  }\n</style>\n<div class="bloc"></div>', solution: '<style>\n  .bloc {\n    height: 100px;\n    background-image: url("fond.png");\n  }\n</style>\n<div class="bloc"></div>',
          verif: (doc, o) => {
            const b = doc.querySelector(".bloc");
            if (!b) return "Garde la div .bloc.";
            return /url\(.*fond\.png/.test(o.css(b).backgroundImage) ? true : "Écris background-image: url(\"fond.png\");";
          } }
      ] },
    { titre: "La transparence",
      cours: { texte: "<code>rgba(0, 0, 0, 0.5)</code> : une couleur avec un 4e nombre = la <b>transparence</b> (de 0 invisible à 1 opaque).<br>Contrairement à <code>opacity</code>, seul le fond devient transparent, pas le texte.", code: '.voile {\n  background-color: rgba(0, 0, 0, 0.5);\n  color: white;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Dans rgba(255, 0, 0, 0.3), que veut dire 0.3 ?", choix: ["La transparence (30 % visible)", "La taille", "Le rouge"], r: 0 },
        { t: "qcm", q: "Quelle est la différence entre rgba et opacity ?", choix: ["rgba : seulement cette couleur est transparente ; opacity : tout l'élément", "Aucune", "opacity ne marche pas"], r: 0 },
        { t: "trou", q: "Fond noir à moitié transparent", lang: "css", code: '.fenetre {\n  background-color: rgba(0, 0, 0, ___);\n}', choix: ["0.5", "50", "half"], rep: ["0.5"] },
        { t: "qcm", q: "Que donne rgba(0, 0, 0, 0) ?", choix: ["Complètement transparent", "Noir", "Blanc"], r: 0 },
        { t: "html", q: "Donne à .voile un fond rgba transparent (4e nombre entre 0 et 1, sans être 0 ni 1)", depart: '<style>\n  .voile {\n    padding: 20px;\n    \n  }\n</style>\n<div class="voile">Texte bien visible</div>', solution: '<style>\n  .voile {\n    padding: 20px;\n    background-color: rgba(0, 0, 0, 0.4);\n  }\n</style>\n<div class="voile">Texte bien visible</div>',
          verif: (doc, o) => {
            const v = doc.querySelector(".voile");
            if (!v) return "Garde la div .voile.";
            const n = o.rgb(o.css(v).backgroundColor);
            return n.length === 4 && n[3] > 0 && n[3] < 1 ? true : "Utilise background-color: rgba(0, 0, 0, 0.4);";
          } }
      ] },
    { titre: "Les couleurs HSL",
      cours: { texte: "<code>hsl(teinte, saturation, luminosité)</code> : la teinte va de 0 à 360 (0 rouge, 120 vert, 240 bleu), la saturation et la luminosité en %.<br>Pratique pour faire des variantes d'une même couleur !", code: '.clair { color: hsl(260, 80%, 70%); }\n.fonce { color: hsl(260, 80%, 30%); }', lang: "css" },
      exos: [
        { t: "qcm", q: "Dans hsl, que veut dire le premier nombre ?", choix: ["La teinte (0 à 360)", "La taille", "La transparence"], r: 0 },
        { t: "paires", paires: [["hsl(0, 100%, 50%)", "rouge"], ["hsl(120, 100%, 50%)", "vert"], ["hsl(240, 100%, 50%)", "bleu"], ["hsl(0, 0%, 100%)", "blanc"]] },
        { t: "qcm", q: "Pour une version plus FONCÉE de la même couleur, on change…", choix: ["La luminosité (le 3e nombre)", "La teinte", "Rien"], r: 0 },
        { t: "trou", q: "Couleur verte", lang: "css", code: 'h1 {\n  color: hsl(___, 70%, 40%);\n}', choix: ["120", "0", "240"], rep: ["120"] },
        { t: "html", q: "Mets le titre h1 en couleur hsl(240, 100%, 50%) (bleu)", depart: "<style>\n  \n</style>\n<h1>Titre bleu</h1>", solution: "<style>\n  h1 { color: hsl(240, 100%, 50%); }\n</style>\n<h1>Titre bleu</h1>",
          verif: (doc, o) => {
            const h = doc.querySelector("h1");
            if (!h) return "Garde la balise <h1>.";
            const [r, g, b] = o.rgb(o.css(h).color);
            return b > 200 && r < 60 && g < 60 ? true : "Écris h1 { color: hsl(240, 100%, 50%); }";
          } }
      ] }
  ] },
  // ───────────── UNITÉ 12 ─────────────
  { titre: "Texte en CSS", desc: "Espaces, majuscules, soulignés, polices", lecons: [
    { titre: "Espacer le texte",
      cours: { texte: "<code>line-height</code> = l'espace entre les lignes (1.5 = une fois et demie la taille du texte),<br><code>letter-spacing</code> = l'espace entre les lettres.", code: 'p {\n  line-height: 1.6;\n}\nh1 {\n  letter-spacing: 3px;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Quelle propriété espace les lignes ?", choix: ["line-height", "line-spacing", "letter-spacing"], r: 0, mono: true },
        { t: "qcm", q: "Que fait letter-spacing: 5px ?", choix: ["Ajoute 5 px entre les lettres", "Agrandit les lettres", "Espace les lignes"], r: 0 },
        { t: "trou", q: "Espace les lettres du titre", lang: "css", code: 'h1 {\n  ___: 4px;\n}', choix: ["letter-spacing", "line-height", "word-gap"], rep: ["letter-spacing"] },
        { t: "qcm", q: "Pourquoi augmenter line-height dans un long texte ?", choix: ["Il est plus facile à lire", "Il prend moins de place", "Pour le cacher"], r: 0 },
        { t: "html", q: "Espace les lettres du h1 de 5px avec letter-spacing", depart: "<style>\n  \n</style>\n<h1>ESPACE</h1>", solution: "<style>\n  h1 { letter-spacing: 5px; }\n</style>\n<h1>ESPACE</h1>",
          verif: (doc, o) => {
            const h = doc.querySelector("h1");
            if (!h) return "Garde la balise <h1>.";
            return o.css(h).letterSpacing === "5px" ? true : "Écris h1 { letter-spacing: 5px; }";
          } }
      ] },
    { titre: "Majuscules et minuscules",
      cours: { texte: "<code>text-transform: uppercase</code> met en MAJUSCULES, <code>lowercase</code> en minuscules, <code>capitalize</code> une majuscule à chaque mot. Le texte du HTML ne change pas, seulement l'affichage !", code: '.bouton {\n  text-transform: uppercase;\n}', lang: "css" },
      exos: [
        { t: "paires", paires: [["uppercase", "TOUT EN MAJUSCULES"], ["lowercase", "tout en minuscules"], ["capitalize", "Une Majuscule Par Mot"], ["none", "comme c'est écrit"]] },
        { t: "qcm", q: "Avec text-transform: uppercase, le texte du HTML change-t-il ?", choix: ["Non, seulement son affichage", "Oui", "Il est effacé"], r: 0 },
        { t: "trou", q: "Majuscules sur les boutons", lang: "css", code: 'button {\n  text-transform: ___;\n}', choix: ["uppercase", "capital", "big"], rep: ["uppercase"] },
        { t: "qcm", q: "« bonjour le monde » avec capitalize donne…", choix: ["Bonjour Le Monde", "BONJOUR LE MONDE", "Bonjour le monde"], r: 0 },
        { t: "html", q: "Mets les paragraphes en majuscules avec text-transform", depart: "<style>\n  \n</style>\n<p>je crie !</p>", solution: "<style>\n  p { text-transform: uppercase; }\n</style>\n<p>je crie !</p>",
          verif: (doc, o) => {
            const p = doc.querySelector("p");
            if (!p) return "Garde le paragraphe.";
            return o.css(p).textTransform === "uppercase" ? true : "Écris p { text-transform: uppercase; }";
          } }
      ] },
    { titre: "Souligner et barrer",
      cours: { texte: "<code>text-decoration: underline</code> souligne, <code>line-through</code> barre, <code>none</code> enlève (pratique pour les liens).", code: 'a {\n  text-decoration: none;\n}\n.prix-barre {\n  text-decoration: line-through;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Comment enlever le soulignement des liens ?", choix: ["a { text-decoration: none; }", "a { underline: off; }", "a { line: 0; }"], r: 0, mono: true },
        { t: "paires", paires: [["underline", "souligné"], ["line-through", "barré"], ["overline", "trait au-dessus"], ["none", "sans trait"]] },
        { t: "trou", q: "Barre l'ancien prix", lang: "css", code: '.ancien {\n  text-decoration: ___;\n}', choix: ["line-through", "underline", "cross"], rep: ["line-through"] },
        { t: "qcm", q: "Où voit-on souvent un texte barré ?", choix: ["Un ancien prix en promo", "Un titre", "Un bouton"], r: 0 },
        { t: "html", q: "Enlève le soulignement du lien avec text-decoration", depart: '<style>\n  \n</style>\n<a href="#">Lien propre</a>', solution: '<style>\n  a { text-decoration: none; }\n</style>\n<a href="#">Lien propre</a>',
          verif: (doc, o) => {
            const a = doc.querySelector("a");
            if (!a) return "Garde le lien.";
            return o.css(a).textDecorationLine === "none" ? true : "Écris a { text-decoration: none; }";
          } }
      ] },
    { titre: "Les polices",
      cours: { texte: "<code>font-family: Arial, sans-serif;</code> : on donne une liste, le navigateur prend la première qu'il connaît.<br><code>serif</code> (avec empattements), <code>sans-serif</code> (sans), <code>monospace</code> (lettres de même largeur, pour le code).", code: 'body {\n  font-family: "Trebuchet MS", sans-serif;\n}\ncode {\n  font-family: monospace;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Pourquoi donner plusieurs polices ?", choix: ["Si la première n'existe pas, le navigateur prend la suivante", "Pour mélanger les polices", "C'est obligatoire"], r: 0 },
        { t: "paires", paires: [["serif", "avec petits pieds"], ["sans-serif", "sans petits pieds"], ["monospace", "lettres de même largeur"], ["cursive", "écriture attachée"]] },
        { t: "trou", q: "Une police pour le code", lang: "css", code: 'pre {\n  font-family: ___;\n}', choix: ["monospace", "serif", "code"], rep: ["monospace"] },
        { t: "qcm", q: "Les noms de police avec des espaces s'écrivent…", choix: ['Entre guillemets : "Times New Roman"', "Sans rien", "Avec des tirets"], r: 0 },
        { t: "html", q: "Mets le paragraphe en police monospace", depart: "<style>\n  \n</style>\n<p>print(\"code\")</p>", solution: "<style>\n  p { font-family: monospace; }\n</style>\n<p>print(\"code\")</p>",
          verif: (doc, o) => {
            const p = doc.querySelector("p");
            if (!p) return "Garde le paragraphe.";
            return /monospace/.test(o.css(p).fontFamily) ? true : "Écris p { font-family: monospace; }";
          } }
      ] },
    { titre: "Graisse et style",
      cours: { texte: "<code>font-weight</code> : de 100 (très fin) à 900 (très gras) ; 400 = normal, 700 = gras.<br><code>font-style: italic</code> = italique.", code: '.leger { font-weight: 300; }\n.titre { font-weight: 800; }\n.note { font-style: italic; }', lang: "css" },
      exos: [
        { t: "qcm", q: "font-weight: 700, c'est…", choix: ["Gras", "Normal", "Très fin"], r: 0 },
        { t: "qcm", q: "Que vaut normal en chiffre ?", choix: ["400", "100", "700"], r: 0 },
        { t: "trou", q: "Mets la note en italique", lang: "css", code: '.note {\n  font-style: ___;\n}', choix: ["italic", "oblique-text", "penche"], rep: ["italic"] },
        { t: "paires", paires: [["100", "très fin"], ["400", "normal"], ["700", "gras"], ["900", "très gras"]] },
        { t: "html", q: "Mets le paragraphe en italique (font-style)", depart: "<style>\n  \n</style>\n<p>Texte penché</p>", solution: "<style>\n  p { font-style: italic; }\n</style>\n<p>Texte penché</p>",
          verif: (doc, o) => {
            const p = doc.querySelector("p");
            if (!p) return "Garde le paragraphe.";
            return o.css(p).fontStyle === "italic" ? true : "Écris p { font-style: italic; }";
          } }
      ] }
  ] },
  // ───────────── UNITÉ 13 ─────────────
  { titre: "Le modèle de boîte", desc: "Tailles, centrage, débordement", lecons: [
    { titre: "Largeur et hauteur",
      cours: { texte: "<code>width</code> et <code>height</code> fixent la taille. <code>max-width</code> empêche de dépasser une largeur (parfait sur les grands écrans).", code: '.carte {\n  width: 300px;\n  height: 150px;\n}\n.texte {\n  max-width: 600px;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Que fait max-width: 500px ?", choix: ["L'élément ne dépasse jamais 500 px de large", "Il fait toujours 500 px", "Il fait au moins 500 px"], r: 0 },
        { t: "trou", q: "Fixe la hauteur", lang: "css", code: '.banniere {\n  ___: 200px;\n}', choix: ["height", "width", "size"], rep: ["height"] },
        { t: "paires", paires: [["width", "largeur"], ["height", "hauteur"], ["max-width", "largeur maximum"], ["min-height", "hauteur minimum"]] },
        { t: "qcm", q: "width: 50% veut dire…", choix: ["La moitié de la largeur du parent", "50 pixels", "La moitié de l'écran toujours"], r: 0 },
        { t: "html", q: "Donne à .boite une largeur de 200px", depart: '<style>\n  .boite {\n    background: orange;\n    \n  }\n</style>\n<div class="boite">Boîte</div>', solution: '<style>\n  .boite {\n    background: orange;\n    width: 200px;\n  }\n</style>\n<div class="boite">Boîte</div>',
          verif: (doc, o) => {
            const b = doc.querySelector(".boite");
            if (!b) return "Garde la div .boite.";
            return o.css(b).width === "200px" ? true : "Écris width: 200px;";
          } }
      ] },
    { titre: "box-sizing",
      cours: { texte: "Par défaut, <code>width</code> ne compte pas le <code>padding</code> ni la bordure : la boîte devient plus large que prévu !<br><code>box-sizing: border-box</code> les inclut. Presque tous les sites le mettent partout.", code: '* {\n  box-sizing: border-box;\n}\n.carte {\n  width: 200px;\n  padding: 20px; /* la carte fait bien 200px en tout */\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Sans border-box, une boîte width: 200px + padding: 20px fait…", choix: ["240 px de large", "200 px", "180 px"], r: 0 },
        { t: "qcm", q: "Avec box-sizing: border-box, elle fait…", choix: ["200 px", "240 px", "220 px"], r: 0 },
        { t: "trou", q: "Inclus le padding dans la largeur", lang: "css", code: '* {\n  box-sizing: ___;\n}', choix: ["border-box", "content-box", "padding-box"], rep: ["border-box"] },
        { t: "qcm", q: "Que vise le sélecteur * ?", choix: ["Tous les éléments", "Rien", "Les étoiles"], r: 0 },
        { t: "html", q: "Mets box-sizing: border-box sur .carte", depart: '<style>\n  .carte {\n    width: 200px;\n    padding: 20px;\n    background: violet;\n    \n  }\n</style>\n<div class="carte">Carte</div>', solution: '<style>\n  .carte {\n    width: 200px;\n    padding: 20px;\n    background: violet;\n    box-sizing: border-box;\n  }\n</style>\n<div class="carte">Carte</div>',
          verif: (doc, o) => {
            const c = doc.querySelector(".carte");
            if (!c) return "Garde la div .carte.";
            return o.css(c).boxSizing === "border-box" ? true : "Écris box-sizing: border-box;";
          } }
      ] },
    { titre: "Centrer une boîte",
      cours: { texte: "Pour centrer une boîte horizontalement : une largeur + <code>margin: 0 auto</code> (marges gauche et droite automatiques).", code: '.page {\n  max-width: 800px;\n  margin: 0 auto;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Que fait margin: 0 auto ?", choix: ["Centre la boîte horizontalement", "Supprime les marges", "Centre le texte"], r: 0 },
        { t: "qcm", q: "Qu'est-ce qu'il faut AUSSI pour que margin auto centre ?", choix: ["Une largeur (width ou max-width)", "Une couleur", "Une bordure"], r: 0 },
        { t: "trou", q: "Centre le conteneur", lang: "css", code: '.conteneur {\n  width: 500px;\n  margin: 0 ___;\n}', choix: ["auto", "center", "0"], rep: ["auto"] },
        { t: "qcm", q: "Pour centrer le TEXTE dans une boîte, on utilise…", choix: ["text-align: center", "margin: auto", "align: middle"], r: 0 },
        { t: "html", q: "Centre .boite avec margin: 0 auto (elle a déjà une largeur)", depart: '<style>\n  .boite {\n    width: 150px;\n    background: gold;\n    \n  }\n</style>\n<div class="boite">Au centre</div>', solution: '<style>\n  .boite {\n    width: 150px;\n    background: gold;\n    margin: 0 auto;\n  }\n</style>\n<div class="boite">Au centre</div>',
          verif: (doc, o) => {
            const b = doc.querySelector(".boite");
            if (!b) return "Garde la div .boite.";
            const s = o.css(b);
            return parseFloat(s.marginLeft) > 0 && Math.abs(parseFloat(s.marginLeft) - parseFloat(s.marginRight)) < 1 ? true : "Écris margin: 0 auto;";
          } }
      ] },
    { titre: "Quand ça déborde",
      cours: { texte: "Si le contenu est plus grand que la boîte, il <b>déborde</b>. <code>overflow: hidden</code> coupe ce qui dépasse, <code>overflow: auto</code> ajoute une barre de défilement si besoin.", code: '.message {\n  height: 100px;\n  overflow: auto;\n}', lang: "css" },
      exos: [
        { t: "paires", paires: [["overflow: hidden", "couper ce qui dépasse"], ["overflow: auto", "défilement si besoin"], ["overflow: scroll", "toujours une barre"], ["overflow: visible", "ça dépasse (par défaut)"]] },
        { t: "qcm", q: "Pour une zone de discussion qui défile, on met…", choix: ["overflow: auto", "overflow: hidden", "display: none"], r: 0 },
        { t: "trou", q: "Coupe ce qui dépasse", lang: "css", code: '.cadre {\n  overflow: ___;\n}', choix: ["hidden", "cut", "none"], rep: ["hidden"] },
        { t: "qcm", q: "Que se passe-t-il par défaut quand ça déborde ?", choix: ["Le contenu dépasse de la boîte", "Il est coupé", "Une erreur"], r: 0 },
        { t: "html", q: "Ajoute une barre de défilement à .chat avec overflow: auto", depart: '<style>\n  .chat {\n    height: 60px;\n    border: 2px solid gray;\n    \n  }\n</style>\n<div class="chat">Salut !<br>Ça va ?<br>Oui et toi ?<br>Super !<br>On code ?</div>', solution: '<style>\n  .chat {\n    height: 60px;\n    border: 2px solid gray;\n    overflow: auto;\n  }\n</style>\n<div class="chat">Salut !<br>Ça va ?<br>Oui et toi ?<br>Super !<br>On code ?</div>',
          verif: (doc, o) => {
            const c = doc.querySelector(".chat");
            if (!c) return "Garde la div .chat.";
            return ["auto", "scroll"].includes(o.css(c).overflowY) ? true : "Écris overflow: auto;";
          } }
      ] },
    { titre: "Bloc ou en ligne ?",
      cours: { texte: "Un élément <code>block</code> (div, p, h1) prend toute la largeur et passe à la ligne. Un élément <code>inline</code> (a, span, strong) reste dans la ligne.<br><code>inline-block</code> : dans la ligne, mais on peut lui donner une taille.", code: '.badge {\n  display: inline-block;\n  width: 80px;\n  padding: 4px;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Un <div> est par défaut…", choix: ["block", "inline", "none"], r: 0, mono: true },
        { t: "qcm", q: "Un <span> est par défaut…", choix: ["inline", "block", "grid"], r: 0, mono: true },
        { t: "paires", paires: [["block", "toute la largeur, nouvelle ligne"], ["inline", "dans la ligne"], ["inline-block", "dans la ligne, avec une taille"], ["none", "caché"]] },
        { t: "trou", q: "Mets les liens côte à côte avec une taille", lang: "css", code: 'nav a {\n  display: ___;\n  width: 100px;\n}', choix: ["inline-block", "inline", "block"], rep: ["inline-block"] },
        { t: "html", q: "Mets les span .pastille en display: inline-block", depart: '<style>\n  .pastille {\n    width: 40px;\n    height: 40px;\n    background: tomato;\n    \n  }\n</style>\n<span class="pastille"></span> <span class="pastille"></span>', solution: '<style>\n  .pastille {\n    width: 40px;\n    height: 40px;\n    background: tomato;\n    display: inline-block;\n  }\n</style>\n<span class="pastille"></span> <span class="pastille"></span>',
          verif: (doc, o) => {
            const p = doc.querySelector(".pastille");
            if (!p) return "Garde les span .pastille.";
            return o.css(p).display === "inline-block" ? true : "Écris display: inline-block;";
          } }
      ] }
  ] },
  // ───────────── UNITÉ 14 ─────────────
  { titre: "Sélecteurs pro", desc: "Attributs, ::before et priorités", lecons: [
    { titre: "Sélecteurs d'attributs",
      cours: { texte: "<code>input[type=\"text\"]</code> vise seulement les champs texte. <code>a[target=\"_blank\"]</code> vise les liens qui s'ouvrent dans un nouvel onglet.", code: 'input[type="text"] {\n  border: 2px solid purple;\n}\na[target="_blank"] {\n  color: orange;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Que vise input[type=\"checkbox\"] ?", choix: ["Seulement les cases à cocher", "Tous les input", "Les labels"], r: 0 },
        { t: "trou", q: "Vise les images qui ont un alt", lang: "css", code: 'img___ {\n  border: 1px solid gray;\n}', choix: ["[alt]", ".alt", "#alt"], rep: ["[alt]"] },
        { t: "paires", paires: [['[type="email"]', "les champs e-mail"], ["[disabled]", "les éléments désactivés"], ['[href^="https"]', "les liens qui commencent par https"], ['[src$=".png"]', "les sources qui finissent par .png"]] },
        { t: "qcm", q: "Que veut dire ^= dans [href^=\"https\"] ?", choix: ["Commence par", "Finit par", "Contient"], r: 0 },
        { t: "html", q: "Mets une bordure rouge seulement aux champs input[type=\"email\"]", depart: '<style>\n  \n</style>\n<input type="text" placeholder="Pseudo">\n<input type="email" placeholder="E-mail">', solution: '<style>\n  input[type="email"] { border: 2px solid red; }\n</style>\n<input type="text" placeholder="Pseudo">\n<input type="email" placeholder="E-mail">',
          verif: (doc, o) => {
            const t = doc.querySelector('input[type="text"]'), e = doc.querySelector('input[type="email"]');
            if (!t || !e) return "Garde les deux champs.";
            const rouge = el => { const [r, g, b] = o.rgb(o.css(el).borderTopColor); return r > 150 && g < 110 && b < 110; };
            if (!rouge(e)) return "Le champ e-mail doit avoir une bordure rouge : input[type=\"email\"] { border: 2px solid red; }";
            return !rouge(t) ? true : "Seul le champ e-mail doit être rouge.";
          } }
      ] },
    { titre: "::before et ::after",
      cours: { texte: "<code>::before</code> et <code>::after</code> ajoutent du contenu <b>avant</b> ou <b>après</b> un élément, en CSS seulement, avec <code>content: \"…\"</code>.", code: '.important::before {\n  content: "⚠️ ";\n}\n.prix::after {\n  content: " €";\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Quelle propriété est obligatoire avec ::before ?", choix: ["content", "text", "before"], r: 0, mono: true },
        { t: "trou", q: "Ajoute une étoile après les titres", lang: "css", code: 'h2___ {\n  content: " ⭐";\n}', choix: ["::after", "::before", ":hover"], rep: ["::after"] },
        { t: "qcm", q: "Le contenu ajouté par ::before est-il dans le HTML ?", choix: ["Non, seulement dans l'affichage", "Oui", "Il remplace le HTML"], r: 0 },
        { t: "qcm", q: "À quoi peut servir ::after sur un prix ?", choix: ["Ajouter le symbole € automatiquement", "Barrer le prix", "Le cacher"], r: 0 },
        { t: "html", q: "Ajoute 🔥 devant le titre .chaud avec ::before et content", depart: '<style>\n  \n</style>\n<h2 class="chaud">Nouveautés</h2>', solution: '<style>\n  .chaud::before { content: "🔥 "; }\n</style>\n<h2 class="chaud">Nouveautés</h2>',
          verif: (doc) => {
            const h = doc.querySelector(".chaud");
            if (!h) return "Garde le titre .chaud.";
            const c = doc.defaultView.getComputedStyle(h, "::before").content;
            return c && c !== "none" && c !== "normal" ? true : "Écris .chaud::before { content: \"🔥 \"; }";
          } }
      ] },
    { titre: "Le sélecteur :not()",
      cours: { texte: "<code>:not(…)</code> vise tout <b>sauf</b> ce qui est entre parenthèses. <code>li:not(:last-child)</code> = tous les li sauf le dernier.", code: 'li:not(:last-child) {\n  border-bottom: 1px solid #ddd;\n}\nbutton:not(.principal) {\n  background: white;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Que vise p:not(.intro) ?", choix: ["Tous les paragraphes sauf ceux de classe intro", "Seulement .intro", "Rien"], r: 0 },
        { t: "trou", q: "Tous les boutons sauf ceux désactivés", lang: "css", code: 'button___([disabled]) {\n  cursor: pointer;\n}', choix: [":not", "::not", ".not"], rep: [":not"] },
        { t: "qcm", q: "Que vise li:not(:first-child) ?", choix: ["Tous les li sauf le premier", "Seulement le premier li", "Aucun li"], r: 0 },
        { t: "paires", paires: [[":not(.a)", "tout sauf la classe a"], [":first-child", "le premier"], [":last-child", "le dernier"], [":nth-child(2)", "le 2e"]] },
        { t: "html", q: "Mets en gris (color: gray) tous les paragraphes SAUF .important, avec :not", depart: '<style>\n  \n</style>\n<p>Normal</p>\n<p class="important">Important</p>\n<p>Normal aussi</p>', solution: '<style>\n  p:not(.important) { color: gray; }\n</style>\n<p>Normal</p>\n<p class="important">Important</p>\n<p>Normal aussi</p>',
          verif: (doc, o) => {
            const ps = doc.querySelectorAll("p");
            if (ps.length < 3) return "Garde les 3 paragraphes.";
            const gris = el => { const [r, g, b] = o.rgb(o.css(el).color); return Math.abs(r - 128) < 10 && Math.abs(g - 128) < 10 && Math.abs(b - 128) < 10; };
            if (!gris(ps[0]) || !gris(ps[2])) return "Les paragraphes normaux doivent être gris : p:not(.important) { color: gray; }";
            return !gris(ps[1]) ? true : "Le paragraphe .important ne doit pas être gris.";
          } }
      ] },
    { titre: "Qui gagne ? (la priorité)",
      cours: { texte: "Quand deux règles se contredisent, la plus <b>précise</b> gagne : un <code>#id</code> bat une <code>.classe</code>, qui bat une balise.<br>À précision égale, c'est la règle écrite en <b>dernier</b> qui gagne.", code: 'p { color: black; }\n.alerte { color: orange; }\n#urgent { color: red; }\n/* <p class="alerte" id="urgent"> sera rouge */', lang: "css" },
      exos: [
        { t: "qcm", q: "Qui gagne entre p { } et .texte { } ?", choix: [".texte (une classe est plus précise)", "p", "Aucun"], r: 0 },
        { t: "qcm", q: "Qui gagne entre .a { } et #b { } ?", choix: ["#b (un id est plus précis)", ".a", "Le premier écrit"], r: 0 },
        { t: "qcm", q: "Deux règles h1 { color: blue; } puis h1 { color: green; }. Couleur finale ?", choix: ["green (écrite en dernier)", "blue", "un mélange"], r: 0 },
        { t: "paires", paires: [["#id", "très précis"], [".classe", "précis"], ["balise", "peu précis"], ["!important", "force la règle (à éviter)"]] },
        { t: "html", q: "Le paragraphe a la classe .info ET l'id #special : ajoute une règle #special { color: red; } pour qu'il soit rouge", depart: '<style>\n  .info { color: blue; }\n  \n</style>\n<p class="info" id="special">Quelle couleur ?</p>', solution: '<style>\n  .info { color: blue; }\n  #special { color: red; }\n</style>\n<p class="info" id="special">Quelle couleur ?</p>',
          verif: (doc, o) => {
            const p = doc.querySelector("p");
            if (!p) return "Garde le paragraphe.";
            const [r, g, b] = o.rgb(o.css(p).color);
            return r > 150 && g < 110 && b < 110 ? true : "Écris #special { color: red; } : l'id gagne sur la classe.";
          } }
      ] }
  ] },
  // ───────────── UNITÉ 15 ─────────────
  { titre: "Flexbox pro", desc: "Grandir, réordonner, aligner", lecons: [
    { titre: "Grandir avec flex-grow",
      cours: { texte: "<code>flex-grow: 1</code> fait <b>grandir</b> un élément pour remplir la place libre. Avec 2 sur l'un et 1 sur l'autre, le premier prend deux fois plus de place libre.", code: '.barre {\n  display: flex;\n}\n.recherche {\n  flex-grow: 1;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Que fait flex-grow: 1 ?", choix: ["L'élément grandit pour remplir la place libre", "Il rétrécit", "Il disparaît"], r: 0 },
        { t: "trou", q: "Fais remplir la place au champ", lang: "css", code: 'input {\n  ___: 1;\n}', choix: ["flex-grow", "grow", "width"], rep: ["flex-grow"] },
        { t: "qcm", q: "Deux éléments avec flex-grow: 1 se partagent la place…", choix: ["À égalité", "Le premier prend tout", "Le dernier prend tout"], r: 0 },
        { t: "paires", paires: [["flex-grow", "grandir"], ["flex-shrink", "rétrécir"], ["flex-basis", "taille de départ"], ["flex: 1", "raccourci pour grandir"]] },
        { t: "html", q: "Fais grandir .milieu avec flex-grow: 1", depart: '<style>\n  .barre { display: flex; gap: 5px; }\n  .barre div { background: lightblue; padding: 10px; }\n  .milieu {\n    \n  }\n</style>\n<div class="barre">\n  <div>A</div>\n  <div class="milieu">Je grandis</div>\n  <div>B</div>\n</div>', solution: '<style>\n  .barre { display: flex; gap: 5px; }\n  .barre div { background: lightblue; padding: 10px; }\n  .milieu {\n    flex-grow: 1;\n  }\n</style>\n<div class="barre">\n  <div>A</div>\n  <div class="milieu">Je grandis</div>\n  <div>B</div>\n</div>',
          verif: (doc, o) => {
            const m = doc.querySelector(".milieu");
            if (!m) return "Garde la div .milieu.";
            return parseFloat(o.css(m).flexGrow) >= 1 ? true : "Écris flex-grow: 1; dans .milieu.";
          } }
      ] },
    { titre: "Changer l'ordre",
      cours: { texte: "<code>order</code> change l'ordre d'affichage dans un flex, sans toucher au HTML. Par défaut tout le monde a 0 ; <code>order: -1</code> passe devant.", code: '.menu {\n  display: flex;\n}\n.logo {\n  order: -1;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Quelle est la valeur de order par défaut ?", choix: ["0", "1", "-1"], r: 0 },
        { t: "qcm", q: "Un élément avec order: 2 se place…", choix: ["Après ceux qui ont 0 ou 1", "En premier", "Au milieu"], r: 0 },
        { t: "trou", q: "Fais passer le bouton en premier", lang: "css", code: '.bouton {\n  order: ___;\n}', choix: ["-1", "1", "10"], rep: ["-1"] },
        { t: "qcm", q: "Est-ce que order change le HTML ?", choix: ["Non, seulement l'affichage", "Oui", "Il le supprime"], r: 0 },
        { t: "html", q: "Fais passer .dernier en premier avec order: -1", depart: '<style>\n  .ligne { display: flex; gap: 5px; }\n  .ligne div { background: pink; padding: 10px; }\n  .dernier {\n    \n  }\n</style>\n<div class="ligne">\n  <div>1</div>\n  <div>2</div>\n  <div class="dernier">3</div>\n</div>', solution: '<style>\n  .ligne { display: flex; gap: 5px; }\n  .ligne div { background: pink; padding: 10px; }\n  .dernier {\n    order: -1;\n  }\n</style>\n<div class="ligne">\n  <div>1</div>\n  <div>2</div>\n  <div class="dernier">3</div>\n</div>',
          verif: (doc, o) => {
            const d = doc.querySelector(".dernier");
            if (!d) return "Garde la div .dernier.";
            return parseInt(o.css(d).order, 10) < 0 ? true : "Écris order: -1; dans .dernier.";
          } }
      ] },
    { titre: "Répartir l'espace",
      cours: { texte: "<code>justify-content: space-between</code> : le premier à gauche, le dernier à droite, l'espace réparti entre les deux.<br><code>space-around</code> et <code>space-evenly</code> mettent aussi de l'espace sur les bords.", code: 'header {\n  display: flex;\n  justify-content: space-between;\n}', lang: "css" },
      exos: [
        { t: "paires", paires: [["space-between", "espace entre, rien aux bords"], ["space-evenly", "espaces tous égaux"], ["center", "tout au centre"], ["flex-end", "tout à la fin"]] },
        { t: "qcm", q: "Pour un logo à gauche et un menu à droite, on utilise…", choix: ["justify-content: space-between", "justify-content: center", "align-items: center"], r: 0 },
        { t: "trou", q: "Espaces tous égaux", lang: "css", code: '.icones {\n  display: flex;\n  justify-content: ___;\n}', choix: ["space-evenly", "space-between", "start"], rep: ["space-evenly"] },
        { t: "qcm", q: "justify-content agit dans quel sens (sans flex-direction) ?", choix: ["Horizontal", "Vertical", "Les deux"], r: 0 },
        { t: "html", q: "Mets le logo à gauche et le menu à droite avec justify-content: space-between", depart: '<style>\n  header {\n    display: flex;\n    \n  }\n</style>\n<header>\n  <b>LOGO</b>\n  <nav>Menu</nav>\n</header>', solution: '<style>\n  header {\n    display: flex;\n    justify-content: space-between;\n  }\n</style>\n<header>\n  <b>LOGO</b>\n  <nav>Menu</nav>\n</header>',
          verif: (doc, o) => {
            const h = doc.querySelector("header");
            if (!h) return "Garde le header.";
            return o.css(h).justifyContent === "space-between" ? true : "Écris justify-content: space-between;";
          } }
      ] },
    { titre: "Aligner un seul élément",
      cours: { texte: "<code>align-items</code> aligne tous les éléments ; <code>align-self</code> aligne <b>un seul</b> élément autrement (<code>flex-start</code>, <code>center</code>, <code>flex-end</code>).", code: '.ligne {\n  display: flex;\n  align-items: flex-start;\n  height: 100px;\n}\n.special {\n  align-self: flex-end;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Quelle est la différence entre align-items et align-self ?", choix: ["align-items pour tous, align-self pour un seul", "Aucune", "align-self pour tous"], r: 0 },
        { t: "trou", q: "Mets ce bouton en bas", lang: "css", code: '.bouton {\n  align-self: ___;\n}', choix: ["flex-end", "bottom", "end-line"], rep: ["flex-end"] },
        { t: "paires", paires: [["flex-start", "au début (en haut)"], ["center", "au milieu"], ["flex-end", "à la fin (en bas)"], ["stretch", "étiré sur toute la hauteur"]] },
        { t: "qcm", q: "Quelle est la valeur par défaut de align-items ?", choix: ["stretch", "center", "flex-start"], r: 0 },
        { t: "html", q: "Centre verticalement seulement .milieu avec align-self: center", depart: '<style>\n  .ligne { display: flex; height: 120px; align-items: flex-start; background: #eee; }\n  .ligne div { background: gold; padding: 10px; }\n  .milieu {\n    \n  }\n</style>\n<div class="ligne">\n  <div>Haut</div>\n  <div class="milieu">Milieu</div>\n</div>', solution: '<style>\n  .ligne { display: flex; height: 120px; align-items: flex-start; background: #eee; }\n  .ligne div { background: gold; padding: 10px; }\n  .milieu {\n    align-self: center;\n  }\n</style>\n<div class="ligne">\n  <div>Haut</div>\n  <div class="milieu">Milieu</div>\n</div>',
          verif: (doc, o) => {
            const m = doc.querySelector(".milieu");
            if (!m) return "Garde la div .milieu.";
            return o.css(m).alignSelf === "center" ? true : "Écris align-self: center;";
          } }
      ] }
  ] },
  // ───────────── UNITÉ 16 ─────────────
  { titre: "Grid pro", desc: "Des grilles comme les pros", lecons: [
    { titre: "repeat et minmax",
      cours: { texte: "<code>repeat(3, 1fr)</code> = 3 colonnes égales. Avec <code>repeat(auto-fill, minmax(150px, 1fr))</code>, la grille met <b>autant de colonnes que possible</b> : parfait pour un site qui s'adapte !", code: '.galerie {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));\n  gap: 10px;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "repeat(4, 1fr), c'est comme…", choix: ["1fr 1fr 1fr 1fr", "4fr", "1fr 4"], r: 0, mono: true },
        { t: "qcm", q: "Que fait minmax(150px, 1fr) ?", choix: ["Une colonne d'au moins 150 px qui peut grandir", "Une colonne de 150 px exactement", "Une colonne cachée"], r: 0 },
        { t: "trou", q: "Trois colonnes égales", lang: "css", code: '.grille {\n  display: grid;\n  grid-template-columns: ___(3, 1fr);\n}', choix: ["repeat", "columns", "times"], rep: ["repeat"] },
        { t: "qcm", q: "Avantage de auto-fill ?", choix: ["Le nombre de colonnes s'adapte à la largeur de l'écran", "Les colonnes sont plus jolies", "Aucun"], r: 0 },
        { t: "html", q: "Fais une grille de 3 colonnes égales avec repeat(3, 1fr)", depart: '<style>\n  .grille {\n    display: grid;\n    \n  }\n  .grille div { background: lightgreen; padding: 15px; }\n</style>\n<div class="grille">\n  <div>1</div><div>2</div><div>3</div>\n  <div>4</div><div>5</div><div>6</div>\n</div>', solution: '<style>\n  .grille {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n  }\n  .grille div { background: lightgreen; padding: 15px; }\n</style>\n<div class="grille">\n  <div>1</div><div>2</div><div>3</div>\n  <div>4</div><div>5</div><div>6</div>\n</div>',
          verif: (doc, o) => {
            const g = doc.querySelector(".grille");
            if (!g) return "Garde la div .grille.";
            return o.css(g).gridTemplateColumns.trim().split(/\s+/).length === 3 ? true : "Il faut 3 colonnes : grid-template-columns: repeat(3, 1fr);";
          } }
      ] },
    { titre: "Prendre plusieurs cases",
      cours: { texte: "<code>grid-column: span 2</code> fait qu'un élément prend <b>2 colonnes</b>. Pareil pour les lignes avec <code>grid-row: span 2</code>.", code: '.grand {\n  grid-column: span 2;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Que fait grid-column: span 3 ?", choix: ["L'élément prend 3 colonnes", "Il va dans la colonne 3", "Il disparaît"], r: 0 },
        { t: "trou", q: "Fais prendre 2 lignes à la photo", lang: "css", code: '.photo {\n  grid-row: ___ 2;\n}', choix: ["span", "take", "size"], rep: ["span"] },
        { t: "qcm", q: "À quoi ça sert dans une galerie ?", choix: ["Mettre en valeur une image en la faisant plus grande", "Cacher une image", "Rien"], r: 0 },
        { t: "paires", paires: [["grid-column: span 2", "2 colonnes"], ["grid-row: span 2", "2 lignes"], ["gap", "espace entre les cases"], ["1fr", "une part de la place"]] },
        { t: "html", q: "Fais prendre 2 colonnes à .grand avec grid-column: span 2", depart: '<style>\n  .grille { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; }\n  .grille div { background: plum; padding: 15px; }\n  .grand {\n    \n  }\n</style>\n<div class="grille">\n  <div class="grand">Grand</div><div>2</div>\n  <div>3</div><div>4</div><div>5</div>\n</div>', solution: '<style>\n  .grille { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; }\n  .grille div { background: plum; padding: 15px; }\n  .grand {\n    grid-column: span 2;\n  }\n</style>\n<div class="grille">\n  <div class="grand">Grand</div><div>2</div>\n  <div>3</div><div>4</div><div>5</div>\n</div>',
          verif: (doc, o) => {
            const g = doc.querySelector(".grand");
            if (!g) return "Garde la div .grand.";
            return /span 2/.test(o.css(g).gridColumnEnd) || /span 2/.test(o.css(g).gridColumnStart) ? true : "Écris grid-column: span 2;";
          } }
      ] },
    { titre: "Les zones nommées",
      cours: { texte: "<code>grid-template-areas</code> dessine la page avec des noms ! Chaque élément choisit sa zone avec <code>grid-area</code>.", code: '.page {\n  display: grid;\n  grid-template-areas:\n    "haut haut"\n    "menu contenu";\n}\nheader { grid-area: haut; }\nnav { grid-area: menu; }\nmain { grid-area: contenu; }', lang: "css" },
      exos: [
        { t: "qcm", q: "À quoi sert grid-template-areas ?", choix: ["Dessiner la mise en page avec des noms de zones", "Colorer la grille", "Compter les cases"], r: 0 },
        { t: "trou", q: "Place le footer dans la zone bas", lang: "css", code: 'footer {\n  ___: bas;\n}', choix: ["grid-area", "area", "zone"], rep: ["grid-area"] },
        { t: "qcm", q: "Dans \"haut haut\", la zone haut prend…", choix: ["Deux colonnes", "Une colonne", "Rien"], r: 0 },
        { t: "ordre", q: "Remets la grille dans l'ordre", lignes: true, rep: [".page {", "  display: grid;", '  grid-template-areas: "haut" "contenu";', "}"] },
        { t: "html", q: "Place le footer dans la zone « bas » avec grid-area: bas", depart: '<style>\n  .page { display: grid; grid-template-areas: "haut" "bas"; }\n  header { grid-area: haut; background: gold; }\n  footer {\n    background: silver;\n    \n  }\n</style>\n<div class="page">\n  <footer>Pied de page</footer>\n  <header>En-tête</header>\n</div>', solution: '<style>\n  .page { display: grid; grid-template-areas: "haut" "bas"; }\n  header { grid-area: haut; background: gold; }\n  footer {\n    background: silver;\n    grid-area: bas;\n  }\n</style>\n<div class="page">\n  <footer>Pied de page</footer>\n  <header>En-tête</header>\n</div>',
          verif: (doc, o) => {
            const f = doc.querySelector("footer");
            if (!f) return "Garde le footer.";
            return o.css(f).gridRowStart === "bas" || /bas/.test(o.css(f).gridArea || "") ? true : "Écris grid-area: bas; dans footer.";
          } }
      ] },
    { titre: "Placer précisément",
      cours: { texte: "On peut placer un élément sur des lignes de la grille : <code>grid-column: 1 / 3</code> = de la ligne 1 à la ligne 3 (donc 2 colonnes).", code: '.titre {\n  grid-column: 1 / 4;\n}\n.photo {\n  grid-column: 2 / 3;\n  grid-row: 2 / 4;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "grid-column: 1 / 3 prend combien de colonnes ?", choix: ["2", "3", "1"], r: 0 },
        { t: "qcm", q: "Une grille de 3 colonnes a combien de lignes verticales ?", choix: ["4", "3", "2"], r: 0, expl: "Il y a une ligne avant chaque colonne, plus une à la fin." },
        { t: "trou", q: "Fais prendre toute la largeur (3 colonnes) au titre", lang: "css", code: '.titre {\n  grid-column: 1 / ___;\n}', choix: ["4", "3", "-2"], rep: ["4"] },
        { t: "qcm", q: "grid-column: 1 / -1 veut dire…", choix: ["De la première à la dernière ligne (toute la largeur)", "Rien", "Une seule colonne"], r: 0 },
        { t: "html", q: "Fais prendre toute la largeur à .titre avec grid-column: 1 / -1", depart: '<style>\n  .grille { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; }\n  .grille div { background: wheat; padding: 10px; }\n  .titre {\n    \n  }\n</style>\n<div class="grille">\n  <div class="titre">Titre</div>\n  <div>A</div><div>B</div><div>C</div>\n</div>', solution: '<style>\n  .grille { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; }\n  .grille div { background: wheat; padding: 10px; }\n  .titre {\n    grid-column: 1 / -1;\n  }\n</style>\n<div class="grille">\n  <div class="titre">Titre</div>\n  <div>A</div><div>B</div><div>C</div>\n</div>',
          verif: (doc, o) => {
            const t = doc.querySelector(".titre"), g = doc.querySelector(".grille");
            if (!t || !g) return "Garde la grille et son .titre.";
            return t.getBoundingClientRect().width > g.getBoundingClientRect().width * 0.9 ? true : "Le titre doit prendre toute la largeur : grid-column: 1 / -1;";
          } }
      ] },
    { titre: "Aligner dans la grille",
      cours: { texte: "<code>place-items: center</code> centre le contenu de chaque case, dans les deux sens. C'est la façon la plus courte de <b>centrer quelque chose au milieu</b> d'une boîte !", code: '.ecran {\n  display: grid;\n  place-items: center;\n  height: 200px;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Que fait place-items: center dans une grille ?", choix: ["Centre le contenu dans les deux sens", "Centre seulement le texte", "Rien"], r: 0 },
        { t: "trou", q: "Centre le bouton au milieu de l'écran", lang: "css", code: '.accueil {\n  display: grid;\n  ___: center;\n  height: 100vh;\n}', choix: ["place-items", "text-align", "align"], rep: ["place-items"] },
        { t: "paires", paires: [["place-items", "aligner dans les deux sens"], ["justify-items", "aligner horizontalement"], ["align-items", "aligner verticalement"], ["gap", "espace"]] },
        { t: "qcm", q: "Avec flexbox, combien de propriétés faut-il pour centrer dans les deux sens ?", choix: ["2 (justify-content + align-items)", "1", "5"], r: 0 },
        { t: "html", q: "Centre le texte au milieu de .ecran avec display: grid et place-items: center", depart: '<style>\n  .ecran {\n    height: 150px;\n    background: #222;\n    color: white;\n    \n  }\n</style>\n<div class="ecran"><p>Au milieu !</p></div>', solution: '<style>\n  .ecran {\n    height: 150px;\n    background: #222;\n    color: white;\n    display: grid;\n    place-items: center;\n  }\n</style>\n<div class="ecran"><p>Au milieu !</p></div>',
          verif: (doc, o) => {
            const e = doc.querySelector(".ecran");
            if (!e) return "Garde la div .ecran.";
            const s = o.css(e);
            if (s.display !== "grid") return "Ajoute display: grid;";
            return s.alignItems === "center" && s.justifyItems === "center" ? true : "Ajoute place-items: center;";
          } }
      ] }
  ] },
  // ───────────── UNITÉ 17 ─────────────
  { titre: "Responsive pro", desc: "Des pages pour tous les écrans", lecons: [
    { titre: "Les unités",
      cours: { texte: "<code>px</code> = pixels (fixe), <code>%</code> = pourcentage du parent, <code>vw</code> / <code>vh</code> = % de la largeur / hauteur de l'écran, <code>rem</code> = multiple de la taille du texte de base (souvent 16px).", code: '.plein-ecran {\n  height: 100vh;\n}\nh1 {\n  font-size: 2rem; /* 32px */\n}\n.colonne {\n  width: 50%;\n}', lang: "css" },
      exos: [
        { t: "paires", paires: [["px", "pixels"], ["%", "pourcentage du parent"], ["vh", "% de la hauteur de l'écran"], ["rem", "multiple du texte de base"]] },
        { t: "qcm", q: "Que fait height: 100vh ?", choix: ["Toute la hauteur de l'écran", "100 pixels", "La moitié de l'écran"], r: 0 },
        { t: "qcm", q: "Si le texte de base fait 16px, combien fait 1.5rem ?", choix: ["24px", "15px", "1.5px"], r: 0 },
        { t: "trou", q: "Prends la moitié de la largeur de l'écran", lang: "css", code: '.panneau {\n  width: 50___;\n}', choix: ["vw", "vh", "rem"], rep: ["vw"] },
        { t: "html", q: "Donne à .colonne une largeur de 50%", depart: '<style>\n  .colonne {\n    background: lightblue;\n    \n  }\n</style>\n<div class="colonne">Moitié</div>', solution: '<style>\n  .colonne {\n    background: lightblue;\n    width: 50%;\n  }\n</style>\n<div class="colonne">Moitié</div>',
          verif: (doc) => {
            const c = doc.querySelector(".colonne");
            if (!c) return "Garde la div .colonne.";
            const r = c.getBoundingClientRect().width / doc.body.getBoundingClientRect().width;
            return r > 0.45 && r < 0.55 ? true : "Écris width: 50%;";
          } }
      ] },
    { titre: "Des images qui s'adaptent",
      cours: { texte: "<code>img { max-width: 100%; height: auto; }</code> : une image ne dépasse jamais de sa boîte et garde ses proportions. Indispensable sur téléphone !", code: 'img {\n  max-width: 100%;\n  height: auto;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Que fait max-width: 100% sur une image ?", choix: ["Elle ne dépasse jamais de sa boîte", "Elle est toujours énorme", "Elle disparaît"], r: 0 },
        { t: "qcm", q: "Pourquoi height: auto ?", choix: ["Pour garder les proportions (pas d'image écrasée)", "Pour la cacher", "Pour la centrer"], r: 0 },
        { t: "trou", q: "Empêche l'image de déborder", lang: "css", code: 'img {\n  ___: 100%;\n}', choix: ["max-width", "width-max", "size"], rep: ["max-width"] },
        { t: "qcm", q: "Sur quel appareil voit-on surtout le problème des images trop grandes ?", choix: ["Sur téléphone", "Sur un grand écran", "Nulle part"], r: 0 },
        { t: "html", q: "Ajoute max-width: 100% aux images", depart: '<style>\n  \n</style>\n<img src="photo.jpg" alt="Une photo" width="2000">', solution: '<style>\n  img { max-width: 100%; height: auto; }\n</style>\n<img src="photo.jpg" alt="Une photo" width="2000">',
          verif: (doc, o) => {
            const i = doc.querySelector("img");
            if (!i) return "Garde l'image.";
            return o.css(i).maxWidth === "100%" ? true : "Écris img { max-width: 100%; }";
          } }
      ] },
    { titre: "Plusieurs tailles d'écran",
      cours: { texte: "On peut empiler plusieurs <code>@media</code> : un style pour téléphone, un pour tablette, un pour ordinateur.", code: '.grille { display: grid; grid-template-columns: 1fr; }\n@media (min-width: 600px) {\n  .grille { grid-template-columns: 1fr 1fr; }\n}\n@media (min-width: 1000px) {\n  .grille { grid-template-columns: 1fr 1fr 1fr; }\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Sur un écran de 800 px, combien de colonnes avec ce code ?", code: '.grille { display: grid; grid-template-columns: 1fr; }\n@media (min-width: 600px) { .grille { grid-template-columns: 1fr 1fr; } }\n@media (min-width: 1000px) { .grille { grid-template-columns: 1fr 1fr 1fr; } }', lang: "css", choix: ["2", "1", "3"], r: 0 },
        { t: "qcm", q: "Et sur un téléphone de 375 px ?", choix: ["1", "2", "3"], r: 0 },
        { t: "trou", q: "Styles pour les écrans de 1200 px ou plus", lang: "css", code: '@media (___: 1200px) {\n  body { font-size: 18px; }\n}', choix: ["min-width", "max-width", "width"], rep: ["min-width"] },
        { t: "paires", paires: [["min-width", "à partir de cette largeur"], ["max-width", "jusqu'à cette largeur"], ["@media", "règle selon l'écran"], ["orientation: landscape", "écran à l'horizontale"]] },
        { t: "html", q: "Écris une règle @media (min-width: 600px) qui met le body en fond lightyellow", depart: "<style>\n  \n</style>\n<p>Change la taille de l'écran !</p>", solution: "<style>\n  @media (min-width: 600px) {\n    body { background: lightyellow; }\n  }\n</style>\n<p>Change la taille de l'écran !</p>",
          verif: (doc) => {
            for (const f of doc.styleSheets) {
              let regles = [];
              try { regles = [...f.cssRules]; } catch (e) { regles = []; }
              for (const r of regles) if (r.media && /min-width:\s*600px/.test(r.media.mediaText) && [...r.cssRules].some(x => /body/.test(x.selectorText || "") && (x.style.background || x.style.backgroundColor))) return true;
            }
            return "Écris @media (min-width: 600px) { body { background: lightyellow; } }";
          } }
      ] },
    { titre: "Mobile d'abord",
      cours: { texte: "Le <b>mobile first</b> : on écrit d'abord le style pour téléphone (le plus simple), puis on ajoute des <code>@media (min-width: …)</code> pour les grands écrans.", code: 'nav { display: none; } /* téléphone : menu caché */\n@media (min-width: 800px) {\n  nav { display: flex; } /* ordinateur : menu visible */\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "En mobile first, on commence par…", choix: ["Le style du téléphone", "Le style de l'ordinateur", "Les animations"], r: 0 },
        { t: "qcm", q: "En mobile first, on utilise surtout…", choix: ["min-width", "max-width", "Aucune @media"], r: 0, mono: true },
        { t: "qcm", q: "Pourquoi commencer par le téléphone ?", choix: ["Beaucoup de visiteurs sont sur téléphone, et le style simple sert de base", "C'est plus beau", "C'est obligatoire"], r: 0 },
        { t: "trou", q: "Cache le menu sur téléphone", lang: "css", code: 'nav {\n  display: ___;\n}', choix: ["none", "hidden", "off"], rep: ["none"] },
        { t: "ordre", q: "Remets le CSS mobile first dans l'ordre", lignes: true, rep: [".colonnes { display: block; }", "@media (min-width: 700px) {", "  .colonnes { display: flex; }", "}"] }
      ] }
  ] },
  // ───────────── UNITÉ 18 ─────────────
  { titre: "Animations pro", desc: "Rythme, délai et étapes", lecons: [
    { titre: "Le rythme d'une transition",
      cours: { texte: "<code>transition-timing-function</code> change le <b>rythme</b> : <code>linear</code> (régulier), <code>ease-in</code> (démarre doucement), <code>ease-out</code> (finit doucement), <code>ease-in-out</code>.", code: '.bouton {\n  transition: transform 0.4s ease-out;\n}\n.bouton:hover {\n  transform: scale(1.1);\n}', lang: "css" },
      exos: [
        { t: "paires", paires: [["linear", "vitesse régulière"], ["ease-in", "démarre doucement"], ["ease-out", "finit doucement"], ["ease-in-out", "doux au début et à la fin"]] },
        { t: "qcm", q: "Pour une animation très naturelle, on choisit souvent…", choix: ["ease-out ou ease-in-out", "linear toujours", "aucune"], r: 0 },
        { t: "trou", q: "Une vitesse régulière", lang: "css", code: '.roue {\n  transition: transform 1s ___;\n}', choix: ["linear", "regular", "same"], rep: ["linear"] },
        { t: "qcm", q: "Dans transition: color 0.3s ease, que veut dire color ?", choix: ["Seule la couleur change en douceur", "La transition est colorée", "Rien"], r: 0 },
        { t: "html", q: "Donne à .bouton une transition au rythme ease-in-out (transition-timing-function)", depart: '<style>\n  .bouton {\n    transition: all 0.5s;\n    \n  }\n</style>\n<button class="bouton">Survole</button>', solution: '<style>\n  .bouton {\n    transition: all 0.5s;\n    transition-timing-function: ease-in-out;\n  }\n</style>\n<button class="bouton">Survole</button>',
          verif: (doc, o) => {
            const b = doc.querySelector(".bouton");
            if (!b) return "Garde le bouton .bouton.";
            return o.css(b).transitionTimingFunction === "ease-in-out" ? true : "Écris transition-timing-function: ease-in-out;";
          } }
      ] },
    { titre: "Attendre avant de bouger",
      cours: { texte: "<code>transition-delay</code> et <code>animation-delay</code> font <b>attendre</b> avant de démarrer. Pratique pour faire apparaître des éléments les uns après les autres !", code: '.carte:nth-child(1) { animation-delay: 0s; }\n.carte:nth-child(2) { animation-delay: 0.2s; }\n.carte:nth-child(3) { animation-delay: 0.4s; }', lang: "css" },
      exos: [
        { t: "qcm", q: "Que fait animation-delay: 1s ?", choix: ["L'animation attend 1 seconde avant de commencer", "Elle dure 1 seconde", "Elle se répète chaque seconde"], r: 0 },
        { t: "trou", q: "Attends une demi-seconde avant la transition", lang: "css", code: '.menu {\n  transition-delay: ___;\n}', choix: ["0.5s", "500", "half"], rep: ["0.5s"] },
        { t: "qcm", q: "À quoi servent des délais différents sur plusieurs cartes ?", choix: ["Les faire apparaître l'une après l'autre", "Les cacher", "Les trier"], r: 0 },
        { t: "paires", paires: [["animation-duration", "durée"], ["animation-delay", "attente avant de démarrer"], ["animation-iteration-count", "nombre de répétitions"], ["animation-name", "nom de l'animation"]] },
        { t: "html", q: "Ajoute un animation-delay de 1s à .tard", depart: '<style>\n  @keyframes apparait { from { opacity: 0; } to { opacity: 1; } }\n  .tard {\n    animation: apparait 1s both;\n    \n  }\n</style>\n<p class="tard">J\'arrive…</p>', solution: '<style>\n  @keyframes apparait { from { opacity: 0; } to { opacity: 1; } }\n  .tard {\n    animation: apparait 1s both;\n    animation-delay: 1s;\n  }\n</style>\n<p class="tard">J\'arrive…</p>',
          verif: (doc, o) => {
            const p = doc.querySelector(".tard");
            if (!p) return "Garde le paragraphe .tard.";
            return parseFloat(o.css(p).animationDelay) === 1 ? true : "Écris animation-delay: 1s;";
          } }
      ] },
    { titre: "Des animations en plusieurs étapes",
      cours: { texte: "Dans <code>@keyframes</code>, on peut mettre plein d'étapes en <b>pourcentages</b> : 0%, 25%, 50%, 100%…", code: '@keyframes rebond {\n  0%   { transform: translateY(0); }\n  50%  { transform: translateY(-30px); }\n  100% { transform: translateY(0); }\n}\n.balle {\n  animation: rebond 1s infinite;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Dans @keyframes, 50% veut dire…", choix: ["Le milieu de l'animation", "La moitié de la taille", "50 pixels"], r: 0 },
        { t: "qcm", q: "from et to, c'est comme…", choix: ["0% et 100%", "0 et 1 pixel", "Le début de la page et la fin"], r: 0 },
        { t: "trou", q: "Complète l'étape du milieu", lang: "css", code: '@keyframes pulse {\n  0% { transform: scale(1); }\n  ___ { transform: scale(1.2); }\n  100% { transform: scale(1); }\n}', choix: ["50%", "0.5", "middle"], rep: ["50%"] },
        { t: "qcm", q: "Combien d'étapes peut-on mettre ?", choix: ["Autant qu'on veut", "2 maximum", "3 maximum"], r: 0 },
        { t: "html", q: "Applique l'animation rebond (déjà écrite) à .balle avec animation: rebond 1s infinite", depart: '<style>\n  @keyframes rebond {\n    0% { transform: translateY(0); }\n    50% { transform: translateY(-30px); }\n    100% { transform: translateY(0); }\n  }\n  .balle {\n    width: 40px;\n    height: 40px;\n    border-radius: 50%;\n    background: tomato;\n    margin-top: 40px;\n    \n  }\n</style>\n<div class="balle"></div>', solution: '<style>\n  @keyframes rebond {\n    0% { transform: translateY(0); }\n    50% { transform: translateY(-30px); }\n    100% { transform: translateY(0); }\n  }\n  .balle {\n    width: 40px;\n    height: 40px;\n    border-radius: 50%;\n    background: tomato;\n    margin-top: 40px;\n    animation: rebond 1s infinite;\n  }\n</style>\n<div class="balle"></div>',
          verif: (doc, o) => {
            const b = doc.querySelector(".balle");
            if (!b) return "Garde la div .balle.";
            return o.css(b).animationName === "rebond" ? true : "Écris animation: rebond 1s infinite;";
          } }
      ] },
    { titre: "Le point de rotation",
      cours: { texte: "<code>transform-origin</code> choisit le <b>point autour duquel</b> l'élément tourne ou grandit. Par défaut c'est le centre ; <code>top left</code> = le coin en haut à gauche.", code: '.aiguille {\n  transform-origin: bottom center;\n  animation: tourne 4s linear infinite;\n}\n@keyframes tourne {\n  to { transform: rotate(360deg); }\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Par défaut, un élément tourne autour…", choix: ["De son centre", "De son coin en haut à gauche", "De la page"], r: 0 },
        { t: "qcm", q: "Pour une aiguille d'horloge, transform-origin doit être…", choix: ["En bas de l'aiguille (bottom center)", "Au centre de l'aiguille", "En haut"], r: 0 },
        { t: "trou", q: "Tourne autour du coin en haut à gauche", lang: "css", code: '.porte {\n  transform-origin: top ___;\n}', choix: ["left", "center", "middle"], rep: ["left"] },
        { t: "qcm", q: "Que fait rotate(360deg) ?", choix: ["Un tour complet", "Un demi-tour", "Rien"], r: 0 },
        { t: "html", q: "Mets transform-origin: top left sur .carre", depart: '<style>\n  .carre {\n    width: 80px;\n    height: 80px;\n    background: teal;\n    margin: 30px;\n    transform: rotate(20deg);\n    \n  }\n</style>\n<div class="carre"></div>', solution: '<style>\n  .carre {\n    width: 80px;\n    height: 80px;\n    background: teal;\n    margin: 30px;\n    transform: rotate(20deg);\n    transform-origin: top left;\n  }\n</style>\n<div class="carre"></div>',
          verif: (doc, o) => {
            const c = doc.querySelector(".carre");
            if (!c) return "Garde la div .carre.";
            return /^0px 0px/.test(o.css(c).transformOrigin) ? true : "Écris transform-origin: top left;";
          } }
      ] }
  ] },
  // ───────────── UNITÉ 19 ─────────────
  { titre: "Variables CSS", desc: "Thèmes, calculs et mode sombre", lecons: [
    { titre: "Les variables CSS",
      cours: { texte: "On crée une variable dans <code>:root</code> avec deux tirets : <code>--principale: purple;</code>, puis on l'utilise avec <code>var(--principale)</code>. Changer la couleur de tout le site ? Une seule ligne !", code: ':root {\n  --principale: purple;\n}\nh1 { color: var(--principale); }\nbutton { background: var(--principale); }', lang: "css" },
      exos: [
        { t: "qcm", q: "Comment commence le nom d'une variable CSS ?", choix: ["Par deux tirets : --", "Par un dollar : $", "Par @"], r: 0 },
        { t: "trou", q: "Utilise la variable", lang: "css", code: 'p {\n  color: ___(--texte);\n}', choix: ["var", "get", "use"], rep: ["var"] },
        { t: "qcm", q: "Que vise :root ?", choix: ["L'élément racine (toute la page)", "Les racines des arbres", "Le premier titre"], r: 0 },
        { t: "qcm", q: "Avantage des variables CSS ?", choix: ["Changer une couleur partout en une seule ligne", "La page charge plus vite", "Aucun"], r: 0 },
        { t: "html", q: "Crée la variable --principale (la couleur que tu veux) dans :root : le titre l'utilise déjà", depart: '<style>\n  :root {\n    \n  }\n  h1 { color: var(--principale); }\n</style>\n<h1>Mon thème</h1>', solution: '<style>\n  :root {\n    --principale: purple;\n  }\n  h1 { color: var(--principale); }\n</style>\n<h1>Mon thème</h1>',
          verif: (doc, o) => {
            const v = o.css(doc.documentElement).getPropertyValue("--principale").trim();
            return v ? true : "Écris --principale: purple; dans :root { }.";
          } }
      ] },
    { titre: "Un thème sombre",
      cours: { texte: "<code>@media (prefers-color-scheme: dark)</code> détecte si l'appareil est en <b>mode sombre</b>. Avec des variables, il suffit de changer leurs valeurs !", code: ':root { --fond: white; --texte: black; }\n@media (prefers-color-scheme: dark) {\n  :root { --fond: #111; --texte: white; }\n}\nbody { background: var(--fond); color: var(--texte); }', lang: "css" },
      exos: [
        { t: "qcm", q: "Que détecte prefers-color-scheme: dark ?", choix: ["Que l'appareil est réglé en mode sombre", "Qu'il fait nuit dehors", "Que l'écran est cassé"], r: 0 },
        { t: "trou", q: "Complète la règle du mode sombre", lang: "css", code: '@media (prefers-color-scheme: ___) {\n  :root { --fond: black; }\n}', choix: ["dark", "night", "black"], rep: ["dark"] },
        { t: "qcm", q: "Pourquoi les variables rendent le mode sombre facile ?", choix: ["On change seulement les valeurs des variables", "Elles sont noires", "Elles s'éteignent la nuit"], r: 0 },
        { t: "paires", paires: [["--fond", "variable de fond"], ["var(--fond)", "utiliser la variable"], ["prefers-color-scheme", "thème de l'appareil"], [":root", "toute la page"]] },
        { t: "html", q: "Écris une règle @media (prefers-color-scheme: dark) qui met le body en fond noir", depart: "<style>\n  body { background: white; }\n  \n</style>\n<p>Clair ou sombre ?</p>", solution: "<style>\n  body { background: white; }\n  @media (prefers-color-scheme: dark) {\n    body { background: black; }\n  }\n</style>\n<p>Clair ou sombre ?</p>",
          verif: (doc) => {
            for (const f of doc.styleSheets) {
              let regles = [];
              try { regles = [...f.cssRules]; } catch (e) { regles = []; }
              for (const r of regles) if (r.media && /prefers-color-scheme:\s*dark/.test(r.media.mediaText) && [...r.cssRules].some(x => /body|:root/.test(x.selectorText || ""))) return true;
            }
            return "Écris @media (prefers-color-scheme: dark) { body { background: black; } }";
          } }
      ] },
    { titre: "Calculer avec calc()",
      cours: { texte: "<code>calc()</code> fait des calculs en CSS, même en mélangeant les unités : <code>width: calc(100% - 40px)</code>.", code: '.contenu {\n  width: calc(100% - 200px);\n}\n.titre {\n  font-size: calc(1rem + 2vw);\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Que fait calc(100% - 50px) ?", choix: ["Toute la largeur moins 50 pixels", "50 % de la largeur", "Une erreur"], r: 0 },
        { t: "qcm", q: "Peut-on mélanger % et px dans calc ?", choix: ["Oui, c'est tout l'intérêt", "Non", "Seulement avec des variables"], r: 0 },
        { t: "trou", q: "La moitié de la largeur moins 10px", lang: "css", code: '.colonne {\n  width: ___(50% - 10px);\n}', choix: ["calc", "math", "compute"], rep: ["calc"] },
        { t: "qcm", q: "Dans calc, il faut des espaces autour de + et -. Lequel est correct ?", choix: ["calc(100% - 20px)", "calc(100%-20px)", "calc(100% -20px)"], r: 0, mono: true },
        { t: "html", q: "Donne à .boite une largeur de calc(100% - 40px)", depart: '<style>\n  .boite {\n    background: khaki;\n    \n  }\n</style>\n<div class="boite">Presque toute la largeur</div>', solution: '<style>\n  .boite {\n    background: khaki;\n    width: calc(100% - 40px);\n  }\n</style>\n<div class="boite">Presque toute la largeur</div>',
          verif: (doc) => {
            const b = doc.querySelector(".boite");
            if (!b) return "Garde la div .boite.";
            const diff = doc.body.getBoundingClientRect().width - b.getBoundingClientRect().width;
            return Math.abs(diff - 40) < 2 ? true : "Écris width: calc(100% - 40px);";
          } }
      ] },
    { titre: "Projet : un thème perso",
      cours: { texte: "On assemble : des variables pour toutes les couleurs, utilisées partout. Pour changer de thème, on ne touche qu'aux variables !", code: ':root {\n  --fond: #fdf6ff;\n  --texte: #2b2540;\n  --accent: #7c4dff;\n}\nbody { background: var(--fond); color: var(--texte); }\na, h1 { color: var(--accent); }\nbutton { background: var(--accent); color: white; }', lang: "css" },
      exos: [
        { t: "qcm", q: "Combien de lignes faut-il changer pour une nouvelle couleur d'accent ?", choix: ["Une seule (--accent)", "Toutes les règles", "Aucune"], r: 0 },
        { t: "trou", q: "Utilise la couleur d'accent pour les liens", lang: "css", code: 'a {\n  color: var(___);\n}', choix: ["--accent", "accent", "$accent"], rep: ["--accent"] },
        { t: "qcm", q: "Que se passe-t-il si la variable n'existe pas ?", choix: ["La propriété est ignorée", "La page plante", "Elle devient noire forcément"], r: 0 },
        { t: "qcm", q: "Peut-on donner une valeur de secours : var(--x, red) ?", choix: ["Oui : red si --x n'existe pas", "Non", "Seulement pour les nombres"], r: 0 },
        { t: "html", q: "Crée --fond dans :root (la couleur que tu veux) et utilise-la pour le fond du body", depart: "<style>\n  :root {\n    \n  }\n  body {\n    \n  }\n</style>\n<p>Mon thème</p>", solution: "<style>\n  :root {\n    --fond: lavender;\n  }\n  body {\n    background: var(--fond);\n  }\n</style>\n<p>Mon thème</p>",
          verif: (doc, o) => {
            if (!o.css(doc.documentElement).getPropertyValue("--fond").trim()) return "Crée la variable --fond dans :root.";
            const n = o.rgb(o.css(doc.body).backgroundColor);
            return n.length === 3 || (n.length === 4 && n[3] > 0) ? true : "Utilise la variable : body { background: var(--fond); }";
          } }
      ] }
  ] },
  // ───────────── UNITÉ 20 ─────────────
  { titre: "Accessibilité", desc: "Une page pour tout le monde", lecons: [
    { titre: "Des images bien décrites",
      cours: { texte: "Les personnes aveugles utilisent un <b>lecteur d'écran</b> qui lit la page à voix haute. Il lit l'attribut <code>alt</code> des images : il doit décrire ce qu'on voit. Pour une image juste décorative : <code>alt=\"\"</code>.", code: '<img src="podium.jpg" alt="Bip sur la première marche du podium">\n<img src="vague-deco.svg" alt="">' },
      exos: [
        { t: "qcm", q: "Quel alt est le plus utile ?", choix: ['alt="Un chat roux qui dort sur un clavier"', 'alt="image"', 'alt="photo123.jpg"'], r: 0, mono: true },
        { t: "qcm", q: "Pour une image purement décorative, on met…", choix: ['alt="" (vide)', "Pas d'alt du tout", 'alt="décoration"'], r: 0 },
        { t: "qcm", q: "Qui lit l'attribut alt ?", choix: ["Les lecteurs d'écran (et les moteurs de recherche)", "Personne", "Seulement le développeur"], r: 0 },
        { t: "trou", q: "Décris l'image", code: '<img src="trophee.png" ___="Une coupe dorée">', choix: ["alt", "title", "desc"], rep: ["alt"] },
        { t: "html", q: "Ajoute un alt qui décrit chacune des 2 images (pas de alt vide)", depart: '<img src="robot.png">\n<img src="chat.png">', solution: '<img src="robot.png" alt="Un robot violet">\n<img src="chat.png" alt="Un chat qui dort">',
          verif: (doc) => {
            const imgs = [...doc.querySelectorAll("img")];
            if (imgs.length < 2) return "Garde les 2 images.";
            return imgs.every(i => (i.getAttribute("alt") || "").trim().length >= 3) ? true : "Chaque image doit avoir un alt qui la décrit (au moins quelques mots).";
          } }
      ] },
    { titre: "Des boutons qu'on comprend",
      cours: { texte: "Un bouton avec seulement une icône (🔍, ✖) n'a pas de texte à lire : on lui ajoute <code>aria-label=\"Rechercher\"</code>.<br>Et chaque champ a son <code>&lt;label&gt;</code>.", code: '<button aria-label="Fermer">✖</button>\n<label for="r">Recherche</label>\n<input id="r">' },
      exos: [
        { t: "qcm", q: "À quoi sert aria-label ?", choix: ["Donner un nom lisible à un élément sans texte", "Changer la couleur", "Cacher le bouton"], r: 0 },
        { t: "trou", q: "Donne un nom au bouton-icône", code: '<button ___="Menu">☰</button>', choix: ["aria-label", "alt", "name"], rep: ["aria-label"] },
        { t: "qcm", q: "Pourquoi un <label> pour chaque champ ?", choix: ["On sait à quoi sert le champ (et cliquer dessus l'active)", "C'est plus joli", "C'est inutile"], r: 0 },
        { t: "qcm", q: "Que lit un lecteur d'écran pour <button>✖</button> sans aria-label ?", choix: ["Quelque chose comme « bouton, croix » : pas clair", "« Fermer »", "Rien du tout"], r: 0 },
        { t: "html", q: "Ajoute aria-label=\"Rechercher\" au bouton 🔍", depart: "<button>🔍</button>", solution: '<button aria-label="Rechercher">🔍</button>',
          verif: (doc) => {
            const b = doc.querySelector("button");
            if (!b) return "Garde le bouton.";
            return /recherch/i.test(b.getAttribute("aria-label") || "") ? true : "Ajoute aria-label=\"Rechercher\".";
          } }
      ] },
    { titre: "Contraste et lisibilité",
      cours: { texte: "Un texte gris clair sur fond blanc est dur à lire ! Il faut un bon <b>contraste</b> entre le texte et le fond, une taille suffisante, et ne pas tout faire passer par la couleur (ajoute aussi un mot ou une icône).", code: '.bon { color: #222; background: white; }\n.mauvais { color: #ccc; background: white; } /* trop pâle ! */' },
      exos: [
        { t: "qcm", q: "Lequel se lit le mieux ?", choix: ["Texte noir sur fond blanc", "Texte jaune sur fond blanc", "Texte gris clair sur fond gris"], r: 0 },
        { t: "qcm", q: "Pourquoi ne pas dire seulement « les champs en rouge sont faux » ?", choix: ["Certaines personnes ne distinguent pas bien le rouge", "Le rouge est interdit", "C'est trop long"], r: 0 },
        { t: "qcm", q: "Quelle taille minimum pour un texte courant ?", choix: ["Environ 16px", "8px", "4px"], r: 0 },
        { t: "paires", paires: [["contraste", "différence entre texte et fond"], ["alt", "description d'image"], ["aria-label", "nom d'un bouton-icône"], ["label", "nom d'un champ"]] },
        { t: "html", q: "Corrige .pale : mets son texte en couleur foncée (#222)", depart: '<style>\n  .pale {\n    color: #ddd;\n  }\n</style>\n<p class="pale">Est-ce que tu me lis bien ?</p>', solution: '<style>\n  .pale {\n    color: #222;\n  }\n</style>\n<p class="pale">Est-ce que tu me lis bien ?</p>',
          verif: (doc, o) => {
            const p = doc.querySelector(".pale");
            if (!p) return "Garde le paragraphe .pale.";
            const [r, g, b] = o.rgb(o.css(p).color);
            return (r + g + b) / 3 < 90 ? true : "Le texte est encore trop clair : mets color: #222;";
          } }
      ] },
    { titre: "Des titres bien rangés",
      cours: { texte: "Les lecteurs d'écran permettent de sauter de titre en titre : il faut un seul <code>&lt;h1&gt;</code>, puis des <code>&lt;h2&gt;</code>, des <code>&lt;h3&gt;</code>… dans l'ordre, sans sauter de niveau.<br>Et la langue de la page : <code>&lt;html lang=\"fr\"&gt;</code>.", code: '<html lang="fr">\n<h1>Mon site</h1>\n<h2>Mes jeux</h2>\n<h3>Jeu de course</h3>\n<h2>Contact</h2>' },
      exos: [
        { t: "qcm", q: "Combien de <h1> par page, idéalement ?", choix: ["Un seul", "Autant qu'on veut", "Aucun"], r: 0 },
        { t: "qcm", q: "Après un <h2>, le sous-titre suivant est…", choix: ["<h3>", "<h5>", "<h1>"], r: 0, mono: true },
        { t: "trou", q: "Dis que la page est en français", code: '<html ___="fr">', choix: ["lang", "langue", "country"], rep: ["lang"] },
        { t: "qcm", q: "Pourquoi indiquer lang=\"fr\" ?", choix: ["Le lecteur d'écran prononce avec le bon accent", "Pour traduire la page", "C'est décoratif"], r: 0 },
        { t: "ordre", q: "Remets les titres dans le bon ordre", lignes: true, rep: ["<h1>Mon blog</h1>", "<h2>Articles</h2>", "<h3>Mon premier article</h3>"] }
      ] }
  ] },
  // ───────────── UNITÉ 21 ─────────────
  { titre: "Médias et dessins", desc: "iframe et SVG", lecons: [
    { titre: "Intégrer avec iframe",
      cours: { texte: "<code>&lt;iframe src=\"…\"&gt;</code> affiche une autre page <b>dans</b> ta page (une vidéo, une carte…). Ajoute toujours un <code>title</code> pour l'accessibilité.", code: '<iframe src="mini-jeu.html" title="Mon mini-jeu" width="400" height="300"></iframe>' },
      exos: [
        { t: "qcm", q: "Que fait <iframe> ?", choix: ["Affiche une autre page dans la page", "Crée un cadre photo", "Crée un formulaire"], r: 0 },
        { t: "trou", q: "Donne l'adresse de la page à afficher", code: '<iframe ___="carte.html" title="Carte"></iframe>', choix: ["src", "href", "link"], rep: ["src"] },
        { t: "qcm", q: "Pourquoi ajouter title à un iframe ?", choix: ["Pour dire au lecteur d'écran ce qu'il contient", "Pour lui donner un titre en gros", "Ça ne sert à rien"], r: 0 },
        { t: "qcm", q: "Certains sites refusent d'être mis dans un iframe. Pourquoi ?", choix: ["Pour la sécurité (éviter les pièges)", "Ils sont trop grands", "Par hasard"], r: 0 },
        { t: "html", q: "Crée un <iframe> avec un src et un title", depart: "", solution: '<iframe src="jeu.html" title="Mon jeu" width="300" height="200"></iframe>',
          verif: (doc) => {
            const f = doc.querySelector("iframe");
            if (!f) return "Il faut un <iframe>.";
            if (!f.getAttribute("src")) return "Ajoute un src.";
            return (f.getAttribute("title") || "").trim() ? true : "Ajoute un title qui décrit le contenu.";
          } }
      ] },
    { titre: "Dessiner en SVG",
      cours: { texte: "<code>&lt;svg&gt;</code> dessine des formes avec du code : <code>&lt;circle&gt;</code> (cercle), <code>&lt;rect&gt;</code> (rectangle), <code>&lt;line&gt;</code> (trait). Les dessins restent nets même zoomés !", code: '<svg width="120" height="120">\n  <circle cx="60" cy="60" r="50" fill="gold" />\n  <rect x="40" y="40" width="40" height="40" fill="purple" />\n</svg>' },
      exos: [
        { t: "paires", paires: [["<circle>", "cercle"], ["<rect>", "rectangle"], ["<line>", "trait"], ["fill", "couleur de remplissage"]] },
        { t: "qcm", q: "Dans <circle cx=\"60\" cy=\"60\" r=\"50\">, que veut dire r ?", choix: ["Le rayon", "Le rouge", "La rotation"], r: 0 },
        { t: "trou", q: "Colore le rectangle en bleu", code: '<rect width="50" height="30" ___="blue" />', choix: ["fill", "color", "background"], rep: ["fill"] },
        { t: "qcm", q: "Avantage du SVG sur une photo ?", choix: ["Il reste net quand on zoome", "Il est toujours en couleur", "Aucun"], r: 0 },
        { t: "html", q: "Dans un <svg>, dessine un <circle> avec un rayon r", depart: '<svg width="120" height="120">\n  \n</svg>', solution: '<svg width="120" height="120">\n  <circle cx="60" cy="60" r="40" fill="tomato" />\n</svg>',
          verif: (doc) => {
            const c = doc.querySelector("svg circle");
            if (!c) return "Ajoute un <circle> dans le <svg>.";
            return parseFloat(c.getAttribute("r")) > 0 ? true : "Donne un rayon : r=\"40\".";
          } }
      ] },
    { titre: "Projet : un logo en SVG",
      cours: { texte: "On combine des formes SVG pour faire un logo : un cercle de fond, et du texte avec <code>&lt;text&gt;</code>.", code: '<svg width="200" height="200">\n  <circle cx="100" cy="100" r="90" fill="#7c4dff" />\n  <text x="100" y="115" font-size="40" text-anchor="middle" fill="white">Bip</text>\n</svg>' },
      exos: [
        { t: "qcm", q: "Quelle balise écrit du texte dans un SVG ?", choix: ["<text>", "<p>", "<label>"], r: 0, mono: true },
        { t: "qcm", q: "Que fait text-anchor=\"middle\" ?", choix: ["Centre le texte sur la position x", "Met le texte en gras", "Cache le texte"], r: 0 },
        { t: "qcm", q: "Dans un SVG, la forme écrite en dernier est…", choix: ["Par-dessus les autres", "Dessous", "Invisible"], r: 0 },
        { t: "trou", q: "Écris le texte en blanc", code: '<text x="50" y="50" ___="white">Logo</text>', choix: ["fill", "color", "stroke-width"], rep: ["fill"] },
        { t: "html", q: "Crée un <svg> avec un <circle> et un <text>", depart: "", solution: '<svg width="200" height="200">\n  <circle cx="100" cy="100" r="90" fill="#7c4dff" />\n  <text x="100" y="115" font-size="40" text-anchor="middle" fill="white">Moi</text>\n</svg>',
          verif: (doc) => {
            const s = doc.querySelector("svg");
            if (!s) return "Il faut un <svg>.";
            if (!s.querySelector("circle")) return "Ajoute un <circle>.";
            const t = s.querySelector("text");
            return t && t.textContent.trim() ? true : "Ajoute un <text> avec du texte.";
          } }
      ] }
  ] },
  // ───────────── UNITÉ 22 ─────────────
  { titre: "Projets", desc: "De vrais morceaux de site", lecons: [
    { titre: "Un bouton stylé",
      cours: { texte: "Un beau bouton : couleur, coins arrondis, ombre, et un effet au survol avec une transition.", code: '.btn {\n  background: #7c4dff;\n  color: white;\n  border: none;\n  padding: 12px 24px;\n  border-radius: 12px;\n  box-shadow: 0 4px 0 #5b2ee0;\n  transition: transform 0.1s;\n}\n.btn:hover {\n  transform: translateY(-2px);\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Que fait border: none sur un bouton ?", choix: ["Enlève la bordure par défaut", "Cache le bouton", "Arrondit les coins"], r: 0 },
        { t: "qcm", q: "Que fait translateY(-2px) au survol ?", choix: ["Le bouton monte un peu", "Il descend", "Il tourne"], r: 0 },
        { t: "trou", q: "Change le curseur en petite main", lang: "css", code: '.btn {\n  cursor: ___;\n}', choix: ["pointer", "hand", "click"], rep: ["pointer"] },
        { t: "ordre", q: "Remets le bouton dans l'ordre", lignes: true, rep: [".btn {", "  background: purple;", "  color: white;", "  border-radius: 12px;", "}"] },
        { t: "html", q: "Style .btn : un fond de couleur (background), des coins arrondis (border-radius) et pas de bordure (border: none)", depart: '<style>\n  .btn {\n    padding: 12px 24px;\n    \n  }\n</style>\n<button class="btn">Jouer</button>', solution: '<style>\n  .btn {\n    padding: 12px 24px;\n    background: #7c4dff;\n    color: white;\n    border: none;\n    border-radius: 12px;\n  }\n</style>\n<button class="btn">Jouer</button>',
          verif: (doc, o) => {
            const b = doc.querySelector(".btn");
            if (!b) return "Garde le bouton .btn.";
            const s = o.css(b);
            if (s.borderTopStyle !== "none") return "Ajoute border: none;";
            if (!(parseFloat(s.borderTopLeftRadius) > 0)) return "Ajoute border-radius: 12px;";
            const fond = o.rgb(s.backgroundColor);
            return fond.length === 3 || fond[3] > 0 ? true : "Ajoute une couleur de fond : background: #7c4dff;";
          } }
      ] },
    { titre: "Un menu de navigation",
      cours: { texte: "Un menu : une liste de liens <code>&lt;ul&gt;</code> dans un <code>&lt;nav&gt;</code>, mise en ligne avec flexbox, sans puces.", code: 'nav ul {\n  display: flex;\n  gap: 20px;\n  list-style: none;\n  padding: 0;\n}\nnav a {\n  text-decoration: none;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Que fait list-style: none ?", choix: ["Enlève les puces de la liste", "Cache la liste", "Met la liste en ligne"], r: 0 },
        { t: "qcm", q: "Pourquoi mettre les liens dans une liste <ul> ?", choix: ["C'est une liste de destinations : les lecteurs d'écran comptent les liens", "C'est obligatoire", "Pour les puces"], r: 0 },
        { t: "trou", q: "Mets les liens côte à côte", lang: "css", code: 'nav ul {\n  display: ___;\n}', choix: ["flex", "inline", "row"], rep: ["flex"] },
        { t: "ordre", q: "Remets le menu dans l'ordre", lignes: true, rep: ["<nav>", "  <ul>", '    <li><a href="#">Accueil</a></li>', '    <li><a href="#jeux">Jeux</a></li>', "  </ul>", "</nav>"] },
        { t: "html", q: "Dans le style, mets la liste du nav en display: flex et sans puces (list-style: none)", depart: '<style>\n  nav ul {\n    \n  }\n</style>\n<nav>\n  <ul>\n    <li><a href="#">Accueil</a></li>\n    <li><a href="#">Jeux</a></li>\n    <li><a href="#">Contact</a></li>\n  </ul>\n</nav>', solution: '<style>\n  nav ul {\n    display: flex;\n    gap: 20px;\n    list-style: none;\n  }\n</style>\n<nav>\n  <ul>\n    <li><a href="#">Accueil</a></li>\n    <li><a href="#">Jeux</a></li>\n    <li><a href="#">Contact</a></li>\n  </ul>\n</nav>',
          verif: (doc, o) => {
            const u = doc.querySelector("nav ul");
            if (!u) return "Garde le menu.";
            const s = o.css(u);
            if (s.display !== "flex") return "Ajoute display: flex;";
            return s.listStyleType === "none" ? true : "Ajoute list-style: none;";
          } }
      ] },
    { titre: "Une carte de produit",
      cours: { texte: "Une carte : une image, un titre, un prix et un bouton, dans une boîte arrondie avec une ombre.", code: '<div class="produit">\n  <img src="casque.png" alt="Casque audio violet">\n  <h3>Casque Bip</h3>\n  <p class="prix">29 €</p>\n  <button>Ajouter</button>\n</div>' },
      exos: [
        { t: "qcm", q: "Pourquoi une classe .produit sur la carte ?", choix: ["Pour la styler et réutiliser le style sur toutes les cartes", "C'est obligatoire", "Pour la cacher"], r: 0 },
        { t: "trou", q: "Arrondis la carte", lang: "css", code: '.produit {\n  ___: 16px;\n}', choix: ["border-radius", "radius", "round"], rep: ["border-radius"] },
        { t: "qcm", q: "Comment afficher plein de cartes en grille qui s'adapte ?", choix: ["display: grid + repeat(auto-fill, minmax(200px, 1fr))", "Des <br>", "Un tableau HTML"], r: 0 },
        { t: "ordre", q: "Remets la carte dans l'ordre", lignes: true, rep: ['<div class="produit">', '  <img src="jeu.png" alt="Boîte du jeu">', "  <h3>Super jeu</h3>", '  <p class="prix">15 €</p>', "</div>"] },
        { t: "html", q: "Crée une div .produit qui contient une <img> (avec alt), un <h3> et un <button>", depart: "", solution: '<div class="produit">\n  <img src="casque.png" alt="Casque audio">\n  <h3>Casque Bip</h3>\n  <button>Ajouter</button>\n</div>',
          verif: (doc) => {
            const p = doc.querySelector(".produit");
            if (!p) return "Il faut une div class=\"produit\".";
            const i = p.querySelector("img");
            if (!i || !(i.getAttribute("alt") || "").trim()) return "Ajoute une <img> avec un alt dans la carte.";
            if (!p.querySelector("h3")) return "Ajoute un <h3>.";
            return p.querySelector("button") ? true : "Ajoute un <button>.";
          } }
      ] },
    { titre: "Une galerie photo",
      cours: { texte: "Une galerie : une grille qui s'adapte, des images toutes de la même taille grâce à <code>object-fit: cover</code>.", code: '.galerie {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));\n  gap: 8px;\n}\n.galerie img {\n  width: 100%;\n  height: 120px;\n  object-fit: cover;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Que fait object-fit: cover ?", choix: ["L'image remplit son cadre sans être déformée (quitte à être rognée)", "L'image est déformée", "L'image est cachée"], r: 0 },
        { t: "trou", q: "Images sans déformation", lang: "css", code: 'img {\n  object-fit: ___;\n}', choix: ["cover", "fill", "stretch"], rep: ["cover"] },
        { t: "qcm", q: "Pourquoi minmax(120px, 1fr) ?", choix: ["Des colonnes d'au moins 120 px, autant que possible", "Exactement 120 colonnes", "Une seule colonne"], r: 0 },
        { t: "paires", paires: [["object-fit: cover", "remplir sans déformer"], ["gap", "espace entre les photos"], ["auto-fill", "autant de colonnes que possible"], ["alt", "description"]] },
        { t: "html", q: "Mets la .galerie en grille (display: grid) et les images en object-fit: cover", depart: '<style>\n  .galerie {\n    gap: 8px;\n    \n  }\n  .galerie img {\n    width: 100%;\n    height: 80px;\n    \n  }\n</style>\n<div class="galerie">\n  <img src="a.jpg" alt="Photo A">\n  <img src="b.jpg" alt="Photo B">\n</div>', solution: '<style>\n  .galerie {\n    gap: 8px;\n    display: grid;\n    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));\n  }\n  .galerie img {\n    width: 100%;\n    height: 80px;\n    object-fit: cover;\n  }\n</style>\n<div class="galerie">\n  <img src="a.jpg" alt="Photo A">\n  <img src="b.jpg" alt="Photo B">\n</div>',
          verif: (doc, o) => {
            const g = doc.querySelector(".galerie");
            if (!g) return "Garde la .galerie.";
            if (o.css(g).display !== "grid") return "Ajoute display: grid; à .galerie.";
            const i = g.querySelector("img");
            return i && o.css(i).objectFit === "cover" ? true : "Ajoute object-fit: cover; aux images.";
          } }
      ] },
    { titre: "Une barre de progression",
      cours: { texte: "Une barre de progression : une boîte grise, et dedans une boîte colorée dont la <b>largeur en %</b> montre l'avancement.", code: '<div class="barre"><div class="rempli" style="width: 70%"></div></div>\n<style>\n  .barre { height: 16px; background: #eee; border-radius: 99px; overflow: hidden; }\n  .rempli { height: 100%; background: limegreen; }\n</style>' },
      exos: [
        { t: "qcm", q: "Qu'est-ce qui montre l'avancement ?", choix: ["La largeur en % de la boîte intérieure", "La couleur", "La hauteur"], r: 0 },
        { t: "qcm", q: "Pourquoi overflow: hidden sur la barre ?", choix: ["Pour que l'intérieur garde les coins arrondis", "Pour cacher la barre", "Pour l'animer"], r: 0 },
        { t: "trou", q: "Barre remplie aux trois quarts", code: '<div class="rempli" style="width: ___"></div>', choix: ["75%", "3/4", "0.75"], rep: ["75%"] },
        { t: "qcm", q: "Il existe aussi une balise toute prête. Laquelle ?", choix: ["<progress>", "<bar>", "<loading>"], r: 0, mono: true },
        { t: "html", q: "Remplis la .barre à 40% : donne à .rempli une largeur de 40%", depart: '<style>\n  .barre { height: 16px; background: #eee; }\n  .rempli {\n    height: 100%;\n    background: limegreen;\n    \n  }\n</style>\n<div class="barre"><div class="rempli"></div></div>', solution: '<style>\n  .barre { height: 16px; background: #eee; }\n  .rempli {\n    height: 100%;\n    background: limegreen;\n    width: 40%;\n  }\n</style>\n<div class="barre"><div class="rempli"></div></div>',
          verif: (doc) => {
            const b = doc.querySelector(".barre"), r = doc.querySelector(".rempli");
            if (!b || !r) return "Garde la .barre et son .rempli.";
            const p = r.getBoundingClientRect().width / b.getBoundingClientRect().width;
            return p > 0.37 && p < 0.43 ? true : "La barre doit être remplie à 40 % : width: 40%;";
          } }
      ] },
    { titre: "Un formulaire de contact",
      cours: { texte: "Un formulaire de contact complet : des <code>&lt;label&gt;</code> reliés, un champ e-mail obligatoire, une zone de message et un bouton.", code: '<form>\n  <label for="nom">Pseudo</label>\n  <input id="nom" required>\n  <label for="mail">E-mail</label>\n  <input id="mail" type="email" required>\n  <label for="msg">Message</label>\n  <textarea id="msg"></textarea>\n  <button>Envoyer</button>\n</form>' },
      exos: [
        { t: "qcm", q: "Quel type pour une adresse e-mail ?", choix: ['type="email"', 'type="mail"', 'type="text@"'], r: 0, mono: true },
        { t: "qcm", q: "Que fait le navigateur si un champ required est vide ?", choix: ["Il bloque l'envoi et affiche un message", "Il envoie quand même", "Il plante"], r: 0 },
        { t: "trou", q: "Une grande zone pour le message", code: '<___ id="msg"></textarea>', choix: ["textarea", "input", "message"], rep: ["textarea"] },
        { t: "qcm", q: "Un formulaire de contact sur un vrai site envoie les messages…", choix: ["À un serveur (il faut un programme côté serveur)", "Tout seul par magie", "Dans le localStorage"], r: 0 },
        { t: "html", q: "Crée un <form> avec un input type=\"email\" obligatoire (required), un <textarea> et un <button>", depart: "", solution: '<form>\n  <label for="mail">E-mail</label>\n  <input id="mail" type="email" required>\n  <label for="msg">Message</label>\n  <textarea id="msg"></textarea>\n  <button>Envoyer</button>\n</form>',
          verif: (doc) => {
            const f = doc.querySelector("form");
            if (!f) return "Il faut un <form>.";
            const e = f.querySelector('input[type="email"]');
            if (!e) return "Ajoute un <input type=\"email\">.";
            if (!e.required) return "Rends le champ e-mail obligatoire avec required.";
            if (!f.querySelector("textarea")) return "Ajoute un <textarea>.";
            return f.querySelector("button") ? true : "Ajoute un <button>.";
          } }
      ] },
    { titre: "Une page de profil",
      cours: { texte: "Une page de profil : un en-tête avec un avatar rond, un nom, une petite bio, et des badges.", code: '<header class="profil">\n  <img class="avatar" src="moi.png" alt="Mon avatar">\n  <h1>Neo</h1>\n  <p>Codeur depuis 2026</p>\n  <span class="badge">Python</span>\n</header>\n<style>\n  .avatar { width: 100px; border-radius: 50%; }\n  .badge { background: gold; padding: 4px 10px; border-radius: 99px; }\n</style>' },
      exos: [
        { t: "qcm", q: "Comment rendre l'avatar rond ?", choix: ["border-radius: 50%", "shape: round", "avatar: circle"], r: 0, mono: true },
        { t: "qcm", q: "Que fait border-radius: 99px sur un badge ?", choix: ["Des bords complètement arrondis, en forme de pilule", "Un cercle de 99 px", "Rien"], r: 0 },
        { t: "trou", q: "Le badge reste dans la ligne mais avec du padding", lang: "css", code: '.badge {\n  display: ___;\n}', choix: ["inline-block", "block", "none"], rep: ["inline-block"] },
        { t: "qcm", q: "Que ne faut-il PAS mettre sur une page de profil publique ?", choix: ["Son adresse, son vrai nom complet ou son téléphone", "Son pseudo", "Ses jeux préférés"], r: 0, expl: "Sur internet, on garde ses infos personnelles pour soi !" },
        { t: "html", q: "Crée une <img class=\"avatar\"> (avec alt) toute ronde (border-radius: 50%)", depart: "<style>\n  .avatar {\n    width: 100px;\n    \n  }\n</style>\n", solution: '<style>\n  .avatar {\n    width: 100px;\n    border-radius: 50%;\n  }\n</style>\n<img class="avatar" src="moi.png" alt="Mon avatar">',
          verif: (doc, o) => {
            const i = doc.querySelector("img.avatar");
            if (!i) return "Ajoute <img class=\"avatar\" src=\"moi.png\" alt=\"Mon avatar\">.";
            if (!(i.getAttribute("alt") || "").trim()) return "Ajoute un alt à l'avatar.";
            return /50%/.test(o.css(i).borderTopLeftRadius) || parseFloat(o.css(i).borderTopLeftRadius) >= 50 ? true : "Arrondis-le : border-radius: 50%;";
          } }
      ] },
    { titre: "Une page d'accueil complète",
      cours: { texte: "On assemble tout : header avec menu, une grande bannière en dégradé, une grille de cartes, et un footer. C'est la base de presque tous les sites !", code: '<header>…menu…</header>\n<section class="banniere">\n  <h1>Bienvenue !</h1>\n  <a class="btn" href="#jeux">Découvrir</a>\n</section>\n<main class="cartes">…</main>\n<footer>Fait avec ❤️</footer>' },
      exos: [
        { t: "qcm", q: "Dans quel ordre trouve-t-on souvent ces parties ?", choix: ["header, bannière, contenu, footer", "footer, header, contenu", "contenu, footer, header"], r: 0 },
        { t: "qcm", q: "Que met-on souvent dans une bannière d'accueil ?", choix: ["Un grand titre et un bouton d'action", "Le pied de page", "Les mentions légales"], r: 0 },
        { t: "ordre", q: "Remets la page d'accueil dans l'ordre", lignes: true, rep: ["<header>Menu</header>", '<section class="banniere">Bienvenue</section>', "<main>Contenu</main>", "<footer>Fin</footer>"] },
        { t: "qcm", q: "Pour que la page marche sur téléphone, il faut…", choix: ["La balise meta viewport + des images fluides + des @media", "Rien de spécial", "Une page séparée pour chaque téléphone"], r: 0 },
        { t: "html", q: "Crée un <header>, une <section class=\"banniere\"> avec un <h1>, et un <footer>", depart: "", solution: '<header>Mon site</header>\n<section class="banniere">\n  <h1>Bienvenue !</h1>\n</section>\n<footer>Fait par moi</footer>',
          verif: (doc) => {
            const h = doc.querySelector("header"), b = doc.querySelector("section.banniere"), f = doc.querySelector("footer");
            if (!h) return "Ajoute un <header>.";
            if (!b) return "Ajoute une <section class=\"banniere\">.";
            if (!b.querySelector("h1")) return "Mets un <h1> dans la bannière.";
            if (!f) return "Ajoute un <footer>.";
            const avant = (a, c) => !!(a.compareDocumentPosition(c) & 4);
            return avant(h, b) && avant(b, f) ? true : "Dans l'ordre : header, bannière, puis footer.";
          } }
      ] }
  ] },
  // ───────────── UNITÉ 23 ─────────────
  { titre: "Grands défis", desc: "Les classiques des intégrateurs", lecons: [
    { titre: "Centrer au milieu de l'écran",
      cours: { texte: "LE grand classique : centrer quelque chose au milieu, dans les deux sens. Deux solutions modernes : flexbox (<code>justify-content</code> + <code>align-items</code>) ou grid (<code>place-items</code>).", code: '.ecran {\n  min-height: 100vh;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Avec flexbox, quelles propriétés centrent dans les deux sens ?", choix: ["justify-content: center + align-items: center", "text-align: center", "margin: center"], r: 0 },
        { t: "qcm", q: "Pourquoi min-height: 100vh ?", choix: ["Pour que la boîte fasse au moins toute la hauteur de l'écran", "Pour cacher le défilement", "Pour centrer le texte"], r: 0 },
        { t: "trou", q: "Centre avec grid", lang: "css", code: '.ecran {\n  display: grid;\n  ___: center;\n}', choix: ["place-items", "align", "center-items"], rep: ["place-items"] },
        { t: "qcm", q: "Lequel ne centre PAS verticalement ?", choix: ["text-align: center", "align-items: center", "place-items: center"], r: 0 },
        { t: "html", q: "Centre la .carte au milieu de .ecran avec flexbox (display: flex, justify-content: center, align-items: center)", depart: '<style>\n  .ecran {\n    height: 200px;\n    background: #eee;\n    \n  }\n  .carte { background: violet; padding: 20px; }\n</style>\n<div class="ecran"><div class="carte">Au centre</div></div>', solution: '<style>\n  .ecran {\n    height: 200px;\n    background: #eee;\n    display: flex;\n    justify-content: center;\n    align-items: center;\n  }\n  .carte { background: violet; padding: 20px; }\n</style>\n<div class="ecran"><div class="carte">Au centre</div></div>',
          verif: (doc) => {
            const e = doc.querySelector(".ecran"), c = doc.querySelector(".carte");
            if (!e || !c) return "Garde .ecran et sa .carte.";
            const re = e.getBoundingClientRect(), rc = c.getBoundingClientRect();
            const dx = Math.abs((rc.left + rc.width / 2) - (re.left + re.width / 2)), dy = Math.abs((rc.top + rc.height / 2) - (re.top + re.height / 2));
            return dx < 3 && dy < 3 ? true : "La carte n'est pas encore au milieu : display: flex; justify-content: center; align-items: center;";
          } }
      ] },
    { titre: "Le pied de page collé en bas",
      cours: { texte: "Problème : sur une page courte, le footer remonte au milieu de l'écran. Solution : le body en colonne flex sur toute la hauteur, et le main qui grandit (<code>flex: 1</code>).", code: 'body {\n  min-height: 100vh;\n  display: flex;\n  flex-direction: column;\n  margin: 0;\n}\nmain {\n  flex: 1;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Pourquoi flex: 1 sur le main ?", choix: ["Il prend toute la place libre et pousse le footer en bas", "Il devient plus petit", "Il passe en premier"], r: 0 },
        { t: "trou", q: "Empile header, main et footer", lang: "css", code: 'body {\n  display: flex;\n  flex-direction: ___;\n}', choix: ["column", "row", "vertical"], rep: ["column"] },
        { t: "qcm", q: "Que fait min-height: 100vh sur le body ?", choix: ["La page fait au moins toute la hauteur de l'écran", "Elle est coupée", "Rien"], r: 0 },
        { t: "ordre", q: "Remets la solution dans l'ordre", lignes: true, rep: ["body {", "  min-height: 100vh;", "  display: flex;", "  flex-direction: column;", "}", "main { flex: 1; }"] },
        { t: "html", q: "Fais grandir le main avec flex: 1 pour coller le footer en bas", depart: '<style>\n  body { margin: 0; min-height: 300px; display: flex; flex-direction: column; }\n  main {\n    \n  }\n  footer { background: #333; color: white; }\n</style>\n<main>Contenu court</main>\n<footer>Pied de page</footer>', solution: '<style>\n  body { margin: 0; min-height: 300px; display: flex; flex-direction: column; }\n  main {\n    flex: 1;\n  }\n  footer { background: #333; color: white; }\n</style>\n<main>Contenu court</main>\n<footer>Pied de page</footer>',
          verif: (doc, o) => {
            const m = doc.querySelector("main");
            if (!m) return "Garde le main.";
            return parseFloat(o.css(m).flexGrow) >= 1 ? true : "Écris flex: 1; dans main.";
          } }
      ] },
    { titre: "Un cercle parfait",
      cours: { texte: "Pour un cercle parfait : une boîte <b>carrée</b> (même largeur et hauteur, ou <code>aspect-ratio: 1</code>) + <code>border-radius: 50%</code>.", code: '.cercle {\n  width: 100px;\n  aspect-ratio: 1;\n  border-radius: 50%;\n  background: tomato;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Que donne border-radius: 50% sur un rectangle de 200 × 100 ?", choix: ["Un ovale", "Un cercle", "Un carré"], r: 0 },
        { t: "qcm", q: "Que fait aspect-ratio: 1 ?", choix: ["La hauteur = la largeur (un carré)", "La boîte disparaît", "Une seule colonne"], r: 0 },
        { t: "trou", q: "Rends la boîte ronde", lang: "css", code: '.pastille {\n  width: 50px;\n  height: 50px;\n  border-radius: ___;\n}', choix: ["50%", "100px", "round"], rep: ["50%"] },
        { t: "qcm", q: "Quel ratio pour une vidéo au format 16/9 ?", choix: ["aspect-ratio: 16 / 9", "aspect-ratio: 9", "ratio: video"], r: 0, mono: true },
        { t: "html", q: "Fais de .rond un cercle parfait de 80px (largeur, hauteur et border-radius)", depart: '<style>\n  .rond {\n    background: tomato;\n    \n  }\n</style>\n<div class="rond"></div>', solution: '<style>\n  .rond {\n    background: tomato;\n    width: 80px;\n    height: 80px;\n    border-radius: 50%;\n  }\n</style>\n<div class="rond"></div>',
          verif: (doc, o) => {
            const r = doc.querySelector(".rond");
            if (!r) return "Garde la div .rond.";
            const b = r.getBoundingClientRect();
            if (Math.abs(b.width - 80) > 1 || Math.abs(b.height - 80) > 1) return "Il faut 80px de large ET 80px de haut.";
            return /50%/.test(o.css(r).borderTopLeftRadius) || parseFloat(o.css(r).borderTopLeftRadius) >= 40 ? true : "Ajoute border-radius: 50%;";
          } }
      ] },
    { titre: "Une infobulle",
      cours: { texte: "Une <b>infobulle</b> qui apparaît au survol : un élément caché en <code>position: absolute</code> dans un parent <code>position: relative</code>, et <code>:hover</code> pour l'afficher.", code: '.aide { position: relative; }\n.bulle {\n  position: absolute;\n  bottom: 120%;\n  opacity: 0;\n  transition: opacity 0.2s;\n}\n.aide:hover .bulle {\n  opacity: 1;\n}', lang: "css" },
      exos: [
        { t: "qcm", q: "Que vise .aide:hover .bulle ?", choix: ["La bulle qui est dans .aide, quand la souris est sur .aide", "Toutes les bulles toujours", "Seulement .aide"], r: 0 },
        { t: "qcm", q: "Pourquoi opacity plutôt que display: none ?", choix: ["Pour pouvoir faire une transition en douceur", "C'est obligatoire", "Pour aller plus vite"], r: 0 },
        { t: "trou", q: "Montre la bulle au survol", lang: "css", code: '.aide___ .bulle {\n  opacity: 1;\n}', choix: [":hover", "::after", ".hover"], rep: [":hover"] },
        { t: "paires", paires: [["position: relative", "le repère"], ["position: absolute", "la bulle placée par rapport au repère"], [":hover", "au survol"], ["opacity: 0", "invisible"]] },
        { t: "html", q: "Cache la .bulle (opacity: 0) et écris une règle .aide:hover .bulle qui la montre (opacity: 1)", depart: '<style>\n  .aide { position: relative; display: inline-block; }\n  .bulle {\n    position: absolute;\n    bottom: 120%;\n    background: black;\n    color: white;\n    \n  }\n  \n</style>\n<span class="aide">❓<span class="bulle">Je suis une aide</span></span>', solution: '<style>\n  .aide { position: relative; display: inline-block; }\n  .bulle {\n    position: absolute;\n    bottom: 120%;\n    background: black;\n    color: white;\n    opacity: 0;\n  }\n  .aide:hover .bulle { opacity: 1; }\n</style>\n<span class="aide">❓<span class="bulle">Je suis une aide</span></span>',
          verif: (doc, o) => {
            const b = doc.querySelector(".bulle");
            if (!b) return "Garde la .bulle.";
            if (parseFloat(o.css(b).opacity) !== 0) return "Cache la bulle : opacity: 0;";
            for (const f of doc.styleSheets) {
              let regles = [];
              try { regles = [...f.cssRules]; } catch (e) { regles = []; }
              if (regles.some(r => /\.aide:hover\s+\.bulle/.test(r.selectorText || "") && r.style.opacity === "1")) return true;
            }
            return "Ajoute .aide:hover .bulle { opacity: 1; }";
          } }
      ] },
    { titre: "Le grand quiz final",
      cours: { texte: "Bravo, tu es au bout du cours HTML & CSS ! Ce dernier quiz mélange tout : balises, sélecteurs, boîtes, flexbox, grid, animations et accessibilité.", code: '<h1>Je sais faire des sites !</h1>' },
      exos: [
        { t: "paires", paires: [["<h1>", "grand titre"], ["display: flex", "côte à côte"], ["display: grid", "grille"], ["alt", "description d'image"]] },
        { t: "qcm", q: "Quel sélecteur vise l'élément qui a l'id menu ?", choix: ["#menu", ".menu", "menu"], r: 0, mono: true },
        { t: "qcm", q: "Pour une page lisible sur téléphone, il faut surtout…", choix: ["meta viewport, images fluides et @media", "Des couleurs vives", "Beaucoup d'animations"], r: 0 },
        { t: "qcm", q: "Quelle propriété fait passer un changement en douceur ?", choix: ["transition", "animation-name", "smooth"], r: 0, mono: true },
        { t: "html", q: "Dernier défi : crée un <h1>, et dans un <style>, donne-lui une couleur et text-align: center", depart: "", solution: "<style>\n  h1 { color: purple; text-align: center; }\n</style>\n<h1>J'ai fini !</h1>",
          verif: (doc, o) => {
            const h = doc.querySelector("h1");
            if (!h) return "Il faut un <h1>.";
            const s = o.css(h);
            if (s.textAlign !== "center") return "Ajoute text-align: center; au h1.";
            const [r, g, b] = o.rgb(s.color);
            return !(r === 34 && g === 34 && b === 34) ? true : "Donne une couleur au h1 (color: …).";
          } },
        { t: "qcm", q: "Et maintenant ?", choix: ["Je crée mon propre site !", "J'arrête tout", "Je ne sais pas"], r: 0, expl: "Le meilleur moyen de progresser : construire tes propres pages. 🎨" }
      ] }
  ] }
  ]
});
