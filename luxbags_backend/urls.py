from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

# Configuration des URLs principales de l'application
urlpatterns = [
    # Interface d'administration Django
    path('admin/', admin.site.urls),
    
    # API pour les produits et catégories
    path('api/', include('produits.urls')),
    
    # API pour la gestion des utilisateurs
    path('api/utilisateurs/', include('utilisateurs.urls')),
]

# Configuration des fichiers média en mode développement
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)