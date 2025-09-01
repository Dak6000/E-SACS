"""
Fonctions utilitaires pour l'application produits.
Contient des fonctions réutilisables pour la gestion des produits et du panier.
"""

from decimal import Decimal
from django.db.models import Q
from .models import Produit, Categorie

def calculer_prix_total(quantite, prix_unitaire):
    """
    Calcule le prix total pour une quantité donnée.
    
    Args:
        quantite (int): Quantité du produit
        prix_unitaire (Decimal): Prix unitaire du produit
        
    Returns:
        Decimal: Prix total calculé
    """
    return quantite * prix_unitaire

def calculer_pourcentage_reduction(prix_original, prix_promo):
    """
    Calcule le pourcentage de réduction entre deux prix.
    
    Args:
        prix_original (Decimal): Prix original du produit
        prix_promo (Decimal): Prix en promotion
        
    Returns:
        float: Pourcentage de réduction arrondi à 1 décimale
    """
    if prix_original > 0 and prix_promo < prix_original:
        return round(((prix_original - prix_promo) / prix_original) * 100, 1)
    return 0.0

def rechercher_produits(terme_recherche, categorie=None, prix_min=None, prix_max=None, disponible_seulement=True):
    """
    Recherche des produits selon différents critères.
    
    Args:
        terme_recherche (str): Terme de recherche dans le nom et description
        categorie (str, optional): Sigle de la catégorie à filtrer
        prix_min (Decimal, optional): Prix minimum
        prix_max (Decimal, optional): Prix maximum
        disponible_seulement (bool): Si True, retourne seulement les produits disponibles
        
    Returns:
        QuerySet: Produits correspondant aux critères
    """
    queryset = Produit.objects.all()
    
    # Filtre par disponibilité
    if disponible_seulement:
        queryset = queryset.filter(disponible=True)
    
    # Filtre par terme de recherche
    if terme_recherche:
        queryset = queryset.filter(
            Q(nom__icontains=terme_recherche) | 
            Q(description__icontains=terme_recherche)
        )
    
    # Filtre par catégorie
    if categorie:
        queryset = queryset.filter(categorie__sigle=categorie)
    
    # Filtre par prix minimum
    if prix_min is not None:
        queryset = queryset.filter(prix__gte=prix_min)
    
    # Filtre par prix maximum
    if prix_max is not None:
        queryset = queryset.filter(prix__lte=prix_max)
    
    return queryset.order_by('nom')

def obtenir_produits_en_promotion():
    """
    Retourne tous les produits actuellement en promotion.
    
    Returns:
        QuerySet: Produits en promotion
    """
    return Produit.objects.filter(
        en_promotion=True,
        disponible=True,
        prix_promo__isnull=False
    ).order_by('-pourcentage_reduction')

def obtenir_produits_populaires(limite=10):
    """
    Retourne les produits les plus populaires basés sur les notes.
    
    Args:
        limite (int): Nombre maximum de produits à retourner
        
    Returns:
        QuerySet: Produits populaires triés par note
    """
    return Produit.objects.filter(
        disponible=True,
        nombre_avis__gt=0
    ).order_by('-note_moyenne', '-nombre_avis')[:limite]

def verifier_stock_produit(produit_id, quantite_demandee):
    """
    Vérifie si un produit a suffisamment de stock.
    
    Args:
        produit_id (int): ID du produit
        quantite_demandee (int): Quantité demandée
        
    Returns:
        dict: Dictionnaire avec le statut et les informations du stock
    """
    try:
        produit = Produit.objects.get(id=produit_id)
        if produit.disponible and produit.stock >= quantite_demandee:
            return {
                'disponible': True,
                'stock_restant': produit.stock - quantite_demandee,
                'message': 'Stock suffisant'
            }
        else:
            return {
                'disponible': False,
                'stock_restant': produit.stock,
                'message': 'Stock insuffisant ou produit indisponible'
            }
    except Produit.DoesNotExist:
        return {
            'disponible': False,
            'stock_restant': 0,
            'message': 'Produit non trouvé'
        }

def formater_prix(prix):
    """
    Formate un prix pour l'affichage.
    
    Args:
        prix (Decimal): Prix à formater
        
    Returns:
        str: Prix formaté avec le symbole euro
    """
    return f"{prix:.2f} €"

def calculer_tva(prix_ht, taux_tva=20.0):
    """
    Calcule la TVA sur un prix hors taxes.
    
    Args:
        prix_ht (Decimal): Prix hors taxes
        taux_tva (float): Taux de TVA en pourcentage (défaut: 20%)
        
    Returns:
        dict: Dictionnaire avec prix HT, TVA et prix TTC
    """
    taux_tva_decimal = Decimal(str(taux_tva / 100))
    montant_tva = prix_ht * taux_tva_decimal
    prix_ttc = prix_ht + montant_tva
    
    return {
        'prix_ht': prix_ht,
        'tva': montant_tva,
        'prix_ttc': prix_ttc,
        'taux_tva': taux_tva
    }
