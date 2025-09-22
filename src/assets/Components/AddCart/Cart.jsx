import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Cart.module.css';
import { FaTimes, FaShoppingCart, FaArrowLeft } from 'react-icons/fa';
import axios from 'axios';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCart = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        console.warn("No token found.");
        return;
      }

      try {
        const res = await axios.get("http://localhost:8080/user/cart/my", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCartItems(res.data);
      } catch (err) {
        console.error("Error fetching cart", err);
      }
    };

    fetchCart();
  }, []);

  const handleRemove = async (carId) => {
    const token = localStorage.getItem("token");
    try {
      await axios.delete(`http://localhost:8080/user/cart/remove/${carId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCartItems(prev => prev.filter(item => item.car.id !== carId));
    } catch (err) {
      console.error("Remove failed", err);
    }
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.car.price, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <div className={styles.cartContainer}>
      <div className={styles.cartHeader}>
        <h1>Your Cart</h1>
        <nav className={styles.breadcrumb}>
          <Link to="/">Home</Link> / <span>Cart</span>
        </nav>
      </div>

      <div className={styles.cartContent}>
        {cartItems.length === 0 ? (
          <div className={styles.emptyCart}>
            <p>Your cart is empty</p>
            <Link to="/cars" className={styles.shopButton}>
              Browse Cars
            </Link>
          </div>
        ) : (
          <>
            <table className={styles.cartTable}>
              <thead>
                <tr>
                  <th>Car</th>
                  <th>Brand</th>
                  <th>Price</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map(item => (
                  <tr key={item.id}>
                    <td>{item.car.model}</td>
                    <td>{item.car.make}</td>
                    <td>₹{item.car.price}</td>
                    <td>
                      <button 
                        onClick={() => handleRemove(item.car.id)} 
                        className={styles.removeBtn}
                      >
                        <FaTimes /> Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className={styles.cartTotals}>
              <h2>Cart Totals</h2>
              <div className={styles.totalsRow}>
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className={styles.totalsRow}>
                <span>Tax (10%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className={`${styles.totalsRow} ${styles.grandTotal}`}>
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              <button 
                className={styles.checkoutButton}
                onClick={() => navigate('/checkout')}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;