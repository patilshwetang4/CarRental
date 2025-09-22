import React from 'react';
import styles from './WhyChooseUs.module.css';
import { FaCar, FaSmile, FaHeart } from 'react-icons/fa';

const WhyChooseUs = () => {
  return (
    <section className={styles.wrapper}>
      <div className={styles.heading}>
        <h2>Why Choose Us</h2>
        <p>Explore our first class limousine &amp; car rental services</p>
      </div>

      <div className={styles.features}>
        <div className={styles.feature}>
          <FaCar className={styles.icon} />
          <h3>Variety of Car Brands</h3>
          <p>Lorem ipsum dolor sit amet, consecteturadipiscing elit. Aenean commodo ligula eget dolor.</p>
        </div>
        <div className={styles.feature}>
          <FaSmile className={styles.icon} />
          <h3>Best Rate Guarantee</h3>
          <p>Lorem ipsum dolor sit amet, consecteturadipiscing elit. Aenean commodo ligula eget dolor.</p>
        </div>
        <div className={styles.feature}>
          <FaHeart className={styles.icon} />
          <h3>Awesome Customer Support</h3>
          <p>Lorem ipsum dolor sit amet, consecteturadipiscing elit. Aenean commodo ligula eget dolor.</p>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;