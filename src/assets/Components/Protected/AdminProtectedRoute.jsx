import React from 'react';

const AdminProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role'); // direct, already stored in lowercase

  if (!token || role !== 'admin') {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '70vh',
        textAlign: 'center',
        padding: '2rem',
        color: 'crimson'
      }}>
        <h1>🚫 Unauthorized Access</h1>
        <p>This section is restricted to <strong>Admins</strong> only.</p>
        <a href="/login" style={{ marginTop: '1rem', textDecoration: 'underline', color: '#333' }}>
          Go to Login
        </a>
      </div>
    );
  }

  return children;
};

export default AdminProtectedRoute;
