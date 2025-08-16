import { useEffect, useState } from "react";
import API from "./api";
import "../css/VProducts.css";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AOS from "aos";
import "aos/dist/aos.css";

function VProducts() {
  const [products, setProducts] = useState([]);
  const [selectedImages, setSelectedImages] = useState({});
  const [selectedVariants, setSelectedVariants] = useState({});
  const [msg, setMsg] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // New filters
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [filterColor, setFilterColor] = useState("");

  useEffect(() => {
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
      AOS.refresh();
    } catch (err) {
      console.error(err);
      toast.error("Error fetching products");
    }
  };

  // Filter products client-side based on filters
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesPriceMin = priceRange.min
      ? p.price >= Number(priceRange.min)
      : true;
    const matchesPriceMax = priceRange.max
      ? p.price <= Number(priceRange.max)
      : true;

    const matchesColor = filterColor ? p.color?.includes(filterColor) : true;

    return matchesSearch && matchesPriceMin && matchesPriceMax && matchesColor;
  });

  const handleVariantChange = (productId, field, value) => {
    setSelectedVariants((prev) => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        [field]: value,
      },
    }));
  };

  const clearFilters = () => {
    setSearchTerm("");
    setPriceRange({ min: "", max: "" });
    setFilterColor("");
  };

  return (
    <div className="vproducts-container">
      {/* Left Filters */}
      <div className="left-filters">
        <div className="search-section">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchProducts()}
          />
          <button onClick={fetchProducts}>Search</button>
          <button onClick={clearFilters}>Clear</button>
        </div>

        {/* Price Filter */}
        <div style={{ marginTop: "1rem" }}>
          <label>
            Min Price:
            <input
              type="number"
              value={priceRange.min}
              onChange={(e) =>
                setPriceRange((prev) => ({ ...prev, min: e.target.value }))
              }
              placeholder="₹0"
            />
          </label>
          <label style={{ marginTop: "0.5rem" }}>
            Max Price:
            <input
              type="number"
              value={priceRange.max}
              onChange={(e) =>
                setPriceRange((prev) => ({ ...prev, max: e.target.value }))
              }
              placeholder="₹100000"
            />
          </label>
        </div>

        {/* Color Filter */}
        <div style={{ marginTop: "1rem" }}>
          <label>
            Color:
            <select
              value={filterColor}
              onChange={(e) => setFilterColor(e.target.value)}
            >
              <option value="">All</option>
              {/* Dynamically populate colors from products */}
              {[...new Set(products.flatMap((p) => p.color || []))].map(
                (color) => (
                  <option key={color} value={color}>
                    {color}
                  </option>
                )
              )}
            </select>
          </label>
        </div>
      </div>

      {/* Right Products */}
      <div className="right-products">
        {msg && <p className="message">{msg}</p>}

        {filteredProducts.length === 0 ? (
          <p className="no-products">No products found.</p>
        ) : (
          <div className="products-container-grid">
            {filteredProducts.map((p, i) => {
              const mainImg = selectedImages[p.id] || p.imageUrls?.[0] || "";
              const variants = selectedVariants[p.id] || {};
              return (
                <div
                  key={p.id}
                  className="product-detail-card"
                  data-aos="fade-up"
                  data-aos-delay={i * 100}
                >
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
                    {/* Thumbnails removed */}
                  </div>

                  <div className="product-info">
                    <h3>{p.name}</h3>
                    <p className="price">₹{p.price}</p>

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
                                handleVariantChange(
                                  p.id,
                                  "color",
                                  e.target.value
                                )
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
                        {/* <strong>Camera:</strong> {p.camera || "—"}]
                        
                        */}
                      </p>
                      {/* <p>
                        <strong>Network:</strong>{" "}
                        {p.network?.join(", ") || "N/A"}
                      </p> */}
                    </div>

                    {/* <p className="description">{p.description}</p> */}

                    <div className="buttons">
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
    </div>
  );
}

export default VProducts;
