# Serveur LinkCode

Comptes joueurs facultatifs (pseudo + mot de passe, **pas d'e-mail ni de vrai nom**), sauvegarde de la partie en ligne
(pour la retrouver sur un autre appareil), cadeaux et annonce envoyés par l'admin, et le **panel admin**
servi par le serveur lui-même : **https://chrysalide.alwaysdata.net/natxcode/admin/** — même fonctionnement que celui
de Natx Royale (identifiant + mot de passe, rôles, menu selon le rôle, journal, sauvegardes, état du serveur).

Python 3.9+ et sa bibliothèque standard seulement (WSGI + SQLite).

| Fichier | Rôle |
|---|---|
| `api.py` | tout le serveur (API du jeu + API admin + ligne de commande) |
| `wsgi.py` | point d'entrée pour l'hébergeur, lit `reglages.env` |
| `admin/` | le panel admin (`index.html`, `admin.js`, `admin.css` copié de Natx Royale) ; `admin/cours/` = copie des leçons faite par deployer.sh |
| `reglages-alwaysdata.env` | réglages non secrets (copiés en ligne sous le nom `reglages.env`) |
| `deployer.sh` | met en ligne / à jour par SSH, puis vérifie |
| `tests/test_api.py` | tests automatiques (`python -X utf8 natx-code/serveur/tests/test_api.py`) |
| `donnees/` | base `natxcode.db`, `secret.key`, `sauvegardes/` — **jamais publié ni écrasé** |

## 1. En local

```
python natx-code/serveur/api.py serve 8832 /natxcode
```
Puis, dans le jeu lancé en local, ouvrir la console et taper `localStorage.setItem('natxcode-api', 'http://127.0.0.1:8832/natxcode')`
(sinon le jeu local parle au vrai serveur). `localStorage.removeItem('natxcode-api')` pour revenir au vrai.

## 2. En ligne (alwaysdata, compte `chrysalide`)

Adresse : **https://chrysalide.alwaysdata.net/natxcode** — fichiers dans `~/natxcode-serveur`
(les autres applis du compte, `~/chrysalide` et `~/natx-serveur`, ne sont pas touchées).

1. `sh natx-code/serveur/deployer.sh` (envoie les fichiers, crée la base et la clé secrète, redémarre).
2. Une seule fois, dans le panneau alwaysdata → **Web → Sites → Ajouter un site** :
   - Adresse : `chrysalide.alwaysdata.net/natxcode`
   - Type : **Python WSGI** — Chemin de l'application : `natxcode-serveur/wsgi.py` — Répertoire de travail : `natxcode-serveur`
   - Paramètres supplémentaires uWSGI : `processes = 1`, `threads = 4`, `enable-threads`, `touch-reload = /home/chrysalide/natxcode-serveur/wsgi.py`
   - Onglet SSL : **Forcer le HTTPS**
3. Créer le compte admin (Nathan tape lui-même son mot de passe, 10 caractères ou plus) — le tout premier devient
   **super administrateur** ; les autres admins se créent ensuite dans le panel (page « Administrateurs ») :
   ```
   ssh -t -i ~/.ssh/chrysalide_alwaysdata chrysalide@ssh-chrysalide.alwaysdata.net "cd ~/natxcode-serveur && python3 api.py creer-admin nathan"
   ```
   La même commande sert à changer le mot de passe admin.
4. Vérifier : https://chrysalide.alwaysdata.net/natxcode/api/sante → `{"ok": true, …}`

Mises à jour suivantes : seulement l'étape 1.

## 3. Ce que garde le serveur

- `comptes` : pseudo, mot de passe haché (scrypt), partie (JSON de la sauvegarde du jeu, 150 Ko max), résumé pour l'admin
  (XP, leçons, série, gemmes), dates, blocage.
- `visites` : les jours où chaque compte a joué (pour « joueurs actifs »), effacées après 400 jours.
- Adresses IP : jamais en clair (empreinte HMAC), seulement pour limiter les abus.
- Un joueur peut supprimer son compte lui-même (Profil → Compte).

## 4. Sécurité

- Jeton joueur signé (HMAC) ; changer de mot de passe, « déconnecter tous les appareils » ou un blocage le rendent invalide.
- Admin (comme Natx Royale) : cookie de session `nxc_admin` HttpOnly + SameSite=Strict + Secure, limité au chemin `/natxcode/`,
  12 h max, 2 h sans rien faire = déconnecté ; jeton anti-CSRF sur chaque modification ; `X-Action` contre les doubles clics ;
  l'API admin refuse les autres sites ; mot de passe redemandé pour les actions graves (supprimer un joueur, créer un admin).
- Rôles : super administrateur (tout), administrateur (tout sauf admins et sauvegardes), modérateur (voir, bloquer, renommer
  les joueurs, mot de passe provisoire). Un nouvel admin reçoit un mot de passe provisoire à changer à sa 1re connexion.
- `admin.html` sur GitHub renvoie vers le panel ; `outils.html` (GitHub) = outils qui ne touchent que la partie d'un navigateur.
- Limites : 5 comptes/h par connexion, 15 essais de connexion / 15 min, 8 essais admin / 15 min, 240 sauvegardes/h par compte.
- CORS : seulement `NXC_ORIGINES`. Sauvegarde automatique de la base une fois par jour (14 gardées).
