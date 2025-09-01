import { useState, useEffect } from 'react';
import { productService } from '../services/productService';
import ProductCard from '../components/product/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';

const Products = () => {
  console.log('🔄 Products: ÉTAPE 2 - Approche simple comme Home');
  
  const [allProducts, setAllProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newProducts, setNewProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState('all'); // 'all', 'featured', 'new'

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('🔄 Products: Chargement des données...');
        
        const [allData, featuredData, newData] = await Promise.all([
          productService.getProducts(),
          productService.getProducts({ featured: true }),
          productService.getProducts({ new: true })
        ]);
        
        console.log('✅ Products: Tous les produits:', allData?.length || 0);
        console.log('✅ Products: Produits populaires:', featuredData?.length || 0);
        console.log('✅ Products: Nouveautés:', newData?.length || 0);
        
        // Gérer les deux formats possibles (results ou directement)
        setAllProducts(allData.results || allData || []);
        setFeaturedProducts(featuredData.results || featuredData || []);
        setNewProducts(newData.results || newData || []);
      } catch (error) {
        console.error('❌ Products: Erreur lors du chargement:', error);
        // Gestion silencieuse des erreurs comme dans Home.jsx
      } finally {
        setLoading(false);
        console.log('🔄 Products: Chargement terminé');
      }
    };

    fetchData();
  }, []);

  // Sélectionner les produits à afficher selon la vue
  const getCurrentProducts = () => {
    switch (currentView) {
      case 'featured':
        return featuredProducts;
      case 'new':
        return newProducts;
      default:
        return allProducts;
    }
  };

  const currentProducts = getCurrentProducts();

  console.log('🔄 Products: Avant rendu', { 
    loading, 
    currentView,
    allCount: allProducts.length,
    featuredCount: featuredProducts.length,
    newCount: newProducts.length,
    currentCount: currentProducts.length
  });

  return (
    <div className="products-page">
      {/* Header Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h1>Notre collection</h1>
            <p>Découvrez tous nos produits de luxe</p>
          </div>
          
          {/* Debug info */}
          <div style={{ 
            backgroundColor: '#f0f0f0', 
            padding: '1rem', 
            marginBottom: '1rem',
            borderRadius: '4px',
            fontSize: '0.9rem'
          }}>
            <strong>Debug ÉTAPE 2:</strong> Tous: {allProducts.length}, Populaires: {featuredProducts.length}, Nouveautés: {newProducts.length}
          </div>
          
          {/* Filtres simples comme sur Home */}
          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            marginBottom: '2rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={() => setCurrentView('all')}
              className={`btn ${currentView === 'all' ? 'btn-primary' : 'btn-outline'}`}
            >
              Tous les produits ({allProducts.length})
            </button>
            <button
              onClick={() => setCurrentView('featured')}
              className={`btn ${currentView === 'featured' ? 'btn-primary' : 'btn-outline'}`}
            >
              Produits populaires ({featuredProducts.length})
            </button>
            <button
              onClick={() => setCurrentView('new')}
              className={`btn ${currentView === 'new' ? 'btn-primary' : 'btn-outline'}`}
            >
              Nouveautés ({newProducts.length})
            </button>
          </div>
        </div>
      </section>

      {/* Products Section - Identique à Home.jsx */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>
              {currentView === 'featured' && 'Produits populaires'}
              {currentView === 'new' && 'Nouveautés'}
              {currentView === 'all' && 'Tous nos produits'}
            </h2>
            <p>{currentProducts.length} produit(s) disponible(s)</p>
          </div>
          
          {loading ? (
            <LoadingSpinner text="Chargement des produits..." />
          ) : (
            <div className="products-grid">
              {currentProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          
          {currentProducts.length === 0 && !loading && (
            <div style={{ textAlign: 'center', padding: '4rem' }}>
              <h3>Aucun produit disponible</h3>
              <p>
                {currentView === 'featured' && 'Aucun produit populaire pour le moment'}
                {currentView === 'new' && 'Aucune nouveauté pour le moment'}
                {currentView === 'all' && 'Aucun produit disponible'}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Products;