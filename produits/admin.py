from django.contrib import admin
from .models import Categorie, Produit, Panier, PanierItem

@admin.register(Categorie)
class CategorieAdmin(admin.ModelAdmin):
    """
    Configuration de l'interface d'administration pour les catégories.
    """
    list_display = ('nom', 'sigle', 'active', 'ordre', 'creer')
    list_filter = ('active', 'creer')
    search_fields = ('nom', 'sigle')
    prepopulated_fields = {'sigle': ('nom',)}
    ordering = ('ordre', 'nom')
    list_editable = ('active', 'ordre')
    
    fieldsets = (
        ('Informations de base', {
            'fields': ('nom', 'sigle', 'description')
        }),
        ('Affichage', {
            'fields': ('image', 'active', 'ordre')
        }),
        ('Métadonnées', {
            'fields': ('creer', 'modifier'),
            'classes': ('collapse',)
        }),
    )
    
    readonly_fields = ('creer', 'modifier')

@admin.register(Produit)
class ProduitAdmin(admin.ModelAdmin):
    """
    Configuration de l'interface d'administration pour les produits.
    """
    list_display = ('nom', 'categorie', 'prix', 'prix_promo', 'stock', 'disponible', 'en_promotion', 'note_moyenne')
    list_filter = ('categorie', 'disponible', 'en_promotion', 'creer')
    search_fields = ('nom', 'description', 'categorie__nom')
    prepopulated_fields = {'sigle': ('nom',)}
    ordering = ('nom',)
    list_editable = ('disponible', 'en_promotion', 'stock')
    
    fieldsets = (
        ('Informations de base', {
            'fields': ('nom', 'sigle', 'categorie', 'description')
        }),
        ('Prix et stock', {
            'fields': ('prix', 'prix_promo', 'stock', 'disponible', 'en_promotion')
        }),
        ('Évaluations', {
            'fields': ('note_moyenne', 'nombre_avis')
        }),
        ('Média', {
            'fields': ('image',)
        }),
        ('Métadonnées', {
            'fields': ('creer', 'modifier'),
            'classes': ('collapse',)
        }),
    )
    
    readonly_fields = ('creer', 'modifier', 'note_moyenne', 'nombre_avis')
    
    def get_queryset(self, request):
        """
        Optimise les requêtes en préchargeant les catégories.
        """
        return super().get_queryset(request).select_related('categorie')

@admin.register(Panier)
class PanierAdmin(admin.ModelAdmin):
    """
    Configuration de l'interface d'administration pour les paniers.
    """
    list_display = ('user', 'total_items', 'total_prix', 'creer')
    list_filter = ('creer',)
    search_fields = ('user__username', 'user__email')
    readonly_fields = ('creer', 'modifier')
    
    def total_items(self, obj):
        """
        Affiche le nombre total d'articles dans le panier.
        """
        return obj.total_items
    total_items.short_description = 'Total articles'
    
    def total_prix(self, obj):
        """
        Affiche le prix total du panier.
        """
        return f"{obj.total_prix:.2f} FCFA"
    total_prix.short_description = 'Prix total'

@admin.register(PanierItem)
class PanierItemAdmin(admin.ModelAdmin):
    """
    Configuration de l'interface d'administration pour les éléments du panier.
    """
    list_display = ('produit', 'panier', 'quantite', 'prix_total', 'ajouter_le')
    list_filter = ('ajouter_le',)
    search_fields = ('produit__nom', 'panier__user__username')
    readonly_fields = ('ajouter_le',)
    
    def prix_total(self, obj):
        """
        Affiche le prix total pour cet élément.
        """
        return f"{obj.prix_total:.2f} FCFA"
    prix_total.short_description = 'Prix total'