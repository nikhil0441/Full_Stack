// src/components/DashboardLayout.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/Dashboard.css";
import { FiMenu, FiX, FiPlusSquare, FiPackage } from "react-icons/fi";

function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-header">
          {sidebarOpen && <h3 className="panel-title">Admin Panel</h3>}
          <button className="hamburger-icon" onClick={toggleSidebar}>
            {sidebarOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {(role === "ROLE_ADMIN" || role === "ROLE_USER") && (
          <div className="sidebar-links">
            <Link to="/products" className="dash-link">
              <FiPackage className="link-icon" />
              {sidebarOpen && <span className="link-text">Products</span>}
            </Link>
            <Link to="/orders" className="dash-link">
              <FiPackage className="link-icon" />
              {sidebarOpen && <span className="link-text">Orders</span>}
            </Link>
          </div>
        )}

        {role === "ROLE_ADMIN" && (
          <div className="sidebar-links">
            <Link to="/users" className="dash-link">
              <FiPackage className="link-icon" />
              {sidebarOpen && <span className="link-text">Users</span>}
            </Link>
            <Link to="/product" className="dash-link">
              <FiPlusSquare className="link-icon" />
              {sidebarOpen && <span className="link-text">Add Product</span>}
            </Link>
          </div>
        )}

        <button className="logout-btn mt-3" onClick={handleLogout}>
          🚪 Logout
        </button>
      </div>

      {/* Right Side - Page Content */}
      <div className="dashboard-main">{children}</div>
    </div>
  );
}

export default DashboardLayout;
