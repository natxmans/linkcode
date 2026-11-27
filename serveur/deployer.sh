#!/bin/sh
# Met en ligne (ou met à jour) le serveur LinkCode (comptes + panel admin /admin/) sur alwaysdata, puis le redémarre.
# Lancer depuis Git Bash :  sh natx-code/serveur/deployer.sh
#
# Ce qui part : api.py, wsgi.py, admin/ (le panel, + une copie des leçons dans admin/cours/), LISEZMOI.md et les réglages (non secrets) → ~/natxcode-serveur
# Ce qui n'est JAMAIS touché en ligne : ~/natxcode-serveur/donnees/ (comptes, parties, clé secrète).
# Les autres applis du compte (~/chrysalide, ~/natx-serveur) ne sont pas touchées.
set -e
cd "$(dirname "$0")"

CLE="$HOME/.ssh/chrysalide_alwaysdata"
COMPTE="chrysalide@ssh-chrysalide.alwaysdata.net"
DOSSIER="natxcode-serveur"
ADRESSE="https://chrysalide.alwaysdata.net/natxcode"

# 1. pas de mise en ligne d'un fichier cassé
python -c "import ast; [ast.parse(open(f, encoding='utf-8').read()) for f in ('api.py', 'wsgi.py')]"
mkdir -p admin/cours && cp ../js/cours-*.js admin/cours/   # leçons du jeu pour la page « Leçons » du panel
for f in api.py wsgi.py reglages-alwaysdata.env LISEZMOI.md admin/index.html admin/admin.js admin/admin.css; do
  [ -f "$f" ] || { echo "Fichier manquant : $f"; exit 1; }
done

# 2. envoi des fichiers et redémarrage de l'appli (touch wsgi.py = touch-reload d'uWSGI)
tar -cf - api.py wsgi.py reglages-alwaysdata.env LISEZMOI.md admin |
  ssh -i "$CLE" -o BatchMode=yes "$COMPTE" "
    set -e
    mkdir -p ~/$DOSSIER/donnees
    chmod 700 ~/$DOSSIER/donnees
    tar -x -C ~/$DOSSIER
    mv -f ~/$DOSSIER/reglages-alwaysdata.env ~/$DOSSIER/reglages.env
    cd ~/$DOSSIER && python3 -c 'import api; api.connexion().close(); api.secret()' && echo 'Base et clé prêtes.'
    touch ~/$DOSSIER/wsgi.py
    echo 'Fichiers du serveur LinkCode à jour dans ~/$DOSSIER'"

# 3. vérification
sleep 3
echo "Vérification : $ADRESSE/api/sante"
if curl -fsS "$ADRESSE/api/sante"; then
  echo
  echo "Le serveur LinkCode répond. Panel admin : $ADRESSE/admin/"
else
  echo "Pas de réponse : le site « natxcode » est-il créé dans le panneau alwaysdata ? (voir LISEZMOI.md)"
  exit 1
fi
