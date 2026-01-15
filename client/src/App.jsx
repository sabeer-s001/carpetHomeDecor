import React, { useEffect } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import UserLayout from './components/Layout/UserLayout';
import AuthLayout from './components/auth/layout.jsx';
import AuthLogin from './pages/auth/Login.jsx';
import AuthRegister from './pages/auth/Register.jsx';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Checkout from './pages/Checkout';
import Shop from './pages/Shop';
import ProductDetail from './components/Products/ProductDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import Unauthorized from './pages/Unauthorized';
import NotFound from './pages/NotFound';
import CheckAuth from './components/common/CheckAuth';
import ScrollToTop from './components/common/ScrollToTop';
import AdminLayout from './components/Admin/AdminLayout';
import AdminDashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/Products';
import AdminOrders from './pages/admin/Orders';
import AdminCustomers from './pages/admin/Customers';
import AdminSettings from './pages/admin/Settings';
import { Toaster } from 'sonner';
import { checkAuth } from './store/auth-slice';
import { fetchCartItems } from './store/cart-slice';
import { Loader2 } from 'lucide-react';

function App() {
  const { isAuthenticated, user, isLoading } = useSelector(
    (state) => state.auth
  );
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated && user?.id) {
      dispatch(fetchCartItems(user.id));
    }
  }, [isAuthenticated, user, dispatch]);


  if (isLoading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="animate-spin text-accent" size={48} />
      </div>
    );

  return (
    <>
      <ScrollToTop />
      <Toaster richColors position="top-right" />
      <Routes>
        <Route
          path="/"
          element={
            <CheckAuth>
              <UserLayout />
            </CheckAuth>
          }
        >
          <Route index element={<Home />} />
          <Route path="profile" element={<Profile />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="shop" element={<Shop />} />
          <Route path="carpets" element={<Shop />} />
          <Route path="wallpapers" element={<Shop />} />
          <Route path="rugs" element={<Shop />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>
        <Route
          path="/admin"
          element={
            <CheckAuth>
              <AdminLayout />
            </CheckAuth>
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="customers" element={<AdminCustomers />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="login" element={<Navigate to="/login" />} />
        </Route>
        <Route
          element={
            <CheckAuth>
              <AuthLayout />
            </CheckAuth>
          }
        >
          <Route path="login" element={<AuthLogin />} />
          <Route path="register" element={<AuthRegister />} />
        </Route>
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;

