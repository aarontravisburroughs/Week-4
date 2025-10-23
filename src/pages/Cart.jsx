
import React, { useState, useEffect } from 'react';

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCart(savedCart);
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
    setTotal(cart.reduce((sum, item) => sum + item.price * item.amount, 0).toFixed(2));
  }, [cart]);

  const handleRemove = (id) => {
    const updated = cart.filter(item => item.id !== id);
    setCart(updated);
  };

  const increaseQty = (id) => {
    const updated = cart.map(item =>
      item.id === id ? { ...item, amount: item.amount + 1 } : item
    );
    setCart(updated);
  };

  const decreaseQty = (id) => {
    const updated = cart.map(item =>
      item.id === id && item.amount > 1 ? { ...item, amount: item.amount - 1 } : item
    );
    setCart(updated);
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h2>Your Cart</h2>
        <p>Your cart is empty. Go to the Subscriptions page to add items.</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.img} alt={item.service} width="60" />
            <div>
              <h4>{item.service}</h4>
              <p>{item.serviceInfo}</p>
              <p>${item.price}</p>
              {item.service.toLowerCase().includes('subscription') ? null : (
                <div>
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span>{item.amount}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>
              )}
            </div>
            <button onClick={() => handleRemove(item.id)}>Remove</button>
          </div>
        ))}
        <h3>Total: ${total}</h3>

        <h3>Total: ${total}</h3>

{/* Placeholder Checkout Button */}
<div style={{ textAlign: "center", marginTop: "20px" }}>
  <button
    style={{
      backgroundColor: "#007bff",
      color: "white",
      border: "none",
      borderRadius: "6px",
      padding: "10px 20px",
      cursor: "pointer",
      fontSize: "1rem",
    }}
    onClick={() => alert("Checkout feature coming soon!")}
  >
    Checkout
  </button>
</div>

      </div>
    </div>
  );
}
