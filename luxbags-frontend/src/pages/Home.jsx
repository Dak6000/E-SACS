import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { productService } from '../services/productService';
import ProductCard from '../components/product/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import SearchBar from '../components/common/SearchBar';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newProducts, setNewProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showApiDebugger, setShowApiDebugger] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [featuredData, newData] = await Promise.all([
          productService.getProducts({ limit: 4, featured: true }),
          productService.getProducts({ limit: 4, new: true })
        ]);
        
        setFeaturedProducts(featuredData.results || featuredData);
        setNewProducts(newData.results || newData);
      } catch {
        // Gestion silencieuse des erreurs pour éviter les boucles infinies
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>LuxBags - L'élégance à porter de main</h1>
          <p>Découvrez notre collection exclusive de sacs de luxe</p>
          
          {/* Hero Search Bar */}
          <div className="hero-search">
            <SearchBar 
              placeholder="Que recherchez-vous ?" 
              className="hero-search-bar"
            />
          </div>
          
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-secondary">
              Découvrir la collection
            </Link>
            <Link to="/products?category=1" className="btn btn-outline">
              Nouveautés
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section featured-section">
        <div className="container">
          <div className="section-header">
            <h2>Produits populaires</h2>
            <p>Les articles les plus appréciés par nos clients</p>
          </div>
          
          {loading ? (
            <LoadingSpinner text="Chargement des produits..." />
          ) : (
            <div className="products-grid">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          
          <div className="section-footer">
            <Link to="/products" className="btn btn-primary">
              Voir tous les produits
            </Link>
          </div>
        </div>
      </section>

      {/* New Products */}
      <section className="section new-products-section">
        <div className="container">
          <div className="section-header">
            <h2>Nouveautés</h2>
            <p>Découvrez nos dernières arrivées</p>
          </div>
          
          {loading ? (
            <LoadingSpinner text="Chargement des nouveautés..." />
          ) : (
            <div className="products-grid">
              {newProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          
          <div className="section-footer">
            <Link to="/products?new=true" className="btn btn-outline">
              Voir toutes les nouveautés
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features-section">
        <div className="container">
          <div className="section-header">
            <h2>Pourquoi choisir LuxBags ?</h2>
            <p>Notre engagement envers l'excellence</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Authenticité garantie</h3>
              <p>Tous nos produits sont certifiés authentiques.</p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon">
                <i className="fas fa-shipping-fast"></i>
              </div>
              <h3>Livraison rapide</h3>
              <p>Expédition sous 24h partout au Togo avec suivi en temps réel</p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon">
                <i className="fas fa-gem"></i>
              </div>
              <h3>Qualité premium</h3>
              <p>Des matériaux de la plus haute qualité et une finition impeccable</p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon">
                <i className="fas fa-headset"></i>
              </div>
              <h3>Service client</h3>
              <p>Une équipe dédiée disponible 7j/7 pour vous accompagner</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <h2>Restez informé</h2>
            <p>Recevez en avant-première nos nouveautés et offres exclusives</p>
            <form className="newsletter-form-large">
              <input 
                type="email" 
                placeholder="Votre adresse email" 
                className="newsletter-input-large"
                required
              />
              <button type="submit" className="btn btn-secondary">
                S'abonner
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;