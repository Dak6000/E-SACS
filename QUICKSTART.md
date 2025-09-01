# 🚀 Guide de Démarrage Rapide - LuxBags Backend

Ce guide vous permettra de démarrer rapidement avec le backend Django LuxBags en moins de 10 minutes.

## ⚡ Démarrage Ultra-Rapide

### 1. Prérequis (2 min)
- ✅ Python 3.8+ installé
- ✅ pip installé
- ✅ Git installé

### 2. Installation (3 min)
```bash
# Cloner le projet
git clone <url-du-repo>
cd luxbags_backend

# Créer l'environnement virtuel
python -m venv env

# Activer l'environnement (Windows)
env\Scripts\activate

# Activer l'environnement (macOS/Linux)
source env/bin/activate

# Installer les dépendances
pip install -r requirements.txt
```

### 3. Configuration (2 min)
```bash
# Créer la base de données
python manage.py makemigrations
python manage.py migrate

# Créer un superutilisateur
python manage.py createsuperuser
```

### 4. Lancement (1 min)
```bash
# Démarrer le serveur
python manage.py runserver
```

🎉 **Votre API est maintenant accessible sur `http://127.0.0.1:8000/api/`**

## 🔧 Test Rapide de l'API

### Test 1: Vérifier que l'API fonctionne
```bash
curl http://127.0.0.1:8000/api/produits/
```

### Test 2: Créer un utilisateur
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

### Test 3: Se connecter
```bash
curl -X POST http://127.0.0.1:8000/api/utilisateurs/connexion/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "testpass123"
  }'
```

## 📱 Intégration Frontend React

### 1. Créer un projet React
```bash
npx create-react-app luxbags-frontend
cd luxbags-frontend
npm install axios
```

### 2. Configuration API
```javascript
// src/api/config.js
import axios from 'axios';

const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

export default api;
```

### 3. Exemple d'utilisation
```javascript
// src/components/ProductList.js
import React, { useState, useEffect } from 'react';
import api from '../api/config';

function ProductList() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await api.get('/produits/');
                setProducts(response.data.results);
            } catch (error) {
                console.error('Erreur:', error);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div>
            <h2>Produits</h2>
            {products.map(product => (
                <div key={product.id}>
                    <h3>{product.nom}</h3>
                    <p>Prix: {product.prix} €</p>
                </div>
            ))}
        </div>
    );
}

export default ProductList;
```

## 🎯 Fonctionnalités Clés Testées

### ✅ Authentification
- [x] Inscription utilisateur
- [x] Connexion avec token
- [x] Gestion des profils

### ✅ Produits
- [x] Liste des produits
- [x] Détails produit
- [x] Recherche et filtrage

### ✅ Panier
- [x] Ajouter au panier
- [x] Voir son panier
- [x] Modifier quantités

### ✅ Administration
- [x] Interface admin Django
- [x] Gestion des produits
- [x] Gestion des catégories

## 🚨 Résolution des Problèmes Courants

### Erreur: "ModuleNotFoundError: No module named 'rest_framework'"
```bash
# Solution: Réinstaller les dépendances
pip install -r requirements.txt
```

### Erreur: "Database is locked"
```bash
# Solution: Arrêter le serveur et relancer
# Ctrl+C puis python manage.py runserver
```

### Erreur: "CORS error" depuis React
```bash
# Vérifier que CORS_ALLOWED_ORIGINS contient http://localhost:3000
# Redémarrer le serveur Django
```

### Erreur: "Permission denied" sur les migrations
```bash
# Solution: Vérifier les permissions du dossier
# Sur Windows: Exécuter en tant qu'administrateur
```

## 🔍 Vérification du Fonctionnement

### 1. Interface Admin
- Ouvrir `http://127.0.0.1:8000/admin/`
- Se connecter avec vos identifiants superutilisateur
- Vérifier que les modèles sont visibles

### 2. API Endpoints
- `GET /api/produits/` → Liste des produits
- `GET /api/categories/` → Liste des catégories
- `POST /api/utilisateurs/inscription/` → Inscription

### 3. Base de Données
- Vérifier que `db.sqlite3` a été créé
- Vérifier que les tables existent

## 📚 Prochaines Étapes

### 1. Ajouter des Données de Test
```bash
# Créer des catégories et produits via l'admin Django
# Ou utiliser des fixtures de données
```

### 2. Tester l'API Complète
- Utiliser Postman ou Insomnia
- Tester tous les endpoints
- Vérifier les réponses JSON

### 3. Développer le Frontend
- Créer les composants React
- Intégrer avec l'API
- Tester l'interface utilisateur

### 4. Améliorer le Backend
- Ajouter la validation avancée
- Implémenter le cache Redis
- Optimiser les performances

## 🎉 Félicitations !

Vous avez maintenant un backend Django REST Framework fonctionnel pour votre e-commerce !

**Prochaines étapes recommandées :**
1. 📖 Lire la documentation complète de l'API
2. 🧪 Tester tous les endpoints
3. 🎨 Créer votre frontend React
4. 🚀 Déployer en production

---

**💡 Besoin d'aide ? Consultez le README.md principal ou créez une issue sur GitHub.**

