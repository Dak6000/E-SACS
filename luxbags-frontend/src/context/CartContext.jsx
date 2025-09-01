import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { cartService } from '../services/cartService';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => {
  return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [itemCount, setItemCount] = useState(0);
  const { isAuthenticated } = useAuth();

  const loadCart = useCallback(async () => {
    try {
      const cartData = await cartService.getCart();
      setCart(cartData.items || []);
      calculateTotals(cartData.items || []);
    } catch (error) {
      // Gestion silencieuse des erreurs pour éviter les boucles infinies
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadCart();
    } else {
      // Load cart from localStorage for guest users
      const savedCart = localStorage.getItem('guestCart');
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        setCart(parsedCart);
        calculateTotals(parsedCart);
      }
    }
  }, [isAuthenticated, loadCart]);

  const calculateTotals = (cartItems) => {
    const totalAmount = cartItems.reduce((sum, item) => sum + (item.prix_reduit || item.prix) * item.quantite, 0);
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantite, 0);
    
    setTotal(totalAmount);
    setItemCount(totalItems);
  };

  const addToCart = async (productId, quantity = 1) => {
    if (isAuthenticated) {
      await cartService.addToCart(productId, quantity);
      await loadCart();
    } else {
      // For guest users, manage cart in localStorage
      const guestCart = JSON.parse(localStorage.getItem('guestCart') || '[]');
      const existingItem = guestCart.find(item => item.id === productId);
      
      if (existingItem) {
        existingItem.quantite += quantity;
      } else {
        guestCart.push({
          id: productId,
          quantite: quantity,
          produit: { id: productId } // Minimal product data
        });
      }
      
      localStorage.setItem('guestCart', JSON.stringify(guestCart));
      setCart(guestCart);
      calculateTotals(guestCart);
    }
  };

  const updateQuantity = async (productId, newQuantity) => {
    if (isAuthenticated) {
      await cartService.updateQuantity(productId, newQuantity);
      await loadCart();
    } else {
      const guestCart = JSON.parse(localStorage.getItem('guestCart') || '[]');
      const item = guestCart.find(item => item.id === productId);
      
      if (item) {
        if (newQuantity <= 0) {
          removeFromCart(productId);
        } else {
          item.quantite = newQuantity;
          localStorage.setItem('guestCart', JSON.stringify(guestCart));
          setCart(guestCart);
          calculateTotals(guestCart);
        }
      }
    }
  };

  const removeFromCart = async (productId) => {
    if (isAuthenticated) {
      await cartService.removeFromCart(productId);
      await loadCart();
    } else {
      const guestCart = JSON.parse(localStorage.getItem('guestCart') || '[]');
      const filteredCart = guestCart.filter(item => item.id !== productId);
      localStorage.setItem('guestCart', JSON.stringify(filteredCart));
      setCart(filteredCart);
      calculateTotals(filteredCart);
    }
  };

  const clearCart = async () => {
    if (isAuthenticated) {
      await cartService.clearCart();
      await loadCart();
    } else {
      localStorage.removeItem('guestCart');
      setCart([]);
      calculateTotals([]);
    }
  };

  const value = {
    cart,
    total,
    itemCount,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    loadCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};