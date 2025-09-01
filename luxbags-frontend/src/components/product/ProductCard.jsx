import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const handleAddToCart = async () => {
    if (isAddingToCart) return; // Éviter les clics multiples
    
    try {
      setIsAddingToCart(true);
      await addToCart(product.id, 1);
      toast.success('Produit ajouté au panier !');
    } catch (error) {
      console.error('Erreur lors de l\'ajout au panier:', error);
      toast.error('Erreur lors de l\'ajout au panier');
    } finally {
      setIsAddingToCart(false);
    }
  };

  const hasDiscount = product.prix_reduit && product.prix_reduit < product.prix;

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img 
          src={product.images?.[0]?.image || '/placeholder-product.jpg'} 
          alt={product.nom}
          className="product-image"
        />
      </Link>
      
      <div className="product-info">
        <Link to={`/product/${product.id}`} className="product-title">
          <h3>{product.nom}</h3>
        </Link>
        
        <div className="product-price">
          {hasDiscount ? (
            <>
              <span>{product.prix_reduit} €</span>
              <span className="original-price">{product.prix} €</span>
            </>
          ) : (
            <span>{product.prix} €</span>
          )}
        </div>
        
        <p className="product-description">
          {product.description?.substring(0, 100)}...
        </p>
        
        <button 
          onClick={handleAddToCart} 
          className="btn btn-primary"
          disabled={isAddingToCart}
        >
          {isAddingToCart ? 'Ajout...' : 'Ajouter au panier'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;