import React, { useState, useEffect } from 'react';
import { productService } from '../services/productService';
import ProductCard from '../components/product/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';

const ProductsTest = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        console.log('🔄 ProductsTest: Chargement des produits...');
        setLoading(true);
        setError(null);
        
        const productsData = await productService.getProducts();
        console.log('✅ ProductsTest: Produits récupérés:', productsData?.length || 0);
        
        setProducts(productsData.results || productsData || []);
      } catch (error) {
        console.error('❌ ProductsTest: Erreur lors du chargement:', error);
        setError(error.message || 'Erreur lors du chargement des produits');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  console.log('🔄 ProductsTest: Composant rendu avec', { 
    loading, 
    error, 
    productsCount: products.length 
  });

  if (loading) {
    return (
      <div className="section">
        <div className="container">
          <LoadingSpinner text="Chargement des produits..." />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="section">
        <div className="container">
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <h2>Erreur de chargement</h2>
            <p>{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="btn btn-primary"
              style={{ marginTop: '1rem' }}
            >
              Réessayer
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="products-page">
      {/* Header Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h1>Notre collection</h1>
            <p>Découvrez tous nos produits de luxe</p>
          </div>
          
          <div style={{ 
            backgroundColor: '#f8f9fa', 
            padding: '1rem', 
            marginBottom: '2rem',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <p><strong>{products.length}</strong> produit(s) disponible(s)</p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section">
        <div className="container">
          {products.length > 0 ? (
            <div className="products-grid">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '4rem' }}>
              <h3>Aucun produit disponible</h3>
              <p>Veuillez réessayer plus tard</p>
            </div>
          )}
        </div>
      </section>

      {/* Debug Info */}
      <section className="section">
        <div className="container">
          <div style={{ 
            backgroundColor: '#e8f5e8', 
            padding: '1rem', 
            margin: '1rem 0',
            borderRadius: '8px',
            border: '2px solid #28a745',
            fontSize: '0.9rem'
          }}>
            <h4>✅ Informations de débogage</h4>
            <p>Composant ProductsTest rendu avec succès</p>
            <p>Produits chargés: {products.length}</p>
            <p>État: {loading ? 'Chargement' : error ? 'Erreur' : 'Terminé'}</p>
            <p>Page accessible via /products</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsTest;
