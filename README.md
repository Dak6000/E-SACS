# 🛍️ LuxBags Backend - API E-commerce Django

Backend Django REST Framework complet pour un site e-commerce de sacs et accessoires de luxe. Optimisé pour une utilisation avec un frontend React.js.

## 📋 Table des matières

- [Fonctionnalités](#-fonctionnalités)
- [Architecture](#-architecture)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Utilisation](#-utilisation)
- [API Endpoints](#-api-endpoints)
- [Structure du projet](#-structure-du-projet)
- [Améliorations recommandées](#-améliorations-recommandées)
- [Déploiement](#-déploiement)
- [Contribuer](#-contribuer)

## ✨ Fonctionnalités

### 🔐 Authentification et utilisateurs
- **Inscription/Connexion** avec tokens d'authentification
- **Gestion des profils** utilisateur
- **Changement de mot de passe** sécurisé
- **Validation des données** utilisateur

### 🛍️ Gestion des produits
- **CRUD complet** pour les produits et catégories
- **Système de promotions** avec prix réduits
- **Gestion des stocks** en temps réel
- **Recherche avancée** par nom, catégorie, prix
- **Système de notation** et avis clients
- **Images multiples** avec gestion automatique des dossiers

### 🛒 Système de panier
- **Panier persistant** par utilisateur
- **Ajout/Suppression** d'articles
- **Modification des quantités**
- **Calcul automatique** des totaux
- **Gestion des promotions** dans le panier

### 🎨 Interface d'administration
- **Admin Django personnalisé** avec filtres avancés
- **Gestion des catégories** avec ordre d'affichage
- **Gestion des produits** avec métadonnées complètes
- **Suivi des paniers** et commandes

## 🏗️ Architecture

```
luxbags_backend/
├── luxbags_backend/          # Configuration principale Django
│   ├── settings.py           # Paramètres de l'application
│   ├── urls.py              # URLs principales
│   └── wsgi.py              # Configuration WSGI
├── produits/                 # Application produits et panier
│   ├── models.py            # Modèles de données
│   ├── views.py             # Vues API
│   ├── serializers.py       # Sérialiseurs JSON
│   ├── urls.py              # URLs de l'API produits
│   ├── admin.py             # Interface d'administration
│   └── utils.py             # Fonctions utilitaires
├── utilisateurs/             # Application gestion utilisateurs
│   ├── models.py            # Modèles utilisateurs
│   ├── views.py             # Vues authentification
│   ├── serializers.py       # Sérialiseurs utilisateurs
│   ├── urls.py              # URLs authentification
│   ├── admin.py             # Admin utilisateurs
│   └── utils.py             # Utilitaires utilisateurs
├── requirements.txt          # Dépendances Python
└── manage.py                # Script de gestion Django
```

## 🚀 Installation

### Prérequis
- Python 3.8+
- pip (gestionnaire de paquets Python)
- Git

### 1. Cloner le projet
```bash
git clone <url-du-repo>
cd luxbags_backend
```

### 2. Créer un environnement virtuel
```bash
# Windows
python -m venv env
env\Scripts\activate

# macOS/Linux
python3 -m venv env
source env/bin/activate
```

### 3. Installer les dépendances
```bash
pip install -r requirements.txt
```

### 4. Configurer la base de données
```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. Créer un superutilisateur
```bash
python manage.py createsuperuser
```

### 6. Lancer le serveur de développement
```bash
python manage.py runserver
```

Le serveur sera accessible sur `http://127.0.0.1:8000/`

## ⚙️ Configuration

### Variables d'environnement
Créez un fichier `.env` à la racine du projet :

```env
# Configuration Django
SECRET_KEY=votre_cle_secrete_tres_longue
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# Base de données
DATABASE_URL=sqlite:///db.sqlite3

# Configuration CORS
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000

# Configuration des médias
MEDIA_URL=/media/
MEDIA_ROOT=media/
```

### Configuration de la base de données
Par défaut, le projet utilise SQLite. Pour PostgreSQL en production :

```python
# settings.py
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'luxbags_db',
        'USER': 'db_user',
        'PASSWORD': 'db_password',
        'HOST': 'localhost',
        'PORT': '5432',
    }
}
```

## 📱 Utilisation

### Interface d'administration
Accédez à `http://127.0.0.1:8000/admin/` avec vos identifiants superutilisateur.

### API REST
L'API est accessible via `http://127.0.0.1:8000/api/`

### Authentification
```bash
# Inscription
POST /api/utilisateurs/inscription/
{
    "username": "utilisateur",
    "email": "user@example.com",
    "password": "motdepasse123",
    "password_confirm": "motdepasse123",
    "first_name": "Prénom",
    "last_name": "Nom"
}

# Connexion
POST /api/utilisateurs/connexion/
{
    "username": "utilisateur",
    "password": "motdepasse123"
}
```

## 🔌 API Endpoints

### Produits
- `GET /api/produits/` - Liste des produits
- `POST /api/produits/` - Créer un produit
- `GET /api/produits/{id}/` - Détails d'un produit
- `PUT /api/produits/{id}/` - Modifier un produit
- `DELETE /api/produits/{id}/` - Supprimer un produit

### Catégories
- `GET /api/categories/` - Liste des catégories
- `POST /api/categories/` - Créer une catégorie
- `GET /api/categories/{id}/` - Détails d'une catégorie

### Panier
- `GET /api/panier/mon_panier/` - Voir son panier
- `POST /api/panier/mon_panier/` - Ajouter au panier
- `DELETE /api/panier/{id}/remove_item/` - Supprimer du panier
- `POST /api/panier/update_quantity/` - Modifier quantité
- `DELETE /api/panier/vider_panier/` - Vider le panier

### Utilisateurs
- `POST /api/utilisateurs/inscription/` - Inscription
- `POST /api/utilisateurs/connexion/` - Connexion
- `POST /api/utilisateurs/deconnexion/` - Déconnexion
- `GET /api/utilisateurs/profil/` - Voir profil
- `PUT /api/utilisateurs/profil/` - Modifier profil
- `POST /api/utilisateurs/changer-mot-de-passe/` - Changer mot de passe

## 🏗️ Structure du projet

### Modèles de données

#### Produit
- **Catégorie** : Classification du produit
- **Nom et description** : Informations détaillées
- **Prix** : Prix normal et promotionnel
- **Stock** : Gestion des quantités disponibles
- **Images** : Gestion des médias
- **Évaluations** : Système de notation

#### Catégorie
- **Nom et description** : Informations de classification
- **Ordre d'affichage** : Contrôle de la présentation
- **Statut actif** : Visibilité sur le site

#### Panier
- **Utilisateur** : Propriétaire du panier
- **Articles** : Produits avec quantités
- **Calculs automatiques** : Totaux et réductions

### Sérialiseurs
- **Validation des données** : Contrôle des entrées
- **Relations imbriquées** : Données complètes en une requête
- **Calculs automatiques** : Prix totaux, réductions

### Vues
- **ViewSets** : CRUD automatique pour les modèles
- **Actions personnalisées** : Logique métier spécifique
- **Permissions** : Contrôle d'accès par utilisateur

## 🚀 Améliorations recommandées

### Fonctionnalités e-commerce avancées
1. **Système de commandes**
   - Modèle `Commande` avec statuts
   - Historique des commandes
   - Facturation et devis

2. **Gestion des paiements**
   - Intégration Stripe/PayPal
   - Sécurisation des transactions
   - Gestion des remboursements

3. **Système de livraison**
   - Calcul des frais de port
   - Suivi des colis
   - Zones de livraison

4. **Gestion des stocks avancée**
   - Alertes de stock bas
   - Gestion des fournisseurs
   - Historique des mouvements

5. **Marketing et promotions**
   - Codes promo et coupons
   - Programmes de fidélité
   - Emails marketing

### Performance et scalabilité
1. **Cache Redis**
   - Mise en cache des produits populaires
   - Session utilisateur
   - Cache des requêtes coûteuses

2. **Base de données**
   - Index optimisés
   - Requêtes optimisées
   - Pagination avancée

3. **CDN et médias**
   - Optimisation des images
   - Distribution géographique
   - Compression automatique

### Sécurité
1. **Authentification JWT**
   - Tokens avec expiration
   - Refresh tokens
   - Authentification multi-facteurs

2. **Validation avancée**
   - Rate limiting
   - Protection CSRF
   - Validation des fichiers uploadés

3. **Audit et logs**
   - Traçabilité des actions
   - Détection d'anomalies
   - Conformité RGPD

## 🌐 Déploiement

### Production
1. **Serveur WSGI** : Gunicorn
2. **Serveur web** : Nginx
3. **Base de données** : PostgreSQL
4. **Cache** : Redis
5. **Médias** : AWS S3 ou équivalent

### Docker
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["gunicorn", "luxbags_backend.wsgi:application"]
```

### Variables d'environnement production
```env
DEBUG=False
SECRET_KEY=cle_secrete_production_tres_longue
ALLOWED_HOSTS=votre-domaine.com
DATABASE_URL=postgresql://user:pass@host:port/db
REDIS_URL=redis://localhost:6379/0
```

## 🤝 Contribuer

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Support

Pour toute question ou problème :
- Créer une issue sur GitHub
- Contacter l'équipe de développement
- Consulter la documentation Django

---

**Développé avec ❤️ pour LuxBags E-commerce**
