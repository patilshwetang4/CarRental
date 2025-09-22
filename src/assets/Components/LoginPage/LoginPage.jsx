import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styles from '../LoginPage/LoginPage.module.css';
import { jwtDecode } from 'jwt-decode'; // Ensure: npm install jwt-decode

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const validateToken = (token) => {
    try {
      const decoded = jwtDecode(token);
      if (!decoded.exp || Date.now() >= decoded.exp * 1000) {
        throw new Error('Token expired');
      }
      if (!decoded.role) {
        throw new Error('No role in token');
      }

      // ✅ Strip "ROLE_" and lowercase
      const rawRole = decoded.role.replace(/^ROLE_/, '').toLowerCase();
      return rawRole;

    } catch (err) {
      console.error('Token validation failed:', err);
      throw new Error('Invalid token');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:8080/login', {
        email,
        password,
      }, {
        validateStatus: (status) => status < 500 // Don't reject on 400
      });

      if (!response.data?.token || !response.data?.role) {
        throw new Error('Invalid server response');
      }

      const tokenRole = validateToken(response.data.token);

      // ✅ Check frontend-decoded role vs backend role
      if (tokenRole !== response.data.role.toLowerCase()) {
        throw new Error('Role mismatch between token and response');
      }

      // ✅ Store in localStorage
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('role', tokenRole);

      // ✅ Redirect user
      navigate(tokenRole === 'admin' ? '/dashboard' : '/', {
        state: { fromLogin: true }
      });

    } catch (error) {
      console.error('Login error:', error);
      let errorMessage = 'Login failed. Please try again.';

      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message.includes('Role mismatch')) {
        errorMessage = 'Authentication error. Please contact support.';
      } else if (error.message.includes('Invalid token')) {
        errorMessage = 'Session error. Please login again.';
      }

      setError(errorMessage);
      localStorage.removeItem('token');
      localStorage.removeItem('role');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Login</h2>
      <form onSubmit={handleLogin} className={styles.form}>
        <input
          type="email"
          placeholder="Email"
          className={styles.inputField}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="username"
        />
        <input
          type="password"
          placeholder="Password"
          className={styles.inputField}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
        />
        <button
          type="submit"
          className={styles.submitButton}
          disabled={isLoading}
        >
          {isLoading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      {error && (
        <p className={styles.errorMessage}>
          {error}
          {error.includes('contact support') && (
            <a href="mailto:support@carrental.com" className={styles.supportLink}>
              Contact Support
            </a>
          )}
        </p>
      )}

      <div className={styles.linksContainer}>
        <a href="/forgot-password" className={styles.link}>Forgot password?</a>
        <a href="/register" className={styles.link}>Create account</a>
      </div>
    </div>
  );
};

export default LoginPage;
