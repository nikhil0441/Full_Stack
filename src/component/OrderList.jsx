// src/components/OrderList.jsx
import { useEffect, useState } from "react";
import API from "./api";
import "bootstrap/dist/css/bootstrap.min.css";

function OrderList() {
  const [orders, setOrders] = useState([]);
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const endpoint = role === "ROLE_ADMIN" ? "/admin/orders" : "/orders";

    API.get(endpoint, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => setOrders(res.data))
      .catch((err) => console.error("Error fetching orders:", err));
  }, [role, token]);

  return (
    <div className="container mt-4">
      <h2>{role === "ROLE_ADMIN" ? "Orders for My Products" : "My Orders"}</h2>
      <table className="table table-bordered table-striped mt-3">
        <thead className="table-dark">
          <tr>
            <th>Order ID</th>
            {role === "ROLE_ADMIN" && <th>User</th>}
            <th>Product</th>
            <th>Quantity</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              {role === "ROLE_ADMIN" && <td>{order.user?.name}</td>}
              <td>{order.product?.name}</td>
              <td>{order.quantity}</td>
              <td>{order.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OrderList;
