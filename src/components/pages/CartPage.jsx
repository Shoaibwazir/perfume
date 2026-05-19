import React from 'react';
import { Link } from 'react-router-dom';
// import { useCart } from './context/CartContext';
// import { formatPrice } from './../utils/formatPrice';
// import CartItem from './components/cart/CartItem';

const CartPage = () => {
  const { cartItems, getCartTotal, getCartCount, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem', marginTop: '80px' }}>
        <h2>Your cart is empty</h2>
        <p style={{ margin: '1rem 0' }}>Looks like you haven't added any items yet</p>
        <Link to="/shop" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div style={{ marginTop: '80px', padding: '2rem', minHeight: '100vh' }}>
      <div className="container">
        <h1 className="section-title">Shopping Cart</h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          <div>
            {cartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
          
          <div style={{ background: 'var(--gray-light)', padding: '1.5rem', borderRadius: '8px', height: 'fit-content' }}>
            <h3>Order Summary</h3>
            <div style={{ margin: '1rem 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Subtotal ({getCartCount()} items)</span>
                <span>{formatPrice(getCartTotal())}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <hr style={{ margin: '1rem 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 'bold' }}>
                <span>Total</span>
                <span>{formatPrice(getCartTotal())}</span>
              </div>
            </div>
            
            <Link to="/checkout" className="btn-primary" style={{ display: 'block', textAlign: 'center' }}>
              Proceed to Checkout
            </Link>
            
            <button 
              className="btn-secondary" 
              onClick={clearCart}
              style={{ width: '100%', marginTop: '1rem' }}
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;