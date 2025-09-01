from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from rest_framework.permissions import AllowAny, IsAuthenticated
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from .serializers import UserSerializer, UserDetailSerializer

class InscriptionView(generics.CreateAPIView):
    """
    Vue pour l'inscription d'un nouvel utilisateur.
    Permet de créer un compte utilisateur avec authentification par token.
    """
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

class ConnexionView(generics.GenericAPIView):
    """
    Vue pour la connexion d'un utilisateur existant.
    Authentifie l'utilisateur et retourne un token d'accès.
    """
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

    def post(self, request):
        """
        Authentifie l'utilisateur et génère un token d'accès.
        """
        username = request.data.get('username')
        password = request.data.get('password')
        
        if not username or not password:
            return Response(
                {'error': 'Nom d\'utilisateur et mot de passe requis'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        user = authenticate(username=username, password=password)
        if user:
            token, created = Token.objects.get_or_create(user=user)
            return Response({
                'token': token.key, 
                'username': user.username,
                'email': user.email,
                'user_id': user.id
            })
        
        return Response(
            {'error': 'Identifiants invalides'}, 
            status=status.HTTP_400_BAD_REQUEST
        )

class DeconnexionView(generics.GenericAPIView):
    """
    Vue pour la déconnexion d'un utilisateur.
    Supprime le token d'authentification.
    """
    permission_classes = [IsAuthenticated]

    def post(self, request):
        """
        Supprime le token d'authentification de l'utilisateur.
        """
        try:
            request.user.auth_token.delete()
            return Response(
                {'status': 'Déconnexion réussie'}, 
                status=status.HTTP_200_OK
            )
        except:
            return Response(
                {'error': 'Erreur lors de la déconnexion'}, 
                status=status.HTTP_400_BAD_REQUEST
            )

class ProfilUtilisateurView(generics.RetrieveUpdateAPIView):
    """
    Vue pour consulter et modifier le profil de l'utilisateur connecté.
    """
    serializer_class = UserDetailSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        """
        Retourne l'utilisateur connecté.
        """
        return self.request.user

class ChangementMotDePasseView(generics.GenericAPIView):
    """
    Vue pour changer le mot de passe de l'utilisateur connecté.
    """
    permission_classes = [IsAuthenticated]

    def post(self, request):
        """
        Change le mot de passe de l'utilisateur.
        """
        ancien_mot_de_passe = request.data.get('ancien_mot_de_passe')
        nouveau_mot_de_passe = request.data.get('nouveau_mot_de_passe')
        
        if not ancien_mot_de_passe or not nouveau_mot_de_passe:
            return Response(
                {'error': 'Ancien et nouveau mot de passe requis'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        user = request.user
        if user.check_password(ancien_mot_de_passe):
            user.set_password(nouveau_mot_de_passe)
            user.save()
            return Response(
                {'status': 'Mot de passe modifié avec succès'}, 
                status=status.HTTP_200_OK
            )
        
        return Response(
            {'error': 'Ancien mot de passe incorrect'}, 
            status=status.HTTP_400_BAD_REQUEST
        )