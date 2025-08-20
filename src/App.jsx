import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// API
import API from "./pages/api";

// Pages
import Register from "./pages/Register";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import ProductForm from "./pages/Product";
import VProducts from "./pages/viewproduct";
import Cart from "./pages/cart";
import OrderTracking from "./pages/OrderTracking";
import AdminOrders from "./pages/AdminOrders";
import HomePage from "./pages/HomePage";
import ProductDetails from "./pages/ProductDetails";
import SupportChat from "./pages/SupportChat";
import Store from "./pages/store";
import Enteniment from "./pages/Enteniment";
import AdminDashboard from "./pages/Dashboard";

// Components
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import Chatbot from "./component/Chatbot"; // ✅ FIXED: Import Chatbot

// Styles
import "./css/App.css";

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [username, setUsername] = useState(localStorage.getItem("username"));

  // Fetch cart count whenever username changes
  useEffect(() => {
    const fetchCartCount = async () => {
      if (username) {
        try {
          const res = await API.get("/api/cart/count", {
            params: { username },
          });
          setCartCount(res.data);
        } catch (err) {
          console.error("Error fetching cart count:", err);
        }
      }
    };

    fetchCartCount();
  }, [username]);

  const handleLogout = () => {
    localStorage.clear();
    setUsername(null);
    setCartCount(0);
    window.location.href = "/login";
  };

  return (
    <>
      {/* Navbar */}
      <Navbar
        username={username}
        cartCount={cartCount}
        handleLogout={handleLogout}
      />

      {/* Toast Notifications */}
      <ToastContainer
        autoClose={3000}
        pauseOnHover={false}
        closeOnClick
        draggable
        hideProgressBar={false}
        newestOnTop
        toastStyle={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 600,
          borderRadius: "8px",
        }}
      />

      {/* Main Content */}
      <div className="main-container">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/login"
            element={
              <Login setCartCount={setCartCount} setUsername={setUsername} />
            }
          />
          <Route path="/forgot" element={<ForgotPassword />} />

          {/* Authenticated Routes */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/product" element={<ProductForm />} />
          <Route path="/products" element={<VProducts />} />
          <Route path="/cart" element={<Cart setCartCount={setCartCount} />} />
          <Route path="/orders" element={<OrderTracking />} />
          <Route path="/admin/add-product" element={<ProductForm />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/products/:category" element={<VProducts />} />
          <Route path="/products/store" element={<Store />} />
          <Route path="/support" element={<SupportChat />} />
          <Route path="/enteniment" element={<Enteniment />} />

          {/* Product Details */}
          <Route
            path="/product/:id"
            element={<ProductDetails setCartCount={setCartCount} />}
          />
        </Routes>
      </div>

      {/* ✅ Chatbot */}
      <Chatbot />

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
