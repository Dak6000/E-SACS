import api from './api';

export const productService = {
  async getProducts(params = {}) {
    try {
      console.log('🛍️ Récupération des produits avec params:', params);
      const response = await api.get('/produits/', { params });
      console.log('✅ Produits récupérés:', {
        count: response.data.results?.length || response.data.length,
        total: response.data.count || 'N/A'
      });
      return response.data;
    } catch (error) {
      console.error('❌ Erreur de récupération des produits:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      throw error;
    }
  },

  async getProduct(id) {
    try {
      console.log('📱 Récupération du produit:', id);
      const response = await api.get(`/produits/${id}/`);
      console.log('✅ Produit récupéré:', response.data.nom);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur de récupération du produit:', {
        id,
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      throw error;
    }
  },

  async getCategories() {
    try {
      console.log('📂 Récupération des catégories');
      const response = await api.get('/categories/');
      console.log('✅ Catégories récupérées:', {
        count: response.data.results?.length || response.data.length
      });
      return response.data;
    } catch (error) {
      console.error('❌ Erreur de récupération des catégories:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      throw error;
    }
  },

  async searchProducts(query) {
    try {
      console.log('🔍 Recherche de produits:', query);
      const response = await api.get('/produits/', { params: { search: query } });
      console.log('✅ Résultats de recherche:', {
        query,
        count: response.data.results?.length || response.data.length
      });
      return response.data;
    } catch (error) {
      console.error('❌ Erreur de recherche de produits:', {
        query,
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      throw error;
    }
  },

  async getProductsByCategory(categoryId) {
    try {
      console.log('🏷️ Récupération des produits par catégorie:', categoryId);
      const response = await api.get('/produits/', { params: { category: categoryId } });
      console.log('✅ Produits de catégorie récupérés:', {
        categoryId,
        count: response.data.results?.length || response.data.length
      });
      return response.data;
    } catch (error) {
      console.error('❌ Erreur de récupération des produits par catégorie:', {
        categoryId,
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      throw error;
    }
  }
};