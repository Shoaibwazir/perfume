import React, { useState, useEffect, useCallback } from 'react';
import ProductGrid from './../product/ProductGrid';
import ProductFilters from './../product/ProductFilters';
import BrandModal from './../brand/BrandModal';
import { mockProducts, scentFamilies } from './../data/mockProducts';
import { useFilters } from './../hooks/useFilters';

// Import Lucide Icons
import { 
  Crown, 
  Flower2, 
  Waves, 
  Landmark, 
  Moon,
  Sparkles,
  Filter,
  ArrowUpDown,
  X,
  ChevronDown,
  ChevronUp,
  Star,
  Users,
  Package,
  Award,
  ShoppingBag,
  Eye,
  Grid3x3,
  List,
  SlidersHorizontal,
  CheckCircle,
  
} from 'lucide-react';

const ShopPage = () => {
  // State Management
  const {
    selectedFamily,
    setSelectedFamily,
    sortBy,
    setSortBy,
    filteredProducts
  } = useFilters(mockProducts);
  
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedBrandForModal, setSelectedBrandForModal] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [isLoading, setIsLoading] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 500 });
  const [showFilters, setShowFilters] = useState(true);

  // Get unique brands from products
  const brands = ['All', ...new Set(mockProducts.map(p => p.brand))];
  
  // Get price range from products
  const productPrices = mockProducts.map(p => p.price);
  const minPrice = Math.min(...productPrices);
  const maxPrice = Math.max(...productPrices);

  // Filter products by brand, family, and price
  const getFilteredProducts = useCallback(() => {
    let products = [...mockProducts];
    
    // Filter by scent family
    if (selectedFamily !== 'All') {
      products = products.filter(p => p.scentFamily === selectedFamily);
    }
    
    // Filter by brand
    if (selectedBrand !== 'All') {
      products = products.filter(p => p.brand === selectedBrand);
    }
    
    // Filter by price range
    products = products.filter(p => p.price >= priceRange.min && p.price <= priceRange.max);
    
    // Sort products
    switch (sortBy) {
      case 'price-low':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        products.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'rating':
        products.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    
    return products;
  }, [selectedFamily, selectedBrand, sortBy, priceRange]);

  const finalProducts = getFilteredProducts();

  // Simulate loading on filter change
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [selectedFamily, selectedBrand, sortBy, priceRange]);

  const handleBrandClick = (brand) => {
    setSelectedBrand(selectedBrand === brand ? 'All' : brand);
  };

  const handleBrandDoubleClick = (brand) => {
    setSelectedBrandForModal(brand);
  };

  const clearAllFilters = () => {
    setSelectedFamily('All');
    setSelectedBrand('All');
    setSortBy('default');
    setPriceRange({ min: minPrice, max: maxPrice });
  };

  const hasActiveFilters = selectedFamily !== 'All' || selectedBrand !== 'All' || sortBy !== 'default';

  // Get brand icon component
  const getBrandIconComponent = (brand) => {
    const iconProps = { size: 48, strokeWidth: 1.5, className: "brand-icon-svg" };
    switch(brand) {
      case 'Royal Essence':
        return <Crown {...iconProps} />;
      case 'Fleur de Blanc':
        return <Flower2 {...iconProps} />;
      case 'Aqua di Sole':
        return <Waves {...iconProps} />;
      case 'Orient Luxe':
        return <Landmark {...iconProps} />;
      case 'Noir Perfumes':
        return <Moon {...iconProps} />;
      default:
        return <Sparkles {...iconProps} />;
    }
  };

  return (
    <>
      {/* Hero Banner Section */}
      <div className="shop-hero">
        <div className="shop-hero-content">
          <span className="shop-hero-badge">
            <Sparkles size={16} />
            Luxury Collection 2024
          </span>
          <h1 className="shop-hero-title">Discover Your<br />Signature Scent</h1>
          <p className="shop-hero-subtitle">
            Each fragrance tells a unique story, crafted by master perfumers 
            using the finest ingredients from around the world.
          </p>
          <div className="shop-hero-stats">
            <div className="stat">
              <Package size={24} className="stat-icon" />
              <span className="stat-number">50+</span>
              <span className="stat-label">Luxury Scents</span>
            </div>
            <div className="stat">
              <Award size={24} className="stat-icon" />
              <span className="stat-number">30+</span>
              <span className="stat-label">Premium Brands</span>
            </div>
            <div className="stat">
              <Users size={24} className="stat-icon" />
              <span className="stat-number">10k+</span>
              <span className="stat-label">Happy Customers</span>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Brands Section */}
      <div className="brands-showcase">
        <div className="container">
          <div className="brands-header">
            <span className="brands-subtitle">
              <Sparkles size={14} />
              Luxury Partnerships
            </span>
            <h2 className="brands-title">Featured Brands</h2>
            <p className="brands-description">
              Discover our curated selection of world-renowned fragrance houses
            </p>
          </div>
          
          <div className="brands-grid">
            {brands.filter(b => b !== 'All').map((brand) => (
              <div 
                key={brand} 
                className={`brand-card ${selectedBrand === brand ? 'active' : ''}`}
                onClick={() => handleBrandClick(brand)}
                onDoubleClick={() => handleBrandDoubleClick(brand)}
              >
                <div className="brand-card-inner">
                  <div className="brand-icon">
                    {getBrandIconComponent(brand)}
                  </div>
                  <h3 className="brand-name">{brand}</h3>
                  <p className="brand-product-count">
                    {mockProducts.filter(p => p.brand === brand).length} Fragrances
                  </p>
                  {selectedBrand === brand && (
                    <div className="brand-active-badge">
                      <CheckCircle size={12} />
                      Selected
                    </div>
                  )}
                  <div className="brand-hint">
                    <Eye size={12} /> Double-click for details
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Shop Section */}
      <div className="shop-main">
        <div className="shop-container">
          
          {/* Filter Header */}
          <div className="filter-header">
            <div className="filter-header-left">
              <button 
                className="filter-toggle-btn"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal size={18} />
                <span>Filters</span>
                <ChevronDown size={16} className={showFilters ? 'rotate' : ''} />
              </button>
              {hasActiveFilters && (
                <button className="clear-filters-btn" onClick={clearAllFilters}>
                  Clear All Filters <X size={14} />
                </button>
              )}
            </div>
            
            <div className="filter-header-right">
              <div className="view-toggle">
                <button 
                  className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                >
                  <Grid3x3 size={18} />
                </button>
                <button 
                  className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                >
                  <List size={18} />
                </button>
              </div>
              
              <div className="results-count">
                <ShoppingBag size={14} />
                <span>{finalProducts.length} Products</span>
              </div>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className={`filters-panel ${isFilterOpen ? 'mobile-open' : ''}`}>
              <div className="filters-grid">
                {/* Brand Filter */}
                <div className="filter-group">
                  <label className="filter-label">
                    <Award size={14} />
                    Brand
                  </label>
                  <select 
                    className="filter-select"
                    value={selectedBrand}
                    onChange={(e) => setSelectedBrand(e.target.value)}
                  >
                    <option value="All">All Brands</option>
                    {brands.filter(b => b !== 'All').map(brand => (
                      <option key={brand} value={brand}>{brand}</option>
                    ))}
                  </select>
                </div>

                {/* Scent Family Filter */}
                <div className="filter-group">
                  <label className="filter-label">
                    <Sparkles size={14} />
                    Scent Family
                  </label>
                  <ProductFilters 
                    families={scentFamilies}
                    selectedFamily={selectedFamily}
                    onFamilyChange={setSelectedFamily}
                  />
                </div>

                {/* Price Range Filter */}
                <div className="filter-group">
                  <label className="filter-label">
                    <Filter size={14} />
                    Price Range
                  </label>
                  <div className="price-range">
                    <div className="price-inputs">
                      <input 
                        type="number" 
                        value={priceRange.min}
                        onChange={(e) => setPriceRange({ ...priceRange, min: Number(e.target.value) })}
                        min={minPrice}
                        max={maxPrice}
                      />
                      <span>-</span>
                      <input 
                        type="number" 
                        value={priceRange.max}
                        onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
                        min={minPrice}
                        max={maxPrice}
                      />
                    </div>
                    <input 
                      type="range" 
                      className="price-slider"
                      min={minPrice}
                      max={maxPrice}
                      value={priceRange.max}
                      onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
                    />
                  </div>
                </div>

                {/* Sort Options */}
                <div className="filter-group">
                  <label className="filter-label">
                    <ArrowUpDown size={14} />
                    Sort By
                  </label>
                  <select 
                    className="filter-select" 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="default">✨ Featured</option>
                    <option value="price-low">💰 Price: Low to High</option>
                    <option value="price-high">💎 Price: High to Low</option>
                    <option value="name-asc">📝 Name: A to Z</option>
                    <option value="rating">⭐ Highest Rated</option>
                  </select>
                </div>
              </div>

              {/* Mobile Filter Toggle */}
              <button 
                className="mobile-filter-close"
                onClick={() => setIsFilterOpen(false)}
              >
                Apply Filters
              </button>
            </div>
          )}

          {/* Mobile Filter Toggle Button */}
          <button 
            className="mobile-filter-btn"
            onClick={() => setIsFilterOpen(true)}
          >
            <Filter size={18} />
            <span>Filter & Sort</span>
            <ChevronDown size={16} />
          </button>

          {/* Active Filters Display */}
          {(selectedFamily !== 'All' || selectedBrand !== 'All') && (
            <div className="active-filters">
              <span className="active-filter-label">Active Filters:</span>
              {selectedFamily !== 'All' && (
                <button 
                  className="active-filter-tag"
                  onClick={() => setSelectedFamily('All')}
                >
                  {selectedFamily} <X size={12} />
                </button>
              )}
              {selectedBrand !== 'All' && (
                <button 
                  className="active-filter-tag"
                  onClick={() => setSelectedBrand('All')}
                >
                  {selectedBrand} <X size={12} />
                </button>
              )}
            </div>
          )}

          {/* Products Header */}
          <div className="products-header">
            <h2 className="products-title">
              {selectedBrand !== 'All' 
                ? `${selectedBrand} Collection` 
                : selectedFamily !== 'All' 
                  ? `${selectedFamily} Fragrances` 
                  : 'All Fragrances'}
            </h2>
            <p className="products-count">
              Showing {finalProducts.length} exquisite {finalProducts.length === 1 ? 'scent' : 'scents'}
            </p>
          </div>

          {/* Loading State */}
          {isLoading ? (
            <div className="products-loading">
              <div className="loading-spinner"></div>
              <p>Loading exquisite fragrances...</p>
            </div>
          ) : (
            <ProductGrid products={finalProducts} viewMode={viewMode} />
          )}
        </div>
      </div>

      {/* Brand Modal */}
      {selectedBrandForModal && (
        <BrandModal 
          brand={selectedBrandForModal}
          products={mockProducts}
          onClose={() => setSelectedBrandForModal(null)}
        />
      )}
    </>
  );
};

export default ShopPage;