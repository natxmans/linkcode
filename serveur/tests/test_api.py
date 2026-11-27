"""Tests automatiques du serveur LinkCode (sans réseau : l'appli WSGI est appelée directement).

    python -X utf8 natx-code/serveur/tests/test_api.py
"""
import io
import os
import sys
import json
import shutil
import tempfile
import re
import uuid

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


def appel(methode, chemin, corps=None, compte=None, entetes=None, origine=GH, ip='10.0.0.1', brut=None):
    chemin_seul, _, qs = chemin.partition('?')
    donnees = brut if brut is not None else (json.dumps(corps).encode() if corps is not None else b'')
    env = {'REQUEST_METHOD': methode, 'PATH_INFO': '/natxcode' + chemin_seul, 'QUERY_STRING': qs,
           'CONTENT_LENGTH': str(len(donnees)), 'wsgi.input': io.BytesIO(donnees), 'REMOTE_ADDR': ip}
    if origine:
        env['HTTP_ORIGIN'] = origine
    if compte:
        env['HTTP_X_COMPTE'] = compte
    for k, v in (entetes or {}).items():
        env['HTTP_' + k.upper().replace('-', '_')] = v
    res = {}

    def start(statut, entetes):
        res['code'] = int(statut.split()[0])
        res['h'] = dict(entetes)
    sortie = b''.join(api.application(env, start))
    try:
        donnees = json.loads(sortie) if sortie else None
    except ValueError:
        donnees = sortie
    return res['code'], donnees, res['h']


SESSION = {}


def adm(methode, chemin, corps=None, session=None, csrf=True, origine=None, ip='10.0.9.9'):
    """Appel de la page admin (même site) : cookie de session + jeton anti-CSRF + identifiant d'action."""
    sess = SESSION if session is None else session
    ent = {}
    if sess.get('cookie'):
        ent['Cookie'] = 'nxc_admin=' + sess['cookie']
    if methode != 'GET':
        if csrf and sess.get('csrf'):
            ent['X-CSRF'] = sess['csrf']
        ent['X-Action'] = uuid.uuid4().hex
    return appel(methode, chemin, corps, origine=origine, ip=ip, entetes=ent)


def connecter(ident, mdp, ip='10.0.3.1'):
    code, d, h = appel('POST', '/api/admin/connexion', {'identifiant': ident, 'mot_de_passe': mdp}, origine=None, ip=ip)
    sess = {}
    if code == 200:
        sess = {'cookie': re.search(r'nxc_admin=([^;]+)', h['Set-Cookie']).group(1), 'csrf': d['csrf']}
    return code, d, sess, h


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

    print('Admin : connexion (cookie + CSRF, comme Natx Royale)')
    api.creer_admin('nathan', 'mot-de-passe-test-42')
    code, d, _ = adm('GET', '/api/admin/tableau', session={})
    verif(code == 401, 'tableau sans connexion')
    code, d, sess, _ = connecter('nathan', 'faux')
    verif(code == 401, 'admin : mauvais mot de passe')
    code, d, sess, h = connecter('Nathan', 'mot-de-passe-test-42')
    cookie = h.get('Set-Cookie', '')
    verif(code == 200 and d['csrf'] and 'HttpOnly' in cookie and 'SameSite=Strict' in cookie and 'Path=/natxcode/' in cookie, 'admin : connexion (cookie HttpOnly)')
    SESSION.update(sess)
    code, d, _ = adm('GET', '/api/admin/moi')
    verif(code == 200 and d['role'] == 'super_admin' and 'admins' in d['permissions'], 'le 1er admin est super administrateur')
    code, d, _ = adm('GET', '/api/admin/tableau', session={'cookie': 'x' * 43})
    verif(code == 401, 'admin : faux cookie')
    code, d, _ = adm('GET', '/api/admin/tableau', origine='https://mechant.example')
    verif(code == 403, 'admin : autre site refusé')
    code, d, _ = adm('POST', '/api/admin/annonce', {'texte': 'x', 'active': False}, csrf=False)
    verif(code == 403, 'admin : modification sans jeton anti-CSRF refusée')
    action = uuid.uuid4().hex
    e = {'Cookie': 'nxc_admin=' + SESSION['cookie'], 'X-CSRF': SESSION['csrf'], 'X-Action': action}
    c1, _, _ = appel('POST', '/api/admin/annonce', {'texte': '', 'active': False}, origine=None, entetes=e)
    c2, _, _ = appel('POST', '/api/admin/annonce', {'texte': '', 'active': False}, origine=None, entetes=e)
    verif(c1 == 200 and c2 == 409, 'double clic : la même action n\'est faite qu\'une fois')

    print('Admin : tableau et joueurs')
    code, d, _ = adm('GET', '/api/admin/tableau')
    verif(code == 200 and d['comptes'] >= 8 and d['actifs_jour'] >= 2 and d['top'][0]['pseudo'] == 'Néo', 'tableau')
    code, d, _ = adm('GET', '/api/admin/joueurs?q=ne&tri=xp')
    verif(code == 200 and d['total'] == 1 and d['joueurs'][0]['xp'] == 300 and d['joueurs'][0]['lecons'] == 6, 'recherche de joueur')
    id_neo = d['joueurs'][0]['id']
    code, d, _ = adm('GET', '/api/admin/joueurs?q=%25')
    verif(code == 200 and d['total'] == 0, 'recherche avec % (pas de joker)')
    code, d, _ = adm('GET', f'/api/admin/joueurs/{id_neo}')
    verif(code == 200 and d['etat']['xp'] == 300 and len(d['visites']) == 1, 'fiche joueur')
    code, d, _ = adm('GET', '/api/admin/joueurs/99999')
    verif(code == 404, 'fiche d\'un joueur inexistant')

    print('Cadeaux')
    code, d, _ = adm('POST', '/api/admin/cadeaux', {'cible': 'joueur', 'pseudo': 'neo', 'gemmes': 100, 'message': 'Bravo !'})
    verif(code == 201 and d['pour'] == 'Néo', 'cadeau pour un joueur (par pseudo)')
    code, d, _ = adm('POST', '/api/admin/cadeaux', {'cible': 'tous', 'vies': 5, 'gemmes': 20})
    verif(code == 201, 'cadeau pour tous')
    code, d, _ = adm('POST', '/api/admin/cadeaux', {'cible': 'tous'})
    verif(code == 400, 'cadeau vide refusé')
    code, d, _ = adm('POST', '/api/admin/cadeaux', {'cible': 'joueur', 'pseudo': 'personne', 'gemmes': 5})
    verif(code == 404, 'cadeau pour un pseudo inconnu')
    code, d, _ = adm('POST', '/api/admin/cadeaux', {'cible': 'joueur', 'compte_id': id_neo, 'gemmes': 7})
    annule = d['id']
    code, d, _ = adm('POST', f'/api/admin/cadeaux/{annule}/annuler')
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
    code, d, _ = adm('GET', '/api/admin/cadeaux')
    verif(code == 200 and len(d['cadeaux']) == 3 and any(c['tous'] and c['recus'] == 2 for c in d['cadeaux']), 'liste des cadeaux du panel')

    print('Annonce')
    code, d, _ = adm('POST', '/api/admin/annonce', {'texte': 'Nouvelles leçons ce week-end !', 'style': 'fete', 'active': True})
    id1 = d['annonce']['id'] if code == 200 else -1
    verif(code == 200 and id1 >= 1, 'publier une annonce')
    code, d, _ = appel('GET', '/api/sante')
    verif(d['annonce'] and d['annonce']['texte'].startswith('Nouvelles') and d['annonce']['style'] == 'fete', 'annonce visible dans le jeu')
    code, d, _ = adm('POST', '/api/admin/annonce', {'texte': 'Nouvelles leçons ce week-end !', 'style': 'info', 'active': True})
    verif(d['annonce']['id'] == id1, 'même texte = même annonce (pas revue)')
    code, d, _ = adm('POST', '/api/admin/annonce', {'texte': 'Autre chose', 'active': False})
    verif(d['annonce']['id'] == id1 + 1, 'nouveau texte = nouvelle annonce')
    code, d, _ = appel('GET', '/api/sante')
    verif(d['annonce'] is None, 'annonce retirée')

    print('Mot de passe provisoire, blocage, renommage')
    code, d, _ = adm('POST', f'/api/admin/joueurs/{id_neo}/mot-de-passe')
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
    code, d, _ = adm('POST', f'/api/admin/joueurs/{id_neo}/bloquer', {'bloque': True, 'motif': 'Pseudo à changer'})
    verif(code == 200, 'bloquer')
    code, d, _ = appel('POST', '/api/connexion', {'pseudo': 'neo', 'mot_de_passe': 'nouveau123'}, ip='10.0.4.2')
    verif(code == 403 and 'Pseudo à changer' in d['erreur'], 'compte bloqué : connexion refusée avec le motif')
    code, d, _ = appel('GET', '/api/partie', compte=neo)
    verif(code == 401, 'compte bloqué : appareils déconnectés')
    code, d, _ = adm('POST', f'/api/admin/joueurs/{id_neo}/bloquer', {'bloque': False})
    code, d, _ = appel('POST', '/api/connexion', {'pseudo': 'neo', 'mot_de_passe': 'nouveau123'}, ip='10.0.4.2')
    verif(code == 200, 'débloqué')
    neo = d['jeton']
    code, d, _ = adm('POST', f'/api/admin/joueurs/{id_neo}/renommer', {'pseudo': 'PIXEL'})
    verif(code == 409, 'renommer vers un pseudo pris')
    code, d, _ = adm('POST', f'/api/admin/joueurs/{id_neo}/renommer', {'pseudo': 'Neo2026'})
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
    code, d, _ = adm('POST', f'/api/admin/joueurs/{id_neo}/supprimer', {'confirmation': 'neo'})
    verif(code == 428, 'suppression admin : confirmation exacte demandée')
    code, d, _ = adm('POST', f'/api/admin/joueurs/{id_neo}/supprimer', {'confirmation': 'Neo2026', 'mot_de_passe': 'faux'})
    verif(code == 403, "suppression admin : mot de passe de l'admin demandé")
    code, d, _ = adm('POST', f'/api/admin/joueurs/{id_neo}/supprimer', {'confirmation': 'Neo2026', 'mot_de_passe': 'mot-de-passe-test-42'})
    code2, _, _ = appel('GET', '/api/partie', compte=neo)
    verif(code == 200 and code2 == 401, 'suppression par l\'admin')

    print('Journal, sauvegarde, déconnexion admin')
    code, d, _ = adm('GET', '/api/admin/journal')
    actions = [l['action'] for l in d['journal']]
    verif(code == 200 and 'compte supprimé' in actions and 'connexion' in actions and any(a.startswith('cadeau') for a in actions), 'journal')
    api.sauvegarde_auto()
    verif(any(f.startswith('natxcode-') for f in os.listdir(os.path.join(TMP, 'sauvegardes'))), 'sauvegarde automatique')

    print('Administrateurs, rôles, mon compte')
    code, d, _ = adm('POST', '/api/admin/admins', {'identifiant': 'amir', 'role': 'moderateur', 'mot_de_passe': 'faux'})
    verif(code == 403, 'créer un admin : mot de passe de confirmation demandé')
    code, d, _ = adm('POST', '/api/admin/admins', {'identifiant': 'amir', 'role': 'moderateur', 'mot_de_passe': 'mot-de-passe-test-42'})
    verif(code == 201 and len(d['mot_de_passe']) == 12, 'créer un modérateur')
    mdp_amir = d['mot_de_passe']
    code, d, _ = adm('POST', '/api/admin/admins', {'identifiant': 'amir', 'role': 'admin', 'mot_de_passe': 'mot-de-passe-test-42'})
    verif(code == 409, 'identifiant déjà pris')
    code, d, s_amir, _ = connecter('amir', mdp_amir, ip='10.0.6.1')
    verif(code == 200 and d['doit_changer_mdp'], 'connexion avec le mot de passe provisoire d\'admin')
    code, d, _ = adm('GET', '/api/admin/tableau', session=s_amir)
    verif(code == 403, 'mot de passe provisoire : il faut d\'abord le changer')
    code, d, _ = adm('POST', '/api/admin/compte/mot-de-passe', {'ancien': mdp_amir, 'nouveau': 'court'}, session=s_amir)
    verif(code == 400, 'nouveau mot de passe trop court')
    code, d, _ = adm('POST', '/api/admin/compte/mot-de-passe', {'ancien': mdp_amir, 'nouveau': 'amir-mot-de-passe-1'}, session=s_amir)
    verif(code == 200, 'changer son mot de passe (Mon compte)')
    code, d, _ = adm('GET', '/api/admin/joueurs', session=s_amir)
    verif(code == 200, 'modérateur : voit les joueurs')
    code, d, _ = adm('POST', '/api/admin/cadeaux', {'cible': 'tous', 'gemmes': 5}, session=s_amir)
    verif(code == 403, 'modérateur : pas de cadeaux')
    code, d, _ = adm('GET', '/api/admin/admins', session=s_amir)
    verif(code == 403, 'modérateur : pas la liste des admins')
    code, d, _ = adm('GET', '/api/admin/sauvegardes', session=s_amir)
    verif(code == 403, 'modérateur : pas les sauvegardes')
    code, d, _ = adm('GET', '/api/admin/admins')
    verif(code == 200 and len(d['admins']) == 2, 'liste des admins')
    id_moi = [a for a in d['admins'] if a['identifiant'] == 'nathan'][0]['id']
    id_amir = [a for a in d['admins'] if a['identifiant'] == 'amir'][0]['id']
    code, d, _ = adm('POST', f'/api/admin/admins/{id_moi}', {'role': 'admin'})
    verif(code == 400, 'on ne peut pas changer son propre rôle')
    code, d, _ = adm('POST', f'/api/admin/admins/{id_amir}', {'role': 'admin'})
    code2, _, _ = adm('GET', '/api/admin/joueurs', session=s_amir)
    verif(code == 200 and code2 == 401, 'changer le rôle déconnecte l\'admin concerné')
    code, d, _ = adm('POST', f'/api/admin/admins/{id_amir}', {'actif': False})
    code2, _, _, _ = connecter('amir', 'amir-mot-de-passe-1', ip='10.0.6.2')
    verif(code == 200 and code2 == 403, 'admin désactivé : ne peut plus se connecter')
    code, d, _ = adm('POST', f'/api/admin/admins/{id_amir}/mot-de-passe', {'mot_de_passe': 'mot-de-passe-test-42'})
    verif(code == 200 and len(d['mot_de_passe']) == 12, 'nouveau mot de passe provisoire pour un admin')

    print('Page admin, sauvegardes, état du serveur, « Code oublié ? »')
    code, corps, h = appel('GET', '/admin')
    verif(code == 302 and h.get('Location') == '/natxcode/admin/', '/admin redirige vers /admin/')
    code, corps, h = appel('GET', '/admin/', origine=None)
    verif(code in (200, 404), 'page admin servie (ou absente dans les tests)')
    if code == 200:
        verif("script-src 'self'" in h.get('Content-Security-Policy', '') and b'<html' in corps, 'page admin avec CSP')
    code, corps, h = appel('GET', '/admin/cours/cours-python.js', origine=None)
    verif(code == 200 and b'NATX_COURS' in corps, 'leçons servies à la page admin')
    code, corps, h = appel('GET', '/admin/../api.py', origine=None)
    verif(code == 404, 'pas d\'accès aux fichiers du serveur')
    code, d, _ = adm('POST', '/api/admin/sauvegardes')
    verif(code == 201 and d['nom'].startswith('natxcode-manuelle-'), 'sauvegarde manuelle')
    code, d, _ = adm('GET', '/api/admin/sauvegardes')
    verif(code == 200 and len(d['sauvegardes']) >= 1 and d['base_taille'] > 0, 'liste des sauvegardes')
    code, d, _ = adm('GET', '/api/admin/serveur')
    verif(code == 200 and d['version_api'] == api.VERSION_API and d['comptes'] >= 1, 'état du serveur')
    code, d, _ = appel('POST', '/api/admin/verifier-identite', {'identifiant': 'nathan', 'mot_de_passe': 'mot-de-passe-test-42'}, ip='10.0.7.1')
    verif(code == 200 and d['ok'], '« Code oublié ? » : identité vérifiée depuis GitHub (CORS)')
    code, d, _ = appel('POST', '/api/admin/verifier-identite', {'identifiant': 'nathan', 'mot_de_passe': 'faux'}, ip='10.0.7.1')
    verif(code == 401, '« Code oublié ? » : mauvais mot de passe refusé')

    print('Déconnexion admin, limite d\'essais')
    code, d, h = adm('POST', '/api/admin/deconnexion')
    code2, _, _ = adm('GET', '/api/admin/tableau')
    verif(code == 200 and code2 == 401 and 'Max-Age=0' in h.get('Set-Cookie', ''), 'déconnexion admin')
    for i in range(9):
        code, _, _, _ = connecter('nathan', 'faux', ip='10.0.5.1')
    verif(code == 429, 'limite d\'essais admin')
finally:
    shutil.rmtree(TMP, ignore_errors=True)

print(f'\n{reussis} réussis, {len(rates)} ratés')
if rates:
    print('Ratés :', ', '.join(rates))
    sys.exit(1)
