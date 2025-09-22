import React from "react";
import { Link } from "react-router-dom";
import styles from "./CarTypes.module.css";

const carTypes = [
  { name: "Coupe", image: "/Coupe.jpg" },
  { name: "Sedan", image: "/Sedan.jpg" },
  { name: "SUV", image: "/SUV.jpg" },
];

const CarTypes = () => {
  return (
    <section className={styles.container}>
      <h2 className={styles.title}>Find Car by Type</h2>
      <p className={styles.subtitle}>
        We offer professional car rental & limousine services in our range of high-end vehicles
      </p>
      <div className={styles.grid}>
        {carTypes.map((car, index) => (
          <Link
            key={index}
            to={`/types/${car.name.toLowerCase()}`}
            className={styles.card}
          >
            <img src={car.image} alt={car.name} className={styles.image} />
            <h3 className={styles.name}>{car.name}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CarTypes;
