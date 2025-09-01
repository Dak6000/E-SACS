# 📚 Documentation de l'API LuxBags Backend

Documentation complète de l'API REST pour le backend e-commerce LuxBags.

## 🔗 Base URL

```
http://127.0.0.1:8000/api/
```

## 🔐 Authentification

L'API utilise l'authentification par token. Incluez le token dans l'en-tête `Authorization` :

```
Authorization: Token votre_token_ici
```

## 📋 Endpoints de l'API

### 👥 Utilisateurs

#### Inscription
```http
POST /api/utilisateurs/inscription/
```

**Corps de la requête :**
```json
{
    "username": "utilisateur",
    "email": "user@example.com",
    "password": "motdepasse123",
    "password_confirm": "motdepasse123",
    "first_name": "Prénom",
    "last_name": "Nom"
}
```

**Réponse :**
```json
{
    "username": "utilisateur",
    "email": "user@example.com",
    "first_name": "Prénom",
    "last_name": "Nom"
}
```

#### Connexion
```http
POST /api/utilisateurs/connexion/
```

**Corps de la requête :**
```json
{
    "username": "utilisateur",
    "password": "motdepasse123"
}
```

**Réponse :**
```json
{
    "token": "9944b09199c62bcf9418ad846dd0e4bbdfc6ee4b",
    "username": "utilisateur",
    "email": "user@example.com",
    "user_id": 1
}
```

#### Déconnexion
```http
POST /api/utilisateurs/deconnexion/
```
*Nécessite une authentification*

**Réponse :**
```json
{
    "status": "Déconnexion réussie"
}
```

#### Profil utilisateur
```http
GET /api/utilisateurs/profil/
PUT /api/utilisateurs/profil/
```
*Nécessite une authentification*

**Réponse GET :**
```json
{
    "id": 1,
    "username": "utilisateur",
    "email": "user@example.com",
    "first_name": "Prénom",
    "last_name": "Nom",
    "date_joined": "2025-08-30T10:00:00Z"
}
```

#### Changement de mot de passe
```http
POST /api/utilisateurs/changer-mot-de-passe/
```
*Nécessite une authentification*

**Corps de la requête :**
```json
{
    "ancien_mot_de_passe": "ancien123",
    "nouveau_mot_de_passe": "nouveau123",
    "nouveau_mot_de_passe_confirm": "nouveau123"
}
```

### 🛍️ Produits

#### Liste des produits
```http
GET /api/produits/
```

**Paramètres de requête :**
- `nom` : Recherche par nom (optionnel)
- `categorie` : Filtre par catégorie (optionnel)
- `page` : Numéro de page (optionnel)

**Réponse :**
```json
{
    "count": 25,
    "next": "http://127.0.0.1:8000/api/produits/?page=2",
    "previous": null,
    "results": [
        {
            "id": 1,
            "categorie": 1,
            "nom": "Sac à main en cuir",
            "sigle": "sac-main-cuir",
            "image": "/media/produits/2025/08/30/sac.jpg",
            "description": "Magnifique sac à main en cuir véritable",
            "prix": "299.99",
            "prix_promo": "249.99",
            "stock": 15,
            "disponible": true,
            "en_promotion": true,
            "note_moyenne": "4.50",
            "nombre_avis": 12,
            "creer": "2025-08-30T10:00:00Z",
            "modifier": "2025-08-30T10:00:00Z"
        }
    ]
}
```

#### Détails d'un produit
```http
GET /api/produits/{id}/
```

**Réponse :**
```json
{
    "id": 1,
    "categorie": 1,
    "nom": "Sac à main en cuir",
    "sigle": "sac-main-cuir",
    "image": "/media/produits/2025/08/30/sac.jpg",
    "description": "Magnifique sac à main en cuir véritable",
    "prix": "299.99",
    "prix_promo": "249.99",
    "stock": 15,
    "disponible": true,
    "en_promotion": true,
    "note_moyenne": "4.50",
    "nombre_avis": 12,
    "creer": "2025-08-30T10:00:00Z",
    "modifier": "2025-08-30T10:00:00Z"
}
```

#### Créer un produit
```http
POST /api/produits/
```
*Nécessite une authentification admin*

**Corps de la requête :**
```json
{
    "categorie": 1,
    "nom": "Nouveau sac",
    "sigle": "nouveau-sac",
    "description": "Description du nouveau sac",
    "prix": "199.99",
    "stock": 10,
    "disponible": true
}
```

#### Modifier un produit
```http
PUT /api/produits/{id}/
```
*Nécessite une authentification admin*

#### Supprimer un produit
```http
DELETE /api/produits/{id}/
```
*Nécessite une authentification admin*

### 📂 Catégories

#### Liste des catégories
```http
GET /api/categories/
```

**Réponse :**
```json
[
    {
        "id": 1,
        "nom": "Sacs à main",
        "sigle": "sacs-main",
        "produits": [
            {
                "id": 1,
                "nom": "Sac à main en cuir",
                "prix": "299.99"
            }
        ]
    }
]
```

#### Détails d'une catégorie
```http
GET /api/categories/{id}/
```

#### Créer une catégorie
```http
POST /api/categories/
```
*Nécessite une authentification admin*

**Corps de la requête :**
```json
{
    "nom": "Nouvelle catégorie",
    "sigle": "nouvelle-categorie",
    "description": "Description de la catégorie",
    "active": true,
    "ordre": 1
}
```

### 🛒 Panier

#### Voir son panier
```http
GET /api/panier/mon_panier/
```
*Nécessite une authentification*

**Réponse :**
```json
{
    "id": 1,
    "user": 1,
    "items": [
        {
            "id": 1,
            "produit": 1,
            "nom_produit": "Sac à main en cuir",
            "prix_produit": "299.99",
            "quantite": 2,
            "prix_total": "599.98"
        }
    ],
    "total_general": "599.98",
    "creer": "2025-08-30T10:00:00Z"
}
```

#### Ajouter au panier
```http
POST /api/panier/mon_panier/
```
*Nécessite une authentification*

**Corps de la requête :**
```json
{
    "produit_id": 1,
    "quantite": 2
}
```

**Réponse :**
```json
{
    "status": "Élément ajouté au panier"
}
```

#### Modifier la quantité
```http
POST /api/panier/update_quantity/
```
*Nécessite une authentification*

**Corps de la requête :**
```json
{
    "item_id": 1,
    "quantite": 3
}
```

#### Supprimer du panier
```http
DELETE /api/panier/{item_id}/remove_item/
```
*Nécessite une authentification*

#### Vider le panier
```http
DELETE /api/panier/vider_panier/
```
*Nécessite une authentification*

## 🔍 Recherche et filtrage

### Recherche de produits
```http
GET /api/produits/?nom=sac&categorie=sacs-main
```

### Filtrage par prix
```http
GET /api/produits/?prix_min=100&prix_max=500
```

### Pagination
```http
GET /api/produits/?page=2
```

## 📊 Codes de statut HTTP

- `200 OK` : Requête réussie
- `201 Created` : Ressource créée avec succès
- `204 No Content` : Requête réussie sans contenu
- `400 Bad Request` : Requête mal formée
- `401 Unauthorized` : Authentification requise
- `403 Forbidden` : Accès refusé
- `404 Not Found` : Ressource non trouvée
- `500 Internal Server Error` : Erreur serveur

## 🚨 Gestion des erreurs

### Format d'erreur standard
```json
{
    "error": "Message d'erreur descriptif",
    "detail": "Détails supplémentaires si disponibles"
}
```

### Exemples d'erreurs courantes

#### Erreur d'authentification
```json
{
    "detail": "Authentication credentials were not provided."
}
```

#### Erreur de validation
```json
{
    "username": [
        "Ce nom d'utilisateur est déjà pris."
    ],
    "email": [
        "Saisissez une adresse de courriel valide."
    ]
}
```

#### Erreur de produit non trouvé
```json
{
    "error": "Produit non trouvé"
}
```

## 🔧 Tests de l'API

### Avec cURL

#### Inscription
```bash
curl -X POST http://127.0.0.1:8000/api/utilisateurs/inscription/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "testpass123",
    "password_confirm": "testpass123",
    "first_name": "Test",
    "last_name": "User"
  }'
```

#### Connexion
```bash
curl -X POST http://127.0.0.1:8000/api/utilisateurs/connexion/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "testpass123"
  }'
```

#### Lister les produits
```bash
curl -X GET http://127.0.0.1:8000/api/produits/
```

### Avec Postman

1. **Collection** : Importez cette documentation dans Postman
2. **Variables** : Créez une variable `base_url` avec la valeur `http://127.0.0.1:8000/api`
3. **Tests** : Ajoutez des tests automatiques pour valider les réponses

## 📱 Intégration avec React

### Configuration Axios
```javascript
import axios from 'axios';

const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Intercepteur pour ajouter le token d'authentification
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Token ${token}`;
    }
    return config;
});

export default api;
```

### Exemple d'utilisation
```javascript
// Récupérer les produits
const getProducts = async () => {
    try {
        const response = await api.get('/produits/');
        return response.data;
    } catch (error) {
        console.error('Erreur lors de la récupération des produits:', error);
        throw error;
    }
};

// Ajouter au panier
const addToCart = async (productId, quantity) => {
    try {
        const response = await api.post('/panier/mon_panier/', {
            produit_id: productId,
            quantite: quantity
        });
        return response.data;
    } catch (error) {
        console.error('Erreur lors de l\'ajout au panier:', error);
        throw error;
    }
};
```

## 🔒 Sécurité

### Bonnes pratiques
1. **Toujours utiliser HTTPS en production**
2. **Valider toutes les entrées utilisateur**
3. **Limiter le taux de requêtes (rate limiting)**
4. **Logger toutes les actions sensibles**
5. **Utiliser des tokens avec expiration**

### Configuration CORS
```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "https://votre-domaine.com"
]

CORS_ALLOW_CREDENTIALS = True
```

## 📈 Performance

### Optimisations recommandées
1. **Pagination des résultats**
2. **Mise en cache Redis**
3. **Index de base de données**
4. **Compression des réponses**
5. **CDN pour les médias**

### Monitoring
- Utilisez Django Debug Toolbar en développement
- Configurez des logs détaillés
- Surveillez les temps de réponse
- Analysez les requêtes de base de données

---

**📖 Pour plus d'informations, consultez le README.md principal du projet.**

