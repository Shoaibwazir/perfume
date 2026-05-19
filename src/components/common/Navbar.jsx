import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from './../context/CartContext';
import { ShoppingCart, Heart, Search, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { getCartCount, setIsCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const cartCount = getCartCount();

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Logo */}
        <Link to="/" className="logo">
          <span className="logo-icon">✨</span>
          SCENTORA LUXE
        </Link>
        
        {/* Desktop Navigation */}
        <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <li>
            <Link to="/" className="nav-link">
              <span>Home</span>
            </Link>
          </li>
          <li>
            <Link to="/shop" className="nav-link">
              <span>Shop</span>
            </Link>
          </li>
          <li>
            <Link to="/about" className="nav-link">
              <span>About</span>
            </Link>
          </li>
          <li>
            <Link to="/contact" className="nav-link">
              <span>Contact</span>
            </Link>
          </li>
        </ul>
        
        {/* Right Icons */}
        <div className="nav-icons">
          {/* Search Icon */}
          <div className="nav-icon search-icon">
            🔍
          </div>
          
          {/* Wishlist Icon */}
          <div className="nav-icon wishlist-icon">
            ♡
          </div>
          
          {/* Cart Icon */}
          <div className="cart-icon-wrapper" onClick={() => setIsCartOpen(true)}>
            🛒
            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-overlay" onClick={() => setIsMobileMenuOpen(false)}></div>
      )}
    </nav>
  );
};

export default Navbar;