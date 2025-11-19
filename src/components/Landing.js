import { Link } from "react-router-dom";
import "./css/styles.css";

export default function Landing() {
  const examples = [
    { path: "/form", label: "FormExample" },
    { path: "/showhide", label: "Show/Hide Example" },
    { path: "/useref", label: "UseRef Example" },
    { path: "/timer", label: "Timer Example" },
    { path: "/rlc", label: "React Life Cycle Example" },
    { path: "/fetch", label: "Fetch Example" },
    { path: "/callback", label: "Use CallBack Example" },
    { path: "/memo", label: "UseMemo & ReactMemo Example" },
    { path: "/uselocation", label: "Use Location Example" },
    { path: "/navigation", label: "Use Navigation Example" },
    { path: "/products", label: "Use Param Example" },
    { path: "/filterproducts", label: "Query Param Example" },
    { path: "/redux", label: " Redux Example" },
    { path: "/virtual", label: " Virtual Dom Demo Example" },
    { path: "/customusefetch", label: " Custom Use Fetch Example" },
  ];

  return (
    <div className="form-card">
      <h1 className="form-title">Welcome</h1>
      <p style={{ textAlign: "center", color: "#333", marginBottom: "20px" }}>
        Please select an example to explore:
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {examples.map((ex) => (
          <Link
            key={ex.path}
            to={ex.path}
            className="submit-btn"
            style={{ textAlign: "center" }}
          >
            {ex.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
