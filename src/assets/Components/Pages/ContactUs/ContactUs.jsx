import React from 'react'
import styles from './ContactUS.module.css'
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaPinterestP,
  FaInstagram,
} from 'react-icons/fa';


const ContactUs = () => {
  return (
    <div>
      <div
        className={styles.heroSection}
        style={{ backgroundImage: "url('/herocar.jpg')" }}
      >
        <div className={styles.overlay}>
          <h1 className={styles.title1}>Contat Us</h1>
          <p className={styles.tagline}>
            This is sample of page tagline and you can set it up using page option
          </p>
        </div>
      </div>
      <div className={styles.wrapper}>
        <div className={styles.header}>
          <h2>
            Just over a month into my trip and I wonder how I’ve changed, if at all.
            Certainly the experiences I’ve had and things I’ve seen have shaped me in some way.
          </h2>

          <div className={styles.icons}>
            <FaFacebookF />
            <FaTwitter />
            <FaYoutube />
            <FaPinterestP />
            <FaInstagram />
          </div>
        </div>

        <form className={styles.form}>
          <label>Your Name*</label>
          <input type="text" placeholder="Enter your name" required />

          <label>Your Email*</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Subject</label>
          <input type="text" placeholder="Subject" />

          <label>Your Message</label>
          <textarea rows="6" placeholder="Write your message..."></textarea>

          <button type="submit" className={styles.button}>Send</button>
        </form>
      </div>

      <div className={styles.container}>
        <div className={styles.card} style={{ backgroundImage: `url('/public/california.jpg')` }}>
          <div className={styles.content}>
            <h2>California</h2>
            <p>0078 Collective Street</p>
            <p>Manhattan</p>
            <p>Kingston</p>
            <p>United States</p>
          </div>
        </div>

        <div className={styles.card} style={{ backgroundImage: `url('/public/london.jpg')` }}>
          <div className={styles.content}>
            <h2>London</h2>
            <p>07321 Second Street</p>
            <p>King Street</p>
            <p>Kingston</p>
            <p>United Kingdom</p>
          </div>
        </div>

        {/* <div className={styles.iconBar}>
          <FaCog />
          <FaBookOpen />
          <FaShoppingCart />
        </div> */}
      </div>
    </div>
  )
}

export default ContactUs;