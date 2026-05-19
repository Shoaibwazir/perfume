import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import { useCart } from './context/CartContext';
import { formatPrice } from './../utils/formatPrice';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, getCartTotal, clearCart } = useCart();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Order placed successfully! Thank you for your purchase.');
    clearCart();
    navigate('/');
  };

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div style={{ marginTop: '80px', padding: '2rem', minHeight: '100vh' }}>
      <div className="container">
        <h1 className="section-title">Checkout</h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', marginBottom: '1rem' }}>
              <h3>Shipping Information</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                <input type="text" name="firstName" placeholder="First Name" required onChange={handleChange} style={{ padding: '0.75rem', border: '1px solid var(--gray-light)' }} />
                <input type="text" name="lastName" placeholder="Last Name" required onChange={handleChange} style={{ padding: '0.75rem', border: '1px solid var(--gray-light)' }} />
                <input type="email" name="email" placeholder="Email" required onChange={handleChange} style={{ padding: '0.75rem', border: '1px solid var(--gray-light)', gridColumn: 'span 2' }} />
                <input type="text" name="address" placeholder="Address" required onChange={handleChange} style={{ padding: '0.75rem', border: '1px solid var(--gray-light)', gridColumn: 'span 2' }} />
                <input type="text" name="city" placeholder="City" required onChange={handleChange} style={{ padding: '0.75rem', border: '1px solid var(--gray-light)' }} />
                <input type="text" name="state" placeholder="State" required onChange={handleChange} style={{ padding: '0.75rem', border: '1px solid var(--gray-light)' }} />
                <input type="text" name="zipCode" placeholder="ZIP Code" required onChange={handleChange} style={{ padding: '0.75rem', border: '1px solid var(--gray-light)' }} />
              </div>
            </div>
            
            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px' }}>
              <h3>Payment Information</h3>
              <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
                <input type="text" name="cardNumber" placeholder="Card Number" required onChange={handleChange} style={{ padding: '0.75rem', border: '1px solid var(--gray-light)' }} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <input type="text" name="expiry" placeholder="MM/YY" required onChange={handleChange} style={{ padding: '0.75rem', border: '1px solid var(--gray-light)' }} />
                  <input type="text" name="cvv" placeholder="CVV" required onChange={handleChange} style={{ padding: '0.75rem', border: '1px solid var(--gray-light)' }} />
                </div>
              </div>
            </div>
            
            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              Place Order
            </button>
          </form>
          
          <div style={{ background: 'var(--gray-light)', padding: '1.5rem', borderRadius: '8px', height: 'fit-content' }}>
            <h3>Order Summary</h3>
            {cartItems.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span>{item.name} x{item.quantity}</span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
            <hr style={{ margin: '1rem 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.2rem' }}>
              <span>Total</span>
              <span>{formatPrice(getCartTotal())}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;