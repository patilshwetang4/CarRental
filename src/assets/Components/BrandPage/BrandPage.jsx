import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { FaUser, FaBriefcase, FaCogs } from "react-icons/fa";
import { BsCheck2 } from "react-icons/bs";
import axios from 'axios';
import styles from './BrandPage.module.css';

const brandMetadata = {
  audi: {
    image: '/Audi.jpg',
    tagline: 'Explore premium Audi rentals—luxury and performance in one drive.'
  },
  bmw: {
    image: '/BMW.jpg',
    tagline: 'Experience German engineering with BMW.'
  },
  lexus: {
    image: '/Lexus.jpg',
    tagline: 'Drive in style and comfort with Lexus.'
  },
  mercedes: {
    image: '/Mercedes.jpg',
    tagline: 'Luxury redefined — Choose Mercedes-Benz.'
  },
  minicooper: {
    image: '/MiniCooper.jpg',
    tagline: 'Compact yet iconic — Explore Mini Cooper rides.'
  },
  porsche: {
    image: '/Porsche.jpg',
    tagline: 'High-performance meets elegance — Porsche rentals.'
  }
};

const BrandPage = () => {
  const { brand } = useParams();
  const [cars, setCars] = useState([]);
  const [searchParams] = useSearchParams();

  const type = searchParams.get("type");
  const sort = searchParams.get("sort");

  useEffect(() => {
    if (!brand) return;
    const normalizedBrand = brand.toLowerCase().replace(/\s+/g, "");

    axios.get(`http://localhost:8080/api/cars/brand/${normalizedBrand}`)
      .then((res) => {
        let filteredCars = res.data;

        if (type) {
          filteredCars = filteredCars.filter(car =>
            car.type?.toLowerCase().trim() === type.toLowerCase().trim()
          );
        }

        if (sort === 'priceDesc') {
          filteredCars.sort((a, b) => b.price - a.price);
        } else if (sort === 'priceAsc') {
          filteredCars.sort((a, b) => a.price - b.price);
        } else if (sort === 'model') {
          filteredCars.sort((a, b) => a.model.localeCompare(b.model));
        } else if (sort === 'popularity') {
          filteredCars.sort((a, b) => (b.reviews || 0) - (a.reviews || 0));
        } else if (sort === 'reviews') {
          filteredCars.sort((a, b) => (b.reviews || 0) - (a.reviews || 0));
        }

        console.log("Filtered by type:", type);
        console.log("Filtered by sort:", sort);
        console.log("Filtered cars:", filteredCars);

        setCars(filteredCars);
      })
      .catch((err) => {
        console.error("Error fetching cars:", err);
        setCars([]);
      });
  }, [brand, type, sort]);

  const brandInfo = brandMetadata[brand?.toLowerCase()] || {
    image: '/fallback.jpg',
    tagline: 'Discover comfort and style with our premium vehicles.'
  };

  return (
    <div>
      <div className={styles.heroSection} style={{ backgroundImage: `url(${brandInfo.image})` }}>
        <div className={styles.overlay}>
          <h1 className={styles.title1}>{brand?.toUpperCase()}</h1>
          <p className={styles.tagline}>{brandInfo.tagline}</p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.left}>
          {cars.length === 0 ? (
            <p className={styles.emptyMessage}>No cars available for this brand.</p>
          ) : (
            cars.map((car) => (
              <Link
                key={car.id}
                to={`/booking/${car.id}`}
                state={{ car }}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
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
              <li><img src="/SpeedMeter.jpg" alt="tip" /><div><p className={styles.tipTitle}>America Car Rental Offers Lowest Car Rental Rates</p><span className={styles.date}>January 5, 2017</span></div></li>
              <li><img src="/imgi_8.jpg" alt="tip" /><div><p className={styles.tipTitle}>How to Enjoy Sightseeing Los Angeles With Car Rentals</p><span className={styles.date}>January 4, 2017</span></div></li>
              <li><img src="/imgi_9.jpg" alt="tip" /><div><p className={styles.tipTitle}>Ride Across the Blue Ridge Parkway</p><span className={styles.date}>January 3, 2017</span></div></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandPage;
