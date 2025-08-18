import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import API from "../pages/api";
import ProductForm from "./Product";
import ManageOrders from "./AdminOrders";
import ProductList from "../component/ProductList";
import AllUsers from "../component/AllUsers";
import { FaRupeeSign } from "react-icons/fa";
import "../css/Dashboard.css";
import {
  FiMenu,
  FiX,
  FiPlusSquare,
  FiPackage,
  FiEye,
  FiList,
  FiUsers,
  FiHome,
} from "react-icons/fi";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// 📊 Recharts
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area,
} from "recharts";

function Dashboard() {
  const [msg, setMsg] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState("");
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalProfit: 0,
  });

  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: true,
      delay: 100,
    });

    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchDashboard = async () => {
      try {
        let res;
        if (role === "ROLE_ADMIN") {
          res = await API.get("/admin/dashboard", {
            headers: { Authorization: `Bearer ${token}` },
          });
        } else if (role === "ROLE_USER") {
          res = await API.get("/user/dashboard", {
            headers: { Authorization: `Bearer ${token}` },
          });
        }
        setMsg(res.data);
      } catch (err) {
        console.error(err);
        setMsg("Token invalid or expired");
        localStorage.clear();
        navigate("/login");
      }
    };

    const fetchStats = async () => {
      if (role === "ROLE_ADMIN") {
        try {
          const res = await API.get("/admin/stats", {
            headers: { Authorization: `Bearer ${token}` },
          });
          setStats(res.data);
        } catch (err) {
          console.error("Failed to fetch stats:", err);
          toast.error("Failed to load dashboard statistics.");
        }
      }
    };

    fetchDashboard();
    fetchStats();
  }, [role, navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // 📊 Chart data
  const chartData = [
    { name: "Users", value: stats.totalUsers },
    { name: "Products", value: stats.totalProducts },
    { name: "Orders", value: stats.totalOrders },
    { name: "Profit", value: stats.totalProfit },
  ];

  return (
    <>
      <div className="dashboard-container">
        {/* Sidebar */}
        <div className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
          <div className="sidebar-header">
            {sidebarOpen && <h3 className="panel-title">Dashboard Panel</h3>}
            <button
              className="hamburger-icon"
              onClick={toggleSidebar}
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>

          {/* Sidebar Links */}
          <div className="sidebar-links">
            {role === "ROLE_ADMIN" && (
              <>
                <div
                  className={`dash-link ${
                    activeSection === "addProduct" ? "active" : ""
                  }`}
                  onClick={() => setActiveSection("addProduct")}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) =>
                    e.key === "Enter" && setActiveSection("addProduct")
                  }
                >
                  <FiPlusSquare className="link-icon" />
                  {sidebarOpen && (
                    <span className="link-text">Add Product</span>
                  )}
                </div>

                <div
                  className={`dash-link ${
                    activeSection === "manageOrders" ? "active" : ""
                  }`}
                  onClick={() => setActiveSection("manageOrders")}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) =>
                    e.key === "Enter" && setActiveSection("manageOrders")
                  }
                >
                  <FiPackage className="link-icon" />
                  {sidebarOpen && (
                    <span className="link-text">Manage Orders</span>
                  )}
                </div>

                <div
                  className={`dash-link ${
                    activeSection === "allUsers" ? "active" : ""
                  }`}
                  onClick={() => setActiveSection("allUsers")}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) =>
                    e.key === "Enter" && setActiveSection("allUsers")
                  }
                >
                  <FiUsers className="link-icon" />
                  {sidebarOpen && <span className="link-text">All Users</span>}
                </div>

                <div
                  className={`dash-link ${
                    activeSection === "allProducts" ? "active" : ""
                  }`}
                  onClick={() => setActiveSection("allProducts")}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) =>
                    e.key === "Enter" && setActiveSection("allProducts")
                  }
                >
                  <FiEye className="link-icon" />
                  {sidebarOpen && (
                    <span className="link-text">All Products</span>
                  )}
                </div>

                <div
                  className={`dash-link ${
                    activeSection === "allOrders" ? "active" : ""
                  }`}
                  onClick={() => setActiveSection("allOrders")}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) =>
                    e.key === "Enter" && setActiveSection("allOrders")
                  }
                >
                  <FiList className="link-icon" />
                  {sidebarOpen && <span className="link-text">All Orders</span>}
                </div>
              </>
            )}

            {role === "ROLE_USER" && (
              <>
                <div
                  className={`dash-link ${
                    activeSection === "viewProducts" ? "active" : ""
                  }`}
                  onClick={() => setActiveSection("viewProducts")}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) =>
                    e.key === "Enter" && setActiveSection("viewProducts")
                  }
                >
                  <FiEye className="link-icon" />
                  {sidebarOpen && (
                    <span className="link-text">View Products</span>
                  )}
                </div>

                <div
                  className={`dash-link ${
                    activeSection === "myOrders" ? "active" : ""
                  }`}
                  onClick={() => setActiveSection("myOrders")}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) =>
                    e.key === "Enter" && setActiveSection("myOrders")
                  }
                >
                  <FiList className="link-icon" />
                  {sidebarOpen && <span className="link-text">My Orders</span>}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="dashboard-main" data-aos="fade-left">
          {/* Header (Always Visible) */}
          <div className="dashboard-header">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <h2 className="dashboard-title" style={{ flex: "1 1 100%" }}>
                Dashboard
              </h2>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                  flex: "1 1 100%",
                  marginTop: "1rem",
                  flexWrap: "wrap",
                }}
              >
                {/* Statistic boxes for Admin */}
                {role === "ROLE_ADMIN" && (
                  <div className="stats-container" style={{ flex: "1 1 100%" }}>
                    <div className="stat-box">
                      <h4>Total Users</h4>
                      <p>{stats.totalUsers}</p>
                    </div>
                    <div className="stat-box">
                      <h4>Total Products</h4>
                      <p>{stats.totalProducts}</p>
                    </div>
                    <div className="stat-box">
                      <h4>Total Orders</h4>
                      <p>{stats.totalOrders}</p>
                    </div>
                    <div className="stat-box">
                      <h4>Total Profit</h4>
                      <p>
                        <FaRupeeSign />
                        {stats.totalProfit.toLocaleString()}/-
                      </p>
                    </div>
                  </div>
                )}

                {/* Control buttons */}
                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    marginLeft: role === "ROLE_ADMIN" ? "auto" : 0,
                    marginTop: role === "ROLE_ADMIN" ? 0 : "1rem",
                  }}
                >
                  <button
                    className="home-btn"
                    onClick={() => setActiveSection("")}
                    aria-label="Go to home section"
                  >
                    <FiHome />
                  </button>
                  <button
                    className="logout-btn"
                    onClick={handleLogout}
                    aria-label="Logout"
                  >
                    🚪 Logout
                  </button>
                </div>
              </div>
            </div>
            {activeSection === "" && <p className="dashboard-msg">{msg}</p>}
          </div>

          {/* 📊 Charts for Admin */}
          {role === "ROLE_ADMIN" && activeSection === "" && (
            <div className="charts-wrapper" data-aos="zoom-in">
              <h3 className="charts-title">Dashboard Overview</h3>
              {/* Charts Wrapper */}
              <div className="charts-container">
                {/* Bar Chart */}
                <div className="chart-box">
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart
                      data={chartData}
                      margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar
                        dataKey="value"
                        fill="#007AFF"
                        radius={[8, 8, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Pie Chart */}
                <div className="chart-box">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={chartData}
                        dataKey="value"
                        nameKey="name"
                        outerRadius={120}
                        label
                      >
                        {chartData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={
                              [
                                "#007AFF",
                                "#FF9500",
                                "#34C759",
                                "#FF3B30",
                                "#AF52DE",
                              ][index % 5]
                            }
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Line Chart */}
                <div className="chart-box">
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="#FF3B30"
                        strokeWidth={3}
                        dot={{ r: 6, fill: "#FF9500" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Area Chart */}
                <div className="chart-box">
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient
                          id="colorValue"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#34C759"
                            stopOpacity={0.8}
                          />
                          <stop
                            offset="95%"
                            stopColor="#34C759"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="name" />
                      <YAxis />
                      <CartesianGrid strokeDasharray="3 3" />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#34C759"
                        fillOpacity={1}
                        fill="url(#colorValue)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Dynamic Content */}
          <div className="dashboard-section-content">
            {activeSection === "addProduct" && (
              <div className="add-product-form-section">
                <h3>Add Product</h3>
                <ProductForm />
              </div>
            )}

            {activeSection === "manageOrders" && (
              <div className="manage-orders-section">
                <h3>Manage Orders</h3>
                <ManageOrders />
              </div>
            )}

            {activeSection === "allProducts" && (
              <div className="all-products-section">
                <h3>All Products</h3>
                <ProductList />
              </div>
            )}

            {activeSection === "allUsers" && (
              <div className="all-users-section">
                <h3>All Users</h3>
                <AllUsers />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ToastContainer for toasts */}
      <ToastContainer
        autoClose={3000}
        draggable
        pauseOnHover
        toastStyle={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: "600",
          borderRadius: "8px",
        }}
      />
    </>
  );
}

export default Dashboard;
