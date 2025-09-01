import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children, requireAuth = false, redirectTo = null }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  // Si l'authentification est en cours de chargement, afficher un loader
  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '200px' 
      }}>
        <div>Chargement...</div>
      </div>
    );
  }

  // Route protégée qui nécessite une authentification
  if (requireAuth && !isAuthenticated) {
    // Rediriger vers la page de connexion en gardant la destination en mémoire
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Route qui nécessite de ne PAS être authentifié (comme login/register)
  if (!requireAuth && isAuthenticated) {
    // Rediriger vers la page d'accueil ou la page spécifiée
    return <Navigate to={redirectTo || '/'} replace />;
  }

  // Afficher le composant enfant
  return children;
};

export default ProtectedRoute;
