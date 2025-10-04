import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{
      background: "#1976d2",
      color: "white",
      padding: "12px 24px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      <h1 style={{ margin: 0, fontSize: "20px" }}>🍔 DSDelivery</h1>
      <div style={{ display: "flex", gap: "16px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>商品</Link>
        <Link to="/orders" style={{ color: "white", textDecoration: "none" }}>订单</Link>
      </div>
    </nav>
  );
}
