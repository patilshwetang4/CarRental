import React from 'react';
import styles from './Footer.module.css';
import { FaPhone, FaMapMarkerAlt, FaClock, FaFacebookF, FaTwitter, FaYoutube, FaPinterestP, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.columns}>
        <div className={styles.column}>
          <h3>About Us</h3>
          <p>Getting dressed up and traveling with good friends makes for a shared, unforgettable experience.</p>
          <h2 className={styles.logo}><span>G</span>CarRental</h2>
        </div>
        <div className={styles.column}>
          <h3>Contact Info</h3>
          <p><FaPhone /> 1-567-124-44227</p>
          <p><FaMapMarkerAlt /> 184 Main Street East Perl Habour 8007</p>
          <p><FaClock /> Mon - Sat 8.00 - 18.00 Sunday CLOSED</p>
          <div className={styles.socialIcons}>
            <FaFacebookF />
            <FaTwitter />
            <FaYoutube />
            <FaPinterestP />
            <FaInstagram />
          </div>
        </div>
        <div className={styles.column}>
          <h3>Newsletter</h3>
          <p>Don't miss a thing! Sign up to receive daily deals</p>
          <input type="email" placeholder="Your Email Address" />
          <button>Subscribe</button>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>© Copyright Grand Car Rental Theme Demo – Theme by ThemeGoods</p>
        <div className={styles.links}>
          <a href="#">About Us</a>
          <a href="#">Limousine</a>
          <a href="#">Services</a>
          <a href="#">FAQs</a>
          <a href="#">Contact Us</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;