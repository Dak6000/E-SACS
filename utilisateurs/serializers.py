from rest_framework import serializers
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password

class UserSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour l'inscription et la connexion des utilisateurs.
    Gère la création d'utilisateur avec validation du mot de passe.
    """
    password = serializers.CharField(
        write_only=True, 
        required=True,
        validators=[validate_password],
        help_text="Mot de passe de l'utilisateur (minimum 8 caractères)"
    )
    password_confirm = serializers.CharField(
        write_only=True, 
        required=True,
        help_text="Confirmation du mot de passe"
    )

    class Meta:
        model = User
        fields = ('username', 'email', 'password', 'password_confirm', 'first_name', 'last_name')
        extra_kwargs = {
            'username': {'help_text': 'Nom d\'utilisateur unique'},
            'email': {'help_text': 'Adresse email valide'},
            'first_name': {'help_text': 'Prénom de l\'utilisateur'},
            'last_name': {'help_text': 'Nom de famille de l\'utilisateur'}
        }

    def validate(self, attrs):
        """
        Valide que les mots de passe correspondent.
        """
        if attrs['password'] != attrs['password_confirm']:
            raise serializers.ValidationError("Les mots de passe ne correspondent pas.")
        return attrs

    def create(self, validated_data):
        """
        Crée un nouvel utilisateur avec le mot de passe hashé.
        """
        validated_data.pop('password_confirm')
        user = User.objects.create_user(**validated_data)
        return user

class UserDetailSerializer(serializers.ModelSerializer):
    """
    Sérialiseur pour afficher et modifier les détails d'un utilisateur.
    Exclut les informations sensibles comme le mot de passe.
    """
    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'first_name', 'last_name', 'date_joined')
        read_only_fields = ('id', 'username', 'date_joined')
        extra_kwargs = {
            'email': {'help_text': 'Adresse email valide'},
            'first_name': {'help_text': 'Prénom de l\'utilisateur'},
            'last_name': {'help_text': 'Nom de famille de l\'utilisateur'}
        }

class UserLoginSerializer(serializers.Serializer):
    """
    Sérialiseur pour la connexion des utilisateurs.
    """
    username = serializers.CharField(
        help_text="Nom d'utilisateur ou adresse email"
    )
    password = serializers.CharField(
        help_text="Mot de passe de l'utilisateur"
    )

class ChangePasswordSerializer(serializers.Serializer):
    """
    Sérialiseur pour changer le mot de passe.
    """
    ancien_mot_de_passe = serializers.CharField(
        help_text="Mot de passe actuel"
    )
    nouveau_mot_de_passe = serializers.CharField(
        validators=[validate_password],
        help_text="Nouveau mot de passe (minimum 8 caractères)"
    )
    nouveau_mot_de_passe_confirm = serializers.CharField(
        help_text="Confirmation du nouveau mot de passe"
    )

    def validate(self, attrs):
        """
        Valide que les nouveaux mots de passe correspondent.
        """
        if attrs['nouveau_mot_de_passe'] != attrs['nouveau_mot_de_passe_confirm']:
            raise serializers.ValidationError("Les nouveaux mots de passe ne correspondent pas.")
        return attrs