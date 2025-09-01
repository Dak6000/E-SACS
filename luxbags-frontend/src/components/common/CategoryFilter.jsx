import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const CategoryFilter = ({ categories, selectedCategory, onCategoryChange }) => {
  const location = useLocation();

  const handleCategoryClick = (categoryId) => {
    if (onCategoryChange) {
      onCategoryChange(categoryId);
    }
  };

  return (
    <div className="category-filter">
      <h3>Catégories</h3>
      <div className="category-list">
        <Link 
          to="/products" 
          className={`category-item ${!selectedCategory ? 'active' : ''}`}
          onClick={() => handleCategoryClick('')}
        >
          Toutes les catégories
        </Link>
        {categories.map(category => (
          <Link
            key={category.id}
            to={`/products?category=${category.id}`}
            className={`category-item ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => handleCategoryClick(category.id)}
          >
            {category.nom}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
