import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Carousel from "react-bootstrap/Carousel";
import AOS from "aos";
import "aos/dist/aos.css";

import img1 from "../assets/iphone.jpg";
import img2 from "../assets/iphone1.jpg";
import img3 from "../assets/iphone3.jpg";
import img6 from "../assets/iphone6.jpg";
import img7 from "../assets/iphone7.jpg";
import img8 from "../assets/iphone8.jpg";
import img9 from "../assets/iphone9.jpg";
import img10 from "../assets/iphone10.jpg";
import promoVideo from "../assets/xlarge_2x.mp4";
import imgFeature1 from "../assets/images2.jpeg";
import imgFeature2 from "../assets/react1.jpeg"; 
import img11 from "../assets/new5.jpg";
import img12 from "../assets/new6.jpg";
import img13 from "../assets/new7.jpg";

import "../css/HomePage.css";
import API from "./api";

function ProductCard({ product, delay }) {
  const [selectedStorage, setSelectedStorage] = useState(
    product.storage?.[0] || ""
  );
  const [selectedColor, setSelectedColor] = useState(product.color?.[0] || "");

  return (
    <div
      key={product.id}
      className="product-card"
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <div className="product-inner">
        <div className="product-media">
          {product.imageUrls?.length > 0 ? (
            <img
              src={product.imageUrls[0]}
              alt={product.name}
              className="product-image"
              loading="lazy"
            />
          ) : (
            <div className="no-image">No Image</div>
          )}
        </div>

        <div className="product-info">
          <div className="top-row">
            <h3 className="product-name">{product.name}</h3>
            <p className="product-price">₹ {product.price}</p>
          </div>
          <p className="product-rating">⭐ {product.rating || 0} / 5</p>

          <div className="variant-selectors">
            {product.storage?.length > 0 && (
              <div className="variant">
                <label className="variant-label">
                  Storage:
                  <select
                    value={selectedStorage}
                    onChange={(e) => setSelectedStorage(e.target.value)}
                    className="variant-select"
                  >
                    {product.storage.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            )}

            {product.color?.length > 0 && (
              <div className="variant">
                <label className="variant-label">
                  Color:
                  <select
                    value={selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                    className="variant-select"
                  >
                    {product.color.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            )}
          </div>

          <div className="product-specs">
            <div className="spec">
              <span className="label">Battery:</span> {product.battery || "—"}
            </div>
            <div className="spec">
              <span className="label">Display:</span> {product.display || "—"}
            </div>
            <div className="spec">
              <span className="label">Camera:</span> {product.camera || "—"}
            </div>
            <div className="spec">
              <span className="label">Network:</span>{" "}
              {product.network?.join(", ") || "N/A"}
            </div>
          </div>

          {product.description && (
            <p className="product-description">{product.description}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [flippedIndex, setFlippedIndex] = useState(null);
  const location = useLocation();

  useEffect(() => {
    AOS.init({ duration: 1200, easing: "ease-out", once: false });
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [location]);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/user/products");
      const productsWithRatings = await Promise.all(
        res.data.map(async (product) => {
          try {
            const ratingRes = await API.get(`/api/ratings/${product.id}`);
            const ratings = ratingRes.data;
            const avg = ratings.length
              ? (
                  ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
                ).toFixed(1)
              : 0;
            return { ...product, rating: avg };
          } catch {
            return { ...product, rating: 0 };
          }
        })
      );
      setProducts(productsWithRatings);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="homepage-container">
      {/* Carousel */}
      <Carousel fade interval={3000} pause={false}>
        <Carousel.Item>
          <img src={img1} className="d-block w-100" alt="iPhone 15 Pro" />
          <Carousel.Caption>
            <h3>Latest iPhone 15 Pro</h3>
            <p>Experience the power of innovation and elegance.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img src={img2} className="d-block w-100" alt="Smart Casuals" />
          <Carousel.Caption>
            <h3>Smart Casuals for Men</h3>
            <p>Stay stylish and comfortable all day long.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img src={img3} className="d-block w-100" alt="Streetwear Vibes" />
          <Carousel.Caption>
            <h3>Streetwear Vibes</h3>
            <p>Get bold looks with our urban streetwear picks.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      {/* Offer Banner */}
      <div className="offer-banner">
        <div className="marquee">
          <h6 className="offer-text">
            Get iPhone 16 from just ₹6325.00/mo. for up to 12 mo. with No Cost
            EMI and instant cashback. <a href="">Buy</a>
          </h6>
        </div>
      </div>

      {/* Video Section */}
      <div className="video-section" data-aos="zoom-in">
        <video
          src={promoVideo}
          controls
          autoPlay
          muted
          loop
          playsInline
          className="promo-video"
        >
          Your browser does not support the video tag.
        </video>
      </div>

      {/* offers */}
      <div className="apple-features-section">
        <h2
          className="features-title"
          data-aos="fade-down"
          data-aos-duration="1000"
        >
          The Apple experience.{" "}
          <span>Do even more with Apple products and services.</span>
        </h2>

        <div className="features-grid">
          {/* Feature 1 */}
          <div className="feature-card" data-aos="fade-up" data-aos-delay="100">
            <div className="feature-media">
              <img src={imgFeature1} alt="Apple Intelligence" />
            </div>
            <div className="feature-text">
              <h3>
                <span className="highlight">Apple Intelligence.</span>
              </h3>
              <p>Write, express yourself and get things done effortlessly.</p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="feature-card" data-aos="fade-up" data-aos-delay="200">
            <div className="feature-media">
              <img src={imgFeature2} alt="Apple Store App" />
            </div>
            <div className="feature-text">
              <h3>Let them know it’s on the way.</h3>
              <p>
                Send a digital gift message that’s easy to schedule, fun to give
                and fun to get.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Products Section */}
      <div className="featured-products-section" data-aos="fade-up">
        <h2 className="featured-products-title">Get to know iPhone.</h2>
        <div className="feature-grid">
          {[img6, img7, img8, img9, img10, img11, img12, img13].map(
            (img, index) => (
              <div
                className={`feature-card ${
                  flippedIndex === index ? "flipped" : ""
                }`}
                key={index}
                onClick={() =>
                  setFlippedIndex(flippedIndex === index ? null : index)
                }
              >
                <div className="card-inner">
                  {/* Front */}
                  <div className="card-front">
                    <img
                      src={img}
                      alt={`Feature ${index + 1}`}
                      className="card-image"
                    />
                    <div className="overlay-text">
                      <h2>
                        {
                          [
                            "Apple Intelligence",
                            "Cutting-Edge Cameras",
                            "Chip and Battery Life",
                            "Innovation",
                            "Privacy",
                            "iOS 18 Features",
                            "MagSafe & Accessories",
                            "Eco-Friendly Materials",
                          ][index]
                        }
                      </h2>
                      <h3>
                        {
                          [
                            "AI-opening possibilities.1",
                            "Picture your best photos and videos.",
                            "Fast that lasts.",
                            "Beautiful and durable, by design",
                            "Your data. Just where you want it.",
                            "Smarter, smoother, more personal.",
                            "Snap-on magic. Seamless convenience.",
                            "Designed with the planet in mind.",
                          ][index]
                        }
                      </h3>
                    </div>
                  </div>

                  {/* Back */}
                  <div className="card-back">
                    <div className="back-text">
                      <h3>
                        {
                          [
                            "Apple Intelligence",
                            "Cutting-Edge Cameras",
                            "Chip and Battery Life",
                            "Innovation",
                            "Privacy",
                            "iOS 18 Features",
                            "MagSafe & Accessories",
                            "Eco-Friendly Materials",
                          ][index]
                        }
                      </h3>
                      <p>
                        {
                          [
                            "Apple Intelligence brings AI directly to your device for smart features and privacy.",
                            "Shoot incredible photos and videos with pro-grade camera systems.",
                            "Experience unbeatable speed and battery life with Apple's latest chip.",
                            "Sleek, powerful, and sustainable designs lead the way.",
                            "We believe privacy is a fundamental human right.",
                            "Explore smarter widgets, enhanced customization, and AI-driven suggestions in iOS 18.",
                            "MagSafe enables a world of accessories that attach easily and charge wirelessly.",
                            "Every iPhone is made with more recycled materials to reduce its carbon footprint.",
                          ][index]
                        }
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
