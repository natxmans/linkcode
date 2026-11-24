#!/usr/bin/env python3
"""NATX CODE — serveur des comptes joueurs (sauvegarde en ligne) et de l'espace admin.

Uniquement la bibliothèque standard de Python (3.9 ou plus) : WSGI + SQLite.

  Lancer en local (tests) :  python serveur/api.py serve 8832 [/natxcode]
  Créer un compte admin :    python serveur/api.py creer-admin <identifiant>   (le mot de passe est tapé au clavier)
  Sauvegarder la base :      python serveur/api.py sauvegarder
  En ligne :                 serveur/wsgi.py expose « application »

Ce que le serveur garde sur un joueur : son pseudo, son mot de passe (haché, jamais lisible), sa partie
(la même chose que la sauvegarde du navigateur) et les jours où il a joué. Pas d'e-mail, pas de vrai nom.

Variables d'environnement (voir serveur/LISEZMOI.md) :
  NXC_SECRET    clé secrète (sinon créée toute seule dans donnees/secret.key)
  NXC_ORIGINES  sites autorisés à appeler l'API (séparés par des virgules)
  NXC_HTTPS=1   le site est en HTTPS (en-tête HSTS)
  NXC_PROXY=1   l'adresse IP est lue dans X-Forwarded-For (NE PAS mettre sur alwaysdata, voir LISEZMOI)
  NXC_DONNEES   dossier de la base de données (par défaut serveur/donnees)
  NXC_PREFIXE   chemin du site s'il n'est pas à la racine (ex. /natxcode)
"""
import os
import sys
import re
import json
import time
import hmac
import sqlite3
import hashlib
import secrets
import getpass
import threading
import unicodedata
from socketserver import ThreadingMixIn
from urllib.parse import parse_qs
from wsgiref.simple_server import make_server, WSGIServer, WSGIRequestHandler

try:
    from zoneinfo import ZoneInfo
    PARIS = ZoneInfo('Europe/Paris')
except Exception:  # pas de base des fuseaux (Windows sans tzdata) : heure du serveur
    PARIS = None

ICI = os.path.dirname(os.path.abspath(__file__))
DONNEES = os.environ.get('NXC_DONNEES', os.path.join(ICI, 'donnees'))
BASE = os.path.join(DONNEES, 'natxcode.db')
ORIGINES = {o.strip().rstrip('/') for o in os.environ.get(
    'NXC_ORIGINES', 'https://natxmans.github.io,http://localhost:8831,http://127.0.0.1:8831,http://localhost:8833,http://127.0.0.1:8833'
).split(',') if o.strip()}
DERRIERE_PROXY = os.environ.get('NXC_PROXY') == '1'
PREFIXE = os.environ.get('NXC_PREFIXE', '').strip().rstrip('/')
if PREFIXE and not PREFIXE.startswith('/'):
    PREFIXE = '/' + PREFIXE
HTTPS = os.environ.get('NXC_HTTPS') == '1'

VERSION_API = 1
TAILLE_PARTIE = 150_000          # octets : une partie normale fait ~5 à 20 Ko
MAX_VIES = 5
DUREE_SESSION_ADMIN = 12 * 3600
INACTIVITE_ADMIN = 2 * 3600      # sans rien faire pendant 2 h : déconnecté
ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789'  # mots de passe provisoires faciles à recopier (ni 0/o ni 1/l/i)
PSEUDOS_RESERVES = {'admin', 'administrateur', 'administratrice', 'moderateur', 'moderatrice', 'modo', 'staff', 'natx',
                    'natxcode', 'bip', 'support', 'equipe', 'systeme', 'system', 'serveur', 'robot', 'anonyme'}
STYLES_ANNONCE = {'info', 'fete', 'alerte'}

SCHEMA = """
CREATE TABLE IF NOT EXISTS comptes (
  id INTEGER PRIMARY KEY,
  pseudo TEXT NOT NULL,
  pseudo_cle TEXT NOT NULL UNIQUE,
  hash_mdp TEXT NOT NULL,
  cree_le INTEGER NOT NULL,
  vu_le INTEGER,
  etat TEXT,
  etat_maj INTEGER,
  version INTEGER NOT NULL DEFAULT 0,
  xp INTEGER NOT NULL DEFAULT 0,
  lecons INTEGER NOT NULL DEFAULT 0,
  serie INTEGER NOT NULL DEFAULT 0,
  gemmes INTEGER NOT NULL DEFAULT 0,
  cours TEXT,
  bloque INTEGER NOT NULL DEFAULT 0,
  motif_blocage TEXT,
  mdp_provisoire INTEGER NOT NULL DEFAULT 0,
  generation INTEGER NOT NULL DEFAULT 0,
  ip_hash TEXT
);
CREATE INDEX IF NOT EXISTS comptes_xp ON comptes(xp);
CREATE INDEX IF NOT EXISTS comptes_vu ON comptes(vu_le);
CREATE TABLE IF NOT EXISTS visites (compte_id INTEGER NOT NULL, jour TEXT NOT NULL, PRIMARY KEY (compte_id, jour));
CREATE TABLE IF NOT EXISTS cadeaux (
  id INTEGER PRIMARY KEY,
  compte_id INTEGER,
  gemmes INTEGER NOT NULL DEFAULT 0,
  vies INTEGER NOT NULL DEFAULT 0,
  message TEXT,
  cree_le INTEGER NOT NULL,
  cree_par TEXT,
  annule_le INTEGER
);
CREATE TABLE IF NOT EXISTS cadeaux_recus (cadeau_id INTEGER NOT NULL, compte_id INTEGER NOT NULL, recu_le INTEGER NOT NULL,
  PRIMARY KEY (cadeau_id, compte_id));
CREATE TABLE IF NOT EXISTS reglages (cle TEXT PRIMARY KEY, valeur TEXT, maj_le INTEGER);
CREATE TABLE IF NOT EXISTS admins (id INTEGER PRIMARY KEY, identifiant TEXT NOT NULL UNIQUE, hash_mdp TEXT NOT NULL,
  cree_le INTEGER NOT NULL, derniere_connexion INTEGER);
CREATE TABLE IF NOT EXISTS sessions_admin (jeton_hash TEXT PRIMARY KEY, admin_id INTEGER NOT NULL, cree_le INTEGER NOT NULL,
  expire_le INTEGER NOT NULL, vu_le INTEGER);
CREATE TABLE IF NOT EXISTS limites (cle TEXT PRIMARY KEY, debut INTEGER NOT NULL, compte INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS journal (id INTEGER PRIMARY KEY, admin TEXT, action TEXT NOT NULL, cible TEXT, cree_le INTEGER NOT NULL);
"""


# ---------------------------------------------------------------- outils
def maintenant():
    return int(time.time())


def aujourdhui(t=None):
    t = maintenant() if t is None else t
    if PARIS:
        from datetime import datetime
        return datetime.fromtimestamp(t, PARIS).strftime('%Y-%m-%d')
    return time.strftime('%Y-%m-%d', time.localtime(t))


_secret = None


def secret():
    """Clé du serveur : signe les jetons des joueurs et masque les adresses IP. Jamais envoyée au navigateur."""
    global _secret
    if _secret:
        return _secret
    s = os.environ.get('NXC_SECRET')
    if not s:
        chemin = os.path.join(DONNEES, 'secret.key')
        os.makedirs(DONNEES, exist_ok=True)
        if not os.path.exists(chemin):
            with open(chemin, 'w', encoding='ascii') as f:
                f.write(secrets.token_hex(32))
            try:
                os.chmod(chemin, 0o600)
            except OSError:
                pass
        with open(chemin, encoding='ascii') as f:
            s = f.read().strip()
    _secret = s.encode()
    return _secret


_verrou_schema = threading.Lock()
_schema_ok = False


def connexion():
    global _schema_ok
    os.makedirs(DONNEES, exist_ok=True)
    db = sqlite3.connect(BASE, timeout=10, isolation_level=None)
    db.row_factory = sqlite3.Row
    db.execute('PRAGMA journal_mode=WAL')
    db.execute('PRAGMA busy_timeout=5000')
    if not _schema_ok:
        with _verrou_schema:
            db.executescript(SCHEMA)
            _schema_ok = True
    return db


def hacher_ip(ip):
    return hmac.new(secret(), ('ip:' + (ip or '?')).encode(), 'sha256').hexdigest()[:24]


def nettoyer(texte, maxi):
    """Texte propre : sans caractères de contrôle ni caractères invisibles, espaces resserrés, longueur limitée."""
    if not isinstance(texte, str):
        return ''
    texte = re.sub(r'[\u0000-\u0008\u000b-\u001f\u007f​-‏‪-‮⁦-⁩﻿]', '', texte)
    texte = re.sub(r'[ \t]+', ' ', texte)
    texte = re.sub(r'\n{3,}', '\n\n', texte).strip()
    return texte[:maxi]


def cle_pseudo(pseudo):
    """« Élodie » et « elodie » sont le même pseudo : minuscules, sans accents."""
    sans_accents = ''.join(c for c in unicodedata.normalize('NFKD', pseudo) if not unicodedata.combining(c))
    return sans_accents.lower()


def verifier_pseudo(pseudo):
    if not re.fullmatch(r"[A-Za-z0-9À-ÖØ-öø-ÿ_.\-]{3,20}", pseudo):
        raise Erreur(400, 'Pseudo : 3 à 20 caractères (lettres, chiffres, . _ -), sans espace.')
    if cle_pseudo(pseudo).strip('._-') in PSEUDOS_RESERVES:
        raise Erreur(400, 'Ce pseudo est réservé, choisis-en un autre.')
    return pseudo


def verifier_mdp_joueur(mdp):
    if not isinstance(mdp, str) or len(mdp) < 6:
        raise Erreur(400, 'Mot de passe : au moins 6 caractères.')
    if len(mdp) > 100:
        raise Erreur(400, 'Mot de passe trop long (100 caractères au plus).')
    return mdp


def hacher_mdp(mdp):
    sel = secrets.token_bytes(16)
    h = hashlib.scrypt(mdp.encode(), salt=sel, n=2 ** 14, r=8, p=1, dklen=32)
    return f'scrypt$16384$8$1${sel.hex()}${h.hex()}'


def verifier_mdp(mdp, stocke):
    try:
        algo, n, r, p, sel, h = stocke.split('$')
        calcul = hashlib.scrypt(mdp.encode(), salt=bytes.fromhex(sel), n=int(n), r=int(r), p=int(p), dklen=len(h) // 2)
        return algo == 'scrypt' and hmac.compare_digest(calcul.hex(), h)
    except (ValueError, TypeError, AttributeError):
        return False


_HASH_FACTICE = None


def hash_factice():
    """Pour qu'un pseudo inconnu prenne autant de temps qu'un mauvais mot de passe."""
    global _HASH_FACTICE
    if not _HASH_FACTICE:
        _HASH_FACTICE = hacher_mdp(secrets.token_hex(8))
    return _HASH_FACTICE


def limite(db, cle, maxi, fenetre):
    """Pas plus de « maxi » actions par « fenetre » secondes pour cette clé."""
    t = maintenant()
    ligne = db.execute('SELECT debut, compte FROM limites WHERE cle=?', (cle,)).fetchone()
    if not ligne or t - ligne['debut'] >= fenetre:
        db.execute('INSERT OR REPLACE INTO limites(cle, debut, compte) VALUES (?,?,1)', (cle, t))
        return True
    if ligne['compte'] >= maxi:
        return False
    db.execute('UPDATE limites SET compte = compte + 1 WHERE cle=?', (cle,))
    return True


def sous_limite(db, cle, maxi, fenetre):
    """Comme limite(), mais sans compter : pour ne compter que les actions réussies."""
    ligne = db.execute('SELECT debut, compte FROM limites WHERE cle=?', (cle,)).fetchone()
    return not ligne or maintenant() - ligne['debut'] >= fenetre or ligne['compte'] < maxi


def entier(v, mini=0, maxi=10 ** 9):
    try:
        n = int(v)
    except (TypeError, ValueError):
        return mini
    return max(mini, min(maxi, n))


def lire_reglage(db, cle, defaut=None):
    l = db.execute('SELECT valeur FROM reglages WHERE cle=?', (cle,)).fetchone()
    try:
        return json.loads(l['valeur']) if l else defaut
    except ValueError:
        return defaut


def ecrire_reglage(db, cle, valeur):
    db.execute('INSERT OR REPLACE INTO reglages(cle, valeur, maj_le) VALUES (?,?,?)',
               (cle, json.dumps(valeur, ensure_ascii=False), maintenant()))


class Erreur(Exception):
    def __init__(self, code, message, donnees=None):
        super().__init__(message)
        self.code, self.message, self.donnees = code, message, donnees or {}


# ---------------------------------------------------------------- requête / réponse
class Requete:
    def __init__(self, environ):
        self.environ = environ
        self.methode = environ.get('REQUEST_METHOD', 'GET').upper()
        self.chemin = environ.get('PATH_INFO', '/') or '/'
        # le site peut être monté sous un chemin (ex. /natxcode) : l'hébergeur le retire (SCRIPT_NAME) ou pas
        if PREFIXE and (self.chemin == PREFIXE or self.chemin.startswith(PREFIXE + '/')):
            self.chemin = self.chemin[len(PREFIXE):] or '/'
        self.query = {k: v[0] for k, v in parse_qs(environ.get('QUERY_STRING', '')).items()}
        self.origine = (environ.get('HTTP_ORIGIN') or '').rstrip('/')
        ip = environ.get('REMOTE_ADDR', '')
        if DERRIERE_PROXY and environ.get('HTTP_X_FORWARDED_FOR'):
            ip = environ['HTTP_X_FORWARDED_FOR'].split(',')[-1].strip()
        self.ip_hash = hacher_ip(ip)
        self._corps = None

    def json(self, maxi=8192):
        if self._corps is not None:
            return self._corps
        try:
            n = int(self.environ.get('CONTENT_LENGTH') or 0)
        except ValueError:
            n = 0
        if n > maxi:
            raise Erreur(413, 'Données trop grosses.')
        brut = self.environ['wsgi.input'].read(n) if n else b''
        try:
            self._corps = json.loads(brut.decode('utf-8')) if brut else {}
        except (ValueError, UnicodeDecodeError):
            raise Erreur(400, 'Données illisibles.')
        if not isinstance(self._corps, dict):
            raise Erreur(400, 'Données illisibles.')
        return self._corps

    def entete(self, nom):
        return self.environ.get('HTTP_' + nom.upper().replace('-', '_'))


def entetes_securite():
    h = [('X-Content-Type-Options', 'nosniff'), ('Referrer-Policy', 'no-referrer'),
         ('X-Frame-Options', 'DENY'), ('Cache-Control', 'no-store'),
         ('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'")]
    if HTTPS:
        h.append(('Strict-Transport-Security', 'max-age=31536000'))
    return h


def entetes_cors(req):
    if req.origine and req.origine in ORIGINES:
        return [('Access-Control-Allow-Origin', req.origine), ('Vary', 'Origin'),
                ('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS'),
                ('Access-Control-Allow-Headers', 'Content-Type, X-Compte, X-Admin'), ('Access-Control-Max-Age', '600')]
    return []


def reponse_json(code, donnees, req=None):
    corps = json.dumps(donnees, ensure_ascii=False).encode('utf-8')
    entetes = [('Content-Type', 'application/json; charset=utf-8'), ('Content-Length', str(len(corps)))] + entetes_securite()
    if req is not None:
        entetes += entetes_cors(req)
    return code, entetes, [corps]


# ---------------------------------------------------------------- comptes joueurs
def signer(id_, generation):
    return hmac.new(secret(), f'compte:{id_}:{generation}'.encode(), 'sha256').hexdigest()[:40]


def jeton_de(compte):
    """« id.génération.signature » : changer de mot de passe augmente la génération → les anciens jetons ne marchent plus."""
    return f"{compte['id']}.{compte['generation']}.{signer(compte['id'], compte['generation'])}"


def compte_connecte(req, db):
    jeton = req.entete('X-Compte') or ''
    m = re.fullmatch(r'(\d{1,12})\.(\d{1,9})\.([0-9a-f]{40})', jeton)
    if not m:
        raise Erreur(401, 'Connexion nécessaire.')
    id_, gen, sig = int(m.group(1)), int(m.group(2)), m.group(3)
    if not hmac.compare_digest(sig, signer(id_, gen)):
        raise Erreur(401, 'Connexion nécessaire.')
    c = db.execute('SELECT * FROM comptes WHERE id=?', (id_,)).fetchone()
    if not c or c['generation'] != gen:
        raise Erreur(401, 'Ta connexion a expiré : reconnecte-toi.')
    if c['bloque']:
        raise Erreur(403, 'Ce compte est bloqué.' + (f" Motif : {c['motif_blocage']}" if c['motif_blocage'] else ''))
    noter_visite(db, c)
    return c


def noter_visite(db, c):
    t = maintenant()
    if not c['vu_le'] or t - c['vu_le'] >= 60:
        db.execute('UPDATE comptes SET vu_le=? WHERE id=?', (t, c['id']))
    db.execute('INSERT OR IGNORE INTO visites(compte_id, jour) VALUES (?,?)', (c['id'], aujourdhui(t)))


def infos_compte(c):
    return {'pseudo': c['pseudo'], 'version': c['version'], 'maj_le': c['etat_maj'], 'cree_le': c['cree_le'],
            'mdp_provisoire': bool(c['mdp_provisoire'])}


def valider_partie(etat):
    """La partie = la sauvegarde du jeu (objet JSON). On vérifie la forme et la taille, on ne la modifie pas."""
    if not isinstance(etat, dict):
        raise Erreur(400, 'Partie illisible.')
    if not isinstance(etat.get('progres', {}), dict):
        raise Erreur(400, 'Partie illisible (progression).')
    brut = json.dumps(etat, ensure_ascii=False, separators=(',', ':'))
    if len(brut.encode('utf-8')) > TAILLE_PARTIE:
        raise Erreur(413, 'Partie trop grosse.')
    return brut


def resume_partie(etat):
    """Les chiffres que l'admin voit dans la liste des joueurs."""
    progres = etat.get('progres') if isinstance(etat.get('progres'), dict) else {}
    cours = {str(k)[:20]: len(v) for k, v in list(progres.items())[:10] if isinstance(v, dict)}
    return {'xp': entier(etat.get('xp')), 'lecons': sum(cours.values()), 'serie': entier(etat.get('serie'), 0, 100000),
            'gemmes': entier(etat.get('gemmes')), 'cours': cours}


def enregistrer_partie(db, id_, etat, brut, version):
    r = resume_partie(etat)
    t = maintenant()
    db.execute("""UPDATE comptes SET etat=?, etat_maj=?, version=?, xp=?, lecons=?, serie=?, gemmes=?, cours=? WHERE id=?""",
               (brut, t, version, r['xp'], r['lecons'], r['serie'], r['gemmes'], json.dumps(r['cours']), id_))
    return t


def annonce_publique(db):
    a = lire_reglage(db, 'annonce')
    if a and a.get('active') and a.get('texte'):
        return {'id': a['id'], 'texte': a['texte'], 'style': a.get('style', 'info')}
    return None


# ---------------------------------------------------------------- API du jeu
def api_sante(req, db):
    return 200, {'ok': True, 'version': VERSION_API, 'annonce': annonce_publique(db)}


def api_inscription(req, db):
    d = req.json(maxi=TAILLE_PARTIE + 4096)
    # seuls les comptes vraiment créés comptent (se tromper de pseudo ne bloque pas) ; + une limite large sur les essais
    if not sous_limite(db, 'inscription:h:' + req.ip_hash, 5, 3600) or not sous_limite(db, 'inscription:j:' + req.ip_hash, 20, 86400) \
            or not limite(db, 'inscription:essais:' + req.ip_hash, 60, 3600):
        raise Erreur(429, "Trop de comptes créés depuis cette connexion. Réessaie plus tard.")
    pseudo = verifier_pseudo(nettoyer(d.get('pseudo'), 40))
    mdp = verifier_mdp_joueur(d.get('mot_de_passe'))
    etat = d.get('etat')
    brut = valider_partie(etat) if etat is not None else None
    t = maintenant()
    try:
        cur = db.execute('INSERT INTO comptes(pseudo, pseudo_cle, hash_mdp, cree_le, vu_le, ip_hash) VALUES (?,?,?,?,?,?)',
                         (pseudo, cle_pseudo(pseudo), hacher_mdp(mdp), t, t, req.ip_hash))
    except sqlite3.IntegrityError:
        raise Erreur(409, 'Ce pseudo est déjà pris, choisis-en un autre.')
    limite(db, 'inscription:h:' + req.ip_hash, 5, 3600)
    limite(db, 'inscription:j:' + req.ip_hash, 20, 86400)
    id_ = cur.lastrowid
    if brut is not None:
        enregistrer_partie(db, id_, etat, brut, 1)
    c = db.execute('SELECT * FROM comptes WHERE id=?', (id_,)).fetchone()
    noter_visite(db, c)
    return 201, {'jeton': jeton_de(c), 'compte': infos_compte(c)}


def api_connexion(req, db):
    d = req.json()
    pseudo = nettoyer(d.get('pseudo'), 40)
    mdp = d.get('mot_de_passe') if isinstance(d.get('mot_de_passe'), str) else ''
    cle = cle_pseudo(pseudo)
    if not limite(db, 'connexion:ip:' + req.ip_hash, 15, 900) or \
            not limite(db, 'connexion:p:' + hashlib.sha256(cle.encode()).hexdigest()[:16], 10, 900):
        raise Erreur(429, "Trop d'essais. Attends 15 minutes.")
    c = db.execute('SELECT * FROM comptes WHERE pseudo_cle=?', (cle,)).fetchone()
    ok = verifier_mdp(mdp[:100], c['hash_mdp'] if c else hash_factice()) and c is not None
    if not ok:
        raise Erreur(401, 'Pseudo ou mot de passe incorrect.')
    if c['bloque']:
        raise Erreur(403, 'Ce compte est bloqué.' + (f" Motif : {c['motif_blocage']}" if c['motif_blocage'] else ''))
    noter_visite(db, c)
    return 200, {'jeton': jeton_de(c), 'compte': infos_compte(c)}


def api_partie_lire(req, db):
    c = compte_connecte(req, db)
    return 200, {'compte': infos_compte(c), 'etat': json.loads(c['etat']) if c['etat'] else None}


def api_partie_ecrire(req, db):
    c = compte_connecte(req, db)
    if not limite(db, f"partie:{c['id']}", 240, 3600):
        raise Erreur(429, 'Trop de sauvegardes : réessaie dans un moment.')
    d = req.json(maxi=TAILLE_PARTIE + 4096)
    etat = d.get('etat')
    brut = valider_partie(etat)
    # la partie a changé ailleurs (autre appareil) depuis la dernière synchro de celui-ci : on ne l'écrase pas sans le dire
    if not d.get('forcer') and c['etat'] is not None and entier(d.get('version'), -1) != c['version']:
        raise Erreur(409, 'Ta partie a changé sur un autre appareil.', {'version': c['version'], 'maj_le': c['etat_maj']})
    version = c['version'] + 1
    t = enregistrer_partie(db, c['id'], etat, brut, version)
    return 200, {'ok': True, 'version': version, 'maj_le': t}


def api_cadeaux(req, db):
    """Cadeaux pas encore reçus : ceux pour ce joueur + ceux « pour tous » (un nouveau joueur reçoit aussi
    ceux envoyés dans les 30 jours avant la création de son compte). Une fois renvoyés, ils sont marqués reçus."""
    c = compte_connecte(req, db)
    if not limite(db, f"cadeaux:{c['id']}", 120, 3600):
        raise Erreur(429, 'Réessaie dans un moment.')
    lignes = db.execute("""SELECT * FROM cadeaux g WHERE annule_le IS NULL AND (compte_id=? OR (compte_id IS NULL AND g.cree_le >= ?))
        AND NOT EXISTS (SELECT 1 FROM cadeaux_recus r WHERE r.cadeau_id=g.id AND r.compte_id=?) ORDER BY id LIMIT 20""",
                        (c['id'], c['cree_le'] - 30 * 86400, c['id'])).fetchall()
    t = maintenant()
    recus = []
    for g in lignes:
        if db.execute('INSERT OR IGNORE INTO cadeaux_recus(cadeau_id, compte_id, recu_le) VALUES (?,?,?)', (g['id'], c['id'], t)).rowcount:
            recus.append({'id': g['id'], 'gemmes': g['gemmes'], 'vies': g['vies'], 'message': g['message'] or ''})
    return 200, {'cadeaux': recus}


def api_mot_de_passe(req, db):
    c = compte_connecte(req, db)
    d = req.json()
    if not limite(db, f"mdp:{c['id']}", 10, 3600):
        raise Erreur(429, "Trop d'essais. Attends un peu.")
    if not verifier_mdp(str(d.get('ancien') or '')[:100], c['hash_mdp']):
        raise Erreur(403, 'Mot de passe actuel incorrect.')
    nouveau = verifier_mdp_joueur(d.get('nouveau'))
    db.execute('UPDATE comptes SET hash_mdp=?, mdp_provisoire=0, generation=generation+1 WHERE id=?', (hacher_mdp(nouveau), c['id']))
    c = db.execute('SELECT * FROM comptes WHERE id=?', (c['id'],)).fetchone()
    return 200, {'jeton': jeton_de(c), 'compte': infos_compte(c)}


def api_deconnexion_partout(req, db):
    c = compte_connecte(req, db)
    db.execute('UPDATE comptes SET generation=generation+1 WHERE id=?', (c['id'],))
    return 200, {'ok': True}


def api_supprimer_compte(req, db):
    c = compte_connecte(req, db)
    d = req.json()
    if not limite(db, f"mdp:{c['id']}", 10, 3600):
        raise Erreur(429, "Trop d'essais. Attends un peu.")
    if not verifier_mdp(str(d.get('mot_de_passe') or '')[:100], c['hash_mdp']):
        raise Erreur(403, 'Mot de passe incorrect.')
    supprimer_compte(db, c['id'])
    return 200, {'ok': True}


def supprimer_compte(db, id_):
    db.execute('DELETE FROM visites WHERE compte_id=?', (id_,))
    db.execute('DELETE FROM cadeaux_recus WHERE compte_id=?', (id_,))
    db.execute('DELETE FROM cadeaux WHERE compte_id=?', (id_,))
    db.execute('DELETE FROM comptes WHERE id=?', (id_,))


# ---------------------------------------------------------------- espace admin
def session_admin(req, db):
    jeton = req.entete('X-Admin') or ''
    if not re.fullmatch(r'[A-Za-z0-9_-]{30,80}', jeton):
        raise Erreur(401, 'Connexion admin nécessaire.')
    h = hashlib.sha256(jeton.encode()).hexdigest()
    s = db.execute('SELECT s.*, a.identifiant FROM sessions_admin s JOIN admins a ON a.id=s.admin_id WHERE s.jeton_hash=?', (h,)).fetchone()
    t = maintenant()
    if not s or s['expire_le'] < t or (s['vu_le'] and t - s['vu_le'] > INACTIVITE_ADMIN):
        if s:
            db.execute('DELETE FROM sessions_admin WHERE jeton_hash=?', (h,))
        raise Erreur(401, 'Session admin expirée : reconnecte-toi.')
    if not s['vu_le'] or t - s['vu_le'] >= 60:
        db.execute('UPDATE sessions_admin SET vu_le=? WHERE jeton_hash=?', (t, h))
    return s


def journaliser(db, s, action, cible=None):
    db.execute('INSERT INTO journal(admin, action, cible, cree_le) VALUES (?,?,?,?)', (s['identifiant'], action[:300], cible, maintenant()))
    db.execute('DELETE FROM journal WHERE id <= (SELECT MAX(id) - 2000 FROM journal)')


def admin_connexion(req, db):
    d = req.json()
    ident = nettoyer(d.get('identifiant'), 60).lower()
    mdp = d.get('mot_de_passe') if isinstance(d.get('mot_de_passe'), str) else ''
    if not limite(db, 'admin:ip:' + req.ip_hash, 8, 900) or not limite(db, 'admin:id:' + hashlib.sha256(ident.encode()).hexdigest()[:16], 8, 900):
        raise Erreur(429, "Trop d'essais. Attends 15 minutes.")
    a = db.execute('SELECT * FROM admins WHERE identifiant=?', (ident,)).fetchone()
    ok = verifier_mdp(mdp[:200], a['hash_mdp'] if a else hash_factice()) and a is not None
    if not ok:
        raise Erreur(401, 'Identifiant ou mot de passe incorrect.')
    t = maintenant()
    jeton = secrets.token_urlsafe(32)
    db.execute('DELETE FROM sessions_admin WHERE expire_le < ? OR vu_le < ?', (t, t - INACTIVITE_ADMIN))
    db.execute('INSERT INTO sessions_admin(jeton_hash, admin_id, cree_le, expire_le, vu_le) VALUES (?,?,?,?,?)',
               (hashlib.sha256(jeton.encode()).hexdigest(), a['id'], t, t + DUREE_SESSION_ADMIN, t))
    db.execute('UPDATE admins SET derniere_connexion=? WHERE id=?', (t, a['id']))
    journaliser(db, {'identifiant': ident}, 'connexion')
    return 200, {'jeton': jeton, 'identifiant': ident}


def admin_deconnexion(req, db):
    jeton = req.entete('X-Admin') or ''
    db.execute('DELETE FROM sessions_admin WHERE jeton_hash=?', (hashlib.sha256(jeton.encode()).hexdigest(),))
    return 200, {'ok': True}


def ligne_joueur(c):
    try:
        cours = json.loads(c['cours'] or '{}')
    except ValueError:
        cours = {}
    return {'id': c['id'], 'pseudo': c['pseudo'], 'xp': c['xp'], 'lecons': c['lecons'], 'serie': c['serie'], 'gemmes': c['gemmes'],
            'cours': cours, 'cree_le': c['cree_le'], 'vu_le': c['vu_le'], 'maj_le': c['etat_maj'], 'bloque': bool(c['bloque']),
            'motif_blocage': c['motif_blocage'] or '', 'mdp_provisoire': bool(c['mdp_provisoire'])}


def admin_tableau(req, db):
    s = session_admin(req, db)
    j = aujourdhui()
    t = maintenant()

    def actifs(jours):
        depuis = aujourdhui(t - (jours - 1) * 86400)
        return db.execute('SELECT COUNT(DISTINCT compte_id) n FROM visites WHERE jour >= ?', (depuis,)).fetchone()['n']
    total = db.execute('SELECT COUNT(*) n, COALESCE(SUM(lecons),0) l, COALESCE(SUM(xp),0) x FROM comptes').fetchone()
    par_jour = [dict(r) for r in db.execute('SELECT jour, COUNT(*) n FROM visites WHERE jour >= ? GROUP BY jour ORDER BY jour',
                                            (aujourdhui(t - 13 * 86400),))]
    top = [ligne_joueur(c) for c in db.execute('SELECT * FROM comptes ORDER BY xp DESC, id LIMIT 10')]
    return 200, {
        'admin': s['identifiant'], 'aujourdhui': j,
        'comptes': total['n'], 'lecons': total['l'], 'xp': total['x'],
        'actifs_jour': actifs(1), 'actifs_7j': actifs(7), 'actifs_30j': actifs(30),
        'nouveaux_7j': db.execute('SELECT COUNT(*) n FROM comptes WHERE cree_le >= ?', (t - 7 * 86400,)).fetchone()['n'],
        'bloques': db.execute('SELECT COUNT(*) n FROM comptes WHERE bloque=1').fetchone()['n'],
        'par_jour': par_jour, 'top': top, 'annonce': lire_reglage(db, 'annonce'),
    }


TRIS = {'xp': 'xp DESC, id', 'lecons': 'lecons DESC, id', 'vu': 'COALESCE(vu_le,0) DESC, id', 'cree': 'cree_le DESC, id',
        'pseudo': 'pseudo_cle, id', 'serie': 'serie DESC, id'}


def admin_joueurs(req, db):
    session_admin(req, db)
    q = cle_pseudo(nettoyer(req.query.get('q'), 40))
    tri = TRIS.get(req.query.get('tri'), TRIS['vu'])
    page = entier(req.query.get('page'), 0, 10000)
    filtre = '%' + re.sub(r'([%_\\])', r'\\\1', q) + '%'
    n = db.execute("SELECT COUNT(*) n FROM comptes WHERE pseudo_cle LIKE ? ESCAPE '\\'", (filtre,)).fetchone()['n']
    lignes = db.execute(f"SELECT * FROM comptes WHERE pseudo_cle LIKE ? ESCAPE '\\' ORDER BY {tri} LIMIT 50 OFFSET ?",
                        (filtre, page * 50)).fetchall()
    return 200, {'total': n, 'page': page, 'joueurs': [ligne_joueur(c) for c in lignes]}


def compte_existant(db, id_):
    c = db.execute('SELECT * FROM comptes WHERE id=?', (id_,)).fetchone()
    if not c:
        raise Erreur(404, 'Ce joueur n\'existe pas (ou plus).')
    return c


def admin_joueur(req, db, id_):
    session_admin(req, db)
    c = compte_existant(db, id_)
    visites = [r['jour'] for r in db.execute('SELECT jour FROM visites WHERE compte_id=? ORDER BY jour DESC LIMIT 60', (id_,))]
    cadeaux = [dict(r) for r in db.execute("""SELECT g.id, g.gemmes, g.vies, g.message, g.cree_le, g.annule_le, r.recu_le
        FROM cadeaux g LEFT JOIN cadeaux_recus r ON r.cadeau_id=g.id AND r.compte_id=? WHERE g.compte_id=? ORDER BY g.id DESC LIMIT 30""",
                                           (id_, id_))]
    try:
        etat = json.loads(c['etat']) if c['etat'] else None
    except ValueError:
        etat = None
    return 200, {'joueur': ligne_joueur(c), 'visites': visites, 'cadeaux': cadeaux, 'etat': etat}


def admin_cadeau_creer(req, db):
    s = session_admin(req, db)
    d = req.json()
    gemmes = entier(d.get('gemmes'), 0, 100000)
    vies = entier(d.get('vies'), 0, MAX_VIES)
    message = nettoyer(d.get('message'), 200)
    if not gemmes and not vies and not message:
        raise Erreur(400, 'Mets au moins des gemmes, des vies ou un message.')
    cible = d.get('cible')
    if cible == 'tous':
        compte_id, nom = None, 'tous les joueurs'
    elif cible == 'joueur':
        if d.get('compte_id') is not None:
            c = compte_existant(db, entier(d.get('compte_id'), 0))
        else:
            c = db.execute('SELECT * FROM comptes WHERE pseudo_cle=?', (cle_pseudo(nettoyer(d.get('pseudo'), 40)),)).fetchone()
            if not c:
                raise Erreur(404, 'Aucun joueur avec ce pseudo.')
        compte_id, nom = c['id'], c['pseudo']
    else:
        raise Erreur(400, 'Choisis à qui envoyer le cadeau.')
    cur = db.execute('INSERT INTO cadeaux(compte_id, gemmes, vies, message, cree_le, cree_par) VALUES (?,?,?,?,?,?)',
                     (compte_id, gemmes, vies, message, maintenant(), s['identifiant']))
    journaliser(db, s, f'cadeau #{cur.lastrowid} : {gemmes} gemmes, {vies} vies', nom)
    return 201, {'ok': True, 'id': cur.lastrowid, 'pour': nom}


def admin_cadeaux(req, db):
    session_admin(req, db)
    lignes = db.execute("""SELECT g.*, c.pseudo, (SELECT COUNT(*) FROM cadeaux_recus r WHERE r.cadeau_id=g.id) recus
        FROM cadeaux g LEFT JOIN comptes c ON c.id=g.compte_id ORDER BY g.id DESC LIMIT 60""").fetchall()
    return 200, {'cadeaux': [{'id': g['id'], 'pour': g['pseudo'] if g['compte_id'] else None, 'tous': g['compte_id'] is None,
                              'gemmes': g['gemmes'], 'vies': g['vies'], 'message': g['message'] or '', 'cree_le': g['cree_le'],
                              'cree_par': g['cree_par'], 'annule_le': g['annule_le'], 'recus': g['recus']} for g in lignes]}


def admin_cadeau_annuler(req, db, id_):
    s = session_admin(req, db)
    if not db.execute('UPDATE cadeaux SET annule_le=? WHERE id=? AND annule_le IS NULL', (maintenant(), id_)).rowcount:
        raise Erreur(404, 'Cadeau introuvable ou déjà annulé.')
    journaliser(db, s, f'cadeau #{id_} annulé')
    return 200, {'ok': True}


def admin_annonce(req, db):
    session_admin(req, db)
    return 200, {'annonce': lire_reglage(db, 'annonce')}


def admin_annonce_ecrire(req, db):
    s = session_admin(req, db)
    d = req.json()
    texte = nettoyer(d.get('texte'), 300)
    style = d.get('style') if d.get('style') in STYLES_ANNONCE else 'info'
    active = bool(d.get('active')) and bool(texte)
    avant = lire_reglage(db, 'annonce') or {}
    # nouvelle annonce (texte changé) = nouvel identifiant : les joueurs la reverront une fois
    id_ = avant.get('id', 0) + 1 if texte != avant.get('texte') else avant.get('id', 1)
    a = {'id': id_, 'texte': texte, 'style': style, 'active': active, 'maj_le': maintenant(), 'par': s['identifiant']}
    ecrire_reglage(db, 'annonce', a)
    journaliser(db, s, 'annonce ' + ('publiée' if active else 'retirée'), texte[:80])
    return 200, {'annonce': a}


def admin_mdp_provisoire(req, db, id_):
    s = session_admin(req, db)
    c = compte_existant(db, id_)
    mdp = ''.join(secrets.choice(ALPHABET) for _ in range(8))
    db.execute('UPDATE comptes SET hash_mdp=?, mdp_provisoire=1, generation=generation+1 WHERE id=?', (hacher_mdp(mdp), id_))
    journaliser(db, s, 'mot de passe provisoire', c['pseudo'])
    return 200, {'mot_de_passe': mdp, 'pseudo': c['pseudo']}


def admin_bloquer(req, db, id_):
    s = session_admin(req, db)
    c = compte_existant(db, id_)
    d = req.json()
    bloque = bool(d.get('bloque'))
    motif = nettoyer(d.get('motif'), 200) if bloque else None
    # bloquer déconnecte aussi tous ses appareils
    db.execute('UPDATE comptes SET bloque=?, motif_blocage=?, generation=generation+? WHERE id=?', (int(bloque), motif, int(bloque), id_))
    journaliser(db, s, 'compte bloqué' if bloque else 'compte débloqué', c['pseudo'])
    return 200, {'ok': True}


def admin_renommer(req, db, id_):
    s = session_admin(req, db)
    c = compte_existant(db, id_)
    pseudo = verifier_pseudo(nettoyer(req.json().get('pseudo'), 40))
    try:
        db.execute('UPDATE comptes SET pseudo=?, pseudo_cle=? WHERE id=?', (pseudo, cle_pseudo(pseudo), id_))
    except sqlite3.IntegrityError:
        raise Erreur(409, 'Ce pseudo est déjà pris.')
    journaliser(db, s, f'renommé en {pseudo}', c['pseudo'])
    return 200, {'ok': True}


def admin_supprimer(req, db, id_):
    s = session_admin(req, db)
    c = compte_existant(db, id_)
    if str(req.json().get('confirmation') or '') != c['pseudo']:
        raise Erreur(428, f"Pour confirmer, tape exactement le pseudo « {c['pseudo']} ».")
    supprimer_compte(db, id_)
    journaliser(db, s, 'compte supprimé', c['pseudo'])
    return 200, {'ok': True}


def admin_journal(req, db):
    session_admin(req, db)
    return 200, {'journal': [dict(r) for r in db.execute('SELECT admin, action, cible, cree_le FROM journal ORDER BY id DESC LIMIT 150')]}


# ---------------------------------------------------------------- aiguillage
ROUTES = [
    ('GET', r'/api/sante', api_sante),
    ('POST', r'/api/inscription', api_inscription),
    ('POST', r'/api/connexion', api_connexion),
    ('GET', r'/api/partie', api_partie_lire),
    ('POST', r'/api/partie', api_partie_ecrire),
    ('POST', r'/api/cadeaux', api_cadeaux),
    ('POST', r'/api/mot-de-passe', api_mot_de_passe),
    ('POST', r'/api/deconnexion-partout', api_deconnexion_partout),
    ('POST', r'/api/supprimer-compte', api_supprimer_compte),
    ('POST', r'/api/admin/connexion', admin_connexion),
    ('POST', r'/api/admin/deconnexion', admin_deconnexion),
    ('GET', r'/api/admin/tableau', admin_tableau),
    ('GET', r'/api/admin/joueurs', admin_joueurs),
    ('GET', r'/api/admin/joueurs/(\d+)', admin_joueur),
    ('POST', r'/api/admin/joueurs/(\d+)/mot-de-passe', admin_mdp_provisoire),
    ('POST', r'/api/admin/joueurs/(\d+)/bloquer', admin_bloquer),
    ('POST', r'/api/admin/joueurs/(\d+)/renommer', admin_renommer),
    ('POST', r'/api/admin/joueurs/(\d+)/supprimer', admin_supprimer),
    ('GET', r'/api/admin/cadeaux', admin_cadeaux),
    ('POST', r'/api/admin/cadeaux', admin_cadeau_creer),
    ('POST', r'/api/admin/cadeaux/(\d+)/annuler', admin_cadeau_annuler),
    ('GET', r'/api/admin/annonce', admin_annonce),
    ('POST', r'/api/admin/annonce', admin_annonce_ecrire),
    ('GET', r'/api/admin/journal', admin_journal),
]
RAISONS = {200: 'OK', 201: 'Created', 204: 'No Content', 400: 'Bad Request', 401: 'Unauthorized', 403: 'Forbidden',
           404: 'Not Found', 405: 'Method Not Allowed', 409: 'Conflict', 413: 'Payload Too Large', 428: 'Precondition Required',
           429: 'Too Many Requests', 500: 'Internal Server Error'}
_compteur = [0]


def application(environ, start_response):
    req = Requete(environ)
    try:
        if req.methode == 'OPTIONS':
            code, entetes, corps = 204, entetes_cors(req) + entetes_securite(), [b'']
        elif req.chemin == '/':
            code, entetes, corps = reponse_json(200, {'nom': 'Serveur Natx Code', 'api': (PREFIXE or '') + '/api/sante'}, req)
        else:
            code, entetes, corps = traiter(req)
    except Exception as e:  # jamais de détails techniques vers le navigateur
        print('Erreur serveur :', repr(e), file=sys.stderr)
        code, entetes, corps = reponse_json(500, {'erreur': 'Erreur du serveur.'}, req)
    start_response(f'{code} {RAISONS.get(code, "OK")}', entetes)
    return corps


def traiter(req):
    for methode, motif, fonction in ROUTES:
        m = re.fullmatch(motif, req.chemin)
        if not m or methode != req.methode:
            continue
        db = connexion()
        try:
            _compteur[0] += 1
            if _compteur[0] % 200 == 1:
                menage(db)
            args = [int(g) for g in m.groups()]
            code, donnees = fonction(req, db, *args)
            return reponse_json(code, donnees, req)
        except Erreur as e:
            return reponse_json(e.code, {'erreur': e.message, **e.donnees}, req)
        finally:
            db.close()
    if any(re.fullmatch(motif, req.chemin) for _, motif, _ in ROUTES):
        return reponse_json(405, {'erreur': 'Méthode non autorisée.'}, req)
    return reponse_json(404, {'erreur': 'Introuvable.'}, req)


def menage(db):
    """De temps en temps : vieilles limites et sessions, visites de plus de 400 jours, et une sauvegarde par jour."""
    t = maintenant()
    db.execute('DELETE FROM limites WHERE debut < ?', (t - 86400,))
    db.execute('DELETE FROM sessions_admin WHERE expire_le < ?', (t,))
    db.execute('DELETE FROM visites WHERE jour < ?', (aujourdhui(t - 400 * 86400),))
    try:
        sauvegarde_auto()
    except Exception as e:
        print('Sauvegarde automatique impossible :', repr(e), file=sys.stderr)


def faire_sauvegarde(nom=None):
    dossier = os.path.join(DONNEES, 'sauvegardes')
    os.makedirs(dossier, exist_ok=True)
    chemin = os.path.join(dossier, nom or f'natxcode-{aujourdhui()}.db')
    source = connexion()
    try:
        cible = sqlite3.connect(chemin)
        with cible:
            source.backup(cible)
        cible.close()
    finally:
        source.close()
    # on garde les 14 dernières sauvegardes automatiques
    autos = sorted(f for f in os.listdir(dossier) if re.fullmatch(r'natxcode-\d{4}-\d{2}-\d{2}\.db', f))
    for f in autos[:-14]:
        os.remove(os.path.join(dossier, f))
    return chemin


def sauvegarde_auto():
    chemin = os.path.join(DONNEES, 'sauvegardes', f'natxcode-{aujourdhui()}.db')
    if not os.path.exists(chemin):
        faire_sauvegarde()


# ---------------------------------------------------------------- ligne de commande
class ServeurMultiTache(ThreadingMixIn, WSGIServer):
    daemon_threads = True


class Silencieux(WSGIRequestHandler):
    def log_message(self, fmt, *args):
        sys.stderr.write('%s\n' % (fmt % args))


def creer_admin(identifiant, mdp=None):
    identifiant = nettoyer(identifiant, 60).lower()
    if not re.fullmatch(r'[a-z0-9._-]{3,60}', identifiant):
        sys.exit('Identifiant : 3 à 60 caractères (lettres, chiffres, . _ -).')
    if mdp is None:
        mdp = getpass.getpass('Mot de passe admin (10 caractères ou plus) : ')
        if getpass.getpass('Encore une fois : ') != mdp:
            sys.exit('Les deux mots de passe sont différents.')
    if len(mdp) < 10:
        sys.exit('Mot de passe trop court (10 caractères au moins).')
    db = connexion()
    db.execute("""INSERT INTO admins(identifiant, hash_mdp, cree_le) VALUES (?,?,?)
        ON CONFLICT(identifiant) DO UPDATE SET hash_mdp=excluded.hash_mdp""", (identifiant, hacher_mdp(mdp), maintenant()))
    db.execute('DELETE FROM sessions_admin WHERE admin_id=(SELECT id FROM admins WHERE identifiant=?)', (identifiant,))
    db.close()
    print(f'Compte admin « {identifiant} » prêt.')


if __name__ == '__main__':
    commande = sys.argv[1] if len(sys.argv) > 1 else 'serve'
    if commande == 'serve':
        port = int(sys.argv[2]) if len(sys.argv) > 2 else 8832
        if len(sys.argv) > 3:  # pour essayer en local comme en ligne : serve 8832 /natxcode
            PREFIXE = '/' + sys.argv[3].strip('/')
        secret()
        connexion().close()
        with make_server('127.0.0.1', port, application, server_class=ServeurMultiTache, handler_class=Silencieux) as s:
            print(f'Serveur Natx Code : http://127.0.0.1:{port}{PREFIXE}/api/sante')
            s.serve_forever()
    elif commande == 'creer-admin' and len(sys.argv) > 2:
        # mot de passe tapé au clavier (ou NXC_MDP_ADMIN, seulement pour les tests automatiques)
        creer_admin(sys.argv[2], os.environ.get('NXC_MDP_ADMIN'))
    elif commande == 'sauvegarder':
        print('Sauvegarde :', faire_sauvegarde(f'natxcode-manuelle-{time.strftime("%Y%m%d-%H%M%S")}.db'))
    else:
        print(__doc__)
