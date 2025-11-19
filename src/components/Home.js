import React from "react";
import { useLocation, Link } from "react-router-dom";

export default function Home() {
  const location = useLocation();

  return (
    <div>
      <div
        style={{
          padding: "20px",
          backgroundColor: "#f0f4f8",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          margin: "20px",
        }}
      >
        <h2 style={{ color: "#2c3e50" }}>Home Page</h2>
        <p style={{ color: "#34495e" }}>Current Path: {location.pathname}</p>
        <p style={{ color: "#34495e" }}>Welcome to the Home Page!</p>

        <Link to="/form">
          <button
            style={{
              backgroundColor: "#3498db",
              color: "white",
              border: "none",
              padding: "10px 16px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Go to Form
          </button>
        </Link>

        <h2> Welcome for products filter </h2>
        <p> Visit Prducts page to filter the Products </p>
        <Link to="/filterproducts">
          <button
            style={{
              backgroundColor: "#3498db",
              color: "white",
              border: "none",
              padding: "10px 16px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Go to Filter Products
          </button>
        </Link>
      </div>
    </div>
  );
}
