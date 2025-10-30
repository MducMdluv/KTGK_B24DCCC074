import React from "react";
import { NavLink, Link } from "react-router-dom";

const Navbar: React.FC = () => {
  return (
    <header style={{ background: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
          <div style={{ width: 40, height: 40, background: "#4f46e5", color: "#fff", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>B</div>
          <div style={{ color: "#111" }}>
            <div style={{ fontWeight: 700 }}>BlogManager</div>
            <div style={{ fontSize: 12, color: "#6b7280" }}>Quản lý bài viết</div>
          </div>
        </Link>

        <nav style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <NavLink to="/" end style={({ isActive }) => ({ padding: "8px 10px", borderRadius: 6, textDecoration: "none", background: isActive ? "#eef2ff" : "transparent", color: isActive ? "#3730a3" : "#374151" })}>
            Trang chủ
          </NavLink>
          <NavLink to="/posts/create" style={({ isActive }) => ({ padding: "8px 10px", borderRadius: 6, textDecoration: "none", background: isActive ? "#eef2ff" : "transparent", color: isActive ? "#3730a3" : "#374151" })}>
            Viết bài
          </NavLink>
          <Link to="/posts/create" style={{ padding: "8px 12px", background: "#4f46e5", color: "#fff", borderRadius: 8, textDecoration: "none" }}>
            + Viết bài mới
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
