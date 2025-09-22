// src/pages/dashboard/AdminCarListPage.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import styles from './AdminCarListPage.module.css';

const AdminCarListPage = () => {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/api/cars')
      .then((res) => setCars(res.data))
      .catch((err) => console.error('Error fetching cars:', err));
  }, []);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>All Cars</h2>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Make</th>
            <th>Model</th>
            <th>Type</th>
            <th>Price</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {cars.map((car) => (
            <tr key={car.id}>
              <td>{car.make}</td>
              <td>{car.model}</td>
              <td>{car.cartype}</td>
              <td>₹{car.price}</td>
              <td>{car.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminCarListPage;
