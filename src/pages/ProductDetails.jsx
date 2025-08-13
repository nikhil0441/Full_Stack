import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "./api";
import StarRatings from "react-star-ratings";
import "./ProductDetails.css";

export default function ProductDetails({ setCartCount }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [mainImg, setMainImg] = useState("");
  const [ratings, setRatings] = useState([]);
  const [canRate, setCanRate] = useState(false);
  const [myRating, setMyRating] = useState(0);
  const [myComment, setMyComment] = useState("");
  const [msg, setMsg] = useState("");

  // ✅ Variant state
  const [selectedRam, setSelectedRam] = useState("");
  const [selectedStorage, setSelectedStorage] = useState("");
  const [selectedColor, setSelectedColor] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      fetchProduct();
      fetchRatings();
      checkIfCanRate();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      const res = await API.get(`/user/products/${id}`);
      setProduct(res.data);

      if (res.data.imageUrls?.length > 0) {
        setMainImg(res.data.imageUrls[0]);
      }

      // ✅ Initialize variant selectors with first available option
      if (res.data.ram?.length > 0) setSelectedRam(res.data.ram[0]);
      if (res.data.storage?.length > 0) setSelectedStorage(res.data.storage[0]);
      if (res.data.color?.length > 0) setSelectedColor(res.data.color[0]);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchRatings = async () => {
    try {
      const res = await API.get(`/api/ratings/${id}`);
      setRatings(res.data);
    } catch (err) {
      console.error("Error fetching ratings", err);
    }
  };

  const checkIfCanRate = async () => {
    try {
      const res = await API.get(`/api/ratings/${id}/can-rate`);
      setCanRate(res.data);
    } catch (err) {
      console.error("Error checking if can rate", err);
    }
  };

  const submitRating = async () => {
    try {
      await API.post(`/api/ratings/${id}`, {
        rating: myRating,
        comment: myComment,
      });
      setMyRating(0);
      setMyComment("");
      fetchRatings();
    } catch (err) {
      console.error("Error submitting rating", err);
    }
  };

  const addToCart = async () => {
    try {
      const username = localStorage.getItem("username");
      await API.post(`/api/cart/add`, null, {
        params: {
          productId: product.id,
          quantity: 1,
          username,
          selectedRam,
          selectedStorage,
          selectedColor,
          selectedImage: mainImg, // ✅ Send selected image
        },
      });

      const res = await API.get("/api/cart/count", {
        params: { username },
      });
      if (typeof setCartCount === "function") {
        setCartCount(res.data);
      }
      setMsg("✅ Product added to cart!");
    } catch (err) {
      console.error(err);
      setMsg("❌ Error adding to cart");
    }
  };


  const handleAddToCart = () => {
    const username = localStorage.getItem("username");
    if (!username) {
      alert("Please login or register to add items to your cart.");
      navigate("/login");
      return;
    }
    addToCart();
  };

  const averageRating = ratings.length
    ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(
        1
      )
    : "No ratings yet";

  if (!product) return <p>Loading...</p>;

  return (
    <div className="product-details-container">
      {/* LEFT SIDE - IMAGES */}
      <div className="product-details-left">
        <div className="main-image-wrapper">
          {mainImg ? (
            <img src={mainImg} alt={product.name} />
          ) : (
            <div className="placeholder">No Image</div>
          )}
        </div>
        {product.imageUrls?.length > 1 && (
          <div className="thumbnail-row">
            {product.imageUrls.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`thumb-${idx}`}
                className={`thumbnail ${mainImg === img ? "active" : ""}`}
                onClick={() => setMainImg(img)}
              />
            ))}
          </div>
        )}
      </div>

      {/* RIGHT SIDE - DETAILS */}
      <div className="product-details-right">
        <h2>{product.name}</h2>
        <h4 className="text-success">₹ {product.price}</h4>

        {/* VARIANT SELECTORS */}
        <div className="variant-selectors">
          {product.ram?.length > 0 && (
            <div className="variant-group">
              <label>RAM:</label>
              <select
                value={selectedRam}
                onChange={(e) => setSelectedRam(e.target.value)}
              >
                {product.ram.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          )}
          {product.storage?.length > 0 && (
            <div className="variant-group">
              <label>Storage:</label>
              <select
                value={selectedStorage}
                onChange={(e) => setSelectedStorage(e.target.value)}
              >
                {product.storage.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          )}
          {product.color?.length > 0 && (
            <div className="variant-group">
              <label>Color:</label>
              <select
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
              >
                {product.color.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* SPECS */}
        <div className="spec-list">
          <p>
            <strong>Battery:</strong> {product.battery || "—"}
          </p>
          <p>
            <strong>Display:</strong> {product.display || "—"}
          </p>
          <p>
            <strong>Camera:</strong> {product.camera || "—"}
          </p>
          <p>
            <strong>Network:</strong> {product.network?.join(", ") || "N/A"}
          </p>
        </div>

        {/* DESCRIPTION */}
        <p className="description">{product.description}</p>

        {/* RATING */}
        <p>
          <strong>⭐ Average Rating:</strong> {averageRating}
          {averageRating !== "No ratings yet" ? " / 5" : ""}
        </p>

        {/* ADD TO CART */}
        <button className="btn btn-warning" onClick={handleAddToCart}>
          <i className="fas fa-shopping-cart"></i> Add to Cart
        </button>
        {msg && <p className="mt-2">{msg}</p>}
      </div>

      {/* RATINGS */}
      <div className="product-ratings">
        <h4>Customer Ratings:</h4>
        {ratings.length === 0 && <p>No ratings yet.</p>}
        {ratings.map((r) => (
          <div key={r.id} className="border p-3 mb-2">
            <StarRatings
              edit={false}
              rating={r.rating}
              starRatedColor="gold"
              numberOfStars={5}
              starDimension="20px"
            />
            <p>{r.comment}</p>
            <small>By User ID: {r.user.id}</small>
          </div>
        ))}

        {canRate && (
          <div className="mt-4">
            <h4>Leave Your Rating</h4>
            <StarRatings
              rating={myRating}
              starRatedColor="gold"
              starHoverColor="gold"
              changeRating={(newRating) => setMyRating(newRating)}
              numberOfStars={5}
              name="rating"
              starDimension="30px"
            />
            <textarea
              placeholder="Your comment"
              value={myComment}
              onChange={(e) => setMyComment(e.target.value)}
              className="form-control mt-2"
            />
            <button className="btn btn-primary mt-2" onClick={submitRating}>
              Submit Rating
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
