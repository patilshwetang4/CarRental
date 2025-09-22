import React from "react";
import styles from "./CarBrands.module.css";
import { Link } from "react-router-dom";

const brands = [
  { name: "Audi", image: '/Audi.jpg' },
  { name: "BMW", image: '/BMW.jpg' },
  { name: "Lexus", image: '/Lexus.jpg' },
  { name: "Mercedes", image: '/Mercedes.jpg' },
  { name: "MiniCooper", image: '/MiniCooper.jpg' },
  { name: "Porsche", image: '/Porsche.jpg' },
];

const CarBrands = () => {
  return (
    <section className={styles.container}>
      <h2 className={styles.title}>First Class Car Rental & Limousine Services</h2>
      <p className={styles.subtitle}>
        We offer professional car rental & limousine services in our range of high-end vehicles
      </p>
      <div className={styles.grid}>
        {brands.map((brand, index) => (
          <Link 
            to={`/brands/${brand.name.toLowerCase()}`} 
            key={index} 
            className={styles.cardLink}
          >
            <div className={styles.card}>
              <img src={brand.image} alt={brand.name} className={styles.image} />
              <h3 className={styles.name}>{brand.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CarBrands;
