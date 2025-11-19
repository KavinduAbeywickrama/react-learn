import { Link } from "react-router-dom";
import ProductList from "./ProductList";

export default function UseParamExample() {
  return (
    <div>
      <div>
        <nav
          style={{
            backgroundColor: "#2c3e50",
            padding: "15px",
            marginBottom: "20px",
          }}
        >
          <ul
            style={{
              listStyle: "none",
              padding: "0",
              margin: "0",
              display: "flex",
              gap: "20px",
              justifyContent: "center",
            }}
          >
            <li>
              <Link to="/"
                style={{
                  color: "white",
                  textDecoration: "none",
                  fontWeight: "bold",
                  padding: "8px 12px",
                  borderRadius: "5px",
                }}
              >
                {" "}
                GO to Landing Page {" "}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <ProductList />
    </div>
  );
}
