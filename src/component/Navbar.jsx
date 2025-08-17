import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import { FaApple, FaUser } from "react-icons/fa";
import {
  FiLogIn,
  FiLogOut,
  FiShoppingCart,
  FiMenu,
  FiX,
  FiPlusSquare,
  FiGrid,
} from "react-icons/fi"; // Added FiPlusSquare & FiGrid
import "../css/Navbar.css";

function Navbar({ username, cartCount, handleLogout }) {
  const role = localStorage.getItem("role");
  const location = useLocation();

  useEffect(() => {
    AOS.init({ duration: 1800 });
  }, []);

  const brandVariants = {
    hover: { scale: 1.07, transition: { type: "spring", stiffness: 250 } },
  };

  const [menuOpen, setMenuOpen] = useState(false);
  const handleNavLinkClick = () => setMenuOpen(false);

  const categories = [
    "store",
    "mac",
    "ipad",
    "iphone",
    "watch",
    "airpods",
    "accessories",
    "support",
  ];

  return (
    <>
      <nav className="navbar" data-aos="fade-down">
        <div className="navbar-inner">
          {/* Left - Apple Logo */}
          <div className="nav-left">
            <motion.div whileHover="hover" variants={brandVariants}>
              <Link
                className="nav-brand"
                to="/"
                aria-label="Home"
                title="Home"
                onClick={handleNavLinkClick}
              >
                <FaApple size={22} className="brand-icon" />
              </Link>
            </motion.div>
          </div>

          {/* Center Menu Links */}
          <ul className={`nav-list nav-center ${menuOpen ? "open" : ""}`}>
            {categories.map((item) => (
              <li key={item}>
                <Link
                  to={item === "support" ? "/support" : `/products/${item}`}
                  onClick={handleNavLinkClick}
                >
                  {item
                    .replace("-", " ")
                    .replace(/\b\w/g, (c) => c.toUpperCase())}
                </Link>
              </li>
            ))}

            {/* Entertainment Page Link */}
            <li>
              <Link to="/enteniment" onClick={handleNavLinkClick}>
                Enteniment
              </Link>
            </li>
          </ul>

          {/* Right Side Icons */}
          <div className="nav-right">
            {/* Show Cart only for USER */}
            {role === "ROLE_USER" && (
              <>
                <Link
                  to="/cart"
                  title="Cart"
                  onClick={handleNavLinkClick}
                  className="icon-link"
                >
                  <FiShoppingCart size={18} />
                  {cartCount > 0 && (
                    <span className="cart-badge">{cartCount}</span>
                  )}
                </Link>

                {/* Dashboard for USER also */}
                <Link
                  to="/dashboard"
                  title="Dashboard"
                  onClick={handleNavLinkClick}
                  className="icon-link"
                >
                  <FiGrid size={18} />
                </Link>
              </>
            )}

            {/* Show Admin Icons */}
            {role === "ROLE_ADMIN" && (
              <>
                <Link
                  to="/Product"
                  title="Add Product"
                  onClick={handleNavLinkClick}
                  className="icon-link"
                >
                  <FiPlusSquare size={18} />
                </Link>
                <Link
                  to="/dashboard"
                  title="Dashboard"
                  onClick={handleNavLinkClick}
                  className="icon-link"
                >
                  <FiGrid size={18} />
                </Link>
              </>
            )}

            {/* User Profile / Logout / Login */}
            {username ? (
              <>
                <Link to="/profile" title={username} className="icon-link">
                  <FaUser size={16} />
                </Link>
                <button
                  className="logout-btn icon-link"
                  onClick={() => {
                    handleLogout();
                    handleNavLinkClick();
                  }}
                  title="Logout"
                >
                  <FiLogOut size={16} />
                </button>
              </>
            ) : (
              <Link
                to="/login"
                title="Login"
                onClick={handleNavLinkClick}
                className="icon-link"
              >
                <FiLogIn size={18} />
              </Link>
            )}
          </div>

          {/* Hamburger Button for Mobile */}
          <button
            className="hamburger-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
          </button>
        </div>
      </nav>

      {/* Promo Banner */}
      <div className="promo-banner">
        <div className="marquee">
          Get up to 6 months of No Cost EMI<sup>§</sup> plus up to ₹10000.00
          instant cashback<sup>‡</sup> on selected products with eligible cards.{" "}
          <Link to="/shop" className="promo-link">
            Shop &gt;
          </Link>
        </div>
      </div>
    </>
  );
}

export default Navbar;
