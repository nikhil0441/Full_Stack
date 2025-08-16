import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import { FaApple, FaUser } from "react-icons/fa";
import { FiLogIn, FiLogOut, FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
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
    "tv-home",
    "entertainment",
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
                  to={`/products/${item}`} // Navigate to product page
                  onClick={handleNavLinkClick}
                >
                  {item
                    .replace("-", " ")
                    .replace(/\b\w/g, (c) => c.toUpperCase())}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right Side Icons */}
          <div className="nav-right">
            {role === "ROLE_USER" && (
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
            )}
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
            onClick={() => setMenuOpen((o) => !o)}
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
