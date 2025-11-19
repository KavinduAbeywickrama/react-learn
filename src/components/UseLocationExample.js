import React from "react";
import { Link } from "react-router-dom";
import "./css/styles.css";

export default function UseLocationExample() {
  return (
    <nav className="navbar">
      <ul className="nav-list">
        <li>
          <Link className="nav-link" to="/home">
            Home
          </Link>
        </li>
        <li>
          <Link className="nav-link" to="/about?name=john">
            About
          </Link>
        </li>
        <li>
          <Link className="nav-link" to="/profile">
            Profile
          </Link>
        </li>
      </ul>
    </nav>
  );
}
