import { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import './Home.css';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products.json';

function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['All', 'Cutlery', 'Cookware', 'Kitchen Tools', 'Appliances'];

  const filteredProducts = productsData.products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="page">
      <div className="search-container">
        <div className="search-bar">
          <FaSearch className="search-icon" style={{ fontSize: '20px' }} />
          <input 
            type="text" 
            placeholder="Search for premium kitchen products..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="category-filters">
        {categories.map(category => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="products-section">
        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
