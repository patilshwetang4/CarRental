import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaUser, FaBriefcase, FaCogs } from "react-icons/fa";
import { BsCheck2 } from "react-icons/bs";
import axios from 'axios';
import styles from './CartypePage.module.css';

const cartypeMetadata = {
  sedan: {
    image: '/Sedan.jpg',
    tagline: 'Explore our range of sedan cars tailored for every journey.'
  },
  suv: {
    image: '/SUV.jpg',
    tagline: 'Spacious, powerful, and perfect for every adventure.'
  },
  coupe: {
    image: '/Coupe.jpg',
    tagline: 'Sporty elegance — Drive the thrill.'
  }
};

const CartypePage = () => {
  const { cartype } = useParams();
  const [cars, setCars] = useState([]);

  useEffect(() => {
    if (!cartype) return;
    const normalizedType = cartype.toLowerCase();
    axios.get(`http://localhost:8080/api/cars/type/${normalizedType}`)
      .then((res) => setCars(res.data))
      .catch((err) => {
        console.error("Error fetching cars by type:", err);
        setCars([]);
      });
  }, [cartype]);

  const cartypeInfo = cartypeMetadata[cartype?.toLowerCase()] || {
    image: '/fallback.jpg',
    tagline: 'Explore our range of cars tailored for every journey.'
  };

  return (
    <div>
      <div className={styles.heroSection} style={{ backgroundImage: `url(${cartypeInfo.image})` }}>
        <div className={styles.overlay}>
          <h1 className={styles.title1}>{cartype?.toUpperCase()}</h1>
          <p className={styles.tagline}>{cartypeInfo.tagline}</p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.left}>
          {cars.length === 0 ? (
            <p className={styles.emptyMessage}>No cars available for this type.</p>
          ) : (
            cars.map((car) => (
              <Link key={car.id} to={`/booking/${car.id}`} state={{ car }} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className={styles.leftSection}>
                  <img src={car.imageUrl || '/fallback.jpg'} alt={car.model} className={styles.carImage} />
                  <div className={styles.carDetailsRow}>
                    <div className={styles.carDetailsLeft}>
                      <div>
                        <h2 className={styles.carName}>{car.make} {car.model}</h2>
                        <div className={styles.rating}>
                          <span className={styles.stars}>★★★★☆</span>
                          <span className={styles.reviewText}>{car.reviews || 3} reviews</span>
                        </div>
                      </div>
                      <div className={styles.tick}>
                        <div className={styles.featuresRow}>
                          <div className={styles.iconGroup}><FaUser /><span>{car.totalpassengers || 4}</span></div>
                          <div className={styles.iconGroup}><FaBriefcase /><span>{car.totalluggage || 2}</span></div>
                          <div className={styles.iconGroup}><FaCogs /><span>{car.geartype || 'Auto'}</span></div>
                        </div>
                        <div className={styles.featuresList}>
                          <ul>{car.features?.slice(0, 3).map((feature, i) => <li key={i}><BsCheck2 /> {feature}</li>)}</ul>
                          <ul>{car.features?.slice(3, 6).map((feature, i) => <li key={i}><BsCheck2 /> {feature}</li>)}</ul>
                        </div>
                      </div>
                    </div>
                    <div className={styles.carPriceBox}>
                      <span className={styles.dollar}>$</span>
                      <span className={styles.amount}>{car.price}</span>
                      <span className={styles.perDay}>Per Day</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>

        <div className={styles.rightSection}>
          <div className={styles.infoBox}>
            <h3>For More Informations</h3>
            <p>📱 1-567-124-44227</p>
            <p>⏰ Mon - Sat 8.00 - 18.00</p>
          </div>
          <div className={styles.tipsBox}>
            <h3>Rental Tips</h3>
            <ul>
              <li><img src="/SpeedMeter.jpg" alt="tip" /><div><p className={styles.tipTitle}>Book early for best availability</p><span className={styles.date}>August 2025</span></div></li>
              <li><img src="/imgi_8.jpg" alt="tip" /><div><p className={styles.tipTitle}>Choose the right type for your journey</p><span className={styles.date}>July 2025</span></div></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartypePage;
