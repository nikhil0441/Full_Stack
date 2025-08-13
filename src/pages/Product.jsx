import { useState, useEffect, useRef } from "react";
import API from "./api";
import "../css/ProductForm.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Options (unchanged)
const ramOptions = ["4GB", "6GB", "8GB", "12GB", "16GB", "32GB"];
const storageOptions = ["64GB", "128GB", "256GB", "512GB", "1TB", "2TB"];
const colorOptions = [
  "Black",
  "White",
  "Blue",
  "Red",
  "Green",
  "Silver",
  "Gold",
];
const networkOptions = ["4G", "5G", "WiFi 6"];
const gpuOptions = [
  "Integrated",
  "RTX 4060",
  "RTX 4070",
  "RTX 4080",
  "RX 7600",
];
const tvResolutionOptions = ["720p", "1080p", "4K", "8K"];
const panelOptions = ["LED", "OLED", "QLED", "Mini-LED"];
const strapSizes = ["Small", "Medium", "Large"];
const waterResistances = ["IP67", "IP68", "None"];
const earbudsFeatures = [
  "Wireless",
  "Noise Cancellation",
  "Sweat Resistant",
  "Bluetooth 5.3",
];

const DRAFT_KEY = "multi_product_draft_v1";

// Modal Component for detailed product view
function ProductDetailsModal({ product, onClose }) {
  if (!product) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          className="close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          ×
        </button>
        <h2>{product.name || `${product.brand} ${product.model}`}</h2>
        {product.imageUrls && product.imageUrls.length > 0 ? (
          <img
            src={product.imageUrls[0]}
            alt="Main"
            style={{ width: "100%", maxHeight: "300px", objectFit: "contain" }}
          />
        ) : (
          <div>No image available</div>
        )}
        <p>{product.description}</p>
        <div className="spec-list">
          <p title="Random Access Memory, affects multitasking speed">
            <strong>RAM:</strong>{" "}
            {product.ram
              ? Array.isArray(product.ram)
                ? product.ram.join(", ")
                : product.ram
              : "N/A"}
          </p>
          <p title="Storage capacity of the product">
            <strong>Storage:</strong>{" "}
            {product.storage
              ? Array.isArray(product.storage)
                ? product.storage.join(", ")
                : product.storage
              : "N/A"}
          </p>
          {product.gpu && (
            <p>
              <strong>GPU:</strong> {product.gpu}
            </p>
          )}
          {product.strapSize && (
            <p>
              <strong>Strap Size:</strong> {product.strapSize}
            </p>
          )}
          {product.waterResistance && (
            <p>
              <strong>Water Resistance:</strong> {product.waterResistance}
            </p>
          )}
          {product.screenSize && (
            <p>
              <strong>Screen Size:</strong> {product.screenSize}
            </p>
          )}
          {product.resolution && (
            <p>
              <strong>Resolution:</strong> {product.resolution}
            </p>
          )}
          {product.panelType && (
            <p>
              <strong>Panel Type:</strong> {product.panelType}
            </p>
          )}
          {product.features && product.features.length > 0 && (
            <p>
              <strong>Features:</strong> {product.features.join(", ")}
            </p>
          )}
          {product.smartFeatures && product.smartFeatures.length > 0 && (
            <p>
              <strong>Smart Features:</strong>{" "}
              {product.smartFeatures.join(", ")}
            </p>
          )}
          {/* Add more specs as needed */}
        </div>
        <p>
          <strong>Price:</strong> ₹{product.price}
        </p>
      </div>
    </div>
  );
}

function ProductForm() {
  const [form, setForm] = useState({
    category: "Smartphone", // default
    brand: "",
    model: "",
    price: "",
    description: "",
    ram: [],
    storage: [],
    color: [],
    network: [],
    battery: "",
    display: "",
    camera: "",
    gpu: "",
    ports: "",
    strapSize: "",
    waterResistance: "",
    batteryLife: "",
    screenSize: "",
    resolution: "",
    panelType: "",
    smartFeatures: [],
    features: [],
    batteryEarbuds: "",
    wireless: false,
    images: [],
    target: "",
  });

  const [imagePreviews, setImagePreviews] = useState([]);
  const [mainPreviewIndex, setMainPreviewIndex] = useState(0);
  const [products, setProducts] = useState([]);
  const [selectedImages, setSelectedImages] = useState({});
  const [editingProductId, setEditingProductId] = useState(null);
  const [modalProduct, setModalProduct] = useState(null);
  const [sortBy, setSortBy] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const autoSaveRef = useRef(null);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    fetchProducts();
    const draft = localStorage.getItem(DRAFT_KEY);
    if (draft) {
      try {
        const parsed = JSON.parse(draft);
        setForm((prev) => ({ ...prev, ...parsed }));
        if (parsed.imagePreviews) setImagePreviews(parsed.imagePreviews);
      } catch {}
    }
  }, []);

  useEffect(() => {
    if (autoSaveRef.current) clearTimeout(autoSaveRef.current);
    autoSaveRef.current = setTimeout(() => {
      const toSave = { ...form };
      delete toSave.images;
      const payload = { ...toSave, imagePreviews };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
      // toast.info("Draft auto-saved", { autoClose: 1000, pauseOnHover: false });
    }, 1200);
    return () => {
      if (autoSaveRef.current) clearTimeout(autoSaveRef.current);
    };
  }, [form, imagePreviews]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : name === "price"
          ? value.replace(/[^0-9.]/g, "")
          : value,
    }));
  };

  const toggleArrayOption = (groupName, value) => {
    setForm((prev) => {
      const arr = prev[groupName] || [];
      if (arr.includes(value)) {
        return { ...prev, [groupName]: arr.filter((v) => v !== value) };
      } else {
        return { ...prev, [groupName]: [...arr, value] };
      }
    });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setForm((prev) => ({ ...prev, images: files }));
    const previews = files.map((f) => URL.createObjectURL(f));
    setImagePreviews(previews);
    setMainPreviewIndex(0);
  };

  const handleSaveDraft = () => {
    const toSave = { ...form };
    delete toSave.images;
    const payload = { ...toSave, imagePreviews };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
    toast.success("Draft saved");
  };

  const resetForm = () => {
    setForm({
      category: "Smartphone",
      brand: "",
      model: "",
      price: "",
      description: "",
      ram: [],
      storage: [],
      color: [],
      network: [],
      battery: "",
      display: "",
      camera: "",
      gpu: "",
      ports: "",
      strapSize: "",
      waterResistance: "",
      batteryLife: "",
      screenSize: "",
      resolution: "",
      panelType: "",
      smartFeatures: [],
      features: [],
      batteryEarbuds: "",
      wireless: false,
      images: [],
      target: "",
    });
    setImagePreviews([]);
    setMainPreviewIndex(0);
    setEditingProductId(null);
    localStorage.removeItem(DRAFT_KEY);
  };

  const handleDiscard = () => {
    resetForm();
    toast.info("Draft discarded");
  };

  const buildPayload = () => {
    const base = {
      category: form.category,
      brand: form.brand,
      model: form.model,
      price: form.price,
      description: form.description,
      target: form.target,
    };
    switch (form.category) {
      case "Smartphone":
        return {
          ...base,
          ram: form.ram,
          storage: form.storage,
          color: form.color,
          network: form.network,
          battery: form.battery,
          display: form.display,
          camera: form.camera,
        };
      case "Laptop":
        return {
          ...base,
          ram: form.ram,
          storage: form.storage,
          gpu: form.gpu,
          ports: form.ports,
          display: form.display,
          battery: form.battery,
        };
      case "Smartwatch":
        return {
          ...base,
          strapSize: form.strapSize,
          waterResistance: form.waterResistance,
          batteryLife: form.batteryLife,
          color: form.color,
        };
      case "TV":
        return {
          ...base,
          screenSize: form.screenSize,
          resolution: form.resolution,
          panelType: form.panelType,
          smartFeatures: form.smartFeatures,
        };
      case "Earbuds":
        return {
          ...base,
          features: form.features,
          batteryLife: form.batteryEarbuds,
          wireless: form.wireless,
        };
      default:
        return base;
    }
  };

  const handleSubmit = async (e) => {
    e && e.preventDefault();
    const payload = buildPayload();
    const formData = new FormData();
    formData.append("payload", JSON.stringify(payload));
    form.images.forEach((img) => formData.append("images", img));

    try {
      if (editingProductId) {
        await API.put(`/admin/products/update/${editingProductId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Product updated successfully!");
      } else {
        await API.post("/admin/products", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Product uploaded successfully!");
      }
      resetForm();
      fetchProducts();
    } catch (err) {
      console.error(err);
      toast.error(
        editingProductId
          ? "Failed to update product."
          : "Failed to upload product."
      );
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await API.get("/admin/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Error fetching products.");
    }
  };

  const confirmDelete = (id) => {
    toast.info(
      ({ closeToast }) => (
        <div>
          <p>Are you sure you want to delete this product?</p>
          <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
            <button
              onClick={() => {
                handleDelete(id);
                closeToast();
              }}
              style={{
                background: "#d9534f",
                color: "#fff",
                border: "none",
                padding: "5px 10px",
                cursor: "pointer",
                borderRadius: "4px",
              }}
            >
              Yes
            </button>
            <button
              onClick={closeToast}
              style={{
                background: "#6c757d",
                color: "#fff",
                border: "none",
                padding: "5px 10px",
                cursor: "pointer",
                borderRadius: "4px",
              }}
            >
              No
            </button>
          </div>
        </div>
      ),
      {
        position: "top-center",
        autoClose: false,
        closeOnClick: false,
        draggable: false,
      }
    );
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/admin/products/delete/${id}`);
      toast.success("Product deleted");
      if (editingProductId === id) resetForm();
      fetchProducts();
    } catch (err) {
      console.error(err);
      toast.error("Error deleting product.");
    }
  };

  const handleEdit = (p) => {
    setEditingProductId(p.id);
    setForm((prev) => ({
      ...prev,
      category: p.category || "Smartphone",
      brand: p.brand || "",
      model: p.model || "",
      price: p.price || "",
      description: p.description || "",
      target: p.target || "",
      ram: Array.isArray(p.ram) ? p.ram : [],
      storage: Array.isArray(p.storage) ? p.storage : [],
      color: Array.isArray(p.color) ? p.color : [],
      network: Array.isArray(p.network) ? p.network : [],
      battery: p.battery || "",
      display: p.display || "",
      camera: p.camera || "",
      gpu: p.gpu || "",
      ports: p.ports || "",
      strapSize: p.strapSize || "",
      waterResistance: p.waterResistance || "",
      batteryLife: p.batteryLife || "",
      screenSize: p.screenSize || "",
      resolution: p.resolution || "",
      panelType: p.panelType || "",
      smartFeatures: Array.isArray(p.smartFeatures) ? p.smartFeatures : [],
      features: Array.isArray(p.features) ? p.features : [],
      batteryEarbuds: p.batteryLife || "",
      wireless: p.wireless || false,
      images: [],
    }));
    if (p.imageUrls && p.imageUrls.length) {
      setImagePreviews(p.imageUrls);
      setMainPreviewIndex(0);
    } else {
      setImagePreviews([]);
      setMainPreviewIndex(0);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filteredAndSortedProducts = products
    .filter((p) => !filterCategory || p.category === filterCategory)
    .sort((a, b) => {
      if (sortBy === "priceAsc") return a.price - b.price;
      if (sortBy === "priceDesc") return b.price - a.price;
      return 0;
    });

  return (
    <div className="product-page-wrapper" data-aos="fade-up">
      <div className="top-bar">
        <div className="title-section">
          <h1>
            {editingProductId
              ? `Edit ${form.category}`
              : `Add New ${form.category}`}
          </h1>
        </div>
        <div className="actions">
          <select
            name="category"
            value={form.category}
            onChange={(e) =>
              setForm((f) => ({ ...f, category: e.target.value }))
            }
            style={{ marginRight: "8px" }}
          >
            <option value="Smartphone">Smartphone</option>
            <option value="Laptop">Laptop</option>
            <option value="Smartwatch">Smartwatch</option>
            <option value="TV">TV</option>
            <option value="Earbuds">Earbuds</option>
          </select>
          <button className="btn discard" onClick={handleDiscard}>
            Discard
          </button>
          <button className="btn draft" type="button" onClick={handleSaveDraft}>
            Save Draft
          </button>
          <button className="btn upload" type="button" onClick={handleSubmit}>
            {editingProductId ? "Update Product" : `Upload ${form.category}`}
          </button>
        </div>
      </div>

      {/* Sorting & Filtering Controls */}
      <div
        className="filter-sort-controls"
        style={{
          margin: "20px 0",
          display: "flex",
          gap: "12px",
          alignItems: "center",
        }}
      >
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="">Sort By</option>
          <option value="priceAsc">Price: Low to High</option>
          <option value="priceDesc">Price: High to Low</option>
        </select>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Smartphone">Smartphone</option>
          <option value="Laptop">Laptop</option>
          <option value="Smartwatch">Smartwatch</option>
          <option value="TV">TV</option>
          <option value="Earbuds">Earbuds</option>
        </select>
        {(sortBy || filterCategory) && (
          <button
            type="button"
            onClick={() => {
              setSortBy("");
              setFilterCategory("");
            }}
            style={{ cursor: "pointer" }}
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* ========= BEGIN: Form Grid (Left & Right Panels) ========== */}
      <div className="form-grid">
        {/* Left panel: common + dynamic specs */}
        <div className="panel left">
          <div className="section">
            <h3>General Information</h3>
            <div className="field-group">
              <label>Brand</label>
              <input
                name="brand"
                placeholder="Brand"
                value={form.brand}
                onChange={handleChange}
                required
              />
            </div>
            <div className="field-group">
              <label>Model</label>
              <input
                name="model"
                placeholder="Model"
                value={form.model}
                onChange={handleChange}
                required
              />
            </div>
            <div className="field-group">
              <label>Description</label>
              <textarea
                name="description"
                placeholder="Short description..."
                value={form.description}
                onChange={handleChange}
                rows={3}
                required
              />
            </div>
            <div className="row">
              <div className="field-group half">
                <label>Price</label>
                <input
                  name="price"
                  type="number"
                  placeholder="₹0"
                  value={form.price}
                  onChange={handleChange}
                  required
                />
              </div>
              {["Smartphone", "Laptop"].includes(form.category) && (
                <div className="field-group half">
                  <label>Battery</label>
                  <input
                    name="battery"
                    placeholder="Battery spec"
                    value={form.battery}
                    onChange={handleChange}
                  />
                </div>
              )}
            </div>
            {["Smartphone", "Laptop"].includes(form.category) && (
              <div className="row">
                <div className="field-group half">
                  <label>Display</label>
                  <input
                    name="display"
                    placeholder="Display spec"
                    value={form.display}
                    onChange={handleChange}
                  />
                </div>
                {form.category === "Smartphone" && (
                  <div className="field-group half">
                    <label>Camera</label>
                    <input
                      name="camera"
                      placeholder="Camera spec"
                      value={form.camera}
                      onChange={handleChange}
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="section">
            <h3>Specifications</h3>

            {/* Smartphone specs */}
            {form.category === "Smartphone" && (
              <>
                <div className="spec-row">
                  <div className="pill-group">
                    <div className="label">RAM</div>
                    <div className="pills">
                      {ramOptions.map((r) => (
                        <div
                          key={r}
                          className={`pill ${
                            form.ram.includes(r) ? "selected" : ""
                          }`}
                          onClick={() => toggleArrayOption("ram", r)}
                        >
                          {r}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pill-group">
                    <div className="label">Storage</div>
                    <div className="pills">
                      {storageOptions.map((s) => (
                        <div
                          key={s}
                          className={`pill ${
                            form.storage.includes(s) ? "selected" : ""
                          }`}
                          onClick={() => toggleArrayOption("storage", s)}
                        >
                          {s}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pill-group">
                    <div className="label">Color</div>
                    <div className="pills">
                      {colorOptions.map((c) => (
                        <div
                          key={c}
                          className={`pill ${
                            form.color.includes(c) ? "selected" : ""
                          }`}
                          onClick={() => toggleArrayOption("color", c)}
                        >
                          {c}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pill-group">
                    <div className="label">Network</div>
                    <div className="pills">
                      {networkOptions.map((n) => (
                        <div
                          key={n}
                          className={`pill ${
                            form.network.includes(n) ? "selected" : ""
                          }`}
                          onClick={() => toggleArrayOption("network", n)}
                        >
                          {n}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Laptop specs */}
            {form.category === "Laptop" && (
              <>
                <div className="spec-row">
                  <div className="pill-group">
                    <div className="label">RAM</div>
                    <div className="pills">
                      {ramOptions.map((r) => (
                        <div
                          key={r}
                          className={`pill ${
                            form.ram.includes(r) ? "selected" : ""
                          }`}
                          onClick={() => toggleArrayOption("ram", r)}
                        >
                          {r}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pill-group">
                    <div className="label">Storage</div>
                    <div className="pills">
                      {storageOptions.map((s) => (
                        <div
                          key={s}
                          className={`pill ${
                            form.storage.includes(s) ? "selected" : ""
                          }`}
                          onClick={() => toggleArrayOption("storage", s)}
                        >
                          {s}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="field-group">
                  <label>GPU</label>
                  <select name="gpu" value={form.gpu} onChange={handleChange}>
                    <option value="">Select GPU</option>
                    {gpuOptions.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field-group">
                  <label>Ports</label>
                  <input
                    name="ports"
                    placeholder="e.g., USB-C, HDMI"
                    value={form.ports}
                    onChange={handleChange}
                  />
                </div>
              </>
            )}

            {/* Smartwatch specs */}
            {form.category === "Smartwatch" && (
              <>
                <div className="field-group">
                  <label>Strap Size</label>
                  <select
                    name="strapSize"
                    value={form.strapSize}
                    onChange={handleChange}
                  >
                    <option value="">Select</option>
                    {strapSizes.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field-group">
                  <label>Water Resistance</label>
                  <select
                    name="waterResistance"
                    value={form.waterResistance}
                    onChange={handleChange}
                  >
                    <option value="">Select</option>
                    {waterResistances.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field-group">
                  <label>Battery Life</label>
                  <input
                    name="batteryLife"
                    placeholder="e.g., 48h"
                    value={form.batteryLife}
                    onChange={handleChange}
                  />
                </div>
                <div className="pill-group">
                  <div className="label">Color</div>
                  <div className="pills">
                    {colorOptions.map((c) => (
                      <div
                        key={c}
                        className={`pill ${
                          form.color.includes(c) ? "selected" : ""
                        }`}
                        onClick={() => toggleArrayOption("color", c)}
                      >
                        {c}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* TV specs */}
            {form.category === "TV" && (
              <>
                <div className="field-group">
                  <label>Screen Size</label>
                  <input
                    name="screenSize"
                    placeholder="e.g., 55 inch"
                    value={form.screenSize}
                    onChange={handleChange}
                  />
                </div>
                <div className="field-group">
                  <label>Resolution</label>
                  <select
                    name="resolution"
                    value={form.resolution}
                    onChange={handleChange}
                  >
                    <option value="">Select</option>
                    {tvResolutionOptions.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field-group">
                  <label>Panel Type</label>
                  <select
                    name="panelType"
                    value={form.panelType}
                    onChange={handleChange}
                  >
                    <option value="">Select</option>
                    {panelOptions.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="pill-group">
                  <div className="label">Smart Features</div>
                  <div className="pills">
                    {[
                      "Netflix",
                      "YouTube",
                      "Voice Control",
                      "Screen Casting",
                    ].map((f) => (
                      <div
                        key={f}
                        className={`pill ${
                          form.smartFeatures?.includes(f) ? "selected" : ""
                        }`}
                        onClick={() => toggleArrayOption("smartFeatures", f)}
                      >
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Earbuds specs */}
            {form.category === "Earbuds" && (
              <>
                <div className="pill-group">
                  <div className="label">Features</div>
                  <div className="pills">
                    {earbudsFeatures.map((f) => (
                      <div
                        key={f}
                        className={`pill ${
                          form.features?.includes(f) ? "selected" : ""
                        }`}
                        onClick={() => toggleArrayOption("features", f)}
                      >
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="field-group">
                  <label>Battery Life</label>
                  <input
                    name="batteryEarbuds"
                    placeholder="e.g., 10h"
                    value={form.batteryEarbuds}
                    onChange={handleChange}
                  />
                </div>
                <div className="field-group">
                  <label>
                    <input
                      type="checkbox"
                      name="wireless"
                      checked={form.wireless}
                      onChange={handleChange}
                    />{" "}
                    Wireless
                  </label>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right panel: images & organize */}
        <div className="panel right">
          <div className="section image-section">
            <h3>Display Image</h3>
            <div className="image-preview-wrapper">
              {imagePreviews.length ? (
                <div className="main-image">
                  <img
                    src={imagePreviews[mainPreviewIndex]}
                    alt="main-preview"
                  />
                </div>
              ) : (
                <div className="main-image placeholder">
                  <div>No Image</div>
                </div>
              )}
              <div className="thumbnails">
                {imagePreviews.map((src, i) => (
                  <div
                    key={i}
                    className={`thumb ${
                      i === mainPreviewIndex ? "active" : ""
                    }`}
                    onClick={() => setMainPreviewIndex(i)}
                  >
                    <img src={src} alt={`thumb-${i}`} />
                  </div>
                ))}
                <label className="thumb add-thumb">
                  <div>+</div>
                  <input
                    type="file"
                    name="images"
                    multiple
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </label>
              </div>
              <div className="upload-note">
                <span>Supported: JPG, PNG. Multiple images allowed.</span>
              </div>
            </div>
          </div>

          <div className="section organize">
            <h3>Organize</h3>
            <div className="small-group">
              <div className="sub-label">Category</div>
              <input name="category" value={form.category} disabled />
            </div>
            <div className="small-group">
              <div className="sub-label">Target</div>
              <div className="toggle-buttons">
                <div
                  className={`toggle ${form.target === "Men" ? "active" : ""}`}
                  onClick={() => setForm((p) => ({ ...p, target: "Men" }))}
                >
                  Men
                </div>
                <div
                  className={`toggle ${
                    form.target === "Woman" ? "active" : ""
                  }`}
                  onClick={() => setForm((p) => ({ ...p, target: "Woman" }))}
                >
                  Woman
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* ========= END: Form Grid (Left & Right Panels) ========== */}

      {/* Existing products list */}
      <div className="existing-products">
        <h2>Products</h2>
        <div className="products-container-grid">
          {filteredAndSortedProducts.map((p) => {
            const mainImg = selectedImages[p.id] || p.imageUrls?.[0] || "";

            return (
              <div
                key={p.id}
                className="product-detail-card"
                data-aos="zoom-in"
              >
                <div className="product-images">
                  <div className="main-image-wrapper">
                    {mainImg ? (
                      <img
                        src={mainImg}
                        alt={`${p.name || p.model}-main`}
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
                <div className="product-info">
                  <div className="header-row">
                    <h3>{p.name || `${p.brand} ${p.model}`}</h3>
                  </div>

                  <p className="price">₹{p.price}</p>

                  <div className="spec-list">
                    <p title="Random Access Memory, affects multitasking speed">
                      <strong>RAM:</strong>{" "}
                      {p.ram
                        ? Array.isArray(p.ram)
                          ? p.ram.join(", ")
                          : p.ram
                        : "N/A"}
                    </p>
                    <p title="Storage capacity of the product">
                      <strong>Storage:</strong>{" "}
                      {p.storage
                        ? Array.isArray(p.storage)
                          ? p.storage.join(", ")
                          : p.storage
                        : "N/A"}
                    </p>
                    {p.gpu && (
                      <p>
                        <strong>GPU:</strong> {p.gpu}
                      </p>
                    )}
                    {p.strapSize && (
                      <p>
                        <strong>Strap Size:</strong> {p.strapSize}
                      </p>
                    )}
                    {p.waterResistance && (
                      <p>
                        <strong>Water Resistance:</strong> {p.waterResistance}
                      </p>
                    )}
                    {p.screenSize && (
                      <p>
                        <strong>Screen Size:</strong> {p.screenSize}
                      </p>
                    )}
                    {p.resolution && (
                      <p>
                        <strong>Resolution:</strong> {p.resolution}
                      </p>
                    )}
                    {p.panelType && (
                      <p>
                        <strong>Panel:</strong> {p.panelType}
                      </p>
                    )}
                    {p.features && p.features.length > 0 && (
                      <p>
                        <strong>Features:</strong> {p.features.join(", ")}
                      </p>
                    )}
                    {p.smartFeatures && p.smartFeatures.length > 0 && (
                      <p>
                        <strong>Smart Features:</strong>{" "}
                        {p.smartFeatures.join(", ")}
                      </p>
                    )}
                  </div>

                  <p className="description">{p.description}</p>

                  <div
                    style={{ display: "flex", gap: "8px", marginTop: "12px" }}
                  >
                    <button
                      className="view-button"
                      onClick={() => setModalProduct(p)}
                      style={{
                        background: "#0275d8",
                        color: "#fff",
                        border: "none",
                        padding: "8px 14px",
                        cursor: "pointer",
                        borderRadius: "4px",
                        fontWeight: "600",
                      }}
                    >
                      View Details
                    </button>

                    <button
                      className="view-button"
                      onClick={() => handleEdit(p)}
                      style={{
                        background: "#28a745",
                        color: "#fff",
                        border: "none",
                        padding: "8px 14px",
                        cursor: "pointer",
                        borderRadius: "4px",
                        fontWeight: "600",
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="view-button"
                      onClick={() => confirmDelete(p.id)}
                      style={{
                        background: "#d9534f",
                        color: "#fff",
                        border: "none",
                        padding: "8px 14px",
                        cursor: "pointer",
                        borderRadius: "4px",
                        fontWeight: "600",
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal for detailed product */}
      {modalProduct && (
        <ProductDetailsModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
        />
      )}

      <ToastContainer position="top-center" autoClose={2500} />
    </div>
  );
}

export default ProductForm;
