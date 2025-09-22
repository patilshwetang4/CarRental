import React, { useEffect, useState } from 'react';
import axios from '../../../utils/axiosInstance';
import styles from '../Dashboard/Users.module.css';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get("/admin/users", {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}` // Ensure token is sent
          }
        });
        setUsers(response.data);
      } catch (err) {
        console.error("Error fetching users", err);
        if (err.response) {
          // The request was made and the server responded with a status code
          if (err.response.status === 401) {
            setError("Unauthorized - Please login as admin");
          } else if (err.response.status === 403) {
            setError("Forbidden - Admin access required");
          } else {
            setError(`Server error: ${err.response.status}`);
          }
        } else if (err.request) {
          // The request was made but no response was received
          setError("Network error - Could not connect to server");
        } else {
          // Something happened in setting up the request
          setError("Error setting up request");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>User Management</h2>

      {loading ? (
        <div className={styles.loading}>Loading users...</div>
      ) : error ? (
        <div className={styles.error}>
          {error}
          <button onClick={() => window.location.reload()} className={styles.retryButton}>
            Retry
          </button>
        </div>
      ) : users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.fullName}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Users;