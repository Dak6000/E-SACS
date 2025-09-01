import api from './api';

export const cartService = {
  async getCart() {
    try {
      console.log('🛒 Récupération du panier');
      const response = await api.get('/panier/mon_panier/');
      console.log('✅ Panier récupéré:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur de récupération du panier:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      throw error;
    }
  },

  async addToCart(productId, quantity = 1) {
    try {
      console.log('➕ Ajout au panier:', { productId, quantity });
      const response = await api.post('/panier/mon_panier/', {
        produit: productId,
        quantite: quantity
      });
      console.log('✅ Produit ajouté au panier:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur d\'ajout au panier:', {
        productId,
        quantity,
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      throw error;
    }
  },

  async updateQuantity(productId, quantity) {
    try {
      console.log('✏️ Mise à jour de la quantité:', { productId, quantity });
      const response = await api.post('/panier/update_quantity/', {
        produit: productId,
        quantite: quantity
      });
      console.log('✅ Quantité mise à jour:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur de mise à jour de la quantité:', {
        productId,
        quantity,
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      throw error;
    }
  },

  async removeFromCart(productId) {
    try {
      console.log('🗑️ Suppression du produit du panier:', productId);
      const response = await api.delete(`/panier/${productId}/remove_item/`);
      console.log('✅ Produit supprimé du panier:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur de suppression du produit:', {
        productId,
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      throw error;
    }
  },

  async clearCart() {
    try {
      console.log('🧹 Vidage du panier');
      const response = await api.delete('/panier/vider_panier/');
      console.log('✅ Panier vidé:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur de vidage du panier:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      throw error;
    }
  }
};