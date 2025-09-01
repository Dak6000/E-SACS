from django.db import models
from django.contrib.auth.models import User
from django.core.validators import MinValueValidator, MaxValueValidator

class Categorie(models.Model):
    """
    Modèle pour les catégories de produits.
    Permet d'organiser les produits par type ou famille.
    """
    nom = models.CharField(
        max_length=200, 
        verbose_name="Nom de la catégorie",
        help_text="Nom complet de la catégorie (ex: Sacs à main, Portefeuilles)"
    )
    sigle = models.SlugField(
        unique=True,
        verbose_name="Sigle/Slug",
        help_text="Identifiant unique pour l'URL (ex: sacs-main, portefeuilles)"
    )
    description = models.TextField(
        blank=True,
        verbose_name="Description",
        help_text="Description détaillée de la catégorie"
    )
    image = models.ImageField(
        upload_to='categories/%Y/%m/%d', 
        blank=True,
        verbose_name="Image de la catégorie",
        help_text="Image représentative de la catégorie"
    )
    active = models.BooleanField(
        default=True,
        verbose_name="Active",
        help_text="Indique si la catégorie est visible sur le site"
    )
    ordre = models.PositiveIntegerField(
        default=0,
        verbose_name="Ordre d'affichage",
        help_text="Ordre d'affichage des catégories (plus petit = plus haut)"
    )
    creer = models.DateTimeField(auto_now_add=True, verbose_name="Date de création")
    modifier = models.DateTimeField(auto_now=True, verbose_name="Date de modification")

    class Meta:
        ordering = ('ordre', 'nom')
        verbose_name = "Catégorie"
        verbose_name_plural = "Catégories"

    def __str__(self):
        return self.nom

class Produit(models.Model):
    """
    Modèle principal pour les produits de l'e-commerce.
    Contient toutes les informations nécessaires pour la vente.
    """
    categorie = models.ForeignKey(
        Categorie, 
        related_name='produits', 
        on_delete=models.CASCADE,
        verbose_name="Catégorie",
        help_text="Catégorie à laquelle appartient le produit"
    )
    nom = models.CharField(
        max_length=200,
        verbose_name="Nom du produit",
        help_text="Nom complet du produit"
    )
    sigle = models.SlugField(
        unique=True,
        verbose_name="Sigle/Slug",
        help_text="Identifiant unique pour l'URL"
    )
    image = models.ImageField(
        upload_to='produits/%Y/%m/%d', 
        blank=True,
        verbose_name="Image principale",
        help_text="Image principale du produit"
    )
    description = models.TextField(
        blank=True,
        verbose_name="Description",
        help_text="Description détaillée du produit"
    )
    prix = models.DecimalField(
        max_digits=10, 
        decimal_places=2,
        verbose_name="Prix",
        help_text="Prix de vente du produit",
        validators=[MinValueValidator(0.01)]
    )
    prix_promo = models.DecimalField(
        max_digits=10, 
        decimal_places=2,
        blank=True, 
        null=True,
        verbose_name="Prix promotionnel",
        help_text="Prix en promotion (optionnel)"
    )
    stock = models.PositiveIntegerField(
        verbose_name="Stock disponible",
        help_text="Quantité disponible en stock"
    )
    disponible = models.BooleanField(
        default=True,
        verbose_name="Disponible",
        help_text="Indique si le produit est disponible à la vente"
    )
    en_promotion = models.BooleanField(
        default=False,
        verbose_name="En promotion",
        help_text="Indique si le produit est en promotion"
    )
    note_moyenne = models.DecimalField(
        max_digits=3, 
        decimal_places=2,
        default=0.00,
        verbose_name="Note moyenne",
        help_text="Note moyenne des avis clients (0-5)"
    )
    nombre_avis = models.PositiveIntegerField(
        default=0,
        verbose_name="Nombre d'avis",
        help_text="Nombre total d'avis clients"
    )
    creer = models.DateTimeField(auto_now_add=True, verbose_name="Date de création")
    modifier = models.DateTimeField(auto_now=True, verbose_name="Date de modification")

    class Meta:
        ordering = ('nom',)
        verbose_name = "Produit"
        verbose_name_plural = "Produits"

    def __str__(self):
        return self.nom
    
    @property
    def prix_actuel(self):
        """
        Retourne le prix actuel (promotionnel si disponible, sinon prix normal).
        """
        return self.prix_promo if self.prix_promo and self.en_promotion else self.prix
    
    @property
    def pourcentage_reduction(self):
        """
        Calcule le pourcentage de réduction si le produit est en promotion.
        """
        if self.prix_promo and self.en_promotion and self.prix > 0:
            return round(((self.prix - self.prix_promo) / self.prix) * 100, 1)
        return 0

class Panier(models.Model):
    """
    Modèle pour le panier d'achat d'un utilisateur.
    Chaque utilisateur a un seul panier.
    """
    user = models.OneToOneField(
        User, 
        on_delete=models.CASCADE, 
        unique=True,
        verbose_name="Utilisateur",
        help_text="Utilisateur propriétaire du panier"
    )
    creer = models.DateTimeField(auto_now_add=True, verbose_name="Date de création")
    modifier = models.DateTimeField(auto_now=True, verbose_name="Date de modification")

    class Meta:
        verbose_name = "Panier"
        verbose_name_plural = "Paniers"

    def __str__(self):
        return f"Panier de {self.user.username}"
    
    @property
    def total_items(self):
        """
        Retourne le nombre total d'articles dans le panier.
        """
        return sum(item.quantite for item in self.items.all())
    
    @property
    def total_prix(self):
        """
        Calcule le prix total de tous les articles dans le panier.
        """
        return sum(item.quantite * item.produit.prix_actuel for item in self.items.all())

class PanierItem(models.Model):
    """
    Modèle pour les éléments individuels dans le panier.
    Représente un produit avec sa quantité.
    """
    panier = models.ForeignKey(
        Panier, 
        related_name='items', 
        on_delete=models.CASCADE,
        verbose_name="Panier",
        help_text="Panier contenant cet élément"
    )
    produit = models.ForeignKey(
        Produit, 
        on_delete=models.CASCADE,
        verbose_name="Produit",
        help_text="Produit ajouté au panier"
    )
    quantite = models.PositiveIntegerField(
        default=1,
        verbose_name="Quantité",
        help_text="Quantité du produit dans le panier",
        validators=[MinValueValidator(1)]
    )
    ajouter_le = models.DateTimeField(auto_now_add=True, verbose_name="Date d'ajout")

    class Meta:
        unique_together = ('panier', 'produit')
        verbose_name = "Élément du panier"
        verbose_name_plural = "Éléments du panier"

    def __str__(self):
        return f"{self.quantite} x {self.produit.nom}"
    
    @property
    def prix_total(self):
        """
        Calcule le prix total pour cet élément (quantité × prix du produit).
        """
        return self.quantite * self.produit.prix_actuel