import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import SearchBar from '../common/SearchBar';

const Navbar = () => {
  const { isAuthenticated, currentUser, logout, authState } = useAuth();
  const { itemCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Force re-render when authentication state changes
  useEffect(() => {
    // This will trigger a re-render when authState changes
    // Also close mobile menu when auth state changes
    setIsMobileMenuOpen(false);
    
    // Log pour le débogage
    console.log('🔄 Navbar: État d\'authentification mis à jour', {
      isAuthenticated,
      currentUser: currentUser?.username,
      authState,
      location: location.pathname
    });
  }, [authState, isAuthenticated, currentUser, location.pathname]);

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false); // Close mobile menu on logout
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Fonction pour gérer la navigation avec fermeture du menu
  const handleNavigation = () => {
    closeMobileMenu();
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo - toujours visible */}
        <Link to="/" className="logo" onClick={handleNavigation}>
          🛍️ LuxBags
        </Link>
        
        {/* Barre de recherche - Ordinateur de bureau seulement */}
        <div className="nav-search-desktop">
          <SearchBar placeholder="Rechercher des produits..." />
        </div>
        
        {/* Navigation desktop - cachée sur mobile */}
        <ul className="nav-links nav-links-desktop">
          <li>
            <Link to="/products" className="nav-link">
              Produits
            </Link>
          </li>
          
          {isAuthenticated ? (
            <>
              <li>
                <Link to="/profile" className="nav-link">
                  <i className="fas fa-user"></i>
                  {currentUser?.username}
                </Link>
              </li>
              <li>
                <button onClick={handleLogout} className="btn btn-outline">
                  <i className="fas fa-sign-out-alt"></i>
                  Déconnexion
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login" className="nav-link">
                  <i className="fas fa-sign-in-alt"></i>
                  Connexion
                </Link>
              </li>
              <li>
                <Link to="/register" className="btn btn-primary">
                  <i className="fas fa-user-plus"></i>
                  Inscription
                </Link>
              </li>
            </>
          )}
          
          <li>
            <Link to="/cart" className="nav-link cart-icon">
              <i className="fas fa-shopping-cart"></i>
              {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
            </Link>
          </li>
        </ul>

        {/* Bouton du menu mobile - toujours visible sur mobile */}
        <button 
          className="mobile-menu-btn"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>

      {/* Menu mobile déroulant */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay">
          {/* Barre de recherche mobile */}
          <div className="nav-search-mobile">
            <SearchBar placeholder="Rechercher des produits..." />
          </div>
          
          {/* Navigation mobile */}
          <ul className="nav-links nav-links-mobile">
            <li>
              <Link to="/products" className="nav-link" onClick={handleNavigation}>
                Produits
              </Link>
            </li>
            
            {isAuthenticated ? (
              <>
                <li>
                  <Link to="/profile" className="nav-link" onClick={handleNavigation}>
                    <i className="fas fa-user"></i>
                    {currentUser?.username}
                  </Link>
                </li>
                <li>
                  <button onClick={handleLogout} className="btn btn-outline">
                    <i className="fas fa-sign-out-alt"></i>
                    Déconnexion
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/login" className="nav-link" onClick={handleNavigation}>
                    <i className="fas fa-sign-in-alt"></i>
                    Connexion
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="btn btn-primary" onClick={handleNavigation}>
                    <i className="fas fa-user-plus"></i>
                    Inscription
                  </Link>
                </li>
              </>
            )}
            
            <li>
              <Link to="/cart" className="nav-link cart-icon" onClick={handleNavigation}>
                <i className="fas fa-shopping-cart"></i>
                {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
