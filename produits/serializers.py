from rest_framework import serializers
from .models import Categorie, Produit, Panier, PanierItem

class ProduitSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour les produits.
    Inclut tous les champs du modèle Produit.
    """
    class Meta:
        model = Produit
        fields = '__all__'

class CategorieSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour les catégories.
    Inclut les produits associés à chaque catégorie.
    """
    produits = ProduitSerializer(many=True, read_only=True)
    
    class Meta:
        model = Categorie
        fields = ['id', 'nom', 'sigle', 'produits']

class PanierItemSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour les éléments du panier.
    Inclut le nom du produit et le prix total calculé.
    """
    nom_produit = serializers.ReadOnlyField(source='produit.nom')
    prix_produit = serializers.ReadOnlyField(source='produit.prix')
    prix_total = serializers.SerializerMethodField()

    class Meta:
        model = PanierItem
        fields = ('id', 'produit', 'nom_produit', 'prix_produit', 'quantite', 'prix_total')

    def get_prix_total(self, obj):
        """
        Calcule le prix total pour cet élément du panier.
        """
        return obj.quantite * obj.produit.prix

class PanierSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour le panier complet.
    Inclut tous les éléments et calcule le total général.
    """
    items = PanierItemSerializer(many=True, read_only=True)
    total_general = serializers.SerializerMethodField()

    class Meta:
        model = Panier
        fields = ('id', 'user', 'items', 'total_general', 'creer')

    def get_total_general(self, obj):
        """
        Calcule le prix total de tous les éléments du panier.
        """
        return sum(item.quantite * item.produit.prix for item in obj.items.all())