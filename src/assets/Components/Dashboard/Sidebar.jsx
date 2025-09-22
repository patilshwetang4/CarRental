import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import styles from '../Dashboard/Sidebar.module.css';
import {
  FiCheckSquare,
  FiPieChart,
  FiTruck,
  FiShoppingBag,
  FiUsers,
  FiArrowLeft
} from 'react-icons/fi';

const Sidebar = () => {
  const location = useLocation();

  const isActiveRoute = (path) => location.pathname === path;

  return (
    <div className={styles.sidebarContainer}>
      <div className={styles.sidebarContent}>
        <h1 className={styles.panelTitle}>Admin Panel</h1>

        <div className={styles.navSection}>
          <h2 className={styles.sectionHeader}>DASHBOARD</h2>
          <NavLink to="/dashboard" end className={({ isActive }) =>
            isActive ? `${styles.navItem} ${styles.active}` : styles.navItem
          }>
            <span className={styles.checkboxIcon}>
              {isActiveRoute("/dashboard") ? <FiCheckSquare /> : <FiPieChart />}
            </span>
            <span>Dashboard</span>
          </NavLink>
            {/* <div className={styles.metricItem}>Total Bookings</div>
            <div className={styles.metricItem}>Total Users</div>
            <div className={styles.metricItem}>Total Revenue</div> */}
        </div>

        <div className={styles.navSection}>
          <h2 className={styles.sectionHeader}>MANAGEMENT</h2>

          <NavLink to="/dashboard/vehicles" className={({ isActive }) =>
            isActive ? `${styles.navItem} ${styles.active}` : styles.navItem
          }>
            <span className={styles.checkboxIcon}>
              {isActiveRoute("/dashboard/vehicles") ? <FiCheckSquare /> : <FiTruck />}
            </span>
            <span>Vehicles</span>
          </NavLink>

          <NavLink to="/dashboard/orders" className={({ isActive }) =>
            isActive ? `${styles.navItem} ${styles.active}` : styles.navItem
          }>
            <span className={styles.checkboxIcon}>
              {isActiveRoute("/dashboard/orders") ? <FiCheckSquare /> : <FiShoppingBag />}
            </span>
            <span>Orders</span>
          </NavLink>

          <NavLink to="/dashboard/users" className={({ isActive }) =>
            isActive ? `${styles.navItem} ${styles.active}` : styles.navItem
          }>
            <span className={styles.checkboxIcon}>
              {isActiveRoute("/dashboard/users") ? <FiCheckSquare /> : <FiUsers />}
            </span>
            <span>Users</span>
          </NavLink>
        </div>

        <NavLink to="/" className={styles.siteLink}>
          <FiArrowLeft className={styles.linkIcon} />
          Go to Site
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
