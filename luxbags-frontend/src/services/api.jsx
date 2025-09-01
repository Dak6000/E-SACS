import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

// Vérification optionnelle de la connectivité au backend
const checkBackendConnection = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/produits/`, { timeout: 5000 });
    return response.status === 200;
  } catch (error) {
    console.error('❌ Backend non accessible:', error.message);
    return false;
  }
};

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 secondes de timeout
});

// Intercepteur pour les requêtes
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  
  // Log de la requête pour le débogage
  console.log(`🌐 API Request: ${config.method?.toUpperCase()} ${config.url}`, {
    data: config.data,
    headers: config.headers
  });
  
  return config;
}, (error) => {
  console.error('❌ API Request Error:', error);
  return Promise.reject(error);
});

// Intercepteur pour les réponses
api.interceptors.response.use(
  (response) => {
    // Log de la réponse pour le débogage
    console.log(`✅ API Response: ${response.status} ${response.config.url}`, {
      data: response.data,
      headers: response.headers
    });
    return response;
  },
  (error) => {
    // Log détaillé de l'erreur
    console.error('❌ API Response Error:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      message: error.message,
      code: error.code
    });

    // Gestion des erreurs spécifiques
    if (error.response?.status === 401) {
      // Token expiré ou invalide
      localStorage.removeItem('token');
      console.log('🔑 Token expiré, redirection vers login');
      window.location.href = '/login';
    } else if (error.response?.status === 403) {
      // Accès interdit
      console.error('🚫 Accès interdit à cette ressource');
    } else if (error.response?.status === 404) {
      // Ressource non trouvée
      console.error('🔍 Ressource non trouvée');
    } else if (error.response?.status >= 500) {
      // Erreur serveur
      console.error('💥 Erreur serveur Django');
    } else if (error.code === 'ECONNABORTED') {
      // Timeout
      console.error('⏰ Timeout de la requête');
    } else if (error.code === 'ERR_NETWORK') {
      // Erreur réseau
      console.error('🌐 Erreur de connectivité réseau');
    } else if (error.message?.includes('CORS')) {
      // Erreur CORS
      console.error('🚫 Erreur CORS détectée');
    }

    return Promise.reject(error);
  }
);

// Fonction utilitaire pour vérifier la connectivité (optionnelle)
api.checkConnection = checkBackendConnection;

export default api;