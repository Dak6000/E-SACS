import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const { cart, total, updateQuantity, removeFromCart, clearCart } = useCart();
  const { isAuthenticated } = useAuth();

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <h2>Votre panier est vide</h2>
        <p>Découvrez nos produits et ajoutez-les à votre panier</p>
        <Link to="/products" className="btn btn-primary">
          Voir les produits
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Votre panier</h1>
        <button onClick={clearCart} className="btn btn-outline">
          Vider le panier
        </button>
      </div>

      <div>
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <img 
              src={item.produit.images?.[0]?.image || '/placeholder-product.jpg'} 
              alt={item.produit.nom}
              className="cart-item-image"
            />
            
            <div className="cart-item-details">
              <h3>{item.produit.nom}</h3>
              <p>{item.produit.description?.substring(0, 100)}...</p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="quantity-controls">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantite - 1)}
                    className="quantity-btn"
                  >
                    -
                  </button>
                  <span style={{ margin: '0 1rem' }}>{item.quantite}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantite + 1)}
                    className="quantity-btn"
                    disabled={item.quantite >= item.produit.stock}
                  >
                    +
                  </button>
                </div>
                
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontWeight: 'bold', color: '#e74c3c', fontSize: '1.2rem' }}>
                    {(item.prix_reduit || item.produit.prix) * item.quantite} €
                  </p>
                  <p style={{ color: '#666' }}>
                    {item.prix_reduit || item.produit.prix} € l'unité
                  </p>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => removeFromCart(item.id)}
              style={{ 
                background: 'none', 
                border: 'none', 
                color: '#e74c3c', 
                cursor: 'pointer',
                fontSize: '1.2rem'
              }}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div style={{ 
        backgroundColor: 'white', 
        padding: '2rem', 
        borderRadius: '10px',
        marginTop: '2rem',
        boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ marginBottom: '1rem' }}>Récapitulatif</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <p>Sous-total:</p>
            <p>Livraison:</p>
            <p style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Total:</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p>{total} €</p>
            <p>Gratuite</p>
            <p style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#e74c3c' }}>{total} €</p>
          </div>
        </div>
        
        {isAuthenticated ? (
          <button className="btn btn-secondary" style={{ width: '100%', marginTop: '1rem' }}>
            Procéder au paiement
          </button>
        ) : (
          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <p style={{ marginBottom: '1rem' }}>Connectez-vous pour finaliser votre commande</p>
            <Link to="/login" className="btn btn-primary">
              Se connecter
            </Link>
          </div>
        )}
        
        <Link 
          to="/products" 
          style={{ 
            display: 'block', 
            textAlign: 'center', 
            marginTop: '1rem',
            color: '#666'
          }}
        >
          ← Continuer mes achats
        </Link>
      </div>
    </div>
  );
};

export default Cart;