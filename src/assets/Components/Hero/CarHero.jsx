import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import styles from "./CarHero.module.css"; // Create styling file if needed

const CarHero = () => {
  const location = useLocation();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const brand = queryParams.get("brand");
    const type = queryParams.get("type");
    const sort = queryParams.get("sort");

    let url = `http://localhost:8080/api/cars`;

    // If any filters applied, use the filter endpoint
    if (brand || type || sort) {
      url = `http://localhost:8080/api/cars/filter?`;

      if (brand) url += `brand=${brand}&`;
      if (type) url += `type=${type}&`;
      if (sort) url += `sort=${sort}&`;
    }

    setLoading(true);
    axios.get(url)
      .then((res) => {
        setCars(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching cars", err);
        setLoading(false);
      });
  }, [location.search]);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Available Cars</h2>
      {loading ? (
        <p>Loading cars...</p>
      ) : cars.length === 0 ? (
        <p>No cars found.</p>
      ) : (
        <div className={styles.carGrid}>
          {cars.map((car) => (
            <div className={styles.carCard} key={car.id}>
              <img src={car.imageUrl} alt={`${car.make} ${car.model}`} />
              <h3>{car.make} {car.model}</h3>
              <p>₹{car.price}</p>
              <p>{car.geartype} | {car.cartype}</p>
              <p>{car.totalpassengers} Passengers | {car.totalluggage} Luggage</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CarHero;
