import React, { useEffect, useState } from 'react';
import styles from '../Dashboard/OrderManagement.module.css';
import axios from '../../../utils/axiosInstance';
import { FaEye, FaEdit, FaTrash, FaTimes } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const res = await axios.get('/api/orders/all', {
        headers: { 
          Authorization: `Bearer ${localStorage.getItem("token")}` 
        },
      });
      
      setOrders(res.data);
    } catch (err) {
      console.error("Failed to fetch orders", err);
      let errorMessage = "Failed to load orders. Please try again.";
      
      if (err.response) {
        if (err.response.status === 401) {
          errorMessage = "Unauthorized - Please login again";
          navigate('/login');
        } else if (err.response.data && err.response.data.message) {
          errorMessage = err.response.data.message;
        }
      } else if (err.request) {
        errorMessage = "No response from server - check your connection";
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedOrder(null);
  };

  const handleDeleteOrder = async (orderId) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      try {
        await axios.delete(`/api/orders/${orderId}`, {
          headers: { 
            Authorization: `Bearer ${localStorage.getItem("token")}` 
          },
        });
        setOrders(orders.filter(order => order.id !== orderId));
        alert('Order deleted successfully');
      } catch (err) {
        console.error("Failed to delete order", err);
        alert('Failed to delete order. Please try again.');
      }
    }
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner}></div>
        <p>Loading orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <div className={styles.errorAlert}>
          <p>{error}</p>
          <button 
            onClick={fetchOrders}
            className={styles.retryButton}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>All Orders</h1>
        <button 
          onClick={fetchOrders}
          className={styles.refreshButton}
        >
          Refresh
        </button>
      </div>
      
      {orders.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No orders found.</p>
        </div>
      ) : (
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>User</th>
                <th>Total</th>
                <th>Date</th>
                <th>Status</th>
                <th>Cars</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.user?.fullName || 'N/A'}</td>
                  <td>₹{order.total.toLocaleString()}</td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td>
                    <span className={`${styles.status} ${styles[order.status?.toLowerCase() || 'pending']}`}>
                      {order.status || 'Pending'}
                    </span>
                  </td>
                  <td>
                    <ul className={styles.carList}>
                      {order.items?.map((item) => (
                        <li key={item.id}>
                          {item.car?.model || 'Unknown Model'} (x{item.quantity || 1})
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className={styles.actions}>
                    <button 
                      onClick={() => handleViewOrder(order)}
                      className={styles.viewBtn}
                      title="View Order"
                    >
                      <FaEye />
                    </button>
                    {/* <button 
                      onClick={() => navigate(`/admin/orders/edit/${order.id}`)}
                      className={styles.editBtn}
                      title="Edit Order"
                    >
                      <FaEdit />
                    </button> */}
                    <button 
                      onClick={() => handleDeleteOrder(order.id)}
                      className={styles.deleteBtn}
                      title="Delete Order"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Order Details Modal */}
      {showModal && selectedOrder && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h2>Order Details - #{selectedOrder.id}</h2>
              <button onClick={handleCloseModal} className={styles.closeButton}>
                <FaTimes />
              </button>
            </div>
            
            <div className={styles.modalContent}>
              <div className={styles.orderSection}>
                <h3>Customer Information</h3>
                <div className={styles.infoGrid}>
                  <div>
                    <p><strong>Name:</strong> {selectedOrder.user?.fullName || 'N/A'}</p>
                    <p><strong>Email:</strong> {selectedOrder.user?.email || 'N/A'}</p>
                  </div>
                  <div>
                    <p><strong>Phone:</strong> {selectedOrder.user?.phone || 'N/A'}</p>
                    <p><strong>Address:</strong> {selectedOrder.shippingAddress || 'N/A'}</p>
                  </div>
                </div>
              </div>

              <div className={styles.orderSection}>
                <h3>Order Summary</h3>
                <div className={styles.infoGrid}>
                  <div>
                    <p><strong>Order Date:</strong> {new Date(selectedOrder.createdAt).toLocaleString()}</p>
                    <p><strong>Status:</strong> 
                      <span className={`${styles.status} ${styles[selectedOrder.status?.toLowerCase() || 'pending']}`}>
                        {selectedOrder.status || 'Pending'}
                      </span>
                    </p>
                  </div>
                  <div>
                    <p><strong>Payment Method:</strong> {selectedOrder.paymentMethod || 'N/A'}</p>
                    <p><strong>Payment Status:</strong> {selectedOrder.paymentStatus || 'N/A'}</p>
                  </div>
                </div>
              </div>

              <div className={styles.orderSection}>
                <h3>Order Items</h3>
                <table className={styles.itemsTable}>
                  <thead>
                    <tr>
                      <th>Car Model</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th>Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedOrder.items?.map((item) => (
                      <tr key={item.id}>
                        <td>{item.car?.model || 'Unknown Model'}</td>
                        <td>{item.quantity || 1}</td>
                        <td>₹{item.price?.toLocaleString() || '0'}</td>
                        <td>₹{(item.price * item.quantity)?.toLocaleString() || '0'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className={styles.orderTotal}>
                <h3>Order Total: ₹{selectedOrder.total?.toLocaleString() || '0'}</h3>
              </div>
            </div>

            <div className={styles.modalFooter}>
              <button onClick={handleCloseModal} className={styles.closeBtn}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderManagement;