import { useEffect, useState } from "react";
import API from "./api";
import "../css/OrderTracking.css";
import "bootstrap/dist/css/bootstrap.min.css";

function OrderTracking() {
  const [orders, setOrders] = useState([]);
  const [msg, setMsg] = useState("");
  const username = localStorage.getItem("username");

  useEffect(() => {
    if (username) {
      fetchOrders();
    } else {
      setMsg("You must be logged in to view orders.");
    }
  }, [username]);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/api/orders", {
        params: { username },
      });
      setOrders(res.data || []);
    } catch (err) {
      console.error("Error fetching orders:", err);
      setMsg("Failed to load orders.");
    }
  };

  const downloadInvoice = async (orderId) => {
    try {
      const res = await API.get(`/api/invoice/${orderId}`, {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `invoice_${orderId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error("Error downloading invoice:", err);
      setMsg("Failed to download invoice.");
    }
  };

  const confirmedStatuses = new Set(["PLACED", "SHIPPED", "DELIVERED"]);
  const isConfirmed = (status) => {
    if (!status) return false;
    return confirmedStatuses.has(status.trim().toUpperCase());
  };

  return (
    <div className="container order-wrapper mt-4">
      <h2 className="mb-4">Order Tracking</h2>
      {msg && <div className="alert alert-info">{msg}</div>}
      {orders.length === 0 && !msg && <p>No orders found.</p>}

      {orders.map((order) => (
        <div key={order.id} className="mb-5 border p-3 rounded shadow-sm">
          <h5 className="mb-3">Order #{order.id}</h5>
          <p>
            <strong>Status:</strong>{" "}
            <span className="text-primary">{order.status}</span>
          </p>
          <p>
            <strong>Total:</strong> ₹{order.totalAmount?.toFixed(2)}
          </p>
          <p>
            <strong>Payment ID:</strong> {order.paymentId}
          </p>

          <table className="table table-bordered table-hover mt-3">
            <thead className="table-light">
              <tr>
                <th>Image</th>
                <th>Product</th>
                <th>Qty</th>
                <th>RAM</th>
                <th>Storage</th>
                <th>Color</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => (
                <tr key={item.id}>
                  <td style={{ width: "80px" }}>
                    <img
                      src={item.selectedImage || item.product.imageUrl}
                      alt={item.product.name}
                      className="img-fluid"
                      style={{ height: "60px", objectFit: "cover" }}
                    />
                  </td>
                  <td>{item.product.name}</td>
                  <td>{item.quantity}</td>
                  <td>{item.selectedRam || "-"}</td>
                  <td>{item.selectedStorage || "-"}</td>
                  <td>{item.selectedColor || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {isConfirmed(order.status) && (
            <button
              className="btn btn-outline-primary mt-2"
              onClick={() => downloadInvoice(order.id)}
            >
              Download Invoice
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default OrderTracking;
