"""
Fonctions utilitaires pour l'application utilisateurs.
Contient des fonctions réutilisables pour la gestion des utilisateurs et l'authentification.
"""

import re
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.contrib.auth.models import User

def valider_email(email):
    """
    Valide le format d'une adresse email.
    
    Args:
        email (str): Adresse email à valider
        
    Returns:
        bool: True si l'email est valide, False sinon
    """
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None

def valider_nom_utilisateur(username):
    """
    Valide un nom d'utilisateur selon les règles Django.
    
    Args:
        username (str): Nom d'utilisateur à valider
        
    Returns:
        dict: Dictionnaire avec le statut et les messages d'erreur
    """
    erreurs = []
    
    # Vérifier la longueur
    if len(username) < 3:
        erreurs.append("Le nom d'utilisateur doit contenir au moins 3 caractères.")
    
    if len(username) > 150:
        erreurs.append("Le nom d'utilisateur ne peut pas dépasser 150 caractères.")
    
    # Vérifier les caractères autorisés
    if not re.match(r'^[a-zA-Z0-9_]+$', username):
        erreurs.append("Le nom d'utilisateur ne peut contenir que des lettres, chiffres et underscores.")
    
    # Vérifier qu'il ne commence pas par un chiffre
    if username and username[0].isdigit():
        erreurs.append("Le nom d'utilisateur ne peut pas commencer par un chiffre.")
    
    return {
        'valide': len(erreurs) == 0,
        'erreurs': erreurs
    }

def valider_mot_de_passe(password):
    """
    Valide un mot de passe selon les règles Django.
    
    Args:
        password (str): Mot de passe à valider
        
    Returns:
        dict: Dictionnaire avec le statut et les messages d'erreur
    """
    erreurs = []
    
    try:
        validate_password(password)
    except ValidationError as e:
        erreurs.extend(e.messages)
    
    return {
        'valide': len(erreurs) == 0,
        'erreurs': erreurs
    }

def verifier_disponibilite_username(username):
    """
    Vérifie si un nom d'utilisateur est déjà pris.
    
    Args:
        username (str): Nom d'utilisateur à vérifier
        
    Returns:
        bool: True si le nom d'utilisateur est disponible, False sinon
    """
    return not User.objects.filter(username=username).exists()

def verifier_disponibilite_email(email):
    """
    Vérifie si une adresse email est déjà utilisée.
    
    Args:
        email (str): Adresse email à vérifier
        
    Returns:
        bool: True si l'email est disponible, False sinon
    """
    return not User.objects.filter(email=email).exists()

def generer_suggestions_username(username_base):
    """
    Génère des suggestions de noms d'utilisateur si le nom demandé est déjà pris.
    
    Args:
        username_base (str): Nom d'utilisateur de base
        
    Returns:
        list: Liste de suggestions de noms d'utilisateur
    """
    suggestions = []
    compteur = 1
    
    # Essayer d'ajouter des chiffres
    while len(suggestions) < 5 and compteur < 100:
        suggestion = f"{username_base}{compteur}"
        if verifier_disponibilite_username(suggestion):
            suggestions.append(suggestion)
        compteur += 1
    
    # Essayer d'ajouter des underscores
    if len(suggestions) < 5:
        suggestion = f"{username_base}_"
        if verifier_disponibilite_username(suggestion):
            suggestions.append(suggestion)
    
    return suggestions

def formater_nom_complet(first_name, last_name):
    """
    Formate le nom complet d'un utilisateur.
    
    Args:
        first_name (str): Prénom
        last_name (str): Nom de famille
        
    Returns:
        str: Nom complet formaté
    """
    if first_name and last_name:
        return f"{first_name} {last_name}"
    elif first_name:
        return first_name
    elif last_name:
        return last_name
    else:
        return "Utilisateur"

def obtenir_statistiques_utilisateur(user):
    """
    Obtient des statistiques basiques pour un utilisateur.
    
    Args:
        user (User): Utilisateur Django
        
    Returns:
        dict: Dictionnaire avec les statistiques de l'utilisateur
    """
    return {
        'date_inscription': user.date_joined,
        'derniere_connexion': user.last_login,
        'est_actif': user.is_active,
        'est_staff': user.is_staff,
        'est_superuser': user.is_superuser,
        'groupes': list(user.groups.values_list('name', flat=True)),
        'permissions': list(user.user_permissions.values_list('name', flat=True))
    }

def nettoyer_donnees_utilisateur(data):
    """
    Nettoie et valide les données utilisateur avant sauvegarde.
    
    Args:
        data (dict): Données utilisateur brutes
        
    Returns:
        dict: Données nettoyées
    """
    donnees_nettoyees = {}
    
    # Nettoyer le nom d'utilisateur
    if 'username' in data:
        donnees_nettoyees['username'] = data['username'].strip().lower()
    
    # Nettoyer l'email
    if 'email' in data:
        donnees_nettoyees['email'] = data['email'].strip().lower()
    
    # Nettoyer le prénom
    if 'first_name' in data:
        donnees_nettoyees['first_name'] = data['first_name'].strip().title()
    
    # Nettoyer le nom de famille
    if 'last_name' in data:
        donnees_nettoyees['last_name'] = data['last_name'].strip().upper()
    
    return donnees_nettoyees
