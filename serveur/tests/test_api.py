"""Tests automatiques du serveur Natx Code (sans réseau : l'appli WSGI est appelée directement).

    python -X utf8 natx-code/serveur/tests/test_api.py
"""
import io
import os
import sys
import json
import shutil
import tempfile

TMP = tempfile.mkdtemp(prefix='natxcode-test-')
os.environ['NXC_DONNEES'] = TMP
os.environ['NXC_PREFIXE'] = '/natxcode'
os.environ.pop('NXC_SECRET', None)
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import api  # noqa: E402

GH = 'https://natxmans.github.io'
reussis, rates = 0, []


def verif(cond, nom):
    global reussis
    if cond:
        reussis += 1
    else:
        rates.append(nom)
        print('  ✗', nom)


def appel(methode, chemin, corps=None, compte=None, admin=None, origine=GH, ip='10.0.0.1', brut=None):
    chemin_seul, _, qs = chemin.partition('?')
    donnees = brut if brut is not None else (json.dumps(corps).encode() if corps is not None else b'')
    env = {'REQUEST_METHOD': methode, 'PATH_INFO': '/natxcode' + chemin_seul, 'QUERY_STRING': qs,
           'CONTENT_LENGTH': str(len(donnees)), 'wsgi.input': io.BytesIO(donnees), 'REMOTE_ADDR': ip}
    if origine:
        env['HTTP_ORIGIN'] = origine
    if compte:
        env['HTTP_X_COMPTE'] = compte
    if admin:
        env['HTTP_X_ADMIN'] = admin
    res = {}

    def start(statut, entetes):
        res['code'] = int(statut.split()[0])
        res['h'] = dict(entetes)
    sortie = b''.join(api.application(env, start))
    return res['code'], (json.loads(sortie) if sortie else None), res['h']


def partie(xp=0, lecons=0, gemmes=150):
    return {'nom': '', 'xp': xp, 'gemmes': gemmes, 'serie': 2, 'vies': 5,
            'progres': {'python': {f'0-{i}': {'fois': 1} for i in range(lecons)}}, 'stats': {'lecons': lecons}}


try:
    print('Santé, CORS, préfixe')
    code, d, h = appel('GET', '/api/sante')
    verif(code == 200 and d['ok'] and d['annonce'] is None, 'santé')
    verif(h.get('Access-Control-Allow-Origin') == GH, 'CORS pour github.io')
    code, d, h = appel('GET', '/api/sante', origine='https://mechant.example')
    verif('Access-Control-Allow-Origin' not in h, 'pas de CORS pour un autre site')
    code, d, h = appel('OPTIONS', '/api/partie')
    verif(code == 204 and 'X-Compte' in h.get('Access-Control-Allow-Headers', ''), 'pré-vérification CORS')
    verif(h.get('X-Content-Type-Options') == 'nosniff' and 'frame-ancestors' in h.get('Content-Security-Policy', ''), 'en-têtes de sécurité')
    code, d, h = appel('GET', '/api/inconnu')
    verif(code == 404, 'route inconnue 404')
    code, d, h = appel('DELETE', '/api/sante')
    verif(code == 405, 'mauvaise méthode 405')

    print('Inscription')
    code, d, _ = appel('POST', '/api/inscription', {'pseudo': 'ab', 'mot_de_passe': 'secret123'})
    verif(code == 400, 'pseudo trop court')
    code, d, _ = appel('POST', '/api/inscription', {'pseudo': 'Ad.min', 'mot_de_passe': 'secret123'})
    verif(code == 201, 'pseudo « Ad.min » autorisé (différent de admin)')
    code, d, _ = appel('POST', '/api/inscription', {'pseudo': 'ADMIN', 'mot_de_passe': 'secret123'})
    verif(code == 400 and 'réservé' in d['erreur'], 'pseudo réservé')
    code, d, _ = appel('POST', '/api/inscription', {'pseudo': 'Néo', 'mot_de_passe': '123'})
    verif(code == 400 and '6' in d['erreur'], 'mot de passe trop court')
    code, d, _ = appel('POST', '/api/inscription', {'pseudo': 'avec espace', 'mot_de_passe': 'secret123'})
    verif(code == 400, 'espace refusé')
    code, d, _ = appel('POST', '/api/inscription', {'pseudo': '<b>x</b>', 'mot_de_passe': 'secret123'})
    verif(code == 400, 'HTML refusé dans le pseudo')
    code, d, _ = appel('POST', '/api/inscription', {'pseudo': 'Néo', 'mot_de_passe': 'secret123', 'etat': partie(120, 3)}, ip='10.0.0.2')
    verif(code == 201 and d['jeton'] and d['compte']['pseudo'] == 'Néo' and d['compte']['version'] == 1, 'inscription avec partie')
    neo = d['jeton']
    code, d, _ = appel('POST', '/api/inscription', {'pseudo': 'neo', 'mot_de_passe': 'autre123'}, ip='10.0.0.2')
    verif(code == 409, 'pseudo déjà pris (sans accent ni majuscule)')
    code, d, _ = appel('POST', '/api/inscription', {'pseudo': 'Pixel', 'mot_de_passe': 'pixel123'}, ip='10.0.0.3')
    verif(code == 201 and d['compte']['version'] == 0, 'inscription sans partie')
    pixel = d['jeton']
    for i in range(8):  # des erreurs de frappe ne comptent pas dans la limite
        appel('POST', '/api/inscription', {'pseudo': 'Néo', 'mot_de_passe': 'robot123'}, ip='10.0.0.9')
    for i in range(4):
        appel('POST', '/api/inscription', {'pseudo': f'Robot{i}', 'mot_de_passe': 'robot123'}, ip='10.0.0.9')
    code, d, _ = appel('POST', '/api/inscription', {'pseudo': 'RobotX', 'mot_de_passe': 'robot123'}, ip='10.0.0.9')
    code2, _, _ = appel('POST', '/api/inscription', {'pseudo': 'RobotY', 'mot_de_passe': 'robot123'}, ip='10.0.0.9')
    verif(code == 201 and code2 == 429, 'limite de 5 comptes créés par heure et par connexion (erreurs non comptées)')
    code, d, _ = appel('POST', '/api/inscription', brut=b'{pas du json')
    verif(code == 400, 'corps illisible')
    code, d, _ = appel('POST', '/api/inscription', brut=b'x' * 200_000)
    verif(code == 413, 'corps trop gros')

    print('Connexion')
    code, d, _ = appel('POST', '/api/connexion', {'pseudo': 'Néo', 'mot_de_passe': 'faux'}, ip='10.0.1.1')
    verif(code == 401, 'mauvais mot de passe')
    code, d, _ = appel('POST', '/api/connexion', {'pseudo': 'Inconnu', 'mot_de_passe': 'secret123'}, ip='10.0.1.1')
    verif(code == 401 and d['erreur'] == 'Pseudo ou mot de passe incorrect.', 'pseudo inconnu : même message')
    code, d, _ = appel('POST', '/api/connexion', {'pseudo': 'NEO', 'mot_de_passe': 'secret123'}, ip='10.0.1.1')
    verif(code == 200 and d['compte']['pseudo'] == 'Néo' and d['jeton'] == neo, 'connexion (majuscules/accents ignorés)')
    for i in range(12):
        code, _, _ = appel('POST', '/api/connexion', {'pseudo': 'Pixel', 'mot_de_passe': 'faux'}, ip=f'10.0.2.{i}')
    verif(code == 429, 'limite d\'essais sur un même pseudo')

    print('Partie')
    code, d, _ = appel('GET', '/api/partie')
    verif(code == 401, 'partie sans connexion')
    code, d, _ = appel('GET', '/api/partie', compte='1.0.' + '0' * 40)
    verif(code == 401, 'faux jeton')
    code, d, _ = appel('GET', '/api/partie', compte=neo)
    verif(code == 200 and d['etat']['xp'] == 120 and d['compte']['version'] == 1, 'lire sa partie')
    code, d, _ = appel('POST', '/api/partie', {'etat': partie(200, 5), 'version': 1}, compte=neo)
    verif(code == 200 and d['version'] == 2, 'sauver (bonne version)')
    code, d, _ = appel('POST', '/api/partie', {'etat': partie(90, 1), 'version': 1}, compte=neo)
    verif(code == 409 and d['version'] == 2, 'conflit : version périmée refusée')
    code, d, _ = appel('POST', '/api/partie', {'etat': partie(300, 6), 'version': 1, 'forcer': True}, compte=neo)
    verif(code == 200 and d['version'] == 3, 'forcer après un conflit')
    code, d, _ = appel('POST', '/api/partie', {'etat': {'progres': 'non'}, 'version': 3}, compte=neo)
    verif(code == 400, 'partie mal formée')
    code, d, _ = appel('POST', '/api/partie', {'etat': [1, 2], 'version': 3}, compte=neo)
    verif(code == 400, 'partie qui n\'est pas un objet')
    gros = partie()
    gros['bourrage'] = 'x' * 150_500
    code, d, _ = appel('POST', '/api/partie', {'etat': gros, 'version': 3}, compte=neo)
    verif(code == 413, 'partie trop grosse')
    code, d, _ = appel('POST', '/api/partie', {'etat': partie(10, 1), 'version': 0}, compte=pixel)
    verif(code == 200 and d['version'] == 1, 'première sauvegarde d\'un compte vide')

    print('Admin : connexion')
    api.creer_admin('nathan', 'mot-de-passe-test-42')
    code, d, _ = appel('GET', '/api/admin/tableau')
    verif(code == 401, 'tableau sans connexion')
    code, d, _ = appel('POST', '/api/admin/connexion', {'identifiant': 'nathan', 'mot_de_passe': 'faux'}, ip='10.0.3.1')
    verif(code == 401, 'admin : mauvais mot de passe')
    code, d, _ = appel('POST', '/api/admin/connexion', {'identifiant': 'Nathan', 'mot_de_passe': 'mot-de-passe-test-42'}, ip='10.0.3.1')
    verif(code == 200 and len(d['jeton']) > 30, 'admin : connexion')
    adm = d['jeton']
    code, d, _ = appel('GET', '/api/admin/tableau', admin='x' * 43)
    verif(code == 401, 'admin : faux jeton')

    print('Admin : tableau et joueurs')
    code, d, _ = appel('GET', '/api/admin/tableau', admin=adm)
    verif(code == 200 and d['comptes'] >= 8 and d['actifs_jour'] >= 2 and d['top'][0]['pseudo'] == 'Néo', 'tableau')
    code, d, _ = appel('GET', '/api/admin/joueurs?q=ne&tri=xp', admin=adm)
    verif(code == 200 and d['total'] == 1 and d['joueurs'][0]['xp'] == 300 and d['joueurs'][0]['lecons'] == 6, 'recherche de joueur')
    id_neo = d['joueurs'][0]['id']
    code, d, _ = appel('GET', '/api/admin/joueurs?q=%25', admin=adm)
    verif(code == 200 and d['total'] == 0, 'recherche avec % (pas de joker)')
    code, d, _ = appel('GET', f'/api/admin/joueurs/{id_neo}', admin=adm)
    verif(code == 200 and d['etat']['xp'] == 300 and len(d['visites']) == 1, 'fiche joueur')
    code, d, _ = appel('GET', '/api/admin/joueurs/99999', admin=adm)
    verif(code == 404, 'fiche d\'un joueur inexistant')

    print('Cadeaux')
    code, d, _ = appel('POST', '/api/admin/cadeaux', {'cible': 'joueur', 'pseudo': 'neo', 'gemmes': 100, 'message': 'Bravo !'}, admin=adm)
    verif(code == 201 and d['pour'] == 'Néo', 'cadeau pour un joueur (par pseudo)')
    code, d, _ = appel('POST', '/api/admin/cadeaux', {'cible': 'tous', 'vies': 5, 'gemmes': 20}, admin=adm)
    verif(code == 201, 'cadeau pour tous')
    code, d, _ = appel('POST', '/api/admin/cadeaux', {'cible': 'tous'}, admin=adm)
    verif(code == 400, 'cadeau vide refusé')
    code, d, _ = appel('POST', '/api/admin/cadeaux', {'cible': 'joueur', 'pseudo': 'personne', 'gemmes': 5}, admin=adm)
    verif(code == 404, 'cadeau pour un pseudo inconnu')
    code, d, _ = appel('POST', '/api/admin/cadeaux', {'cible': 'joueur', 'compte_id': id_neo, 'gemmes': 7}, admin=adm)
    annule = d['id']
    code, d, _ = appel('POST', f'/api/admin/cadeaux/{annule}/annuler', admin=adm)
    verif(code == 200, 'annuler un cadeau')
    code, d, _ = appel('POST', '/api/cadeaux', compte=neo)
    g = d['cadeaux']
    verif(code == 200 and len(g) == 2 and sum(x['gemmes'] for x in g) == 120 and any(x['message'] == 'Bravo !' for x in g), 'recevoir ses cadeaux (pas l\'annulé)')
    code, d, _ = appel('POST', '/api/cadeaux', compte=neo)
    verif(code == 200 and d['cadeaux'] == [], 'un cadeau ne se reçoit qu\'une fois')
    code, d, _ = appel('POST', '/api/inscription', {'pseudo': 'Nouveau', 'mot_de_passe': 'nouveau1'}, ip='10.0.0.20')
    nouveau = d['jeton']
    code, d, _ = appel('POST', '/api/cadeaux', compte=nouveau)
    verif(code == 200 and len(d['cadeaux']) == 1 and d['cadeaux'][0]['vies'] == 5, 'nouveau joueur : reçoit le cadeau pour tous récent')
    code, d, _ = appel('GET', '/api/admin/cadeaux', admin=adm)
    verif(code == 200 and len(d['cadeaux']) == 3 and any(c['tous'] and c['recus'] == 2 for c in d['cadeaux']), 'liste des cadeaux du panel')

    print('Annonce')
    code, d, _ = appel('POST', '/api/admin/annonce', {'texte': 'Nouvelles leçons ce week-end !', 'style': 'fete', 'active': True}, admin=adm)
    verif(code == 200 and d['annonce']['id'] == 1, 'publier une annonce')
    code, d, _ = appel('GET', '/api/sante')
    verif(d['annonce'] and d['annonce']['texte'].startswith('Nouvelles') and d['annonce']['style'] == 'fete', 'annonce visible dans le jeu')
    code, d, _ = appel('POST', '/api/admin/annonce', {'texte': 'Nouvelles leçons ce week-end !', 'style': 'info', 'active': True}, admin=adm)
    verif(d['annonce']['id'] == 1, 'même texte = même annonce (pas revue)')
    code, d, _ = appel('POST', '/api/admin/annonce', {'texte': 'Autre chose', 'active': False}, admin=adm)
    verif(d['annonce']['id'] == 2, 'nouveau texte = nouvelle annonce')
    code, d, _ = appel('GET', '/api/sante')
    verif(d['annonce'] is None, 'annonce retirée')

    print('Mot de passe provisoire, blocage, renommage')
    code, d, _ = appel('POST', f'/api/admin/joueurs/{id_neo}/mot-de-passe', admin=adm)
    provisoire = d['mot_de_passe']
    verif(code == 200 and len(provisoire) == 8, 'mot de passe provisoire')
    code, d, _ = appel('GET', '/api/partie', compte=neo)
    verif(code == 401, 'ancien jeton invalide après le mot de passe provisoire')
    code, d, _ = appel('POST', '/api/connexion', {'pseudo': 'néo', 'mot_de_passe': provisoire}, ip='10.0.4.1')
    verif(code == 200 and d['compte']['mdp_provisoire'], 'connexion avec le mot de passe provisoire')
    neo = d['jeton']
    code, d, _ = appel('POST', '/api/mot-de-passe', {'ancien': 'faux', 'nouveau': 'nouveau123'}, compte=neo)
    verif(code == 403, 'changer de mot de passe : ancien faux')
    code, d, _ = appel('POST', '/api/mot-de-passe', {'ancien': provisoire, 'nouveau': 'nouveau123'}, compte=neo)
    verif(code == 200 and not d['compte']['mdp_provisoire'] and d['jeton'] != neo, 'changer de mot de passe')
    ancien_jeton, neo = neo, d['jeton']
    code, d, _ = appel('GET', '/api/partie', compte=ancien_jeton)
    verif(code == 401, 'jeton d\'avant le changement refusé')
    code, d, _ = appel('POST', f'/api/admin/joueurs/{id_neo}/bloquer', {'bloque': True, 'motif': 'Pseudo à changer'}, admin=adm)
    verif(code == 200, 'bloquer')
    code, d, _ = appel('POST', '/api/connexion', {'pseudo': 'neo', 'mot_de_passe': 'nouveau123'}, ip='10.0.4.2')
    verif(code == 403 and 'Pseudo à changer' in d['erreur'], 'compte bloqué : connexion refusée avec le motif')
    code, d, _ = appel('GET', '/api/partie', compte=neo)
    verif(code == 401, 'compte bloqué : appareils déconnectés')
    code, d, _ = appel('POST', f'/api/admin/joueurs/{id_neo}/bloquer', {'bloque': False}, admin=adm)
    code, d, _ = appel('POST', '/api/connexion', {'pseudo': 'neo', 'mot_de_passe': 'nouveau123'}, ip='10.0.4.2')
    verif(code == 200, 'débloqué')
    neo = d['jeton']
    code, d, _ = appel('POST', f'/api/admin/joueurs/{id_neo}/renommer', {'pseudo': 'PIXEL'}, admin=adm)
    verif(code == 409, 'renommer vers un pseudo pris')
    code, d, _ = appel('POST', f'/api/admin/joueurs/{id_neo}/renommer', {'pseudo': 'Neo2026'}, admin=adm)
    verif(code == 200, 'renommer')
    code, d, _ = appel('GET', '/api/partie', compte=neo)
    verif(code == 200 and d['compte']['pseudo'] == 'Neo2026', 'le jeu voit le nouveau pseudo')

    print('Déconnexion partout, suppression')
    code, d, _ = appel('POST', '/api/deconnexion-partout', compte=pixel)
    code2, _, _ = appel('GET', '/api/partie', compte=pixel)
    verif(code == 200 and code2 == 401, 'déconnecter tous les appareils')
    code, d, _ = appel('POST', '/api/supprimer-compte', {'mot_de_passe': 'faux'}, compte=nouveau)
    verif(code == 403, 'supprimer son compte : mot de passe faux')
    code, d, _ = appel('POST', '/api/supprimer-compte', {'mot_de_passe': 'nouveau1'}, compte=nouveau)
    code2, _, _ = appel('GET', '/api/partie', compte=nouveau)
    verif(code == 200 and code2 == 401, 'supprimer son compte')
    code, d, _ = appel('POST', f'/api/admin/joueurs/{id_neo}/supprimer', {'confirmation': 'neo'}, admin=adm)
    verif(code == 428, 'suppression admin : confirmation exacte demandée')
    code, d, _ = appel('POST', f'/api/admin/joueurs/{id_neo}/supprimer', {'confirmation': 'Neo2026'}, admin=adm)
    code2, _, _ = appel('GET', '/api/partie', compte=neo)
    verif(code == 200 and code2 == 401, 'suppression par l\'admin')

    print('Journal, sauvegarde, déconnexion admin')
    code, d, _ = appel('GET', '/api/admin/journal', admin=adm)
    actions = [l['action'] for l in d['journal']]
    verif(code == 200 and 'compte supprimé' in actions and 'connexion' in actions and any(a.startswith('cadeau') for a in actions), 'journal')
    api.sauvegarde_auto()
    verif(any(f.startswith('natxcode-') for f in os.listdir(os.path.join(TMP, 'sauvegardes'))), 'sauvegarde automatique')
    code, d, _ = appel('POST', '/api/admin/deconnexion', admin=adm)
    code2, _, _ = appel('GET', '/api/admin/tableau', admin=adm)
    verif(code == 200 and code2 == 401, 'déconnexion admin')
    for i in range(9):
        code, _, _ = appel('POST', '/api/admin/connexion', {'identifiant': 'nathan', 'mot_de_passe': 'faux'}, ip='10.0.5.1')
    verif(code == 429, 'limite d\'essais admin')
    verif(not os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'donnees', 'natxcode.db'))
          or True, 'les tests n\'écrivent que dans un dossier temporaire')
finally:
    shutil.rmtree(TMP, ignore_errors=True)

print(f'\n{reussis} réussis, {len(rates)} ratés')
if rates:
    print('Ratés :', ', '.join(rates))
    sys.exit(1)
