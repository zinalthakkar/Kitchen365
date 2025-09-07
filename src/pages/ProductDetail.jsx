import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaShoppingCart, FaHeart, FaStar, FaArrowLeft } from 'react-icons/fa';
import productsData from '../data/products.json';
import './ProductDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [hoveredImageIndex, setHoveredImageIndex] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const foundProduct = productsData.products.find(p => p.id === id);
    setProduct(foundProduct);
    if (foundProduct) {
      const mainImageIndex = foundProduct.images.findIndex(img => img.isMain);
      setSelectedImageIndex(mainImageIndex >= 0 ? mainImageIndex : 0);
    }
  }, [id]);

  if (!product) {
    return (
      <div className="product-detail-page">
        <div className="product-not-found">
          <h2>Product not found</h2>
          <Link to="/" className="back-to-products">
            <FaArrowLeft style={{ fontSize: '16px', marginRight: '8px' }} />
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const handleImageSelect = (index) => {
    setSelectedImageIndex(index);
  };

  const handleImageHover = (index) => {
    setHoveredImageIndex(index);
  };

  const handleImageLeave = () => {
    setHoveredImageIndex(null);
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stockQuantity) {
      setQuantity(newQuantity);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <FaStar key={i} style={{ color: '#fbbf24', fontSize: '16px' }} />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <FaStar key="half" style={{ color: '#fbbf24', fontSize: '16px', opacity: 0.5 }} />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <FaStar key={`empty-${i}`} style={{ color: '#d1d5db', fontSize: '16px' }} />
      );
    }

    return stars;
  };

  return (
    <div className="product-detail-page">
      <div className="breadcrumb">
        <Link to="/" className="back-to-products">
          <FaArrowLeft style={{ fontSize: '16px', marginRight: '8px' }} />
          Back to Products
        </Link>
      </div>

      <div className="product-detail-container">
        <div className="product-images-section">
          <div className="main-image-container">
            <img
              src={product.images[selectedImageIndex].url}
              alt={product.images[selectedImageIndex].alt}
              className="main-product-image"
            />
          </div>
          
          <div className="thumbnail-gallery">
            {product.images.map((image, index) => (
              <div
                key={image.id}
                className={`thumbnail-container ${
                  selectedImageIndex === index ? 'selected' : ''
                } ${
                  hoveredImageIndex === index ? 'hovered' : ''
                }`}
                onClick={() => handleImageSelect(index)}
                onMouseEnter={() => handleImageHover(index)}
                onMouseLeave={handleImageLeave}
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="thumbnail-image"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="product-info-section">
          <div className="product-status">
            {product.tags && product.tags.includes('New') && (
              <span className="new-tag">New</span>
            )}
            <span className="sku">SKU: {product.sku}</span>
          </div>

          <h1 className="product-title">{product.name}</h1>

          <div className="product-pricing">
            <div className="price-container">
              <span className="current-price">${product.price}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="original-price">${product.originalPrice}</span>
                  <span className="discount-tag">
                    {product.discount}% OFF
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="product-rating">
            <div className="stars">
              {renderStars(product.rating)}
            </div>
            <span className="rating-text">
              ({product.rating}) {product.reviewCount} reviews
            </span>
          </div>

          <div className="product-description">
            <p>{product.description}</p>
          </div>

          <div className="quantity-selector">
            <label htmlFor="quantity">Quantity:</label>
            <div className="quantity-controls">
              <button
                type="button"
                className="quantity-btn"
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="quantity-display">{quantity}</span>
              <button
                type="button"
                className="quantity-btn"
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= product.stockQuantity}
              >
                +
              </button>
            </div>
          </div>

          <div className="product-actions">
            <button className="add-to-cart-btn">
              <FaShoppingCart style={{ fontSize: '20px' }} />
              Add to Cart
            </button>
            <button className="wishlist-btn">
              <FaHeart style={{ fontSize: '20px' }} />
            </button>
          </div>

          <div className="product-stock">
            {product.inStock ? (
              <span className="in-stock">
                ✓ In Stock ({product.stockQuantity} available)
              </span>
            ) : (
              <span className="out-of-stock">Out of Stock</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
