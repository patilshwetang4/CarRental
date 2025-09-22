import React from 'react';
import { useLocation, useParams } from 'react-router-dom';
import styles from './Booking.module.css';
import {
  FaUserFriends, FaSuitcase, FaCogs, FaCheck, FaTimes, FaClock,
  FaStar, FaCarAlt
} from 'react-icons/fa';
import axios from 'axios';

const Booking = () => {
  const { id } = useParams();
  const location = useLocation();
  const car = location.state?.car;

  if (!car) return <div className={styles.notFound}>Loading or Car Not Found</div>;

  const included = car.features?.slice(0, 6) || [];
  const notIncluded = car.notIncluded || [];

  const handleBooking = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login to book a car.");
      return;
    }

    const formData = new FormData(e.target);
    const bookingData = {
      carId: car.id,
      pickUpLocation: formData.get("pickupLocation"),
      dropLocation: formData.get("dropLocation"),
      pickUpDateTime: `${formData.get("pickupDate")}T${formData.get("pickupTime")}`,
      dropOffDateTime: `${formData.get("dropDate")}T${formData.get("dropTime")}`,
      billingName: formData.get("name"),
      billingEmail: formData.get("email"),
      billingPhone: formData.get("phone"),
      billingAddress: formData.get("billingAddress"),
      city: formData.get("city"),
      state: formData.get("state"),
      pincode: formData.get("pincode"),
      country: formData.get("country")
    };

    try {
      await axios.post(`http://localhost:8080/user/addBooking`, bookingData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert(" Booking successful!");
      e.target.reset();
    } catch (err) {
      console.error(" Booking failed:", err);
      alert(" Booking failed. Please check all fields and try again.");
    }
  };

  const handleAddToCart = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login to add car to cart.");
      return;
    }

    try {
      const res = await axios.post(
        `http://localhost:8080/user/cart/add/${car.id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(res.data || "✅ Car added to cart.");
    } catch (err) {
      console.error(" Add to cart failed:", err);
      alert(" Could not add to cart. Try again.");
    }
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.heroSection} style={{ backgroundImage: `url(${car.imageUrl || '/default-car.jpg'})` }}>
        <div className={styles.viewOptions}>
          <button className={styles.viewButton}>View Photos</button>
          <button className={styles.viewButton}>Video Review</button>
        </div>
        <div className={styles.priceTag}>
          <span className={styles.price}>₹{car.price}</span>
          <span className={styles.perDay}>Per Day</span>
        </div>
      </div>

      <div className={styles.mainContainer}>
        <div className={styles.leftContent}>
          <h1 className={styles.carTitle}>{car.make} {car.model}</h1>
          <div className={styles.rating}>
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className={i < 4 ? styles.filledStar : styles.emptyStar} />
            ))}
            <span className={styles.reviewCount}>4 reviews</span>
          </div>

          <div className={styles.specsGrid}>
            <div className={styles.specItem}><FaUserFriends /> <span>{car.totalpassengers} Passengers</span></div>
            <div className={styles.specItem}><FaSuitcase /> <span>{car.totalluggage} Luggage</span></div>
            <div className={styles.specItem}><FaCogs /> <span>{car.geartype}</span></div>
            <div className={styles.specItem}><FaCarAlt /> <span>{car.cardoors} Doors</span></div>
          </div>

          <div className={styles.featuresSection}>
            <h2 className={styles.sectionTitle}>Included</h2>
            <div className={styles.featuresGrid}>
              {included.map((item, index) => (
                <div key={index} className={styles.featureItem}><FaCheck /> {item}</div>
              ))}
            </div>
          </div>

          <div className={styles.featuresSection}>
            <h2 className={styles.sectionTitle}>Not Included</h2>
            <div className={styles.featuresGrid}>
              {notIncluded.map((item, index) => (
                <div key={index} className={styles.featureItem}><FaTimes /> {item}</div>
              ))}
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
                See-through delicate embroidered organza blue lining luxury acetate-mix stretch pleat detailing. Leather detail shoulder contrastic colour contour stunning silhouette working peplum. Statement buttons cover-up tweaks patch pockets perennial lapel collar flap chest pockets topline stitching cropped jacket. Effortless comfortable full leather lining eye-catching unique detail to the toe low 'cut-away' sides clean and sleek. Polished finish elegant court shoe work duty stretchy slingback strap mid kitten heel this ladylike design.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.bookingForm}>
          <form onSubmit={handleBooking}>
            <div className={styles.formGroup}><label>Full Name</label><input name="name" required /></div>
            <div className={styles.formGroup}><label>Email Address</label><input name="email" type="email" required /></div>
            <div className={styles.formGroup}><label>Phone Number</label><input name="phone" type="tel" pattern="[0-9]{10}" required /></div>
            <div className={styles.formGroup}><label>Billing Address</label><input name="billingAddress" required /></div>
            <div className={styles.formGroup}><label>City</label><input name="city" required /></div>
            <div className={styles.formGroup}><label>State</label><input name="state" required /></div>
            <div className={styles.formGroup}><label>Pincode</label><input name="pincode" pattern="[0-9]{6}" required /></div>
            <div className={styles.formGroup}><label>Country</label><input name="country" required /></div>
            <div className={styles.formGroup}><label>Pickup Location</label><input name="pickupLocation" required /></div>

            <div className={styles.dateTimeGroup}>
              <div className={styles.formGroup}>
                <label>Pickup Date</label>
                <input 
                  name="pickupDate" 
                  type="date" 
                  required 
                  min={new Date().toISOString().split('T')[0]} 
                />
              </div>
              <div className={styles.formGroup}>
                <label>Pickup Time</label>
                <select name="pickupTime" required>
                  <option value="">--Choose--</option>
                  <option value="08:00">08:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="14:00">03:00 PM</option>
                  <option value="14:00">04:00 PM</option>
                  <option value="14:00">05:00 PM</option>
                </select>
              </div>
            </div>

            <div className={styles.formGroup}><label>Drop Off Location</label><input name="dropLocation" required /></div>
            <div className={styles.dateTimeGroup}>
              <div className={styles.formGroup}>
                <label>Drop Date</label>
                <input 
                  name="dropDate" 
                  type="date" 
                  required 
                  min={new Date().toISOString().split('T')[0]} 
                />
              </div>
              <div className={styles.formGroup}>
                <label>Drop Time</label>
                <select name="dropTime" required>
                  <option value="">--Choose--</option>
                  <option value="08:00">08:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="14:00">03:00 PM</option>
                  <option value="14:00">04:00 PM</option>
                  <option value="14:00">05:00 PM</option>
                </select>
              </div>
            </div>

            <div className={styles.buttonGroup}>
              <button type="submit" className={styles.primaryButton}>Request for Booking</button>
              <button type="button" className={styles.secondaryButton} onClick={handleAddToCart}>Book Instantly</button>
            </div>
          </form>

          <div className={styles.viewCounter}>
            <FaClock className={styles.clockIcon} />
            <span>This car's been viewed 544 times in the past week</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;