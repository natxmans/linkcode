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
      ] }
  ] }
  ]
});
