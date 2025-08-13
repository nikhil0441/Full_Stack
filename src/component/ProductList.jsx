// src/components/ProductList.jsx
import { useEffect, useState } from "react";
import API from "../pages/api";
import "bootstrap/dist/css/bootstrap.min.css";
import { toast } from "react-toastify";
import AOS from "aos";
import "aos/dist/aos.css";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  useEffect(() => {
    AOS.init({ duration: 600 });

    const endpoint = role === "ROLE_ADMIN" ? "/admin/products" : "/products";

    API.get(endpoint, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        toast.error("Failed to fetch products.");
        setLoading(false);
      });
  }, [role, token]);

  return (
    <div className="container mt-4" data-aos="fade-up">
      <h2 className="mb-4 text-center">
        {role === "ROLE_ADMIN" ? "My Added Products" : "All Products"}
      </h2>

      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-primary" role="status" />
        </div>
      ) : products.length === 0 ? (
        <p className="text-center text-muted">No products found.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-bordered">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Price (₹)</th>
                <th>Description</th>
                {role === "ROLE_ADMIN" && <th>Created At</th>}
              </tr>
            </thead>
            <tbody>
              {products.map((prod) => (
                <tr key={prod.id}>
                  <td>{prod.id}</td>
                  <td>{prod.name || "N/A"}</td>
                  <td>{prod.price ?? "N/A"}</td>
                  <td>{prod.description || "No description"}</td>
                  {role === "ROLE_ADMIN" && (
                    <td>
                      {prod.createdAt
                        ? new Date(prod.createdAt).toLocaleString()
                        : "N/A"}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ProductList;
