import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaSun, FaMoon, FaHeart } from 'react-icons/fa';
import { useTheme } from '../contexts/ThemeContext';
import './Header.css';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();
  
  const cartItemCount = 3;

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };


  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Link to="/">Kitchen365</Link>
        </div>
        
        <div className="mobile-actions">
          <button className="mobile-heart-btn" aria-label="Wishlist">
            <FaHeart className="mobile-heart-icon" />
          </button>
          
          <button 
            className="hamburger-menu"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`}></span>
            <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`}></span>
            <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`}></span>
          </button>
        </div>
        
        {isMenuOpen && (
          <div className="menu-backdrop" onClick={closeMenu}></div>
        )}
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <Link to="/" className="nav-link" onClick={closeMenu}>Home</Link>
          <Link to="/products" className="nav-link" onClick={closeMenu}>Products</Link>
          <Link to="/about" className="nav-link" onClick={closeMenu}>About</Link>
          
          <div className="nav-icons">
            <div className="cart-icon-container">
              <button className="cart-icon-btn" aria-label="Shopping Cart">
                <FaShoppingCart className="cart-icon" />
                {cartItemCount > 0 && (
                  <span className="cart-badge">{cartItemCount}</span>
                )}
              </button>
            </div>
            
            <div className="theme-icon-container">
              <button className="theme-icon-btn" aria-label="Toggle Theme" onClick={toggleTheme}>
                {isDarkMode ? <FaSun className="theme-icon" /> : <FaMoon className="theme-icon" />}
              </button>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
