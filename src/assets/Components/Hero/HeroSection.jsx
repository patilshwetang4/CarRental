import React from 'react';
import styles from './HeroSection.module.css';

const HeroSection = () => {
  return (
    <div className={styles.heroContainer}>
      <video autoPlay loop muted className={styles.videoBg}>
        <source src="/backgroundVideo.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className={styles.content}>
        <h1>Our Fleet, Your Fleet</h1>
        <p>
          We know the difference is in the details and that’s why our car rental services, 
          in the tourism and business industry, stand out for their quality and good taste, 
          to offer you an unique experience.
        </p>
        <h2>Call Now (54)-344-4533-4</h2>
        <button>Request a Quote</button>
      </div>
    </div>
  );
};

export default HeroSection;