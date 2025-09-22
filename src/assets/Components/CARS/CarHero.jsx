import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './carHero.module.css';
import { FaUser, FaSuitcase, FaCogs } from 'react-icons/fa';



const carData = [
  {
    name: 'BMW 3 Series',
    image: 'BMW-S3.jpg',
    rating: 4,
    reviews: 4,
    seats: 4,
    bags: 2,
    transmission: 'Auto',
    price: 64,
  },
  {
    name: 'Audi A3',
    image: 'audi-A3.jpg',
    rating: 3,
    reviews: 3,
    seats: 4,
    bags: 2,
    transmission: 'Auto',
    price: 78,
  },
  {
    name: 'Audi A4',
    image: 'audi-A4.jpg',
    rating: 3,
    reviews: 3,
    seats: 4,
    bags: 2,
    transmission: 'Auto',
    price: 78,
  },
  {
    name: 'MINI Cooper S',
    image: 'miniC-S.jpg',
    rating: 3,
    reviews: 3,
    seats: 5,
    bags: 2,
    transmission: 'Auto',
    price: 89,
  },
  {
    name: 'Mercedes Benz C-Class',
    image: 'mercs-B.jpg',
    rating: 4,
    reviews: 4,
    seats: 5,
    bags: 2,
    transmission: 'Auto',
    price: 90,
  },
  {
    name: 'MINI Countryman',
    image: 'miniCount.jpg',
    rating: 4,
    reviews: 4,
    seats: 5,
    bags: 2,
    transmission: 'Auto',
    price: 95,
  },
  {
    name: 'Lexus LS 460',
    image: 'lexusLS.jpg',
    rating: 3,
    reviews: 3,
    seats: 4,
    bags: 2,
    transmission: 'Auto',
    price: 99,
  },
  {
    name: 'Mercedes Benz CLS-class',
    image: 'mercsCL.jpg',
    rating: 3,
    reviews: 3,
    seats: 4,
    bags: 2,
    transmission: 'Auto',
    price: 100,
  },
  {
    name: 'Lexus RX 350',
    image: 'lexusRX.jpg',
    rating: 4,
    reviews: 4,
    seats: 4,
    bags: 2,
    transmission: 'Auto',
    price: 110,
  },
  {
    name: 'Audi Q5',
    image: 'audiQ5.jpg',
    rating: 3,
    reviews: 3,
    seats: 4,
    bags: 2,
    transmission: 'Auto',
    price: 126,
  },
  {
    name: 'Porsche Cayenne',
    image: 'porcay.jpg',
    rating: 4,
    reviews: 4,
    seats: 4,
    bags: 2,
    transmission: 'Auto',
    price: 127,
  },
  {
    name: 'Mercedes Benz GLE  ',
    image: 'mercsGLE.jpg',
    rating: 4,
    reviews: 4,
    seats: 4,
    bags: 2,
    transmission: 'Auto',
    price: 128,
  },
];

function CarCard({ car }) {
  return (
    <div className={styles.card}>
      <img src={`/${car.image}`} alt={car.name} className={styles.image} />

      <div className={styles.content}>
        <h3 className={styles.title}>{car.name}</h3>

        <div className={styles.review}>
          <div className={styles.stars}>
            {'★'.repeat(car.rating)}
            {'☆'.repeat(5 - car.rating)}
          </div>
          <span className={styles.reviewText}>{car.reviews} reviews</span>
        </div>

        <div className={styles.features}>
          <div><FaUser /> {car.seats}</div>
          <div><FaSuitcase /> {car.bags}</div>
          <div><FaCogs /> {car.transmission}</div>
        </div>

        <div className={styles.price}>
          <span className={styles.dollar}>$</span>
          <span className={styles.amount}>{car.price}</span>
          <span className={styles.perDay}>Per Day</span>
        </div>
      </div>
    </div>
  );
}

export default function CarHero() {
  const navigate = useNavigate(); // for page change

  const handlePageClick = (page) => {
    if (page === 1) navigate('/cars');
    if (page === 2) navigate('/cars2');
  };

  return (
    <>
      <div
        className={styles.heroSection}
        style={{ backgroundImage: "url('/herocar.jpg')" }}
      >
        <div className={styles.overlay}>
          <h1 className={styles.title1}>Car 2 Columns Classic</h1>
          <p className={styles.tagline}>
            This is sample of page tagline and you can set it up using page option
          </p>
        </div>
      </div>

      <div className={styles.searchBox}>
        {/* filter section */}
        {/* unchanged code here */}
        <select className={styles.select}
        ><option>Any Brand</option>
          <option>AUDI</option>
          <option>BMW</option>
          <option>Lexus</option>
          <option>Mercedes Benz</option>
          <option>MINI</option>
          <option>Porsche</option></select>
        <select className={styles.select}>
          <option>Any Type</option>
          <option>Coupe</option>
          <option>SUV</option>
          <option>Sedan</option></select>
        <select className={styles.select}>
          <option>Price Low to High</option>
          <option>Price High to Low</option>
          <option>Sort By Model</option>
          <option>Sort By Model</option>
          <option>Sort By Popularity</option>
          <option>Sort By Review Store</option>
        </select>
        <button className={styles.searchButton}>Search</button>
      </div>

      <div className={styles.container}>
        {carData.map((car) => (
          <CarCard key={car.name} car={car} />
        ))}
      </div>

      <div className={styles.paginationContainer}>
        <div className={styles.pageNumbers}>
          {[1, 2].map((page) => (
            <button
              key={page}
              onClick={() => handlePageClick(page)}
              className={`${styles.pageButton} ${page === 1 ? styles.active : ''}`}
            >
              {page}
            </button>
          ))}
        </div>
        <div className={styles.pageInfo}>Page 1 of 2</div>
      </div>
    </>
  );
}