import { Link } from "react-router-dom";
import "./css/styles.css";
export default function UseNavigationExample() {
  return (
    <nav className="navbar">
      <ul className="nav-list">
        <li>
          <Link className="nav-link" to="/home">
            {" "}
            Home
          </Link>{" "}
        </li>{" "}
        <li>
          {" "}
          <Link className="nav-link" to="/form">
            {" "}
            Form
          </Link>{" "}
        </li>{" "}
      </ul>{" "}
    </nav>
  );
}
