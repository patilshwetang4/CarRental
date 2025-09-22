import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./CarSearchHero.module.css";

const CarSearchHero = () => {
  const [brand, setBrand] = useState("Any Brand");
  const [type, setType] = useState("Any Type");
  const [sort, setSort] = useState("Price Low to High");
  const navigate = useNavigate();

  const carTypes = ["SUV", "Sedan", "Coupe", "Convertible", "Hatchback", "Minivan"];

  const handleSearch = () => {
    const query = new URLSearchParams();

    if (brand !== "Any Brand") query.append("brand", brand);
    if (type !== "Any Type") query.append("type", type);

    switch (sort) {
      case "Price High to Low":
        query.append("sort", "priceDesc");
        break;
      case "Sort By Model":
        query.append("sort", "model");
        break;
      case "Sort By Popularity":
        query.append("sort", "popularity");
        break;
      default:
        query.append("sort", "priceAsc");
    }

    if (brand !== "Any Brand" && type !== "Any Type") {
      navigate(`/brands/${brand}?${query.toString()}`);
    } else if (brand !== "Any Brand") {
      navigate(`/brands/${brand}?${query.toString()}`);
    } else if (type !== "Any Type") {
      navigate(`/types/${type.toLowerCase()}?${query.toString()}`);
    } else {
      navigate(`/cars?${query.toString()}`);
    }
  };

  return (
    <div className={styles.hero}>
      <div className={styles.overlay}>
        <h2 className={styles.heading}>Find Best Car & Limousine</h2>
        <p className={styles.subheading}>
          From as low as $10 per day with limited time offer discounts
        </p>

        <div className={styles.searchBox}>
          <select className={styles.select} value={brand} onChange={(e) => setBrand(e.target.value)}>
            <option value="Any Brand">Any Brand</option>
            <option value="audi">AUDI</option>
            <option value="bmw">BMW</option>
            <option value="lexus">Lexus</option>
            <option value="mercedes">Mercedes-Benz</option>
            <option value="minicooper">Mini Cooper</option>
            <option value="porsche">Porsche</option>
          </select>

          <select className={styles.select} value={type} onChange={(e) => setType(e.target.value)}>
            <option value="Any Type">Any Type</option>
            {carTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          <select className={styles.select} value={sort} onChange={(e) => setSort(e.target.value)}>
            <option>Price Low to High</option>
            <option>Price High to Low</option>
            <option>Sort By Model</option>
            <option>Sort By Popularity</option>
          </select>

          <button className={styles.searchButton} onClick={handleSearch}>
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarSearchHero;