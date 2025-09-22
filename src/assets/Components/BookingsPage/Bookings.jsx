import React from 'react';
import styles from "./bookings.module.css";
import { FaUserFriends, FaSuitcase, FaCogs, FaCar, FaStar } from 'react-icons/fa';
import { FaClock, FaCheck, FaTimes } from 'react-icons/fa';

const carData = [
  {
    name: "Audi A3",
    price: 78,
    image: "/audi-A3.jpg",
    rating: 3,
    reviews: 4,
    seats: 4,
    luggage: 2,
    transmission: "Auto",
  },
  {
    name: "Mercedes Benz C-Class",
    price: 90,
    image: "/mercs-B.jpg",
    rating: 4,
    reviews: 4,
    seats: 5,
    luggage: 2,
    transmission: "Auto",
  },
  {
    name: "MINI Cooper S",
    price: 89,
    image: "/MiniCooper.jpg",
    rating: 2,
    reviews: 4,
    seats: 4,
    luggage: 2,
    transmission: "Auto",
  },
];

const Bookings = () => {
  const included = [
    "Audio input",
    "Bluetooth",
    "Heated seats",
    "All Wheel drive",
    "USB input",
    "FM Radio"
  ];

  const notIncluded = ["GPS Navigation", "Sunroof"];

  return (
    <div>
      <div>
        <div className={styles.container}>
          <img
            src="/audi-A4.jpg"
            alt="Audi A4"
            className={styles.carImage}
          />
          {/* <div className={styles.priceTag}>
              $84 <span>Per Day</span>
            </div> */}
        </div>
      </div>

      <div className={styles.container1}>
        {/* Left side - Car Details */}
        <div className={styles.carDetails}>
          <h1 className={styles.carTitle}>Audi A4</h1>
          <div className={styles.reviews}>
            <span className={styles.stars}>★★★☆☆</span>
            <span className={styles.reviewCount}>4 reviews</span>
          </div>

          <div className={styles.specs}>
            <div className={styles.spec}><FaUserFriends /> 5 Passengers</div>
            <div className={styles.spec}><FaSuitcase /> 2 Luggages</div>
            <div className={styles.spec}><FaCogs /> Auto</div>
            <div className={styles.spec}><FaCar /> 4 Doors</div>
          </div>

          <div className={styles.section}>
            <h2>Refueling</h2>
            <p>
              Meh synth Schlitz, tempor duis single-origin coffee ea next level ethnic fingerstache fanny pack nostrud. Photo booth anim 8-bit hella, PBR 3 wolf moon beard Helvetica. Salvia esse nihil, flexitarian Truffaut synth art party deep v chillwave. Seitan High Life reprehenderit consectetur cupidatat kogi. Et leggings fanny pack, elit bespoke vinyl art party Pitchfork selfies master cleanse.
            </p>
          </div>

          <div className={styles.section}>
            <h2>Car Wash</h2>
            <p>
              Craft beer elit seitan exercitation, photo booth et 8-bit kale chips proident chillwave deep v laborum. Aliquip veniam delectus, Marfa eiusmod Pinterest in do umami readymade swag. Selfies iPhone Kickstarter, drinking vinegar jean vinegar stumptown yr pop-up artisan sunt. Craft beer elit seitan exercitation, photo booth
            </p>
          </div>

          <div className={styles.section}>
            <h2>No Smoking</h2>
            <p>
              See-through delicate embroidered organza blue lining luxury acetate-mix stretch pleat detailing. Leather detail shoulder contrastic colour contour stunning silhouette working peplum. Statement buttons cover-up tweaks patch pockets perennial lapel collar flap chest pockets topline stitching cropped jacket. Effortless comfortable full leather lining eye-catching unique detail to the toe low ‘cut-away’ sides clean and sleek. Polished finish elegant court shoe work duty stretchy slingback strap mid kitten heel this ladylike design.
            </p>
          </div>

          <div className={styles.container2}>
            <hr />
            <div className={styles.section2}>
              <h4>Included</h4>
              <ul className={styles.featuresList}>
                {included.map((item, idx) => (
                  <li key={idx}>
                    <FaCheck className={styles.iconCheck} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <hr />

            <div className={styles.section2}>
              <h4>Not Included</h4>
              <ul className={styles.featuresList}>
                {notIncluded.map((item, idx) => (
                  <li key={idx}>
                    <FaTimes className={styles.iconCross} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right side - Booking Form */}
        <div className={styles.bookingBox}>
          <div className={styles.priceBox}>
            <span className={styles.currency}>$</span>
            <span className={styles.price}>84</span>
            <span className={styles.perDay}>Per Day</span>
          </div>

          <form className={styles.form}>
            <input type="text" placeholder="Full Name" />
            <input type="email" placeholder="Email Address" />
            <input type="tel" placeholder="Phone Number" />
            <input type="text" placeholder="Pickup Address" />

            <input
              type="text"
              placeholder="Pickup Date"
              onFocus={(e) => (e.target.type = 'date')}
              onBlur={(e) => (e.target.type = 'text')}
            />

            <input
              type="text"
              placeholder="Pickup Time"
              onFocus={(e) => (e.target.type = 'time')}
              onBlur={(e) => (e.target.type = 'text')}
            />

            <input type="date" placeholder="Drop Off Date" />

            <input
              type="text"
              placeholder="Drop Off Time"
              onFocus={(e) => (e.target.type = 'time')}
              onBlur={(e) => (e.target.type = 'text')}
            />

            <input type="text" placeholder="Drop Off Address" />
            <button type="submit" className={styles.submitBtn}>Book Now</button>
            <hr />
            <p className={styles.viewed}>
              This car's been viewed 544 times in the past week
              <FaClock className={styles.clockIcon} />
            </p>
          </form>
        </div>
      </div>

      <div className={styles.similarCarsContainer}>
        <h2 className={styles.title}>Similar cars</h2>
        <div className={styles.cardWrapper}>
          {carData.map((car, index) => (
            <div key={index} className={styles.carCard}>
              <img src={car.image} alt={car.name} className={styles.carImage} />
              <div className={styles.cardContent}>
                <div className={styles.carTitlePrice}>
                  <h3>{car.name}</h3>
                  <div>
                    <span className={styles.price}>${car.price}</span>
                    <span className={styles.perDay}>Per Day</span>
                  </div>
                </div>
                <div className={styles.rating}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar key={i} className={i < car.rating ? styles.filled : styles.empty} />
                  ))}
                  <span className={styles.reviews}>{car.reviews} reviews</span>
                </div>
                <div className={styles.features}>
                  <div><FaUserFriends /> <span>{car.seats}</span></div>
                  <div><FaSuitcase /> <span>{car.luggage}</span></div>
                  <div><FaCogs /> <span>{car.transmission}</span></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Bookings;