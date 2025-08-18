// src/component/AllUsers.jsx
import React, { useEffect, useState } from "react";
import API from "../pages/api";

export default function AllUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchUsers() {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("No authentication token found.");
          setLoading(false);
          return;
        }

        const res = await API.get("/admin/users", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data && Array.isArray(res.data)) {
          setUsers(res.data);
        } else {
          setError("Unexpected response format from server.");
        }
      } catch (err) {
        setError("Failed to fetch users. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  if (loading) return <div>Loading users...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;
  if (users.length === 0) return <div>No users found.</div>;

  return (
    <div style={{ padding: "1rem" }}>
      <h2>All Users</h2>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          border: "1px solid #ddd",
        }}
      >
        <thead style={{ backgroundColor: "#f4f4f4" }}>
          <tr>
            <th style={thStyle}>#</th>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Role(s)</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u, idx) => (
            <tr key={u.id || idx}>
              <td style={tdStyle}>{idx + 1}</td>
              <td style={tdStyle}>{u.username || u.name || "N/A"}</td>
              <td style={tdStyle}>{u.email || "N/A"}</td>
              <td style={tdStyle}>
                {Array.isArray(u.roles)
                  ? u.roles.map((r) => r.name || r).join(", ")
                  : u.role || "N/A"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Inline styles for table cells
const thStyle = {
  padding: "8px",
  border: "1px solid #ddd",
  textAlign: "left",
};

const tdStyle = {
  padding: "8px",
  border: "1px solid #ddd",
};
