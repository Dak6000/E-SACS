from django.urls import path
from .views import (
    InscriptionView, 
    ConnexionView, 
    DeconnexionView, 
    ProfilUtilisateurView, 
    ChangementMotDePasseView
)

urlpatterns = [
    path('inscription/', InscriptionView.as_view(), name='inscription'),
    path('connexion/', ConnexionView.as_view(), name='connexion'),
    path('deconnexion/', DeconnexionView.as_view(), name='deconnexion'),
    path('profil/', ProfilUtilisateurView.as_view(), name='profil'),
    path('changer-mot-de-passe/', ChangementMotDePasseView.as_view(), name='changer-mot-de-passe'),
]