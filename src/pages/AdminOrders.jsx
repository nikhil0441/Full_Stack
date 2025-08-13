// src/components/AdminOrders.jsx
import { useEffect, useState } from "react";
import API from "./api";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../css/AdminOrders.css";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const pageSize = 2;

  const fetchOrders = async (pageNumber = 0) => {
    try {
      const res = await API.get("/api/admin/orders", {
        params: { page: pageNumber, size: pageSize },
      });
      setOrders(res.data.content || []);
      setPage(res.data.number);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      toast.error("Failed to fetch orders!");
      console.error("Error fetching admin orders:", err);
    }
  };

  useEffect(() => {
    fetchOrders(0);
    AOS.init({ duration: 600 });
  }, []);

  const handlePageChange = (newPage) => {
    if (newPage < 0 || newPage >= totalPages) return;
    fetchOrders(newPage);
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await API.put(`/api/admin/orders/${orderId}/status`, null, {
        params: { status: newStatus },
      });
      toast.success("Order status updated!");
      fetchOrders(page);
    } catch (err) {
      toast.error("Failed to update status.");
      console.error("Error updating status:", err);
    }
  };

  const handleDeleteOrder = async (orderId) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;
    try {
      await API.delete(`/api/admin/orders/${orderId}`);
      toast.success("Order deleted successfully!");
      if (orders.length === 1 && page > 0) {
        fetchOrders(page - 1);
      } else {
        fetchOrders(page);
      }
    } catch (err) {
      toast.error("Failed to delete order.");
      console.error("Error deleting order:", err);
    }
  };

  return (
    <div className="admin-orders container my-4" data-aos="fade-up">
      <ToastContainer position="top-right" autoClose={2000} />
      <h2 className="mb-3 text-center">All Orders</h2>

      <div className="table-responsive">
        <table className="table table-bordered align-middle">
          <thead className="table-light">
            <tr>
              <th>Order ID</th>
              <th>User</th>
              <th>Status</th>
              <th>Items</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center">
                  No orders found.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.username}</td>
                  <td>
                    <select
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(order.id, e.target.value)
                      }
                      className="form-select form-select-sm"
                    >
                      <option value="Placed">Placed</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </td>
                  <td>
                    {order.items.map((item) => (
                      <div key={item.id}>
                        {item.product?.name} x {item.quantity}
                      </div>
                    ))}
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDeleteOrder(order.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="d-flex justify-content-center align-items-center gap-2 mt-3">
        <button
          className="btn btn-outline-primary btn-sm pagination-btn"
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 0}
        >
          Prev
        </button>

        {Array.from({ length: totalPages }, (_, idx) => (
          <button
            key={idx}
            className={`btn btn-sm pagination-btn ${
              page === idx ? "btn-primary" : "btn-outline-secondary"
            }`}
            onClick={() => handlePageChange(idx)}
          >
            {idx + 1}
          </button>
        ))}

        <button
          className="btn btn-outline-primary btn-sm pagination-btn"
          onClick={() => handlePageChange(page + 1)}
          disabled={page >= totalPages - 1}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default AdminOrders;
