import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import styles from './ThankYou.module.css';

const ThankYou = () => {
  const { state } = useLocation();
  
  // Default order data if state is missing
  const defaultOrder = {
    id: `ORD-${Math.floor(Math.random() * 1000000)}`,
    date: new Date().toISOString(),
    items: [{ name: 'Demo Car', price: 100.00 }],
    subtotal: 100.00,
    tax: 10.00,
    total: 110.00,
    estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    })
  };

  const order = state?.order || defaultOrder;

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.checkmarkContainer}>
          <div className={styles.checkmark}>
            <svg viewBox="0 0 52 52">
              <circle cx="26" cy="26" r="25" fill="none"/>
              <path fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
            </svg>
          </div>
        </div>
        
        <h1 className={styles.title}>Thank You for Your Order!</h1>
        <p className={styles.orderNumber}>Order #: {order.id}</p>
        
        {/* <div className={styles.orderInfo}>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Estimated Delivery:</span>
            <span className={styles.infoValue}>{order.estimatedDelivery}</span>
          </div>
        </div>

        <div className={styles.orderSummary}>
          <h2>Order Summary</h2>
          <ul className={styles.itemsList}>
            {order.items.map((item, index) => (
              <li key={index} className={styles.item}>
                <span className={styles.itemName}>{item.name}</span>
                <span className={styles.itemPrice}>
                  ${typeof item.price === 'number' ? item.price.toFixed(2) : '0.00'}
                </span>
              </li>
            ))}
          </ul> */}

          {/* <div className={styles.totals}>
            <div className={styles.totalRow}>
              <span>Subtotal:</span>
              <span>${typeof order.subtotal === 'number' ? order.subtotal.toFixed(2) : '0.00'}</span>
            </div>
            <div className={styles.totalRow}>
              <span>Tax (10%):</span>
              <span>${typeof order.tax === 'number' ? order.tax.toFixed(2) : '0.00'}</span>
            </div>
            <div className={`${styles.totalRow} ${styles.grandTotal}`}>
              <span>Total:</span>
              <span>${typeof order.total === 'number' ? order.total.toFixed(2) : '0.00'}</span>
            </div>
          </div> */}
        {/* </div> */}

        <div className={styles.additionalInfo}>
          <p>A confirmation has been sent to your email.</p>
          <p>Your items will be processed and shipped soon.</p>
        </div>

        <div className={styles.buttonGroup}>
          <Link to="/" className={styles.primaryButton}>
            Continue Shopping
          </Link>
        </div>

        <div className={styles.supportText}>
          Need help? <Link to="/contact" className={styles.supportLink}>Contact our support team</Link>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;