import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "./api";
import StarRatings from "react-star-ratings";
import { ToastContainer, toast } from "react-toastify"; // ✅ Import Toastify
import "react-toastify/dist/ReactToastify.css"; // ✅ Import CSS
import "./ProductDetails.css";

export default function ProductDetails({ setCartCount }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [mainImg, setMainImg] = useState("");
  const [ratings, setRatings] = useState([]);
  const [canRate, setCanRate] = useState(false);
  const [myRating, setMyRating] = useState(0);
  const [myComment, setMyComment] = useState("");

  const [selectedVariants, setSelectedVariants] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      fetchProduct();
      fetchRatings();
      checkIfCanRate();
    }
  }, [id]);

  // ---------------- FETCH PRODUCT ----------------
  const fetchProduct = async () => {
    try {
      const res = await API.get(`/user/products/${id}`);
      const productData = {
        ...res.data,
        name: res.data.name || `${res.data.brand} ${res.data.model}`,
      };
      setProduct(productData);

      if (productData.imageUrls?.length > 0) {
        setMainImg(productData.imageUrls[0]);
      }

      const initialVariants = {};
      if (productData.ram?.length > 0) initialVariants.ram = productData.ram[0];
      if (productData.storage?.length > 0)
        initialVariants.storage = productData.storage[0];
      if (productData.color?.length > 0)
        initialVariants.color = productData.color[0];
      setSelectedVariants(initialVariants);
    } catch (err) {
      console.error("Error fetching product:", err);
      toast.error("❌ Failed to fetch product details"); // ✅ Toastify
    }
  };

  // ---------------- HANDLE VARIANT CHANGE ----------------
  const handleVariantChange = (variantName, value) => {
    setSelectedVariants((prev) => ({ ...prev, [variantName]: value }));
  };

  // ---------------- FETCH RATINGS ----------------
  const fetchRatings = async () => {
    try {
      const res = await API.get(`/api/ratings/${id}`);
      setRatings(res.data);
    } catch (err) {
      console.error("Error fetching ratings:", err);
      toast.error("❌ Failed to fetch ratings");
    }
  };

  const checkIfCanRate = async () => {
    try {
      const res = await API.get(`/api/ratings/${id}/can-rate`);
      setCanRate(res.data);
    } catch (err) {
      console.error("Error checking if can rate:", err);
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
      toast.success("✅ Rating submitted successfully!"); // ✅ Toastify
    } catch (err) {
      console.error("Error submitting rating:", err);
      toast.error("❌ Failed to submit rating");
    }
  };

  // ---------------- ADD TO CART ----------------
  const addToCart = async () => {
    try {
      const username = localStorage.getItem("username");
      const token = localStorage.getItem("token");

      if (!product?.id) {
        toast.error("⚠️ Product ID missing, cannot add to cart."); // ✅ Toastify
        return;
      }

      const payload = {
        productId: product.id,
        quantity: 1,
        username,
        selectedImage: mainImg,
        selectedRam: selectedVariants.ram || null,
        selectedStorage: selectedVariants.storage || null,
        selectedColor: selectedVariants.color || null,
      };

      console.log("📦 AddToCart Payload:", payload);

      await API.post(`/api/cart/add`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const res = await API.get("/api/cart/count", {
        params: { username },
        headers: { Authorization: `Bearer ${token}` },
      });

      if (typeof setCartCount === "function") setCartCount(res.data);
      toast.success("✅ Product added to cart!"); // ✅ Toastify
    } catch (err) {
      console.error("Error adding to cart:", err);
      toast.error("❌ Error adding to cart");
    }
  };

  const handleAddToCart = () => {
    const username = localStorage.getItem("username");
    if (!username) {
      toast.warn("⚠️ Please login or register to add items to your cart."); // ✅ Toastify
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
      {/* ✅ Toastify Container */}
      <ToastContainer position="top-right" autoClose={3000} />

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

      <div className="product-details-right">
        {product.brand && <h3 className="product-brand">{product.brand}</h3>}

        <h2>{product.name}</h2>
        <h4 className="text-success">₹ {product.price}</h4>

        <div className="variant-selectors">
          {(product.category === "Smartphone" ||
            product.category === "Laptop") && (
            <>
              {product.ram?.length > 0 && (
                <div className="variant-group">
                  <label>RAM:</label>
                  <select
                    value={selectedVariants.ram || ""}
                    onChange={(e) => handleVariantChange("ram", e.target.value)}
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
                    value={selectedVariants.storage || ""}
                    onChange={(e) =>
                      handleVariantChange("storage", e.target.value)
                    }
                  >
                    {product.storage.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </>
          )}

          {(product.category === "Smartphone" ||
            product.category === "Smartwatch") &&
            product.color?.length > 0 && (
              <div className="variant-group">
                <label>Color:</label>
                <select
                  value={selectedVariants.color || ""}
                  onChange={(e) => handleVariantChange("color", e.target.value)}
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

        <div className="spec-list">
          {product.category === "Smartphone" && (
            <>
              <p>
                <strong>Display:</strong> {product.display || "N/A"}
              </p>
              <p>
                <strong>Camera:</strong> {product.camera || "N/A"}
              </p>
              <p>
                <strong>Battery:</strong> {product.battery || "N/A"}
              </p>
              <p>
                <strong>Network:</strong> {product.network?.join(", ") || "N/A"}
              </p>
            </>
          )}
          {product.category === "Laptop" && (
            <>
              <p>
                <strong>Display:</strong> {product.display || "N/A"}
              </p>
              <p>
                <strong>GPU:</strong> {product.gpu || "N/A"}
              </p>
              <p>
                <strong>Ports:</strong> {product.ports || "N/A"}
              </p>
              <p>
                <strong>Battery:</strong> {product.battery || "N/A"}
              </p>
            </>
          )}
          {product.category === "Smartwatch" && (
            <>
              <p>
                <strong>Strap Size:</strong> {product.strapSize || "N/A"}
              </p>
              <p>
                <strong>Water Resistance:</strong>{" "}
                {product.waterResistance || "N/A"}
              </p>
              <p>
                <strong>Battery Life:</strong> {product.batteryLife || "N/A"}
              </p>
            </>
          )}
          {product.category === "Earbuds" && (
            <>
              <p>
                <strong>Features:</strong>{" "}
                {product.features?.join(", ") || "N/A"}
              </p>
              <p>
                <strong>Battery Life:</strong> {product.batteryLife || "N/A"}
              </p>
              <p>
                <strong>Wireless:</strong> {product.wireless ? "Yes" : "No"}
              </p>
            </>
          )}
        </div>

        <p className="description">{product.description}</p>

        <p>
          <strong>⭐ Average Rating:</strong> {averageRating}
          {averageRating !== "No ratings yet" ? " / 5" : ""}
        </p>

        <button className="btn btn-warning" onClick={handleAddToCart}>
          <i className="fas fa-shopping-cart"></i> Add to Cart
        </button>
      </div>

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
            <small>By {r.user.username || `User ID: ${r.user.id}`}</small>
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
