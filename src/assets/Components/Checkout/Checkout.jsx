import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Checkout.module.css';
import { FaLock } from 'react-icons/fa';
import axios from 'axios';

const Checkout = () => {
  const [paymentMethod, setPaymentMethod] = useState('credit');
  const [isLoading, setIsLoading] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCart = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await axios.get("http://localhost:8080/user/cart/my", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCartItems(res.data);
      } catch (err) {
        console.error("Failed to fetch cart:", err);
      }
    };

    fetchCart();
  }, []);

  const subtotal = cartItems.reduce((sum, item) => sum + item.car.price, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const token = localStorage.getItem("token");

    try {
      // ✅ Place the order (backend handles saving & clearing cart)
      await axios.post("http://localhost:8080/api/orders/place", {}, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // ✅ Redirect to thank you page with order data
      navigate('/thank-you', {
        state: {
          order: {
            id: `ORD-${Math.floor(Math.random() * 1000000)}`,
            items: cartItems,
            subtotal,
            tax,
            total
          }
        }
      });
    } catch (err) {
      console.error("Checkout error:", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.checkoutContainer}>
      <div className={styles.checkoutGrid}>
        <div className={styles.paymentSection}>
          <h2 className={styles.sectionHeader}>Payment Method</h2>
          <div className={styles.paymentMethods}>
            <button
              className={`${styles.paymentOption} ${paymentMethod === 'credit' ? styles.active : ''}`}
              onClick={() => setPaymentMethod('credit')}
            >
              Credit Card
            </button>
          </div>

          {paymentMethod === 'credit' && (
            <div className={styles.creditCardForm}>
              <div className={styles.inputGroup}>
                <label>Card Number</label>
                <input readOnly value="1234 5678 9012 3456" />
                <span className={styles.cardBrand}>VISA</span>
              </div>
              <div className={styles.inputRow}>
                <div className={styles.inputGroup}>
                  <label>Expiration Date</label>
                  <input readOnly value="11/26" />
                </div>
                <div className={styles.inputGroup}>
                  <label>CVV</label>
                  <input readOnly value="123" />
                </div>
              </div>
              <div className={styles.inputGroup}>
                <label>Cardholder Name</label>
                <input readOnly value="John Doe" />
              </div>
            </div>
          )}
        </div>

        <div className={styles.orderSummary}>
          <h2 className={styles.sectionHeader}>Order Summary</h2>

          <div className={styles.orderItems}>
            {cartItems.map((item, index) => (
              <div key={index} className={styles.orderItem}>
                <div className={styles.itemDetails}>
                  <h4>{item.car.make} {item.car.model}</h4>
                  <p>₹{item.car.price}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.orderTotals}>
            <div className={styles.totalRow}>
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className={styles.totalRow}>
              <span>Tax (10%)</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
            <div className={styles.totalRow}>
              <strong>Total</strong>
              <strong>₹{total.toFixed(2)}</strong>
            </div>
          </div>

          <button
            className={styles.checkoutButton}
            onClick={handleSubmit}
            disabled={isLoading || cartItems.length === 0}
          >
            {isLoading ? 'Processing...' : 'Complete Order'} <FaLock className={styles.lockIcon} />
          </button>

          <div className={styles.securityInfo}>
            <span>Your transaction is secure</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
