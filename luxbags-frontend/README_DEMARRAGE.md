# Guide de démarrage - LuxBags Frontend

## Problèmes identifiés et solutions

### 1. Page des produits qui ne se charge pas
**Problème** : La page des produits affiche une page vide
**Cause** : Le backend Django n'est pas démarré ou n'est pas accessible
**Solution** : Démarrer le serveur Django avant le frontend

### 2. Problème d'ajout au panier
**Problème** : Impossible d'ajouter des produits au panier
**Cause** : Erreurs de connexion au backend ou problèmes d'authentification
**Solution** : Vérifier la connexion au backend et l'état d'authentification

### 3. Navbar qui ne se met pas à jour
**Problème** : La navbar ne change pas après connexion/inscription
**Cause** : Le composant Navbar ne se re-render pas automatiquement
**Solution** : Ajout d'un système de force update dans le contexte d'authentification

## Instructions de démarrage

### Étape 1 : Démarrer le backend Django
```bash
# Dans un premier terminal
cd luxbags_backend
python manage.py runserver
```

**Vérification** : Le serveur doit démarrer sur http://localhost:8000
**Message attendu** : "Starting development server at http://127.0.0.1:8000/"

### Étape 2 : Démarrer le frontend React
```bash
# Dans un second terminal
cd luxbags-frontend
npm run dev
```

**Vérification** : L'application doit démarrer sur http://localhost:5173
**Message attendu** : "Local: http://localhost:5173/"

### Étape 3 : Vérifier la connectivité
- Ouvrir la console du navigateur (F12)
- Vérifier qu'il n'y a pas d'erreurs CORS ou de connexion
- Le composant BackendStatus doit afficher "Connexion au backend rétablie !"

## Résolution des problèmes courants

### Erreur "Backend non accessible"
1. Vérifier que le serveur Django est démarré sur le port 8000
2. Vérifier qu'il n'y a pas d'erreurs dans le terminal Django
3. Tester l'API directement : http://localhost:8000/api/produits/

### Erreur CORS
1. Vérifier que django-cors-headers est installé
2. Vérifier la configuration CORS dans settings.py
3. Redémarrer le serveur Django

### Page des produits vide
1. Vérifier la console du navigateur pour les erreurs
2. Vérifier que l'API retourne des données
3. Vérifier que les modèles Django ont des données

### Problème d'authentification
1. Vérifier que l'utilisateur est bien connecté
2. Vérifier que le token est stocké dans localStorage
3. Vérifier que l'API d'authentification fonctionne

## Structure des composants modifiés

### AuthContext.jsx
- Ajout d'un système de force update
- Meilleure gestion des états d'authentification

### Navbar.jsx
- Utilisation du force update pour re-render automatique
- Meilleure réactivité aux changements d'état

### Products.jsx
- Gestion d'erreur améliorée
- Messages d'erreur plus clairs
- Bouton de retry en cas d'erreur

### ProductCard.jsx
- État de chargement pour l'ajout au panier
- Prévention des clics multiples
- Meilleure gestion d'erreur

### api.jsx
- Vérification de connectivité au backend
- Gestion d'erreur améliorée
- Logs détaillés pour le débogage

### cartService.jsx
- Gestion d'erreur complète
- Logs détaillés pour le débogage

## Test de l'API

Un script de test est disponible : `test_api.py`
```bash
python test_api.py
```

Ce script vérifie :
- La connectivité au backend
- L'accessibilité des endpoints produits
- L'accessibilité des endpoints catégories
- L'accessibilité des endpoints utilisateurs

## Support

En cas de problème persistant :
1. Vérifier les logs Django dans le terminal
2. Vérifier la console du navigateur
3. Vérifier que tous les services sont démarrés
4. Redémarrer les services si nécessaire
