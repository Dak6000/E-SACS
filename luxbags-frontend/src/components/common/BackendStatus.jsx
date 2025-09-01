import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../../services/api';

const BackendStatus = () => {
  const [isBackendAvailable, setIsBackendAvailable] = useState(true);
  const [isChecking, setIsChecking] = useState(false);

  const checkBackendStatus = async () => {
    try {
      setIsChecking(true);
      const isAvailable = await api.checkConnection();
      
      if (isAvailable) {
        if (!isBackendAvailable) {
          setIsBackendAvailable(true);
          toast.success('Connexion au backend rétablie !');
        }
      } else {
        throw new Error('Backend non accessible');
      }
    } catch (error) {
      console.error('Erreur de connexion au backend:', error);
      if (isBackendAvailable) {
        setIsBackendAvailable(false);
        toast.error('Backend non accessible. Vérifiez que le serveur Django est démarré.');
      }
    } finally {
      setIsChecking(false);
    }
  };

  useEffect(() => {
    // Vérification initiale
    checkBackendStatus();
    
    // Vérification périodique toutes les 30 secondes
    const interval = setInterval(checkBackendStatus, 30000);
    
    return () => clearInterval(interval);
  }, [isBackendAvailable]);

  if (isBackendAvailable) {
    return null; // Ne rien afficher si le backend est accessible
  }

  return (
    <div className="backend-status-error" style={{
      backgroundColor: '#ff6b6b',
      color: 'white',
      padding: '1rem',
      textAlign: 'center',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 9999,
      boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
        <span>⚠️ Backend non accessible</span>
        <button 
          onClick={checkBackendStatus}
          disabled={isChecking}
          style={{
            backgroundColor: 'white',
            color: '#ff6b6b',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: isChecking ? 'not-allowed' : 'pointer',
            opacity: isChecking ? 0.7 : 1
          }}
        >
          {isChecking ? 'Vérification...' : 'Réessayer'}
        </button>
      </div>
      <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem' }}>
        Vérifiez que le serveur Django est démarré sur le port 8000
      </p>
    </div>
  );
};

export default BackendStatus;
