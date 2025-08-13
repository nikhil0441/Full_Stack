import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import { HiMiniDevicePhoneMobile } from "react-icons/hi2";
import {
  FaApple,
  FaBox,
  FaTruck,
  FaClipboardList,
  FaUser,
  FaTv,
  FaLaptop,
  FaHeadphones,
  FaRegClock,
} from "react-icons/fa";
import { FaBoxes } from "react-icons/fa"; // Add this at the top

import { FiGrid } from "react-icons/fi"; // for Dashboard icon

import {FiPlusSquare } from "react-icons/fi";


import { FiLogIn, FiLogOut, FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import "../css/Navbar.css";

function Navbar({ username, cartCount, handleLogout }) {
  const role = localStorage.getItem("role");
  const location = useLocation();

  useEffect(() => {
    AOS.init({ duration: 1800 });
  }, []);

  const linkVariants = {
    hover: { y: -2, scale: 1.05, transition: { duration: 0.3 } },
  };

  const brandVariants = {
    hover: { scale: 1.07, transition: { type: "spring", stiffness: 250 } },
  };

  // NEW: Hamburger state
  const [menuOpen, setMenuOpen] = useState(false);
  const handleNavLinkClick = () => setMenuOpen(false);

  return (
    <nav className="navbar" data-aos="fade-down">
      <div className="navbar-inner">
        {/* Left - Brand */}
        <div className="nav-left">
          <motion.div whileHover="hover" variants={brandVariants}>
            <Link
              className="nav-brand"
              to="/"
              aria-label="Home"
              title="Home"
              onClick={handleNavLinkClick}
            >
              <FaApple size={28} className="brand-icon" />
            </Link>
          </motion.div>
        </div>

        {/* NEW: Hamburger Icon for mobile */}
        <button
          className="hamburger-btn"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>

        {/* Center & Right: Mobile responsive wrapper */}
        <div className={`nav-links-wrapper ${menuOpen ? "open" : ""}`}>
          <div className="nav-center">
            <ul className="nav-list center-icons">
              <li>
                <motion.div whileHover="hover" variants={linkVariants}>
                  <Link
                    to="/category/phone"
                    className="nav-link icon-only"
                    title="Phones"
                    onClick={handleNavLinkClick}
                  >
                    <HiMiniDevicePhoneMobile size={18} />
                  </Link>
                </motion.div>
              </li>
              <li>
                <motion.div whileHover="hover" variants={linkVariants}>
                  <Link
                    to="/category/watch"
                    className="nav-link icon-only"
                    title="Watches"
                    onClick={handleNavLinkClick}
                  >
                    <FaRegClock size={18} />
                  </Link>
                </motion.div>
              </li>
              <li>
                <motion.div whileHover="hover" variants={linkVariants}>
                  <Link
                    to="/category/tv"
                    className="nav-link icon-only"
                    title="TVs"
                    onClick={handleNavLinkClick}
                  >
                    <FaTv size={18} />
                  </Link>
                </motion.div>
              </li>
              <li>
                <motion.div whileHover="hover" variants={linkVariants}>
                  <Link
                    to="/category/earbuds"
                    className="nav-link icon-only"
                    title="Earbuds"
                    onClick={handleNavLinkClick}
                  >
                    <FaHeadphones size={18} />
                  </Link>
                </motion.div>
              </li>
              <li>
                <motion.div whileHover="hover" variants={linkVariants}>
                  <Link
                    to="/category/laptop"
                    className="nav-link icon-only"
                    title="Laptops"
                    onClick={handleNavLinkClick}
                  >
                    <FaLaptop size={18} />
                  </Link>
                </motion.div>
              </li>
            </ul>
          </div>

          {/* Right - User / Cart / Orders */}
          <div className="nav-right">
            <ul className="nav-list">
              {!username && (
                <li>
                  <motion.div whileHover="hover" variants={linkVariants}>
                    <Link
                      className="nav-link icon-only"
                      to="/login"
                      title="Login"
                      onClick={handleNavLinkClick}
                    >
                      <FiLogIn size={18} />
                    </Link>
                  </motion.div>
                </li>
              )}

              <li>
                <motion.div whileHover="hover" variants={linkVariants}>
                  <Link
                    className="nav-link icon-only"
                    to="/products"
                    title="Products"
                    onClick={handleNavLinkClick}
                  >
                    <FiShoppingCart size={18} />
                  </Link>
                </motion.div>
              </li>

              {role === "ROLE_USER" && (
                <>
                  <li>
                    <motion.div
                      whileHover="hover"
                      variants={linkVariants}
                      style={{ position: "relative" }}
                    >
                      <Link
                        className="nav-link icon-only"
                        to="/cart"
                        title="Cart"
                        onClick={handleNavLinkClick}
                      >
                        <FiShoppingCart size={18} />
                        {cartCount > 0 && (
                          <span className="cart-badge">{cartCount}</span>
                        )}
                      </Link>
                    </motion.div>
                  </li>
                  <li>
                    <motion.div whileHover="hover" variants={linkVariants}>
                      <Link
                        className="nav-link icon-only"
                        to="/orders"
                        title="Track Orders"
                        onClick={handleNavLinkClick}
                      >
                        <FaTruck size={18} />
                      </Link>
                    </motion.div>
                  </li>
                </>
              )}

              {role === "ROLE_ADMIN" && (
                <>
                  <li>
                    <motion.div whileHover="hover" variants={linkVariants}>
                      <Link
                        className="nav-link icon-only"
                        to="/admin/dashboard"
                        title="Dashboard"
                        onClick={handleNavLinkClick}
                      >
                        <FiGrid size={18} />
                      </Link>
                    </motion.div>
                  </li>
                  <li>
                    <motion.div whileHover="hover" variants={linkVariants}>
                      <Link
                        className="nav-link icon-only"
                        to="/admin/add-product"
                        title="Add Product"
                        onClick={handleNavLinkClick}
                      >
                        <FiPlusSquare size={18} />
                      </Link>
                    </motion.div>
                  </li>
                </>
              )}

              {username && (
                <li className="nav-dropdown">
                  <div className="nav-username" title={username}>
                    <FaUser size={16} />
                  </div>
                  <button
                    className="logout-btn"
                    onClick={() => {
                      handleLogout();
                      handleNavLinkClick();
                    }}
                    title="Logout"
                  >
                    <FiLogOut size={16} />
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
