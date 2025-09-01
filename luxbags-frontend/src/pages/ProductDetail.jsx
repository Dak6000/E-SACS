import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { productService } from '../services/productService';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const productData = await productService.getProduct(id);
        setProduct(productData);
      } catch (error) {
        console.error('Error fetching product:', error);
        toast.error('Erreur lors du chargement du produit');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    try {
      await addToCart(product.id, quantity);
      toast.success('Produit ajouté au panier !');
    } catch (error) {
      toast.error('Erreur lors de l\'ajout au panier');
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '2rem' }}>Chargement...</div>;
  }

  if (!product) {
    return <div style={{ textAlign: 'center', padding: '2rem' }}>Produit non trouvé</div>;
  }

  const hasDiscount = product.prix_reduit && product.prix_reduit < product.prix;

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '3rem',
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '10px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
      }}>
        {/* Product Images */}
        <div>
          <img 
            src={product.images?.[0]?.image || '/placeholder-product.jpg'} 
            alt={product.nom}
            style={{ width: '100%', borderRadius: '10px', marginBottom: '1rem' }}
          />
          <div style={{ display: 'flex', gap: '1rem' }}>
            {product.images?.map((image, index) => (
              <img 
                key={index}
                src={image.image} 
                alt={`${product.nom} ${index + 1}`}
                style={{ 
                  width: '100px', 
                  height: '100px', 
                  objectFit: 'cover',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 style={{ marginBottom: '1rem', color: '#2c3e50' }}>{product.nom}</h1>
          
          <div style={{ marginBottom: '2rem' }}>
            {hasDiscount ? (
              <div>
                <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#e74c3c' }}>
                  {product.prix_reduit} €
                </span>
                <span style={{ textDecoration: 'line-through', color: '#999', marginLeft: '1rem' }}>
                  {product.prix} €
                </span>
              </div>
            ) : (
              <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#e74c3c' }}>
                {product.prix} €
              </span>
            )}
          </div>

          <p style={{ marginBottom: '2rem', lineHeight: '1.6' }}>
            {product.description}
          </p>

          <div style={{ marginBottom: '2rem' }}>
            <p><strong>Catégorie:</strong> {product.categorie?.nom}</p>
            <p><strong>Stock:</strong> {product.stock} disponible(s)</p>
          </div>

          {product.stock > 0 ? (
            <div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Quantité:</label>
                <input
                  type="number"
                  min="1"
                  max={product.stock}
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  style={{ 
                    padding: '0.5rem', 
                    border: '1px solid #ddd', 
                    borderRadius: '5px',
                    width: '80px'
                  }}
                />
              </div>
              
              <button 
                onClick={handleAddToCart}
                className="btn btn-primary"
                style={{ marginRight: '1rem' }}
              >
                Ajouter au panier
              </button>
            </div>
          ) : (
            <p style={{ color: '#e74c3c', fontWeight: 'bold' }}>Rupture de stock</p>
          )}
        </div>
      </div>

      {/* Product Details */}
      <div style={{ 
        backgroundColor: 'white', 
        padding: '2rem', 
        borderRadius: '10px',
        marginTop: '2rem',
        boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ marginBottom: '1rem' }}>Détails du produit</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
          <div>
            <h4>Caractéristiques</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li>✅ Matériaux premium</li>
              <li>✅ Fabrication artisanale</li>
              <li>✅ Garantie 2 ans</li>
            </ul>
          </div>
          <div>
            <h4>Livraison</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li>🚚 Livraison gratuite</li>
              <li>⏱️ Expédition sous 24h</li>
              <li>📦 Emballage cadeau offert</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;