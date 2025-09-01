from rest_framework import viewsets, status
from .models import Categorie, Produit, Panier, PanierItem
from .serializers import CategorieSerializer, ProduitSerializer, PanierSerializer, PanierItemSerializer
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.decorators import action

class ProduitViewSet(viewsets.ModelViewSet):
    """
    ViewSet pour gérer les produits de l'e-commerce.
    Permet de créer, lire, mettre à jour et supprimer des produits.
    """
    queryset = Produit.objects.all()
    serializer_class = ProduitSerializer
    permission_classes = [AllowAny]  # Permettre l'accès public aux produits
    
    # Permettre la recherche par nom et catégorie
    def get_queryset(self):
        queryset = Produit.objects.all()
        nom = self.request.query_params.get('nom', None)
        categorie = self.request.query_params.get('categorie', None)
        
        if nom:
            queryset = queryset.filter(nom__icontains=nom)
        if categorie:
            queryset = queryset.filter(categorie__sigle=categorie)
            
        return queryset

class CategorieViewSet(viewsets.ModelViewSet):
    """
    ViewSet pour gérer les catégories de produits.
    Permet de créer, lire, mettre à jour et supprimer des catégories.
    """
    queryset = Categorie.objects.all()
    serializer_class = CategorieSerializer
    permission_classes = [AllowAny]  # Permettre l'accès public aux catégories

class PanierViewSet(viewsets.ViewSet):
    """
    ViewSet pour gérer le panier d'achat des utilisateurs.
    Nécessite une authentification pour accéder aux fonctionnalités.
    """
    permission_classes = [IsAuthenticated]

    @action(detail=False, methods=['get', 'post'])
    def mon_panier(self, request):
        """
        Récupère le panier de l'utilisateur connecté ou en crée un nouveau.
        En POST, ajoute un produit au panier.
        """
        panier, creer = Panier.objects.get_or_create(user=request.user)
        
        if request.method == 'POST':
            produit_id = request.data.get('produit')  # Changé de 'produit_id' à 'produit'
            quantite = request.data.get('quantite', 1)
            
            try:
                produit = Produit.objects.get(id=produit_id)
                # Correction de l'erreur: Panier au lieu de panier
                panier_item, creer = PanierItem.objects.get_or_create(
                    panier=panier, 
                    produit=produit
                )
                
                if not creer:
                    panier_item.quantite += int(quantite)
                else:
                    panier_item.quantite = int(quantite)
                    
                panier_item.save()
                return Response(
                    {'status': 'Élément ajouté au panier'}, 
                    status=status.HTTP_200_OK
                )
            except Produit.DoesNotExist:
                return Response(
                    {'error': 'Produit non trouvé'}, 
                    status=status.HTTP_404_NOT_FOUND
                )
        
        serializer = PanierSerializer(panier)
        return Response(serializer.data)

    @action(detail=True, methods=['delete'])
    def remove_item(self, request, pk=None):
        """
        Supprime un élément du panier de l'utilisateur connecté.
        """
        try:
            panier_item = PanierItem.objects.get(pk=pk, panier__user=request.user)
            panier_item.delete()
            return Response(
                {'status': 'Élément supprimé du panier'}, 
                status=status.HTTP_204_NO_CONTENT
            )
        except PanierItem.DoesNotExist:
            return Response(
                {'error': 'Élément non trouvé dans le panier'}, 
                status=status.HTTP_404_NOT_FOUND
            )
    
    @action(detail=False, methods=['post'])
    def update_quantity(self, request):
        """
        Met à jour la quantité d'un élément dans le panier.
        """
        item_id = request.data.get('item_id')
        quantite = request.data.get('quantite', 1)
        
        try:
            panier_item = PanierItem.objects.get(
                pk=item_id, 
                panier__user=request.user
            )
            panier_item.quantite = int(quantite)
            panier_item.save()
            return Response(
                {'status': 'Quantité mise à jour'}, 
                status=status.HTTP_200_OK
            )
        except PanierItem.DoesNotExist:
            return Response(
                {'error': 'Élément non trouvé dans le panier'}, 
                status=status.HTTP_404_NOT_FOUND
            )
    
    @action(detail=False, methods=['delete'])
    def vider_panier(self, request):
        """
        Vide complètement le panier de l'utilisateur connecté.
        """
        panier = Panier.objects.get(user=request.user)
        panier.items.all().delete()
        return Response(
            {'status': 'Panier vidé'}, 
            status=status.HTTP_204_NO_CONTENT
        )