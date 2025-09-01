import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Breadcrumb = ({ items = [] }) => {
  const location = useLocation();

  // Si aucun item n'est fourni, générer automatiquement depuis l'URL
  const generateBreadcrumbs = () => {
    if (items.length > 0) return items;

    const pathnames = location.pathname.split('/').filter(x => x);
    const breadcrumbs = [{ name: 'Accueil', path: '/' }];

    let currentPath = '';
    pathnames.forEach((name, index) => {
      currentPath += `/${name}`;
      
      // Mapper les noms d'URL vers des noms lisibles
      let displayName = name;
      switch (name) {
        case 'products':
          displayName = 'Produits';
          break;
        case 'product':
          displayName = 'Détail produit';
          break;
        case 'cart':
          displayName = 'Panier';
          break;
        case 'login':
          displayName = 'Connexion';
          break;
        case 'register':
          displayName = 'Inscription';
          break;
        case 'profile':
          displayName = 'Profil';
          break;
        default:
          displayName = name.charAt(0).toUpperCase() + name.slice(1);
      }

      breadcrumbs.push({
        name: displayName,
        path: currentPath,
        isLast: index === pathnames.length - 1
      });
    });

    return breadcrumbs;
  };

  const breadcrumbItems = generateBreadcrumbs();

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol className="breadcrumb-list">
        {breadcrumbItems.map((item, index) => (
          <li key={index} className="breadcrumb-item">
            {item.isLast ? (
              <span className="breadcrumb-current" aria-current="page">
                {item.name}
              </span>
            ) : (
              <>
                <Link to={item.path} className="breadcrumb-link">
                  {item.name}
                </Link>
                <span className="breadcrumb-separator">/</span>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
