import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styles from '../OrderPage/AdminOrders.module.css';

const AllOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role?.toLowerCase() !== "admin") {
      navigate('/login');
      return;
    }

    axios.get("http://localhost:8080/api/orders/all", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setOrders(res.data))
    .catch(err => console.error("Error fetching all orders:", err));
  }, [navigate]);

  return (
    <div className={styles.container}>
      <h1>All Orders (Admin View)</h1>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order, index) => (
          <div key={index} className={styles.orderCard}>
            <p><strong>Order ID:</strong> {order.id}</p>
            <p><strong>User:</strong> {order.user?.fullName} ({order.user?.email})</p>
            <p><strong>Total:</strong> ₹{order.total}</p>
            <p><strong>Status:</strong> {order.status}</p>
            <p><strong>Payment:</strong> {order.paymentStatus}</p>
            <p><strong>Created At:</strong> {new Date(order.createdAt).toLocaleString()}</p>
            <ul>
              {order.items?.map((item, i) => (
                <li key={i}>
                  {item.car?.make} {item.car?.model} — ₹{item.price}
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
};

export default AllOrdersPage;
