import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
// import { getProductById } from './../data/mockProducts';
// import { useCart } from './context/CartContext';
// import { formatPrice } from './utils/formatPrice';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  
  const product = getProductById(id);

  if (!product) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <h2>Product not found</h2>
        <button className="btn-primary" onClick={() => navigate('/shop')}>
          Back to Shop
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div style={{ marginTop: '80px', padding: '2rem' }}>
      <div className="container">
        <button className="btn-secondary" onClick={() => navigate(-1)} style={{ marginBottom: '2rem' }}>
          ← Back
        </button>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
          {/* Image */}
          <div>
            <img 
              src={product.image} 
              alt={product.name} 
              style={{ width: '100%', height: 'auto', borderRadius: '8px' }}
            />
          </div>
          
          {/* Info */}
          <div>
            <div style={{ color: 'var(--gray)', textTransform: 'uppercase', letterSpacing: '2px' }}>
              {product.brand}
            </div>
            <h1 style={{ fontSize: '2.5rem', margin: '1rem 0' }}>{product.name}</h1>
            
            <div style={{ fontSize: '2rem', color: 'var(--gold)', marginBottom: '1rem' }}>
              {formatPrice(product.price)}
              {product.originalPrice && (
                <span style={{ 
                  textDecoration: 'line-through', 
                  color: 'var(--gray)', 
                  fontSize: '1rem',
                  marginLeft: '1rem'
                }}>
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            
            <div style={{ marginBottom: '1rem' }}>
              <span>⭐ {product.rating} ({product.reviews} reviews)</span>
            </div>
            
            <p style={{ lineHeight: '1.8', marginBottom: '2rem' }}>{product.description}</p>
            
            <div style={{ marginBottom: '2rem' }}>
              <h3>Fragrance Notes</h3>
              <div style={{ marginTop: '1rem' }}>
                <div><strong>Top Notes:</strong> {product.notes.top.join(', ')}</div>
                <div><strong>Heart Notes:</strong> {product.notes.heart.join(', ')}</div>
                <div><strong>Base Notes:</strong> {product.notes.base.join(', ')}</div>
              </div>
            </div>
            
            <div style={{ marginBottom: '2rem' }}>
              <div>Concentration: {product.concentration}</div>
              <div>Volume: {product.volume}</div>
              <div>Year: {product.year}</div>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div className="quantity-controls" style={{ border: '1px solid var(--gray-light)', borderRadius: '4px' }}>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span style={{ padding: '0 1rem' }}>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
              
              <button 
                className="btn-primary" 
                onClick={handleAddToCart}
                disabled={!product.inStock}
                style={{ flex: 1 }}
              >
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;