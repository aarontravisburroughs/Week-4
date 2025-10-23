
import React, { useState, useEffect } from 'react';
import list from '../data';

export default function Subscriptions() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCart(storedCart);
  }, []);

  const handleAddToCart = (item) => {
    const isSubscription = item.service.toLowerCase().includes('subscription');
    const existing = cart.find(cartItem => cartItem.id === item.id);
    const hasSubscription = cart.some(cartItem =>
      cartItem.service.toLowerCase().includes('subscription')
    );

    if (isSubscription && hasSubscription) {
      alert('You already have a subscription in your cart!');
      return;
    }

    let updatedCart;
    if (existing) {
      updatedCart = cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, amount: cartItem.amount + 1 }
          : cartItem
      );
    } else {
      updatedCart = [...cart, { ...item, amount: 1 }];
    }

    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  return (
    <div className="subscriptions-page">
      <h2>Available Subscriptions & Accessories</h2>
      
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button
          onClick={() => (window.location.href = '/cart')}
          style={{
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            padding: '10px 20px',
            cursor: 'pointer'
          }}
        >
          Go to Cart
        </button>
      </div>
    
<div className="subscription-list">
        {list.map(item => (
          <div key={item.id} className="subscription-item">
            <img src={item.img} alt={item.service} width="80" />
            <h3>{item.service}</h3>
            <p>{item.serviceInfo}</p>
            <p>${item.price}</p>
            <button onClick={() => handleAddToCart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
