import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Navbar.module.css';
import { IoPersonCircle } from "react-icons/io5";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaClock,
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaPinterestP,
  FaInstagram,
  FaShoppingCart,
  FaChevronDown
} from 'react-icons/fa';
import axios from '../../../utils/axiosInstance';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState('');
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);

    const checkAuth = () => {
      const token = localStorage.getItem('token');
      const storedRole = localStorage.getItem('role');

      if (token) {
        setIsLoggedIn(true);
        setRole(storedRole?.toLowerCase() || '');
        fetchCartItems();
      } else {
        setIsLoggedIn(false);
        setRole('');
      }
    };

    checkAuth();
    window.addEventListener('storage', checkAuth);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('storage', checkAuth);
    };
  }, []);

  const fetchCartItems = async () => {
    try {
      const res = await axios.get('/user/cart/my');
      setCartItems(res.data);
    } catch (err) {
      console.error('Error fetching cart:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setIsLoggedIn(false);
    setRole('');
    window.dispatchEvent(new Event('storage'));
    navigate('/login');
  };

  const toggleAccountMenu = () => setShowAccountMenu(prev => !prev);

  return (
    <>
      {!scrolled && (
        <div className={styles.topBar}>
          <div className={styles.leftInfo}>
            <span><FaMapMarkerAlt /> 184 Main Street East 8007</span>
            <span><FaPhoneAlt /> 1.800.456.6743</span>
            <span><FaClock /> Mon–Fri 09.00 - 17.00</span>
          </div>
          <div className={styles.socialIcons}>
            <FaFacebookF />
            <FaTwitter />
            <FaYoutube />
            <FaPinterestP />
            <FaInstagram />
          </div>
        </div>
      )}

      <nav className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ''}`}>
        <div className={styles.logo}>
          <span className={styles.g}>G</span>
          <span className={styles.brand}>CarRental</span>
        </div>

        <ul className={styles.navLinks}>
          <li><Link to="/">Home</Link></li>
         
         <li><Link to="/blog">Blog</Link></li>
          {/* <li><Link to="/bookings">Booking</Link></li> */}

          <li className={styles.dropdown}>
            <span className={styles.dropdownToggle}>
              Pages <FaChevronDown className={styles.caret} />
            </span>
            <ul className={styles.dropdownMenu}>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </li>

          
           <li><Link to="/cars">Cars</Link></li>

          {isLoggedIn && role === 'admin' && (
            <li><Link to="/dashboard">Dashboard</Link></li>
          )}
        </ul>

        <div className={styles.rightSection}>
          <div className={styles.accountMenuWrapper}>
            <IoPersonCircle
              className={styles.menuIcon}
              onClick={toggleAccountMenu}
              title="Account"
            />
            {showAccountMenu && (
              <ul className={styles.accountMenu}>
                {isLoggedIn ? (
                  <li onClick={handleLogout}>Logout</li>
                ) : (
                  <>
                    <li><Link to="/login">Login</Link></li>
                    <li><Link to="/register">Register</Link></li>
                  </>
                )}
              </ul>
            )}
          </div>

          <div className={styles.cartContainer}>
            <div className={styles.cartCircle} onClick={() => navigate('/cart')}>
              <FaShoppingCart className={styles.cartIcon} />
              {cartItems.length > 0 && (
                <span className={styles.cartBadge}>{cartItems.length}</span>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
