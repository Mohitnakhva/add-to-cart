import React, { useState, useEffect } from "react";
import "./Cart.css";
import { useNavigate } from 'react-router-dom';
const Cart = () => {
  const [cart, setCart] = useState([]);

  const navigate = useNavigate();

  // Load cart from localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cartdata")) || [];
    setCart(storedCart);
  }, []);

  // Remove item
  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("cartdata", JSON.stringify(updatedCart));
  };

  // Calculate total
  const totalPrice = cart.reduce((acc, item) => acc + item.price, 0).toFixed(2);

  return (
    <div className="cart-container">
      <h1>🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <p className="empty">Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div className="cart-details">
                  <h2>{item.title.slice(0, 25)}...</h2>
                  <p>${item.price}</p>
                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Total: ${totalPrice}</h3>
            <button className="checkout-btn" onClick={() => navigate('/payment')}>
  Checkout
</button>

          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
