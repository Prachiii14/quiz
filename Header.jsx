import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <nav style={{
      position: "fixed",
      top: 0,
      width: "100%",
      background: "#eee",
      padding: "10px 20px",
      display: "flex",
      justifyContent: "space-between",
      zIndex: 1000
    }}>
      <Link to="/" style={{ fontWeight: "bold", textDecoration: "none" }}>🧠 QuizApp</Link>
      <Link to="/profile">Profile</Link>
    </nav>
  );
}
