import { useNavigate, useLocation } from "react-router-dom";

export default function Success() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state || { name: "Guest" };

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleReplace = () => {
    navigate("/", { replace: true });
  };

  return (
    <div>
      <h2 style={{ color: "#2c3e50" }}>Success!</h2>

      <p style={{ color: "#34495e" }}>
        Hello, {state.name || "Guest"}! Your submission was successful.
      </p>

      <div>
        <button onClick={handleGoBack}>Go Back</button>
        <button onClick={handleReplace}>Go Home</button>
      </div>
    </div>
  );
}
