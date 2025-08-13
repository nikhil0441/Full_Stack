import { useEffect, useState } from "react";
import API from "./api";
import "../css/VProducts.css";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useCart } from "./CartContext"; // NEW

function VProducts() {
  const [products, setProducts] = useState([]);
  const [selectedImages, setSelectedImages] = useState({});
  const [selectedVariants, setSelectedVariants] = useState({});
  const [msg, setMsg] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // Init AOS on mount
    AOS.init({ duration: 1000, once: true });
  }, []);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    const initial = {};
    products.forEach((p) => {
      initial[p.id] = {
        storage: p.storage?.[0] || "",
        color: p.color?.[0] || "",
        ram: p.ram?.[0] || "",
      };
    });
    setSelectedVariants((prev) => ({ ...initial, ...prev }));
  }, [products]);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/user/products");
      setProducts(res.data);
      setMsg("");
      AOS.refresh(); // Refresh AOS when products load
    } catch (err) {
      console.error(err);
      toast.error("Error fetching products");
    }
  };

  const searchProducts = async () => {
    if (!searchTerm.trim()) return;
    try {
      const res = await API.get("/user/products/search", {
        params: { name: searchTerm },
      });
      setProducts(res.data);
      setMsg(`Showing results for "${searchTerm}"`);
      AOS.refresh(); // Refresh AOS after search
    } catch (err) {
      console.error(err);
      toast.error("Error searching products");
    }
  };

  const addToCart = async (productId) => {
    try {
      const username = localStorage.getItem("username");
      await API.post(`/api/cart/add`, null, {
        params: { productId, quantity: 1, username },
      });
      toast.success("Product added to cart!");
      incrementCart(); // ✅ Update count
    } catch (err) {
      console.error(err);
      toast.error("Error adding to cart");
    }
  };


  const handleVariantChange = (productId, field, value) => {
    setSelectedVariants((prev) => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        [field]: value,
      },
    }));
  };

  return (
    <div className="vproducts-container">
      {/* Filters & Search */}
      <div className="myfilters">
        <div className="search-section">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && searchProducts()}
          />
          <button onClick={searchProducts}>Search</button>
          <button onClick={fetchProducts}>Clear</button>
        </div>
      </div>

      {msg && <p className="message">{msg}</p>}

      {products.length === 0 ? (
        <p className="no-products">No products found.</p>
      ) : (
        <div className="products-container-grid">
          {products.map((p, i) => {
            const mainImg = selectedImages[p.id] || p.imageUrls?.[0] || "";
            const variants = selectedVariants[p.id] || {};
            return (
              <div
                key={p.id}
                className="product-detail-card"
                data-aos="fade-up"
                data-aos-delay={i * 100} // staggered animation
              >
                {/* Left side - Images */}
                <div className="product-images">
                  <div className="main-image-wrapper">
                    {mainImg ? (
                      <img
                        src={mainImg}
                        alt={`${p.name}-main`}
                        className="main-product-image"
                      />
                    ) : (
                      <div className="placeholder">No Image</div>
                    )}
                  </div>
                  {p.imageUrls && p.imageUrls.length > 1 && (
                    <div className="thumbnail-row">
                      {p.imageUrls.map((img, idx) => (
                        <img
                          key={idx}
                          src={img}
                          alt={`thumb-${idx}`}
                          className={`thumbnail ${
                            mainImg === img ? "active" : ""
                          }`}
                          onClick={() =>
                            setSelectedImages((prev) => ({
                              ...prev,
                              [p.id]: img,
                            }))
                          }
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Right side - Details */}
                <div className="product-info">
                  <h3>{p.name}</h3>
                  <p className="price">₹{p.price}</p>

                  {/* Variant selectors */}
                  <div className="variant-row">
                    {p.storage?.length > 0 && (
                      <div className="variant-group">
                        <label>
                          Storage:
                          <select
                            value={variants.storage || ""}
                            onChange={(e) =>
                              handleVariantChange(
                                p.id,
                                "storage",
                                e.target.value
                              )
                            }
                          >
                            {p.storage.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                    )}
                    {p.color?.length > 0 && (
                      <div className="variant-group">
                        <label>
                          Color:
                          <select
                            value={variants.color || ""}
                            onChange={(e) =>
                              handleVariantChange(p.id, "color", e.target.value)
                            }
                          >
                            {p.color.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                    )}
                    {p.ram?.length > 0 && (
                      <div className="variant-group">
                        <label>
                          RAM:
                          <select
                            value={variants.ram || ""}
                            onChange={(e) =>
                              handleVariantChange(p.id, "ram", e.target.value)
                            }
                          >
                            {p.ram.map((r) => (
                              <option key={r} value={r}>
                                {r}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                    )}
                  </div>

                  <div className="spec-list">
                    <p>
                      <strong>Battery:</strong> {p.battery || "—"}
                    </p>
                    <p>
                      <strong>Display:</strong> {p.display || "—"}
                    </p>
                    <p>
                      <strong>Camera:</strong> {p.camera || "—"}
                    </p>
                    <p>
                      <strong>Network:</strong> {p.network?.join(", ") || "N/A"}
                    </p>
                  </div>

                  <p className="description">{p.description}</p>

                  <div className="buttons">
                    {/* <button
                      className="view-button"
                      onClick={() => addToCart(p.id)}
                    >
                      Add to Cart
                    </button> */}
                    <Link to={`/product/${p.id}`} className="view-button">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default VProducts;
