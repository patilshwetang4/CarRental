// src/pages/dashboard/AdminBookingListPage.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import styles from './AdminBookingListPage.module.css';

const AdminBookingListPage = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/api/orders/all', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
    .then(res => setBookings(res.data))
    .catch(err => console.error('Error fetching bookings:', err));
  }, []);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>All Bookings</h2>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>User</th>
            <th>Car</th>
            <th>Pickup → Drop</th>
            <th>Total Price</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((order) => (
            <tr key={order.id}>
              <td>{order.user.fullName}</td>
              <td>{order.items[0]?.car?.model}</td>
              <td>{order.items[0]?.pickupLocation} → {order.items[0]?.dropLocation}</td>
              <td>₹{order.total}</td>
              <td>{order.items[0]?.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminBookingListPage;
