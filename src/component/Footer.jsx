// component/Footer.js
import { Link } from "react-router-dom";
import React from "react";
import "../css/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-sections">
        <div className="footer-column" data-aos="fade-up">
          <h4>Shop</h4>
          <ul>
            <li>
              <a href="/products">iPhones</a>
            </li>
            <li>
              <a href="/accessories">Accessories</a>
            </li>
            <li>
              <a href="/offers">Deals & Offers</a>
            </li>
            <li>
              
                <Link to="/support">Support</Link>
            
            </li>
          </ul>
        </div>
        <div className="footer-column" data-aos="fade-up" data-aos-delay="100">
          <h4>About Us</h4>
          <ul>
            <li>
              <a href="/about">Company Info</a>
            </li>
            <li>
              <a href="/careers">Careers</a>
            </li>
            <li>
              <a href="/press">Press Room</a>
            </li>
            <li>
              <a href="/sustainability">Sustainability</a>
            </li>
          </ul>
        </div>
        <div className="footer-column" data-aos="fade-up" data-aos-delay="200">
          <h4>Support</h4>
          <ul>
            <li>
              <a href="/contact">Contact</a>
            </li>
            <li>
              <a href="/returns">Returns & Refunds</a>
            </li>
            <li>
              <a href="/shipping">Shipping Info</a>
            </li>
            <li>
              <a href="/faq">FAQs</a>
            </li>
          </ul>
        </div>
        <div className="footer-column" data-aos="fade-up" data-aos-delay="300">
          <h4>Connect</h4>
          <div className="social-icons">
            <a href="#">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#">
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom" data-aos="fade-in" data-aos-delay="400">
        <p>&copy; 2025 MyShop. All rights reserved.</p>
        <ul className="legal-links">
          <li>
            <a href="/terms">Terms</a>
          </li>
          <li>
            <a href="/privacy">Privacy</a>
          </li>
          <li>
            <a href="/cookies">Cookies</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
