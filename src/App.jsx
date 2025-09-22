import React from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { getUserRoleFromToken } from './utils/auth';

// Shared Components
import Navbar from "./assets/Components/Navbar/Navbar";
import Footer from "./assets/Components/Footer/Footer";

// Home Page Sections
import CarSearchHero from "./assets/Components/Hero/CarSearchHero";
import CarBrands from "./assets/Components/CarBrands/CarBrands";
import CarTypes from "./assets/Components/CarTypes/CarTypes";
import HeroSection from "./assets/Components/Hero/HeroSection";
import WhyChooseUs from "./assets/Components/WhyChooseUs/WhyChooseUs";
import ArticlesTips from "./assets/Components/ArticlesTips/ArticlesTips";

// Car Pages
import CarHero from './assets/Components/CARS/CarHero';
import CarHero2 from './assets/Components/CARS/CarHero2';
import BrandPage from './assets/Components/BrandPage/BrandPage';
import Booking from './assets/Components/Booking/Booking';
import CartypePage from './assets/Components/CarTypes/CartypePage'; // ✅ FIXED LINE

// Auth Pages
import LoginPage from './assets/Components/LoginPage/LoginPage';
import RegisterPage from './assets/Components/RegisterPage/RegisterPage';

// Static Info Pages
import AboutUS from './assets/Components/Pages/AboutUS/AboutUS';
import ContactUs from './assets/Components/Pages/ContactUs/ContactUs';
import Faq from './assets/Components/Pages/FAQs/Faq';
import Blog from './assets/Components/Blog/Blog';

// Booking Flow
import Cart from './assets/Components/AddCart/Cart';
import Checkout from './assets/Components/Checkout/Checkout';
import ThankYou from './assets/Components/ThankYou/ThankYou';

// Orders
import MyOrdersPage from './assets/Components/OrderPage/MyOrdersPage';

// Admin Dashboard
import DashboardLayout from './assets/Components/Dashboard/DashboardLayout';
import Dashboard from './assets/Components/Dashboard/Dashboard';
import Vehicles from './assets/Components/Dashboard/Vehicles';
import OrderManagement from './assets/Components/Dashboard/OrderManagement';
import Users from './assets/Components/Dashboard/Users';

const LayoutWrapper = ({ children }) => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/dashboard');

  return (
    <>
      {!isAdminRoute && <Navbar />}
      <main className={!isAdminRoute ? "main-content" : "admin-content"}>
        {children}
      </main>
      {!isAdminRoute && <Footer />}
    </>
  );
};

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role') || getUserRoleFromToken();

  if (!token) return <Navigate to="/login" replace />;
  if (adminOnly && role !== 'admin') {
    return (
      <div style={{
        padding: '100px',
        textAlign: 'center',
        fontSize: '24px',
        color: 'crimson'
      }}>
        ❌ Unauthorized Access — Admins only
      </div>
    );
  }

  return children;
};

function App() {
  return (
    <BrowserRouter>
      <LayoutWrapper>
        <Routes>
          {/* Home Page */}
          <Route path="/" element={
            <>
              <CarSearchHero />
              <CarBrands />
              <CarTypes />
              <HeroSection />
              <WhyChooseUs />
              <ArticlesTips />
            </>
          } />

          {/* Car Routes */}
          <Route path="/cars" element={<CarHero />} />
          <Route path="/cars2" element={<CarHero2 />} />
          <Route path="/brands/:brand" element={<BrandPage />} />
          <Route path="/types/:cartype" element={<CartypePage />} /> {/* ✅ Added CartypePage route */}
          <Route path="/booking/:id" element={<Booking />} />

          {/* Auth Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Static Pages */}
          <Route path="/about" element={<AboutUS />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/blog" element={<Blog />} />

          {/* Booking Flow */}
          <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
          <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
          <Route path="/thank-you" element={<ProtectedRoute><ThankYou /></ProtectedRoute>} />

          {/* Orders */}
          <Route path="/my-orders" element={<ProtectedRoute><MyOrdersPage /></ProtectedRoute>} />

          {/* Admin Dashboard */}
          <Route path="/dashboard" element={<ProtectedRoute adminOnly><DashboardLayout /></ProtectedRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="vehicles" element={<Vehicles />} />
            <Route path="orders" element={<OrderManagement />} />
            <Route path="users" element={<Users />} />
          </Route>

          {/* 404 Page */}
          <Route path="*" element={
            <div style={{
              minHeight: '50vh',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontSize: '2rem'
            }}>
              🚫 Page Not Found
            </div>
          } />
        </Routes>
      </LayoutWrapper>
    </BrowserRouter>
  );
}

export default App;
