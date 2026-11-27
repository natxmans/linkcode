# LinkCode 🤖

Apprends à coder quelques minutes par jour avec **Bip**, le petit robot violet !

👉 **Jouer : https://natxmans.github.io/linkcode/**

(L'ancienne adresse natxmans.github.io/natx-code renvoie ici, et la progression est gardée.)

## Les cours

| Cours | Leçons | Ce que tu apprends |
|---|---|---|
| 🐍 Python | 100 | print, variables, conditions, boucles, fonctions, textes, listes, dictionnaires, tuples et ensembles, erreurs (try/except), algorithmes (tri, recherche), modules, fichiers, classes, turtle, projets de jeux et grands défis |
| ⚡ JavaScript | 100 | console.log, let/const, conditions, boucles, tableaux, fonctions, objets, map/filter/reduce, le DOM, les événements, les erreurs, le temps (setTimeout), les classes, algorithmes, fetch et promesses, localStorage, projets et grands défis — ton code est exécuté pour de vrai |
| 🎨 HTML & CSS | 100 | balises, liens, images, listes, tableaux, formulaires, couleurs et dégradés, modèle de boîte, sélecteurs, flexbox, grid, responsive, animations, variables CSS et mode sombre, accessibilité, SVG, 8 projets (menu, galerie, carte produit…) et grands défis — aperçu en direct |

**300 leçons (100 par cours), 1 620 exercices** : quiz, remettre le code dans l'ordre, compléter les trous, associer des paires, écrire du code, deviner ce qu'affiche un programme, coder pour de vrai.

## 🧩 Ta page perso

Chaque leçon terminée te rapporte **un morceau de ta propre page web**. Chaque cours a ses 100 morceaux :
les 40 premières leçons construisent la page (titre, avatar, couleurs, mode sombre, mini-jeu, livre d'or, dé magique…),
les 60 suivantes ajoutent chacune un **autocollant** du cours dans ton album.

- **Un seul cours choisi** → ta page est faite pour ce cours (ses couleurs, son code, ses autocollants).
- **Deux ou trois cours choisis** → ta page **mélange** les cours : les morceaux de chacun s'assemblent sur une seule page.

Dans « Ma page », tu choisis les cours de ta page, tu la personnalises et tu peux la **télécharger**.

## Le jeu

- Apprends **plusieurs langages en même temps** (onglets de cours)
- ❤️ Vies, 🔥 série de jours, ⚡ XP et objectif du jour, 💎 gemmes
- 🎁 Coffres d'unité, 🏆 ligue de la semaine, 🏅 21 succès
- 🛒 Boutique et **garde-robe de Bip : 250 cosmétiques** — 45 couleurs, 68 chapeaux, 31 lunettes et masques, 26 accessoires de cou, 19 ailes, capes et queues, 28 objets à tenir, 21 effets, 12 écrans. Raretés commun → légendaire, boîte surprise, et 17 cosmétiques spéciaux à débloquer (finir un cours, séries, ligues…)
- 💪 Entraînement : corrige tes erreurs, express, défi chrono

## ☁️ Compte en ligne (facultatif)

Sans compte, ta progression reste dans ton navigateur et rien n'est envoyé sur Internet.
Avec un compte (Profil → Compte en ligne : **juste un pseudo et un mot de passe, pas d'e-mail ni de vrai nom**),
ta partie est sauvegardée sur le serveur LinkCode et tu la retrouves sur un autre appareil (PC, téléphone…).
Tu peux aussi recevoir des cadeaux de l'équipe, et supprimer ton compte quand tu veux.

## Les fichiers

- `index.html` — la page
- `style.css` — le style (clair et sombre)
- `js/cours-python.js`, `js/cours-javascript.js`, `js/cours-html.js` — le contenu des leçons
- `js/commun.js` — listes partagées (succès, tenues, morceaux de page, sauvegarde)
- `js/cosmetiques.js` — les cosmétiques de Bip (dessins SVG, raretés, boîte surprise, cosmétiques spéciaux)
- `js/app.js` — le moteur du jeu (et le compte en ligne)
- `admin.html` — renvoie vers le panel admin, sur le serveur (https://chrysalide.alwaysdata.net/natxcode/admin/)
- `outils.html`, `js/admin.js` — outils qui ne touchent que la partie d'un navigateur (vérificateur, leçons faites, sauvegarde)
- `serveur/` — le serveur des comptes et le panel admin (Python, voir `serveur/LISEZMOI.md`)
