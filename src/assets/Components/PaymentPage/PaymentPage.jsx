import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './PaymentPage.module.css';

const PaymentPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:8080/api/bookings/${bookingId}`)
      .then(res => {
        setBooking(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [bookingId]);

  const handlePayment = async () => {
    try {
      await axios.post(`http://localhost:8080/api/payments`, {
        bookingId: booking.id,
        amount: 1000, // or calculate dynamically
        paymentMethod,
      });

      alert('Payment successful!');
      navigate('/confirmation');
    } catch (error) {
      console.error(error);
      alert('Payment failed');
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className={styles.paymentContainer}>
      <h2>Complete Your Payment</h2>
      <div className={styles.details}>
        <p><strong>Name:</strong> {booking.fullName}</p>
        <p><strong>Email:</strong> {booking.email}</p>
        <p><strong>Pick-Up:</strong> {booking.pickUpAddress}</p>
        <p><strong>Drop-Off:</strong> {booking.dropOffAdress}</p>
        <p><strong>Amount:</strong> ₹1000</p>
      </div>

      <div className={styles.paymentForm}>
        <label>Select Payment Method:</label>
        <select onChange={(e) => setPaymentMethod(e.target.value)} value={paymentMethod}>
          <option value="card">Card</option>
          <option value="upi">UPI</option>
          <option value="cash">Cash on Delivery</option>
        </select>

        <button className={styles.payButton} onClick={handlePayment}>Pay Now</button>
      </div>
    </div>
  );
};

export default PaymentPage;
