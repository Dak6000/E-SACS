from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProduitViewSet, CategorieViewSet, PanierViewSet

# Configuration du routeur pour les ViewSets
router = DefaultRouter()
router.register(r'produits', ProduitViewSet, basename='produit')
router.register(r'categories', CategorieViewSet, basename='categorie')
router.register(r'panier', PanierViewSet, basename='panier')

urlpatterns = [
    # Inclut toutes les routes générées par le routeur
    path('', include(router.urls)),
]