import React from "react";
import "../css/Navbar.css";
import { FaUser, FaShoppingCart } from "react-icons/fa";

function Navbar() {
  return (
    <div className="Navbar" >
      <input
        className="Search"
        type="text"
        placeholder="Search products..."
        style={{ marginLeft: "20px" }}
      />
      <div style={{ display: "flex", alignItems: "center", gap: "20px", marginRight: "20px" }}>
        <a href="http://localhost:5173/login"><FaUser size={28} style={{ cursor: "pointer" }} title="Login" /></a>
        <a href="http://localhost:5173"><FaShoppingCart size={28} style={{ cursor: "pointer" }} title="Cart" /></a>
      </div>
    </div>
  );
}

export default Navbar;