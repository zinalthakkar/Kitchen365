import { Link } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import './ProductCard.css';

function ProductCard({ product }) {
  const getTagColor = (tag) => {
    switch (tag.toLowerCase()) {
      case 'new':
        return '#22c55e';
      case 'sale':
        return '#ef4444';
      case 'eco':
        return '#16a34a';
      default:
        return '#6b7280';
    }
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card-link">
      <div className="product-card">
        <div className="product-image-container">
          <img 
            src={product.images[0].url} 
            alt={product.images[0].alt}
            className="product-image"
          />
          {product.tags && product.tags.length > 0 && (
            <div 
              className="product-tag"
              style={{ backgroundColor: getTagColor(product.tags[0]) }}
            >
              {product.tags[0]}
            </div>
          )}
        </div>
        
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <div className="product-price">
            <span className="current-price">${product.price}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="original-price">${product.originalPrice}</span>
            )}
          </div>
          
          <button 
            className="add-to-cart-btn"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            <FaShoppingCart style={{ fontSize: '16px' }} />
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
