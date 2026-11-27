#!/usr/bin/env python3
"""LINKCODE — serveur des comptes joueurs (sauvegarde en ligne) et de l'espace admin (page /admin/).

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
import mimetypes
import threading
import unicodedata
from socketserver import ThreadingMixIn
from urllib.parse import parse_qs, urlparse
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
CREATE TABLE IF NOT EXISTS actions_faites (cle TEXT PRIMARY KEY, cree_le INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS erreurs (id INTEGER PRIMARY KEY, cree_le INTEGER NOT NULL, route TEXT, type TEXT, message TEXT);
"""


def ajouter_colonnes(db, table, colonnes):
    deja = {r[1] for r in db.execute(f'PRAGMA table_info({table})')}
    nouvelles = [c for c in colonnes if c.split()[0] not in deja]
    for c in nouvelles:
        db.execute(f'ALTER TABLE {table} ADD COLUMN {c}')
    return [c.split()[0] for c in nouvelles]


def migrer(db):
    """Mise à niveau d'une base existante : on ajoute, on ne supprime jamais rien."""
    ajouter_colonnes(db, 'admins', ["role TEXT NOT NULL DEFAULT 'admin'", 'actif INTEGER NOT NULL DEFAULT 1',
                                    'doit_changer_mdp INTEGER NOT NULL DEFAULT 0', 'cree_par TEXT'])
    if ajouter_colonnes(db, 'sessions_admin', ['csrf TEXT']):
        db.execute('DELETE FROM sessions_admin')  # anciennes sessions (sans jeton anti-CSRF) : on se reconnecte
    # le tout premier compte admin (celui de Nathan) devient super administrateur s'il n'y en a pas encore
    if not db.execute("SELECT 1 FROM admins WHERE role='super_admin'").fetchone():
        premier = db.execute('SELECT id FROM admins ORDER BY id LIMIT 1').fetchone()
        if premier:
            db.execute("UPDATE admins SET role='super_admin' WHERE id=?", (premier['id'],))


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
            migrer(db)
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
        self.base = (environ.get('SCRIPT_NAME') or '').rstrip('/') or PREFIXE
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

    def cookie(self, nom):
        for morceau in (self.environ.get('HTTP_COOKIE') or '').split(';'):
            k, _, v = morceau.strip().partition('=')
            if k == nom:
                return v
        return None


def entetes_securite(statique=False):
    if statique:  # la page admin : ses propres fichiers + les polices Google, rien d'autre
        csp = ("default-src 'self'; img-src 'self' data:; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; "
               "script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")
    else:
        csp = "default-src 'none'; frame-ancestors 'none'"
    h = [('X-Content-Type-Options', 'nosniff'), ('Referrer-Policy', 'no-referrer'),
         ('X-Frame-Options', 'DENY'), ('Cache-Control', 'no-cache' if statique else 'no-store'),
         ('Content-Security-Policy', csp)]
    if HTTPS:
        h.append(('Strict-Transport-Security', 'max-age=31536000'))
    return h


def entetes_cors(req):
    if req.origine and req.origine in ORIGINES:
        return [('Access-Control-Allow-Origin', req.origine), ('Vary', 'Origin'),
                ('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS'),
                ('Access-Control-Allow-Headers', 'Content-Type, X-Compte, X-Admin'), ('Access-Control-Max-Age', '600')]
    return []


def reponse_json(code, donnees, req=None, extra=()):
    """req = requête du jeu (on ajoute le CORS) ; None pour la page admin (même site, pas de CORS)."""
    corps = json.dumps(donnees, ensure_ascii=False).encode('utf-8')
    entetes = [('Content-Type', 'application/json; charset=utf-8'), ('Content-Length', str(len(corps)))] + entetes_securite()
    if req is not None:
        entetes += entetes_cors(req)
    return code, entetes + list(extra), [corps]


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


# ---------------------------------------------------------------- espace admin (comme celui de Natx Royale)
# Page servie par ce serveur (/admin/), session = cookie HttpOnly SameSite=Strict + jeton anti-CSRF,
# rôles et permissions vérifiés ICI à chaque requête (le menu de la page ne fait que suivre).
ROLES = {'super_admin': 'Super administrateur', 'admin': 'Administrateur', 'moderateur': 'Modérateur'}
_TOUS = set(ROLES)
PERMISSIONS = {
    'tableau': _TOUS, 'joueurs.voir': _TOUS, 'joueurs.moderer': _TOUS, 'contenu': _TOUS,
    'joueurs.supprimer': {'super_admin', 'admin'}, 'cadeaux': {'super_admin', 'admin'}, 'annonce': {'super_admin', 'admin'},
    'journal': {'super_admin', 'admin'}, 'serveur': {'super_admin', 'admin'},
    'sauvegardes': {'super_admin'}, 'admins': {'super_admin'},
}
COOKIE_ADMIN = 'nxc_admin'
DEMARRE_LE = time.time()


def permissions_de(role):
    return sorted(p for p, roles in PERMISSIONS.items() if role in roles)


def mot_de_passe_provisoire(n=10):
    return ''.join(secrets.choice(ALPHABET) for _ in range(n))


def cookie_session(req, valeur, age):
    # le cookie ne sert que pour ce site (pas pour Chrysalide ni Natx Royale, sur le même domaine)
    c = f'{COOKIE_ADMIN}={valeur}; Path={req.base or ""}/; HttpOnly; SameSite=Strict; Max-Age={age}'
    return ('Set-Cookie', c + ('; Secure' if HTTPS else ''))


def session_admin(req, db, permission=None, ecriture=False, libre=False):
    """Vérifie la session, le jeton anti-CSRF (modifications) et la permission demandée."""
    jeton = req.cookie(COOKIE_ADMIN) or ''
    if not re.fullmatch(r'[A-Za-z0-9_-]{30,80}', jeton):
        raise Erreur(401, 'Connexion nécessaire.')
    h = hashlib.sha256(jeton.encode()).hexdigest()
    s = db.execute("""SELECT s.*, a.identifiant, a.role, a.actif, a.doit_changer_mdp FROM sessions_admin s
        JOIN admins a ON a.id = s.admin_id WHERE s.jeton_hash=?""", (h,)).fetchone()
    t = maintenant()
    if not s or s['expire_le'] < t or (s['vu_le'] and t - s['vu_le'] > INACTIVITE_ADMIN) or not s['actif']:
        if s:
            db.execute('DELETE FROM sessions_admin WHERE jeton_hash=?', (h,))
        raise Erreur(401, 'Session expirée, reconnecte-toi.')
    if s['role'] not in ROLES:
        raise Erreur(403, 'Accès refusé.')
    if ecriture and not hmac.compare_digest(req.entete('X-CSRF') or '', s['csrf'] or ''):
        raise Erreur(403, 'Requête refusée (jeton de sécurité manquant) : recharge la page.')
    if s['doit_changer_mdp'] and not libre:
        raise Erreur(403, "Change d'abord ton mot de passe provisoire (page « Mon compte »).")
    if permission and s['role'] not in PERMISSIONS[permission]:
        raise Erreur(403, f"Ton rôle ({ROLES[s['role']]}) ne permet pas de faire ça.")
    if not s['vu_le'] or t - s['vu_le'] >= 60:
        db.execute('UPDATE sessions_admin SET vu_le=? WHERE jeton_hash=?', (t, h))
    return s


def exiger_mdp(db, s, d):
    """Pour les actions graves, on redemande le mot de passe de l'admin connecté."""
    a = db.execute('SELECT hash_mdp FROM admins WHERE id=?', (s['admin_id'],)).fetchone()
    mdp = d.get('mot_de_passe') if isinstance(d.get('mot_de_passe'), str) else ''
    if not a or not verifier_mdp(mdp[:200], a['hash_mdp']):
        raise Erreur(403, 'Mot de passe incorrect.')


def journaliser(db, s, action, cible=None):
    db.execute('INSERT INTO journal(admin, action, cible, cree_le) VALUES (?,?,?,?)', (s['identifiant'], action[:300], cible, maintenant()))
    db.execute('DELETE FROM journal WHERE id <= (SELECT MAX(id) - 2000 FROM journal)')


def verifier_admin(req, db, d):
    """Identifiant + mot de passe d'un admin (connexion, et « Code oublié ? » de la page outils)."""
    ident = nettoyer(d.get('identifiant'), 60).lower()
    mdp = d.get('mot_de_passe') if isinstance(d.get('mot_de_passe'), str) else ''
    if not limite(db, 'admin:ip:' + req.ip_hash, 8, 900) or not limite(db, 'admin:id:' + hashlib.sha256(ident.encode()).hexdigest()[:16], 8, 900):
        raise Erreur(429, "Trop d'essais. Attends 15 minutes.")
    a = db.execute('SELECT * FROM admins WHERE identifiant=?', (ident,)).fetchone()
    ok = verifier_mdp(mdp[:200], a['hash_mdp'] if a else hash_factice()) and a is not None
    if not ok:
        raise Erreur(401, 'Identifiant ou mot de passe incorrect.')
    if not a['actif']:
        raise Erreur(403, 'Ce compte administrateur est désactivé.')
    return a, ident


def admin_connexion(req, db):
    a, ident = verifier_admin(req, db, req.json())
    t = maintenant()
    jeton, csrf = secrets.token_urlsafe(32), secrets.token_urlsafe(24)
    db.execute('DELETE FROM sessions_admin WHERE expire_le < ? OR vu_le < ?', (t, t - INACTIVITE_ADMIN))
    db.execute('INSERT INTO sessions_admin(jeton_hash, admin_id, cree_le, expire_le, vu_le, csrf) VALUES (?,?,?,?,?,?)',
               (hashlib.sha256(jeton.encode()).hexdigest(), a['id'], t, t + DUREE_SESSION_ADMIN, t, csrf))
    db.execute('UPDATE admins SET derniere_connexion=? WHERE id=?', (t, a['id']))
    journaliser(db, {'identifiant': ident}, 'connexion')
    return 200, {'ok': True, 'identifiant': ident, 'csrf': csrf, 'doit_changer_mdp': bool(a['doit_changer_mdp'])}, \
        [cookie_session(req, jeton, DUREE_SESSION_ADMIN)]


def admin_verifier_identite(req, db):
    """Page outils.html (sur GitHub) : « Code oublié ? » → le compte admin prouve que c'est bien toi. Pas de session."""
    _, ident = verifier_admin(req, db, req.json())
    return 200, {'ok': True, 'identifiant': ident}


def admin_deconnexion(req, db):
    jeton = req.cookie(COOKIE_ADMIN)
    if jeton:
        db.execute('DELETE FROM sessions_admin WHERE jeton_hash=?', (hashlib.sha256(jeton.encode()).hexdigest(),))
    return 200, {'ok': True}, [cookie_session(req, '', 0)]


def admin_moi(req, db):
    s = session_admin(req, db, libre=True)
    return 200, {'identifiant': s['identifiant'], 'role': s['role'], 'role_nom': ROLES[s['role']], 'roles': ROLES,
                 'permissions': permissions_de(s['role']), 'csrf': s['csrf'], 'doit_changer_mdp': bool(s['doit_changer_mdp'])}


def ligne_joueur(c):
    try:
        cours = json.loads(c['cours'] or '{}')
    except ValueError:
        cours = {}
    return {'id': c['id'], 'pseudo': c['pseudo'], 'xp': c['xp'], 'lecons': c['lecons'], 'serie': c['serie'], 'gemmes': c['gemmes'],
            'cours': cours, 'cree_le': c['cree_le'], 'vu_le': c['vu_le'], 'maj_le': c['etat_maj'], 'bloque': bool(c['bloque']),
            'motif_blocage': c['motif_blocage'] or '', 'mdp_provisoire': bool(c['mdp_provisoire'])}


def liste_sauvegardes():
    dossier = os.path.join(DONNEES, 'sauvegardes')
    if not os.path.isdir(dossier):
        return []
    fichiers = [f for f in os.listdir(dossier) if f.endswith('.db')]
    infos = [{'nom': f, 'taille': os.path.getsize(os.path.join(dossier, f)), 'date': int(os.path.getmtime(os.path.join(dossier, f)))} for f in fichiers]
    return sorted(infos, key=lambda x: -x['date'])


def admin_tableau(req, db):
    s = session_admin(req, db, 'tableau')
    t = maintenant()

    def actifs(jours):
        return db.execute('SELECT COUNT(DISTINCT compte_id) n FROM visites WHERE jour >= ?', (aujourdhui(t - (jours - 1) * 86400),)).fetchone()['n']
    total = db.execute('SELECT COUNT(*) n, COALESCE(SUM(lecons),0) l, COALESCE(SUM(xp),0) x FROM comptes').fetchone()
    par_jour = [dict(r) for r in db.execute('SELECT jour, COUNT(*) n FROM visites WHERE jour >= ? GROUP BY jour ORDER BY jour',
                                            (aujourdhui(t - 13 * 86400),))]
    top = [ligne_joueur(c) for c in db.execute('SELECT * FROM comptes ORDER BY xp DESC, id LIMIT 10')]
    sauv = liste_sauvegardes()
    return 200, {
        'admin': s['identifiant'], 'aujourdhui': aujourdhui(t),
        'comptes': total['n'], 'lecons': total['l'], 'xp': total['x'],
        'actifs_jour': actifs(1), 'actifs_7j': actifs(7), 'actifs_30j': actifs(30),
        'nouveaux_7j': db.execute('SELECT COUNT(*) n FROM comptes WHERE cree_le >= ?', (t - 7 * 86400,)).fetchone()['n'],
        'bloques': db.execute('SELECT COUNT(*) n FROM comptes WHERE bloque=1').fetchone()['n'],
        'cadeaux': db.execute('SELECT COUNT(*) n FROM cadeaux WHERE annule_le IS NULL').fetchone()['n'],
        'par_jour': par_jour, 'top': top, 'annonce': lire_reglage(db, 'annonce'),
        'serveur': {'depuis_s': int(time.time() - DEMARRE_LE),
                    'erreurs_24h': db.execute('SELECT COUNT(*) n FROM erreurs WHERE cree_le >= ?', (t - 86400,)).fetchone()['n']},
        'sauvegardes': {'nb': len(sauv), 'derniere': sauv[0]['date'] if sauv else None},
    }


TRIS = {'xp': 'xp DESC, id', 'lecons': 'lecons DESC, id', 'vu': 'COALESCE(vu_le,0) DESC, id', 'cree': 'cree_le DESC, id',
        'pseudo': 'pseudo_cle, id', 'serie': 'serie DESC, id'}


def admin_joueurs(req, db):
    session_admin(req, db, 'joueurs.voir')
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
    session_admin(req, db, 'joueurs.voir')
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


def admin_mdp_provisoire(req, db, id_):
    s = session_admin(req, db, 'joueurs.moderer', ecriture=True)
    c = compte_existant(db, id_)
    mdp = mot_de_passe_provisoire(8)
    db.execute('UPDATE comptes SET hash_mdp=?, mdp_provisoire=1, generation=generation+1 WHERE id=?', (hacher_mdp(mdp), id_))
    journaliser(db, s, 'mot de passe provisoire (joueur)', c['pseudo'])
    return 200, {'mot_de_passe': mdp, 'pseudo': c['pseudo']}


def admin_bloquer(req, db, id_):
    s = session_admin(req, db, 'joueurs.moderer', ecriture=True)
    c = compte_existant(db, id_)
    d = req.json()
    bloque = bool(d.get('bloque'))
    motif = nettoyer(d.get('motif'), 200) if bloque else None
    # bloquer déconnecte aussi tous ses appareils
    db.execute('UPDATE comptes SET bloque=?, motif_blocage=?, generation=generation+? WHERE id=?', (int(bloque), motif, int(bloque), id_))
    journaliser(db, s, 'compte bloqué' if bloque else 'compte débloqué', c['pseudo'])
    return 200, {'ok': True}


def admin_renommer(req, db, id_):
    s = session_admin(req, db, 'joueurs.moderer', ecriture=True)
    c = compte_existant(db, id_)
    pseudo = verifier_pseudo(nettoyer(req.json().get('pseudo'), 40))
    try:
        db.execute('UPDATE comptes SET pseudo=?, pseudo_cle=? WHERE id=?', (pseudo, cle_pseudo(pseudo), id_))
    except sqlite3.IntegrityError:
        raise Erreur(409, 'Ce pseudo est déjà pris.')
    journaliser(db, s, f'renommé en {pseudo}', c['pseudo'])
    return 200, {'ok': True}


def admin_supprimer(req, db, id_):
    s = session_admin(req, db, 'joueurs.supprimer', ecriture=True)
    c = compte_existant(db, id_)
    d = req.json()
    if str(d.get('confirmation') or '') != c['pseudo']:
        raise Erreur(428, f"Pour confirmer, tape exactement le pseudo « {c['pseudo']} ».")
    exiger_mdp(db, s, d)
    supprimer_compte(db, id_)
    journaliser(db, s, 'compte supprimé', c['pseudo'])
    return 200, {'ok': True}


def admin_cadeau_creer(req, db):
    s = session_admin(req, db, 'cadeaux', ecriture=True)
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
    session_admin(req, db, 'cadeaux')
    lignes = db.execute("""SELECT g.*, c.pseudo, (SELECT COUNT(*) FROM cadeaux_recus r WHERE r.cadeau_id=g.id) recus
        FROM cadeaux g LEFT JOIN comptes c ON c.id=g.compte_id ORDER BY g.id DESC LIMIT 60""").fetchall()
    return 200, {'cadeaux': [{'id': g['id'], 'pour': g['pseudo'] if g['compte_id'] else None, 'tous': g['compte_id'] is None,
                              'gemmes': g['gemmes'], 'vies': g['vies'], 'message': g['message'] or '', 'cree_le': g['cree_le'],
                              'cree_par': g['cree_par'], 'annule_le': g['annule_le'], 'recus': g['recus']} for g in lignes]}


def admin_cadeau_annuler(req, db, id_):
    s = session_admin(req, db, 'cadeaux', ecriture=True)
    if not db.execute('UPDATE cadeaux SET annule_le=? WHERE id=? AND annule_le IS NULL', (maintenant(), id_)).rowcount:
        raise Erreur(404, 'Cadeau introuvable ou déjà annulé.')
    journaliser(db, s, f'cadeau #{id_} annulé')
    return 200, {'ok': True}


def admin_annonce(req, db):
    session_admin(req, db, 'annonce')
    return 200, {'annonce': lire_reglage(db, 'annonce')}


def admin_annonce_ecrire(req, db):
    s = session_admin(req, db, 'annonce', ecriture=True)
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


def admin_journal(req, db):
    session_admin(req, db, 'journal')
    return 200, {'journal': [dict(r) for r in db.execute('SELECT admin, action, cible, cree_le FROM journal ORDER BY id DESC LIMIT 200')]}


def ligne_admin(a):
    return {'id': a['id'], 'identifiant': a['identifiant'], 'role': a['role'], 'role_nom': ROLES.get(a['role'], a['role']),
            'actif': bool(a['actif']), 'doit_changer_mdp': bool(a['doit_changer_mdp']), 'cree_le': a['cree_le'],
            'derniere_connexion': a['derniere_connexion'], 'cree_par': a['cree_par']}


def admin_existant(db, id_):
    a = db.execute('SELECT * FROM admins WHERE id=?', (id_,)).fetchone()
    if not a:
        raise Erreur(404, 'Cet administrateur n\'existe pas.')
    return a


def admin_admins(req, db):
    s = session_admin(req, db, 'admins')
    return 200, {'admins': [ligne_admin(a) for a in db.execute('SELECT * FROM admins ORDER BY id')], 'roles': ROLES, 'moi': s['admin_id']}


def admin_admin_creer(req, db):
    s = session_admin(req, db, 'admins', ecriture=True)
    d = req.json()
    exiger_mdp(db, s, d)
    ident = nettoyer(d.get('identifiant'), 60).lower()
    if not re.fullmatch(r'[a-z0-9._-]{3,60}', ident):
        raise Erreur(400, 'Identifiant : 3 à 60 caractères (lettres, chiffres, . _ -).')
    role = d.get('role')
    if role not in ROLES:
        raise Erreur(400, 'Rôle inconnu.')
    mdp = mot_de_passe_provisoire(12)
    try:
        db.execute('INSERT INTO admins(identifiant, hash_mdp, cree_le, role, doit_changer_mdp, cree_par) VALUES (?,?,?,?,1,?)',
                   (ident, hacher_mdp(mdp), maintenant(), role, s['identifiant']))
    except sqlite3.IntegrityError:
        raise Erreur(409, 'Cet identifiant existe déjà.')
    journaliser(db, s, f'admin créé ({ROLES[role]})', ident)
    return 201, {'identifiant': ident, 'mot_de_passe': mdp}


def reste_un_super_admin(db, sauf_id):
    return db.execute("SELECT COUNT(*) n FROM admins WHERE role='super_admin' AND actif=1 AND id != ?", (sauf_id,)).fetchone()['n'] > 0


def admin_admin_modifier(req, db, id_):
    s = session_admin(req, db, 'admins', ecriture=True)
    a = admin_existant(db, id_)
    if a['id'] == s['admin_id']:
        raise Erreur(400, 'Tu ne peux pas changer ton propre rôle ni te désactiver.')
    d = req.json()
    role = d.get('role', a['role'])
    if role not in ROLES:
        raise Erreur(400, 'Rôle inconnu.')
    actif = bool(d.get('actif', a['actif']))
    if a['role'] == 'super_admin' and (role != 'super_admin' or not actif) and not reste_un_super_admin(db, a['id']):
        raise Erreur(400, 'Il doit toujours rester au moins un super administrateur actif.')
    db.execute('UPDATE admins SET role=?, actif=? WHERE id=?', (role, int(actif), id_))
    if not actif or role != a['role']:
        db.execute('DELETE FROM sessions_admin WHERE admin_id=?', (id_,))
    journaliser(db, s, f"admin modifié : {ROLES[role]}, {'actif' if actif else 'désactivé'}", a['identifiant'])
    return 200, {'ok': True}


def admin_admin_mdp(req, db, id_):
    s = session_admin(req, db, 'admins', ecriture=True)
    a = admin_existant(db, id_)
    exiger_mdp(db, s, req.json())
    mdp = mot_de_passe_provisoire(12)
    db.execute('UPDATE admins SET hash_mdp=?, doit_changer_mdp=1 WHERE id=?', (hacher_mdp(mdp), id_))
    db.execute('DELETE FROM sessions_admin WHERE admin_id=?', (id_,))
    journaliser(db, s, 'mot de passe provisoire (admin)', a['identifiant'])
    return 200, {'identifiant': a['identifiant'], 'mot_de_passe': mdp}


def admin_compte_mdp(req, db):
    s = session_admin(req, db, libre=True, ecriture=True)
    d = req.json()
    a = db.execute('SELECT hash_mdp FROM admins WHERE id=?', (s['admin_id'],)).fetchone()
    ancien = d.get('ancien') if isinstance(d.get('ancien'), str) else ''
    nouveau = d.get('nouveau') if isinstance(d.get('nouveau'), str) else ''
    if not limite(db, f"admin:mdp:{s['admin_id']}", 10, 3600):
        raise Erreur(429, "Trop d'essais. Attends un peu.")
    if not verifier_mdp(ancien[:200], a['hash_mdp']):
        raise Erreur(403, 'Mot de passe actuel incorrect.')
    if len(nouveau) < 10 or len(nouveau) > 200:
        raise Erreur(400, 'Nouveau mot de passe : 10 caractères au moins.')
    if nouveau == ancien:
        raise Erreur(400, 'Choisis un mot de passe différent de l\'ancien.')
    db.execute('UPDATE admins SET hash_mdp=?, doit_changer_mdp=0 WHERE id=?', (hacher_mdp(nouveau), s['admin_id']))
    db.execute('DELETE FROM sessions_admin WHERE admin_id=? AND jeton_hash != ?', (s['admin_id'], s['jeton_hash']))
    journaliser(db, s, 'a changé son mot de passe')
    return 200, {'ok': True}


def admin_sauvegardes(req, db):
    session_admin(req, db, 'sauvegardes')
    return 200, {'sauvegardes': liste_sauvegardes(), 'base_taille': os.path.getsize(BASE) if os.path.exists(BASE) else 0}


def admin_sauvegarde_creer(req, db):
    s = session_admin(req, db, 'sauvegardes', ecriture=True)
    chemin = faire_sauvegarde(f'natxcode-manuelle-{time.strftime("%Y%m%d-%H%M%S")}.db')
    journaliser(db, s, 'sauvegarde manuelle', os.path.basename(chemin))
    return 201, {'nom': os.path.basename(chemin)}


def admin_serveur(req, db):
    session_admin(req, db, 'serveur')
    t = maintenant()
    compte = lambda table: db.execute(f'SELECT COUNT(*) n FROM {table}').fetchone()['n']  # noqa: E731
    return 200, {
        'version_api': VERSION_API, 'python': sys.version.split()[0], 'demarre_le': int(DEMARRE_LE), 'depuis_s': int(time.time() - DEMARRE_LE),
        'base_taille': os.path.getsize(BASE) if os.path.exists(BASE) else 0,
        'comptes': compte('comptes'), 'visites': compte('visites'), 'cadeaux': compte('cadeaux'), 'admins': compte('admins'),
        'sessions_admin': compte('sessions_admin'),
        'erreurs_24h': db.execute('SELECT COUNT(*) n FROM erreurs WHERE cree_le >= ?', (t - 86400,)).fetchone()['n'],
        'erreurs': [dict(r) for r in db.execute('SELECT cree_le, route, type, message FROM erreurs ORDER BY id DESC LIMIT 30')],
    }


# ---------------------------------------------------------------- aiguillage
# (méthode, chemin, fonction, publique) : publique = appelée par le jeu (CORS) ; sinon = page admin du même site seulement
ROUTES = [
    ('GET', r'/api/sante', api_sante, True),
    ('POST', r'/api/inscription', api_inscription, True),
    ('POST', r'/api/connexion', api_connexion, True),
    ('GET', r'/api/partie', api_partie_lire, True),
    ('POST', r'/api/partie', api_partie_ecrire, True),
    ('POST', r'/api/cadeaux', api_cadeaux, True),
    ('POST', r'/api/mot-de-passe', api_mot_de_passe, True),
    ('POST', r'/api/deconnexion-partout', api_deconnexion_partout, True),
    ('POST', r'/api/supprimer-compte', api_supprimer_compte, True),
    ('POST', r'/api/admin/verifier-identite', admin_verifier_identite, True),
    ('POST', r'/api/admin/connexion', admin_connexion, False),
    ('POST', r'/api/admin/deconnexion', admin_deconnexion, False),
    ('GET', r'/api/admin/moi', admin_moi, False),
    ('GET', r'/api/admin/tableau', admin_tableau, False),
    ('GET', r'/api/admin/joueurs', admin_joueurs, False),
    ('GET', r'/api/admin/joueurs/(\d+)', admin_joueur, False),
    ('POST', r'/api/admin/joueurs/(\d+)/mot-de-passe', admin_mdp_provisoire, False),
    ('POST', r'/api/admin/joueurs/(\d+)/bloquer', admin_bloquer, False),
    ('POST', r'/api/admin/joueurs/(\d+)/renommer', admin_renommer, False),
    ('POST', r'/api/admin/joueurs/(\d+)/supprimer', admin_supprimer, False),
    ('GET', r'/api/admin/cadeaux', admin_cadeaux, False),
    ('POST', r'/api/admin/cadeaux', admin_cadeau_creer, False),
    ('POST', r'/api/admin/cadeaux/(\d+)/annuler', admin_cadeau_annuler, False),
    ('GET', r'/api/admin/annonce', admin_annonce, False),
    ('POST', r'/api/admin/annonce', admin_annonce_ecrire, False),
    ('GET', r'/api/admin/journal', admin_journal, False),
    ('GET', r'/api/admin/admins', admin_admins, False),
    ('POST', r'/api/admin/admins', admin_admin_creer, False),
    ('POST', r'/api/admin/admins/(\d+)', admin_admin_modifier, False),
    ('POST', r'/api/admin/admins/(\d+)/mot-de-passe', admin_admin_mdp, False),
    ('POST', r'/api/admin/compte/mot-de-passe', admin_compte_mdp, False),
    ('GET', r'/api/admin/sauvegardes', admin_sauvegardes, False),
    ('POST', r'/api/admin/sauvegardes', admin_sauvegarde_creer, False),
    ('GET', r'/api/admin/serveur', admin_serveur, False),
]
RAISONS = {200: 'OK', 201: 'Created', 204: 'No Content', 302: 'Found', 400: 'Bad Request', 401: 'Unauthorized', 403: 'Forbidden',
           404: 'Not Found', 405: 'Method Not Allowed', 409: 'Conflict', 413: 'Payload Too Large', 428: 'Precondition Required',
           429: 'Too Many Requests', 500: 'Internal Server Error'}
_compteur = [0]
ADMIN_STATIQUE = os.path.join(ICI, 'admin')
JS_JEU = os.path.normpath(os.path.join(ICI, '..', 'js'))


def servir_admin(req):
    """Les fichiers de la page admin. Les leçons (admin/cours/) sont copiées par deployer.sh ; en local, lues dans ../js."""
    rel = req.chemin[len('/admin'):].lstrip('/') or 'index.html'
    if rel.startswith('cours/'):
        nom = rel[len('cours/'):]
        if not re.fullmatch(r'cours-[a-z]+\.js', nom):
            return reponse_json(404, {'erreur': 'Page introuvable.'})
        chemin = os.path.join(ADMIN_STATIQUE, 'cours', nom)
        if not os.path.isfile(chemin):
            chemin = os.path.join(JS_JEU, nom)
    else:
        chemin = os.path.normpath(os.path.join(ADMIN_STATIQUE, rel))
        if not chemin.startswith(ADMIN_STATIQUE + os.sep):
            return reponse_json(404, {'erreur': 'Page introuvable.'})
    if not os.path.isfile(chemin):
        return reponse_json(404, {'erreur': 'Page introuvable.'})
    with open(chemin, 'rb') as f:
        corps = f.read()
    type_ = mimetypes.guess_type(chemin)[0] or 'application/octet-stream'
    if type_.startswith('text/') or type_ in ('application/javascript', 'text/javascript'):
        type_ += '; charset=utf-8'
    return 200, [('Content-Type', type_), ('Content-Length', str(len(corps)))] + entetes_securite(statique=True), [corps]


def application(environ, start_response):
    req = Requete(environ)
    try:
        if req.methode == 'OPTIONS':
            code, entetes, corps = 204, entetes_cors(req) + entetes_securite(), [b'']
        elif req.chemin in ('/', '/admin'):
            code, entetes, corps = 302, [('Location', (req.base or '') + '/admin/')] + entetes_securite(), [b'']
        elif req.chemin.startswith('/admin/'):
            code, entetes, corps = servir_admin(req)
        else:
            code, entetes, corps = traiter(req)
    except Exception as e:  # jamais de détails techniques vers le navigateur
        print('Erreur serveur :', repr(e), file=sys.stderr)
        noter_erreur(req.chemin, e)
        code, entetes, corps = reponse_json(500, {'erreur': 'Erreur du serveur.'}, req)
    start_response(f'{code} {RAISONS.get(code, "OK")}', entetes)
    return corps


def noter_erreur(route, e):
    """Garde la trace d'une erreur (type + début du message) pour la page « État du serveur »."""
    try:
        db = connexion()
        try:
            db.execute('INSERT INTO erreurs(cree_le, route, type, message) VALUES (?,?,?,?)',
                       (maintenant(), re.sub(r'/\d+', '/N', route)[:80], type(e).__name__, str(e)[:160]))
            db.execute('DELETE FROM erreurs WHERE id <= (SELECT MAX(id) - 500 FROM erreurs)')
        finally:
            db.close()
    except Exception:
        pass


def traiter(req):
    for methode, motif, fonction, publique in ROUTES:
        m = re.fullmatch(motif, req.chemin)
        if not m or methode != req.methode:
            continue
        cors = req if publique else None
        # l'API admin n'accepte que les requêtes venant de sa propre page (pas d'un autre site)
        if not publique and req.origine and urlparse(req.origine).netloc.lower() != (req.environ.get('HTTP_HOST') or '').lower():
            return reponse_json(403, {'erreur': 'Origine refusée.'})
        db = connexion()
        cle_action = None
        try:
            _compteur[0] += 1
            if _compteur[0] % 200 == 1:
                menage(db)
            # un même clic (X-Action) n'est jamais exécuté deux fois
            if not publique and req.methode != 'GET':
                cle_action = req.entete('X-Action')
                if cle_action:
                    if not re.fullmatch(r'[A-Za-z0-9-]{8,64}', cle_action):
                        cle_action = None
                        raise Erreur(400, 'Identifiant d\'action invalide.')
                    if not db.execute('INSERT OR IGNORE INTO actions_faites(cle, cree_le) VALUES (?,?)', (cle_action, maintenant())).rowcount:
                        cle_action = None
                        raise Erreur(409, 'Cette action a déjà été faite (double clic ?). Actualise la page.')
            args = [int(g) for g in m.groups()]
            res = fonction(req, db, *args)
            return reponse_json(res[0], res[1], cors, res[2] if len(res) > 2 else ())
        except Erreur as e:
            if cle_action:  # l'action a échoué : on pourra la refaire
                db.execute('DELETE FROM actions_faites WHERE cle=?', (cle_action,))
            return reponse_json(e.code, {'erreur': e.message, **e.donnees}, cors)
        finally:
            db.close()
    if any(re.fullmatch(motif, req.chemin) for _, motif, _, _ in ROUTES):
        return reponse_json(405, {'erreur': 'Méthode non autorisée.'}, req)
    return reponse_json(404, {'erreur': 'Introuvable.'}, req)


def menage(db):
    """De temps en temps : vieilles limites, sessions et actions, visites de plus de 400 jours, et une sauvegarde par jour."""
    t = maintenant()
    db.execute('DELETE FROM limites WHERE debut < ?', (t - 86400,))
    db.execute('DELETE FROM sessions_admin WHERE expire_le < ?', (t,))
    db.execute('DELETE FROM actions_faites WHERE cree_le < ?', (t - 86400,))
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
    # on garde les 14 dernières sauvegardes automatiques et les 10 dernières manuelles
    for motif, garder in ((r'natxcode-\d{4}-\d{2}-\d{2}\.db', 14), (r'natxcode-manuelle-.*\.db', 10)):
        fichiers = sorted(f for f in os.listdir(dossier) if re.fullmatch(motif, f))
        for f in fichiers[:-garder]:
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
    role = 'super_admin' if not db.execute('SELECT 1 FROM admins').fetchone() else 'admin'
    # compte existant : nouveau mot de passe, rôle gardé, compte réactivé
    db.execute("""INSERT INTO admins(identifiant, hash_mdp, cree_le, role) VALUES (?,?,?,?)
        ON CONFLICT(identifiant) DO UPDATE SET hash_mdp=excluded.hash_mdp, actif=1, doit_changer_mdp=0""",
               (identifiant, hacher_mdp(mdp), maintenant(), role))
    db.execute('DELETE FROM sessions_admin WHERE admin_id=(SELECT id FROM admins WHERE identifiant=?)', (identifiant,))
    r = db.execute('SELECT role FROM admins WHERE identifiant=?', (identifiant,)).fetchone()['role']
    db.close()
    print(f'Compte admin « {identifiant} » prêt ({ROLES.get(r, r)}).')


if __name__ == '__main__':
    commande = sys.argv[1] if len(sys.argv) > 1 else 'serve'
    if commande == 'serve':
        port = int(sys.argv[2]) if len(sys.argv) > 2 else 8832
        if len(sys.argv) > 3:  # pour essayer en local comme en ligne : serve 8832 /natxcode
            PREFIXE = '/' + sys.argv[3].strip('/')
        secret()
        connexion().close()
        with make_server('127.0.0.1', port, application, server_class=ServeurMultiTache, handler_class=Silencieux) as s:
            print(f'Serveur LinkCode : http://127.0.0.1:{port}{PREFIXE}/admin/  (API : {PREFIXE}/api/sante)')
            s.serve_forever()
    elif commande == 'creer-admin' and len(sys.argv) > 2:
        # mot de passe tapé au clavier (ou NXC_MDP_ADMIN, seulement pour les tests automatiques)
        creer_admin(sys.argv[2], os.environ.get('NXC_MDP_ADMIN'))
    elif commande == 'sauvegarder':
        print('Sauvegarde :', faire_sauvegarde(f'natxcode-manuelle-{time.strftime("%Y%m%d-%H%M%S")}.db'))
    else:
        print(__doc__)
