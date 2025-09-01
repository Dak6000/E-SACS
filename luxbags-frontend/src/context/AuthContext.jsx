import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authState, setAuthState] = useState(0);

  // Fonction pour forcer la mise à jour de l'état d'authentification
  const updateAuthState = useCallback(() => {
    setAuthState(prev => prev + 1);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      authService.getProfile()
        .then(user => {
          setCurrentUser(user);
          updateAuthState();
        })
        .catch(() => {
          localStorage.removeItem('token');
          setCurrentUser(null);
          updateAuthState();
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [updateAuthState]);

  const login = async (credentials) => {
    try {
      const response = await authService.login(credentials);
      setCurrentUser(response.user);
      localStorage.setItem('token', response.token);
      updateAuthState();
      return response;
    } catch (error) {
      console.error('Erreur de connexion:', error);
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      const response = await authService.register(userData);
      setCurrentUser(response.user);
      localStorage.setItem('token', response.token);
      updateAuthState();
      return response;
    } catch (error) {
      console.error('Erreur d\'inscription:', error);
      throw error;
    }
  };

  const logout = useCallback(() => {
    try {
      authService.logout();
    } catch (error) {
      console.error('Erreur de déconnexion:', error);
    } finally {
      setCurrentUser(null);
      localStorage.removeItem('token');
      updateAuthState();
    }
  }, [updateAuthState]);

  const value = {
    currentUser,
    login,
    register,
    logout,
    isAuthenticated: !!currentUser,
    authState,
    updateAuthState
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};