import axios from 'axios';

// 1. Création de l'instance avec l'URL de base de votre API Django
const api = axios.create({
  // Utilisation d'une variable d'environnement (recommandé pour la production)
  // Pour l'instant, on peut mettre l'URL locale de Django
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  timeout: 10000, // Temps d'attente maximum (10 secondes)
  headers: {
    'Content-Type': 'application/json',
  },
});

// 2. Intercepteur de requête : ajoute le token JWT à chaque appel
api.interceptors.request.use(
  (config) => {
    // On lit le token depuis le localStorage à chaque requête
    // (important pour ne pas avoir un token "vide" au démarrage)
    const token = localStorage.getItem('access');
    
    if (token) {
      // Format standard pour Django REST Framework : "Bearer <token>"
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 3. Intercepteur de réponse (optionnel mais recommandé)
// Gère les erreurs 401 (token expiré) en redirigeant vers la connexion
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Le token est invalide ou expiré
      localStorage.removeItem('access');
      localStorage.removeItem('refresh');
      // Rediriger vers la page de connexion
      window.location.href = '/connexion';
    }
    return Promise.reject(error);
  }
);

export default api;