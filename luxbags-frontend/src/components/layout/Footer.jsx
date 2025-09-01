import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>LuxBags</h3>
          <p>Votre destination pour les sacs de luxe authentiques. Qualité, élégance et style à portée de main.</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="#" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#" aria-label="Twitter">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" aria-label="Pinterest">
              <i className="fab fa-pinterest"></i>
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/products">Produits</Link></li>
            <li><Link to="/cart">Panier</Link></li>
            <li><Link to="/profile">Mon Compte</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Livraison</a></li>
            <li><a href="#">Retours</a></li>
            <li><a href="#">FAQ</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Informations</h4>
          <ul>
            <li><a href="#">À propos</a></li>
            <li><a href="#">Conditions générales</a></li>
            <li><a href="#">Politique de confidentialité</a></li>
            <li><a href="#">Mentions légales</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Newsletter</h4>
          <p>Restez informé de nos nouveautés et offres exclusives</p>
          <form className="newsletter-form">
            <input 
              type="email" 
              placeholder="Votre email" 
              className="newsletter-input"
            />
            <button type="submit" className="newsletter-btn">
              <i className="fas fa-paper-plane"></i>
            </button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 LuxBags. Tous droits réservés.</p>
        <p>Des sacs de luxe pour chaque occasion</p>
      </div>
    </footer>
  );
};

export default Footer;