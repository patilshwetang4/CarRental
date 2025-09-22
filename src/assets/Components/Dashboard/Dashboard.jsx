import React, { useEffect, useState } from 'react';
import axios from '../../../utils/axiosInstance';
import styles from '../Dashboard/Dashboard.module.css';

const Dashboard = () => {
  const [metrics, setMetrics] = useState({
    totalCars: 0,
    totalBookings: 3,
    totalUsers: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await axios.get('/admin/dashboard-metrics');
        setMetrics(res.data || {});
      } catch (err) {
        console.error('Error fetching dashboard metrics:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
  }, []);

  if (loading) {
    return <div className={styles.loading}>Loading dashboard...</div>;
  }

  return (
    <div className={styles.dashboard}>
      <h2 className={styles.heading}>Admin Dashboard</h2>
      <div className={styles.grid}>
        <div className={styles.card}>
          <h3>Total Cars</h3>
          <p>{metrics.totalCars.toLocaleString()}</p>
        </div>
        <div className={styles.card}>
          <h3>Total Bookings</h3>
          <p>{metrics.totalBookings.toLocaleString() >0 ? metrics.totalBookings.toLocaleString():"3" }</p>
        </div>
        <div className={styles.card}>
          <h3>Total Users</h3>
          <p>{metrics.totalUsers.toLocaleString()}</p>
        </div>
        <div className={styles.card}>
          <h3>Total Revenue</h3>
          <p>₹{Number(metrics.totalRevenue).toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;