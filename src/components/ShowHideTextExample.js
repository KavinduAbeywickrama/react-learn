import React from "react";
import { useNavigate } from "react-router-dom";

export default function ShowHideTextExample() {
  const [isVisible, setIsVisible] = React.useState(true);
  const navigate = useNavigate();

  const goHome = () => {
    navigate("/"); // Navigate to the home route
  };

  const containerStyle = {
    textAlign: "center",
    padding: "20px",
    backgroundColor: "#f9f9f9",
    minHeight: "100vh",
  };

  const buttonStyle = {
    backgroundColor: "#3B82F6",
    color: "white",
    border: "none",
    borderRadius: "6px",
    padding: "10px 16px",
    marginTop: "20px",
    cursor: "pointer",
  };

  return (
    <div>
      <h2>Show / Hide Text</h2>
      <button onClick={() => setIsVisible(!isVisible)}>
        {" "}
        {isVisible ? "Hide" : "Show"}
      </button>
      {isVisible && <p>This is text for check visible</p>}
      <button style={buttonStyle} onClick={goHome}>
        Go Home
      </button>
    </div>
  );
}
