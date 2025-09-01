import api from './api';

export const authService = {
  async login(credentials) {
    try {
      console.log('🔑 Tentative de connexion avec:', { username: credentials.username });
      const response = await api.post('/utilisateurs/connexion/', credentials);
      console.log('✅ Connexion réussie:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur de connexion:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      throw error;
    }
  },

  async register(userData) {
    try {
      console.log('📝 Tentative d\'inscription avec:', { 
        username: userData.username, 
        email: userData.email 
      });
      const response = await api.post('/utilisateurs/inscription/', userData);
      console.log('✅ Inscription réussie:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur d\'inscription:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      throw error;
    }
  },

  async logout() {
    try {
      console.log('🚪 Tentative de déconnexion');
      await api.post('/utilisateurs/deconnexion/');
      console.log('✅ Déconnexion réussie');
      localStorage.removeItem('token');
    } catch (error) {
      console.error('❌ Erreur de déconnexion:', error);
      // Même en cas d'erreur, on supprime le token local
      localStorage.removeItem('token');
      throw error;
    }
  },

  async getProfile() {
    try {
      console.log('👤 Récupération du profil utilisateur');
      const response = await api.get('/utilisateurs/profil/');
      console.log('✅ Profil récupéré:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur de récupération du profil:', error);
      throw error;
    }
  },

  async updateProfile(profileData) {
    try {
      console.log('✏️ Mise à jour du profil utilisateur');
      const response = await api.put('/utilisateurs/profil/', profileData);
      console.log('✅ Profil mis à jour:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur de mise à jour du profil:', error);
      throw error;
    }
  },

  async changePassword(passwordData) {
    try {
      console.log('🔐 Changement de mot de passe');
      const response = await api.post('/utilisateurs/changer-mot-de-passe/', passwordData);
      console.log('✅ Mot de passe changé avec succès');
      return response.data;
    } catch (error) {
      console.error('❌ Erreur de changement de mot de passe:', error);
      throw error;
    }
  }
};
