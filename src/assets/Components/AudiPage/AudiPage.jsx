// import React, { useEffect, useState } from 'react';
// import styles from '../AudiPage/audiPage.module.css';
// import { FaUser, FaBriefcase, FaCogs } from "react-icons/fa";
// import { BsCheck2 } from "react-icons/bs";
// import axios from 'axios';

// const AudiPage = () => {
//   const [cars, setCars] = useState([]);

//   useEffect(() => {
//     axios.get('http://localhost:8080/api/cars/brand/audi')
//       .then((res) => setCars(res.data))
//       .catch((err) => console.error(err));
//   }, []);

//   return (
//     <div>
//       {/* Hero Section */}
//       <div
//         className={styles.heroSection}
//         style={{ backgroundImage: "url('/audi-A4.jpg')" }}
//       >
//         <div className={styles.overlay}>
//           <h1 className={styles.title1}>Audi</h1>
//           <p className={styles.tagline}>
//             Explore premium Audi rentals—luxury and performance in one drive.
//           </p>
//         </div>
//       </div>

//       {/* Main Container */}
//       <div className={styles.container}>

//         {/* Left Section (Car List) */}
//         <div className={styles.left}>
//           {cars.map((car) => (
//             <div className={styles.leftSection} key={car.id}>
//               <img
//                 src={car.imageUrl || '/fallback.jpg'}
//                 alt={car.model}
//                 className={styles.carImage}
//               />

//               <div className={styles.carDetailsRow}>
//                 <div className={styles.carDetailsLeft}>
//                   <div>
//                     <h2 className={styles.carName}>{car.make} {car.model}</h2>
//                     <div className={styles.rating}>
//                       <span className={styles.stars}>★★★★☆</span>
//                       <span className={styles.reviewText}>{car.reviews || 3} reviews</span>
//                     </div>
//                   </div>

//                   <div className={styles.tick}>
//                     <div className={styles.featuresRow}>
//                       <div className={styles.iconGroup}>
//                         <FaUser />
//                         <span>{car.totalpassengers || 4}</span>
//                       </div>
//                       <div className={styles.iconGroup}>
//                         <FaBriefcase />
//                         <span>{car.totalluggage || 2}</span>
//                       </div>
//                       <div className={styles.iconGroup}>
//                         <FaCogs />
//                         <span>{car.geartype || 'Auto'}</span>
//                       </div>
//                     </div>

//                     <div className={styles.featuresList}>
//                       <ul>
//                         {car.features?.slice(0, 3).map((feature, i) => (
//                           <li key={i}><BsCheck2 /> {feature}</li>
//                         ))}
//                       </ul>
//                       <ul>
//                         {car.features?.slice(3, 6).map((feature, i) => (
//                           <li key={i}><BsCheck2 /> {feature}</li>
//                         ))}
//                       </ul>
//                     </div>
//                   </div>
//                 </div>

//                 <div className={styles.carPriceBox}>
//                   <span className={styles.dollar}>$</span>
//                   <span className={styles.amount}>{car.price}</span>
//                   <span className={styles.perDay}>Per Day</span>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Right Sidebar */}
//         <div className={styles.rightSection}>
//           <div className={styles.infoBox}>
//             <h3>For More Informations</h3>
//             <p>📱 1-567-124-44227</p>
//             <p>⏰ Mon - Sat 8.00 - 18.00</p>
//           </div>

//           <div className={styles.tipsBox}>
//             <h3>Rental Tips</h3>
//             <ul>
//               <li>
//                 <img src="/SpeedMeter.jpg" alt="tip" />
//                 <div>
//                   <p className={styles.tipTitle}>America Car Rental Offers Lowest Car Rental Rates</p>
//                   <span className={styles.date}>January 5, 2017</span>
//                 </div>
//               </li>
//               <li>
//                 <img src="/imgi_8.jpg" alt="tip" />
//                 <div>
//                   <p className={styles.tipTitle}>How to Enjoy Sightseeing Los Angeles With Car Rentals</p>
//                   <span className={styles.date}>January 4, 2017</span>
//                 </div>
//               </li>
//               <li>
//                 <img src="/imgi_9.jpg" alt="tip" />
//                 <div>
//                   <p className={styles.tipTitle}>Ride Across the Blue Ridge Parkway</p>
//                   <span className={styles.date}>January 3, 2017</span>
//                 </div>
//               </li>
//             </ul>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default AudiPage;
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaBriefcase, FaCogs } from "react-icons/fa";
import { BsCheck2 } from "react-icons/bs";
import axios from 'axios';
import styles from '../AudiPage/audiPage.module.css'; 

const AudiPage = () => {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/api/cars/brand/audi')
      .then(res => setCars(res.data))
      .catch(err => {
        console.error("Failed to fetch Audi cars:", err);
        setCars([]);
      });
  }, []);

  const brandInfo = {
    image: '/Audi.jpg',
    tagline: 'Explore premium Audi rentals—luxury and performance in one drive.'
  };

  return (
    <div>
      {/* Hero Section */}
      <div className={styles.heroSection} style={{ backgroundImage: `url(${brandInfo.image})` }}>
        <div className={styles.overlay}>
          <h1 className={styles.title1}>AUDI</h1>
          <p className={styles.tagline}>{brandInfo.tagline}</p>
        </div>
      </div>

      <div className={styles.container}>
        {/* Car List */}
        <div className={styles.left}>
          {cars.length === 0 ? (
            <p className={styles.emptyMessage}>No cars available for Audi.</p>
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

        {/* Sidebar */}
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

export default AudiPage;
